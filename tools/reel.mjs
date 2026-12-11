// Deterministic camera pass through the same local WebGL build used for play.
import {chromium} from 'playwright'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {writeFile,mkdir} from 'node:fs/promises'
const check=process.argv.includes('--stills')
const browser=await chromium.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-webgl']})
const smooth=t=>t*t*(3-2*t)
const mix=(a,b,t)=>a+(b-a)*t
const cut=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t))
const fps=30
function pose(seconds){
  // Opening, pavement dolly, sprint through the underpass, crane, orbit.
  if(seconds<5.8){
    const t=smooth(Math.max(0,(seconds-.85)/4.95))
    return [[-1.54*t,.09+1.34*t,-4.67*t,-1.443*t*t,.28468-.326*t,50.89+10*t],0]
  }
  if(seconds<9.46){
    const v=(seconds-5.8)/3.66,t=smooth(v)
    return [cut([-16.51,.82,-3,-1.584,.064,63],[.36,1.27,-3,-.817,.141,65],t),.97*Math.sin(v*Math.PI)**2]
  }
  if(seconds<14.36){
    const t=smooth((seconds-9.46)/4.9)
    return [cut([5.48,1.342,-2.84,1.034,.093,66],[2.34,6.29,-.295,.383,-.532,64],t),0]
  }
  const t=smooth((seconds-14.36)/5.64)
  return [cut([-2.978,4.82,-12.98,-2.398,-.329,68],[-.315,4.493,-13.59,-3.122,-.281,59],t),0]
}
try{
  await mkdir('previews',{recursive:true})
  await mkdir('.scratch',{recursive:true})
  const page=await browser.newPage({viewport:{width:check?795:1622,height:check?530:1080}})
  page.on('pageerror',error=>{throw error})
  await page.goto(pathToFileURL(resolve('index.html')).href+'?proof')
  const encode=check?null:spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate',String(fps),'-i','-','-c:v','libx264','-pix_fmt','yuv420p','-crf','16','-preset','fast','-movflags','+faststart','previews/Flight.mp4'],{stdio:['pipe','inherit','inherit']})
  const finished=encode&&once(encode,'exit')
  for(let i=0;i<20*fps;i++){
    if(check&&![0,84,170,193,231,262,337,408,464,531,599].includes(i))continue
    const [p,s]=pose(i/fps)
    const data=await page.evaluate(args=>proof.capture(...args),[p,i/fps+.5,s])
    const buf=Buffer.from(data,'base64')
    if(check)await writeFile('.scratch/reel'+i+'.jpg',buf)
    else if(!encode.stdin.write(buf))await once(encode.stdin,'drain')
    if(i%120===0)console.log('Frame',i)
  }
  if(encode){
    encode.stdin.end()
    const [code]=await finished
    if(code!==0)throw new Error('Encode failed')
  }
  console.log('WebGL error',await page.evaluate(()=>proof.error()))
} finally {await browser.close()}

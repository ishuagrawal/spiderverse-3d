import { chromium } from 'playwright'
import { resolve } from 'node:path'
import { mkdir } from 'node:fs/promises'
await mkdir('.scratch',{recursive:true})
import { pathToFileURL } from 'node:url'
const browser=await chromium.launch({
  executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  args:['--disable-background-timer-throttling','--no-first-run','--enable-webgl']
})
try{
  const [w,h,...shots]=process.argv.slice(2)
  const page=await browser.newPage({viewport:{width:+w||1358,height:+h||904}})
  page.on('pageerror',e=>console.error(e))
  page.on('console',m=>console.log(m.text().slice(0,1700)))
  await page.goto(pathToFileURL(resolve('index.html')).href+'?proof')
  console.log(await page.evaluate(()=>[proof.scene,proof.error(),proof.pose()]))
  for(const i of shots.length?shots:[0]){
    await page.evaluate(i=>proof.shot(i),Number(i))
    await page.screenshot({path:'.scratch/shot'+i+'.png'})
  }
}finally{await browser.close()}

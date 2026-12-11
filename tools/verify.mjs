import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import {resolve} from 'node:path'
import {mkdir,writeFile} from 'node:fs/promises'
const browser=await chromium.launch({executablePath:process.env.CHROME||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',args:['--enable-webgl']})
const url=pathToFileURL(resolve('index.html')).href
const errors=[],network=[]
function observe(page){
  page.on('pageerror',e=>errors.push(e.message))
  page.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
  page.on('request',r=>{if(/^https?:/.test(r.url()))network.push(r.url())})
}
async function inspect(page){
  const err=await page.evaluate(()=>document.querySelector('canvas').getContext('webgl2').getError())
  assert.equal(err,0)
  assert.deepEqual(errors,[])
  assert.deepEqual(network,[])
}
const qa={}
try {
  await mkdir('previews',{recursive:true})
  await mkdir('.scratch',{recursive:true})
  const page=await browser.newPage({viewport:{width:1358,height:904}})
  observe(page)
  await page.goto(url+'?proof')
  const data=await page.evaluate(()=>({
    first:proof.pose(),views:proof.shots,boxes:proof.blockers,
    triangles:proof.scene.reduce((sum,[name,size])=>sum+(Number.isFinite(size)?size:0),0)
  }))
  qa.triangles=data.triangles
  qa.volumes=data.boxes.length
  const names=['Opening','Marquee','Courier','Crossing','Junction','Southbound','Overpass','Market','Web']
  const inside=([x,y,z],b,clearance=1.428,r=.242)=>y>b.base-.19&&y<b.top+clearance&&Math.abs((x-b.x)*b.c-(z-b.z)*b.s)<b.w+r-.0001&&Math.abs((x-b.x)*b.s+(z-b.z)*b.c)<b.d+r-.0001
  const conflicts=[]
  for(const [i,pose] of data.views.entries()){
    const close=data.boxes.filter(b=>inside(pose,b,pose[1]>2?.182:1.428))
    if(close.length)conflicts.push({view:i+1,close})
    await page.evaluate(i=>proof.shot(i),i)
    await page.screenshot({path:'previews/'+names[i]+'.png'})
  }
  console.log('View checks',JSON.stringify(conflicts))
  qa.clearPresets=names.length-conflicts.length
  // Estimate connected ground using a four-neighbour flood on a 20 cm grid.
  const step=.2, nx=241,nz=202
  const toWorld=i=>[(i%nx-120)*step,1.6,(Math.floor(i/nx)-131)*step]
  const free=new Set()
  for(let k=0;k<nx*nz;k++){
    const p=toWorld(k)
    if(p[2]>(p[0]>-5.6&&p[0]<6.8?13.64:14.36))continue
    if(!data.boxes.some(b=>inside(p,b)))free.add(k)
  }
  const count=free.size,start=120+131*nx,queue=[start]
  free.delete(start)
  for(let i=0;i<queue.length;i++){
    const k=queue[i]
    for(const n of [k+1,k-1,k+nx,k-nx]){
      if(Math.abs(n-k)===1&&Math.floor(k/nx)!==Math.floor(n/nx))continue
      if(free.delete(n))queue.push(n)
    }
  }
  qa.connectedSquareMetres=+(queue.length*step*step).toFixed(1)
  qa.isolatedSquareMetres=+((count-queue.length)*step*step).toFixed(1)
  const points=queue.map(toWorld)
  qa.extents=[Math.min(...points.map(p=>p[0])),Math.max(...points.map(p=>p[0])),Math.min(...points.map(p=>p[2])),Math.max(...points.map(p=>p[2]))]
  console.log('Grid',qa,Array.from(free).filter((_,i)=>i%10===0||free.size<10).map(toWorld))
  assert(qa.connectedSquareMetres>1200)
  assert.equal(free.size,0,"Unreachable pavement found")
  const stepKeys=async(keys,n)=>{
    for(const k of keys)await page.keyboard.down(k)
    const p=await page.evaluate(n=>{proof.step(n);return proof.pose()},n)
    for(const k of keys)await page.keyboard.up(k)
    return p
  }
  const reset=()=>page.keyboard.press('r')
  await reset()
  qa.walkToMarquee=await stepKeys(['w'],450)
  assert(qa.walkToMarquee[2]<-16)
  await reset()
  await stepKeys(['d'],35)
  qa.bikeStop=await stepKeys(['w'],140)
  assert(qa.bikeStop[2]>-4.6&&qa.bikeStop[2]<-4.22)
  await reset()
  await stepKeys(['Shift','d'],21)
  await page.screenshot({path:'previews/Sprint.png'})
  qa.east=await stepKeys(['Shift','d'],189)
  assert(qa.east[0]>13)
  await reset()
  qa.west=await stepKeys(['Shift','a'],210)
  assert(qa.west[0]<-12)
  console.log('Walking tests',qa)
  await reset()
  await stepKeys(['w'],75)
  const air=await stepKeys(['Space'],18)
  assert(air[1]>2);qa.jumpHeight=air[1]
  await reset()
  await page.keyboard.press('f')
  const high=await stepKeys(['e'],130)
  assert(high[1]>6.8)
  const l=await stepKeys(['q'],75)
  assert(l[1]<high[1]-3.5)
  await reset()
  await page.mouse.move(300,270);await page.mouse.down();await page.mouse.move(500,399,{steps:5});await page.mouse.up()
  const pose=await page.evaluate(()=>proof.pose())
  assert(Math.abs(pose[3])>.3)
  await reset()
  assert.deepEqual(await page.evaluate(()=>proof.pose()),data.first)
  await page.keyboard.press('h')
  assert(await page.locator('#help').isVisible())
  await page.keyboard.press('Escape')
  assert(!await page.locator('#help').isVisible())
  await inspect(page)
  await page.close()
  const mobile=await browser.newPage({viewport:{width:844,height:390},hasTouch:true,isMobile:true})
  observe(mobile)
  await mobile.goto(url+'?proof')
  const dev=await mobile.context().newCDPSession(mobile)
  const send=(type,points)=>dev.send('Input.dispatchTouchEvent',{type,touchPoints:points})
  await send('touchStart',[{x:108,y:250,id:0},{x:557,y:151,id:1}])
  await send('touchMove',[{x:108,y:188,id:0},{x:621,y:206,id:1}])
  qa.touch=await mobile.evaluate(()=>{proof.step(60);return proof.pose()})
  await send('touchEnd',[])
  assert(Math.abs(qa.touch[3])>.18&&qa.touch[2]<-1.8)
  await mobile.locator('#reset').tap()
  assert.deepEqual(await mobile.evaluate(()=>proof.pose()),data.first)
  await inspect(mobile)
  await mobile.close()
  const live=await browser.newPage({viewport:{width:1280,height:800}})
  observe(live)
  await live.goto(url)
  qa.realTime=await live.evaluate(async()=>{
    const gl=document.querySelector('canvas').getContext('webgl2')
    const driver=gl.getExtension('WEBGL_debug_renderer_info')
    const gpu=driver?gl.getParameter(driver.UNMASKED_RENDERER_WEBGL):'unreported'
    const frame=()=>new Promise(requestAnimationFrame)
    for(let i=0;i<6;i++)await frame()
    const start=await frame()
    for(let i=0;i<28;i++)await frame()
    return {gpu,frames:28,ms:Math.round(performance.now()-start)}
  })
  await live.keyboard.down('w');await live.waitForTimeout(1440);await live.keyboard.up('w')
  await live.screenshot({path:'previews/Walk.png'})
  await inspect(live)
  console.log('Runtime tests',qa.realTime)
  await live.goto(pathToFileURL(resolve('compare.html')).href)
  assert.deepEqual(await live.evaluate(()=>[...document.images].map(img=>[img.naturalWidth,img.naturalHeight])),[[679,452],[1358,904]])
  const position=()=>live.evaluate(()=>document.querySelector('article').style.getPropertyValue('--wipe'))
  for(const val of [100,0,50]){
    await live.locator('[data-view="'+val+'"]').click()
    assert.equal(await position(),val+'%')
  }
  const rect=await live.locator('article').boundingBox()
  await live.mouse.move(rect.x+rect.width/2,rect.y+rect.height/2)
  await live.mouse.down()
  await live.mouse.move(rect.x+.72*rect.width,rect.y+rect.height/2,{steps:7})
  await live.mouse.up()
  assert(Math.abs(parseFloat(await position())-72)<2)
  await live.locator('[data-view="50"]').click()
  await live.screenshot({path:'.scratch/compare.png'})
  qa.comparison=true
  assert.equal(conflicts.length,0)
  qa.webglError=0;qa.externalRequests=network
  await writeFile('previews/checks.json',JSON.stringify(qa,null,2)+'\n')
}finally{await browser.close()}

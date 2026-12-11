import {elevatedBounds,resolveMotion} from './navigation.js'
import {details,rooftops} from "./upper.js"
import {street,exposures} from "./street.js"
import {crowd} from "./crowd.js"
import * as T from 'three'
import {createView} from './render.js'
import {graphics} from './graphics.js'
import {flush,blockers,PI} from './geometry.js'
import {rail,theatre,blocks} from './district.js'
import {motorcycle,swinger} from './subjects.js'

const $=id=>document.getElementById(id)
const canvas=document.querySelector('canvas')
const view=createView(canvas,graphics())
const {camera,scene,material}=view
const bake=name=>flush(scene,material,name)
rail();bake('Steelwork')
theatre();bake('Marquee')
blocks(bake)
motorcycle();bake('Courier')
swinger();bake('Overhead')
crowd();bake('Commuters')
street(bake)
exposures()
details();rooftops();bake('Elevated station')
elevatedBounds()
view.finish()

const shots=[
  [0,.09,0,0,Math.atan(139/475),50.89],
  [-3.15,1.53,-7.7,-.12,.23,66],
  [5.18,1.38,-2.28,.951,.089,62],
  [-10.8,1.22,-9.82,-2.48,.095,61],
  [1.45,1.5,5.86,.21,.079,63],
  [-.18,1.6,-5.27,-2.68,.175,64],
  [3.19,6.16,-.28,.506,-.591,65],
  [-17.6,1.44,-7.565,-1.184,.107,65],
  [-3.262,4.61,-12.84,-2.412,-.298,68]
]
let yaw,pitch,lens,flying=false,standing=false,rising=false,vy=0,stickId=-1,lookId=-1,x0,y0,lx,ly
let speed=0
const keys=new Set(),joy=new T.Vector2(),move=new T.Vector3(),right=new T.Vector3()
function frame(){
  camera.fov=2*Math.atan(Math.tan(lens*PI/360)*Math.max(1,Math.min(2.2,1.502/camera.aspect)))*180/PI
  camera.updateProjectionMatrix()
}
function goto(i){
  const [x,y,z,a,b,f]=shots[i]
  camera.position.set(x,y,z)
  yaw=a; pitch=b; lens=f
  speed=0;flying=y>2.1;standing=false;rising=false;vy=0
  camera.rotation.set(pitch,yaw,0,'YXZ')
  frame()
}
goto(0)
function tick(dt){
  if(!$('help').hidden)return
  const pos=camera.position,oldY=pos.y
  const dir=(...codes)=>Number(codes.some(c=>keys.has(c)))
  const fwd=dir('KeyW','ArrowUp')-dir('KeyS','ArrowDown')-joy.y
  const strafe=dir('KeyD','ArrowRight')-dir('KeyA','ArrowLeft')+joy.x
  const up=dir('KeyE','Space')-dir('KeyQ')
  if(keys.has('KeyJ'))yaw+=dt*1.55
  if(keys.has('KeyL'))yaw-=dt*1.55
  camera.rotation.set(pitch,yaw,0,'YXZ')
  if(fwd||strafe||up){
    if(!standing&&!flying&&pos.y<.11&&Math.abs(pitch-.28468)<.001)rising=true
    standing=true
  }
  if(rising){
    pitch=T.MathUtils.damp(pitch,.046,5,dt)
    if(pitch<.05)rising=false
    camera.rotation.set(pitch,yaw,0,'YXZ')
  }
  const running=!!(fwd||strafe||(up&&flying))&&dir('ShiftLeft','ShiftRight')
  speed=T.MathUtils.damp(speed,running?1:0,10,dt)
  if(!standing)return
  move.set(0,0,-1).applyQuaternion(camera.quaternion)
  if(!flying){move.y=0;move.normalize()}
  move.multiplyScalar(fwd).addScaledVector(right.set(Math.cos(yaw),0,-Math.sin(yaw)),strafe)
  if(flying)move.y+=up
  move.clampLength(0,1).multiplyScalar((dir('ShiftLeft','ShiftRight')?7.2:3.25)*dt)
  pos.add(move)
  if(!flying){
    if(pos.y<1.59)pos.y=T.MathUtils.damp(pos.y,1.6,6,dt)
    else{
      if(keys.has('Space')&&pos.y<=1.601&&vy<=0)vy=4.45
      vy-=12.2*dt
      pos.y=Math.max(1.6,pos.y+vy*dt)
      if(pos.y<=1.6)vy=0
    }
  }
  pos.y=T.MathUtils.clamp(pos.y,.09,11.8)
  resolveMotion(pos,oldY,flying)
  if(!flying&&pos.y>oldY&&vy<0)vy=0
}
function release(){
  keys.clear();stickId=lookId=-1;joy.set(0,0);$('stick').hidden=true
}
function help(){release();$('help').hidden=!$('help').hidden}
const mobile=matchMedia('(pointer:coarse)').matches
$('reset').onclick=()=>goto(0)
$('show').onclick=$('resume').onclick=help
$('touch').hidden=!mobile
$('mobileHelp').hidden=!mobile
addEventListener('blur',release)
addEventListener('keydown',e=>{
  if(e.metaKey||e.ctrlKey||e.altKey)return
  if(e.repeat)return
  if(e.code==='KeyH'||e.code==='Escape'&&!$('help').hidden)return help()
  if(!$('help').hidden)return
  keys.add(e.code)
  if(e.code==='KeyR')goto(0)
  if(e.code==='KeyF'){flying=!flying;standing=true;rising=false;vy=0}
  if(/^Digit[1-9]$/.test(e.code))goto(+e.code.at(-1)-1)
})
addEventListener('keyup',e=>keys.delete(e.code))
canvas.addEventListener('wheel',e=>{lens=T.MathUtils.clamp(lens+Math.sign(e.deltaY)*2.5,29,78);frame()})
canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId)
  if(e.pointerType==='touch'&&e.clientX<innerWidth*.44&&stickId===-1){
    stickId=e.pointerId;x0=e.clientX;y0=e.clientY
    Object.assign($('stick').style,{left:x0+'px',top:y0+'px'})
    $('stick').hidden=false
    $('stick').firstChild.style.transform='none'
  }else{lookId=e.pointerId;lx=e.clientX;ly=e.clientY}
}
canvas.onpointermove=e=>{
  if(e.pointerId===stickId){
    joy.set((e.clientX-x0)/46,(e.clientY-y0)/46).clampLength(0,1)
    $('stick').firstChild.style.transform='translate('+joy.x*39+'px,'+joy.y*39+'px)'
  }else if(e.pointerId===lookId){
    const rate=Math.min(.007,2.25/innerHeight)*lens/54
    rising=false
    yaw-=(e.clientX-lx)*rate
    pitch=T.MathUtils.clamp(pitch-(e.clientY-ly)*rate,-1.49,1.49)
    lx=e.clientX;ly=e.clientY
  }
}
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{
  if(e.pointerId===stickId){stickId=-1;joy.set(0,0);$('stick').hidden=true}
  if(e.pointerId===lookId)lookId=-1
}
addEventListener('resize',()=>{view.resize();frame()})
let last=performance.now(),time=0
const testing=location.search.includes('proof')
function animate(now){
  const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now
  tick(dt);time+=dt
  view.draw(time,speed)
  requestAnimationFrame(animate)
}
if(testing)window.proof={
  step(n){for(let i=0;i<n;i++)tick(1/60);view.draw(.5,speed)},
  blockers,shots,

  shot(i){goto(i);view.draw(.5)},
  pose(){return [...camera.position.toArray(),yaw,pitch,lens]},
  render(t=.5){tick(0);view.draw(t)},

  // Browser-local capture at deterministic times for the preview reel.
  capture(pose,t,velocity){
    const [x,y,z,a,b,f]=pose
    camera.position.set(x,y,z)
    camera.rotation.set(b,a,0,'YXZ')
    lens=f;frame();view.draw(t,velocity)
    return canvas.toDataURL('image/jpeg',.964).split(',')[1]
  },
  error:()=>view.renderer.getContext().getError(),
  scene:scene.children.map(m=>[m.name,m.geometry?.index?.count/3])
}
view.draw(.5)
if(!testing){
  requestAnimationFrame(animate)
  if(!mobile){
    const show=()=>{$('hint').style.opacity=1;setTimeout(()=>$('hint').style.opacity=0,3500)}
    canvas.addEventListener('pointermove',show,{once:true})
  }
}

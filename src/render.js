import * as T from 'three'
import {V,flares,shadows,rnd} from './geometry.js'
import pigment from './ink.glsl'
import roadway from './road.glsl'
import print from './print.glsl'

function paper(){
  const n=512, pixels=new Uint8Array(n*n*4)
  const seed=Float32Array.from({length:n*n},rnd)
  function sample(x,y,size){
    let u=Math.floor(x),v=Math.floor(y)
    const at=(a,b)=>seed[(a%size)+n*(b%size)]
    return T.MathUtils.lerp(T.MathUtils.lerp(at(u,v),at(u+1,v),x-u),T.MathUtils.lerp(at(u,v+1),at(u+1,v+1),x-u),y-v)
  }
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=x+y*n
    let sum=0
    for(let o=0;o<6;o++)sum+=sample(x/2**o,y/2**o,n/2**o)*[.13,.14,.15,.17,.2,.21][o]
    pixels[4*i]=Math.min(255,Math.max(0,128+(sum-.5)*425))
    pixels[4*i+1]=seed[i]*255
    pixels[4*i+3]=255
  }
  const t=new T.DataTexture(pixels,n,n)
  t.wrapS=t.wrapT=T.RepeatWrapping
  t.magFilter=T.LinearFilter
  t.minFilter=T.LinearMipmapLinearFilter
  t.generateMipmaps=true
  t.needsUpdate=true
  return t
}
function shadowMap(){
  const c=document.createElement('canvas')
  c.width=c.height=2048
  const ctx=c.getContext('2d')
  ctx.fillStyle='black'
  ctx.fillRect(0,0,c.width,c.height)
  ctx.translate(1024,1024)
  ctx.scale(25.6,-25.6)
  for(const {p,w,d,strength,angle} of shadows){
    ctx.save()
    ctx.translate(p.x,p.z)
    ctx.rotate(-angle)
    ctx.scale(w,d)
    const gr=ctx.createRadialGradient(0,0,0,0,0,1)
    gr.addColorStop(0,'white')
    gr.addColorStop(.54,'#ffffffa4')
    gr.addColorStop(1,'#ffffff00')
    ctx.globalAlpha=strength
    ctx.fillStyle=gr
    ctx.fillRect(-1,-1,2,2)
    ctx.restore()
  }
  return new T.CanvasTexture(c)
}
const vert=`
attribute vec2 traits;
attribute vec3 pigment;
varying vec3 p,N,base;
varying vec2 prop,st;
void main(){
  p=(modelMatrix*vec4(position,1.)).xyz;
  N=mat3(modelMatrix)*normal;
  base=pigment;prop=traits;st=uv;
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`
const quad=`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`
function atmosphere(scene,u){
  const geo=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1))
  geo.instanceCount=flares.length
  const attr=(name,n,func)=>geo.setAttribute(name,new T.InstancedBufferAttribute(new Float32Array(flares.flatMap(func)),n))
  attr('anchor',3,f=>f.p.toArray())
  attr('aspect',2,f=>[f.w,f.h])
  attr('intensity',3,f=>f.color.map(v=>v*f.strength))
  attr('mode',1,f=>[f.mode])
  const mist=new T.Mesh(geo,new T.ShaderMaterial({
    uniforms:u,transparent:true,depthWrite:false,blending:T.CustomBlending,
    blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,side:T.DoubleSide,forceSinglePass:true,
    vertexShader:`attribute vec3 anchor,intensity;
      attribute vec2 aspect;
      attribute float mode;
      varying vec2 q;
      varying vec3 colorV;
      varying float type;
      void main(){
        vec4 at=viewMatrix*vec4(anchor,1.);
        colorV=intensity*smoothstep(.03,.6,-at.z)*(1.-smoothstep(15.,52.,-at.z));
        type=mode;
        vec2 dir=position.xy*aspect;
        if(mode>1.5)dir.y+=dir.x*(mode-2.);
        at.xy+=dir;
        q=position.xy*2.;
        gl_Position=projectionMatrix*at;
      }`,
    fragmentShader:`varying vec2 q;
      varying float type;
      varying vec3 colorV;
      uniform float time;
      uniform sampler2D grain;
      void main(){
        float d=dot(q,q);
        float alpha=max(0.,exp(-d*5.)-.007);
        if(type<.5)alpha+=exp(-d*32.)*.62;
        else if(type<1.5)alpha*=.52+.98*texture2D(grain,q*.22+vec2(time*.019,time*-.013)).r;
        else alpha*=.72+smoothstep(-.85,.85,q.x)*.5;
        float density=type<1.5?.224:.84;
        float extinction=max(max(colorV.r,colorV.g),colorV.b)*alpha*density;
        gl_FragColor=vec4(colorV*alpha*(type<1.5?.56:.85),min(.88,extinction));
      }`
  }))
  mist.frustumCulled=false
  scene.add(mist)
  const rain=new T.BufferGeometry()
  const points=[],ids=[]
  for(let i=0;i<6300;i++){
    const x=rnd()*56-28,z=rnd()*46-27,y=rnd()*16
    const l=.025+rnd()**3*.28
    points.push(x,y,z,x+l*.16,y+l,z)
    ids.push(l,l)
  }
  rain.setAttribute('position',new T.Float32BufferAttribute(points,3))
  rain.setAttribute('span',new T.Float32BufferAttribute(ids,1))
  const lines=new T.LineSegments(rain,new T.ShaderMaterial({
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:u,
    vertexShader:`uniform float time;attribute float span;varying float opacity;
    void main(){
      vec3 at=position;
      float dy=time*(6.+span*9.);
      at.y=mod(position.y-dy,16.);
      at.x+=.16*(at.y-position.y);
      vec4 pt=viewMatrix*vec4(at,1.);
      opacity=step(.12,at.y)*smoothstep(0.,3.,-pt.z)*(1.-smoothstep(3.,18.,-pt.z))*(.08+span*.45);
      gl_Position=projectionMatrix*pt;
    }`,
    fragmentShader:`varying float opacity;
    void main(){gl_FragColor=vec4(.61,.69,.99,opacity);}`
  }))
  lines.frustumCulled=false
  scene.add(lines)
}
export function createView(canvas,atlas){
  const renderer=new T.WebGLRenderer({canvas,alpha:false,powerPreference:'high-performance',antialias:false})
  const scene=new T.Scene()
  scene.background=new T.Color().setRGB(.2,.12,.43)
  const camera=new T.PerspectiveCamera(51,1,.03,160)
  const reflection=camera.clone()
  const floating=renderer.extensions.has('EXT_color_buffer_float')
  const target=(depthBuffer=false)=>new T.WebGLRenderTarget(1,1,{type:floating?T.HalfFloatType:T.UnsignedByteType,depthBuffer})
  const wet=target(true),raw=target(true),near=target(),mid=target(),far=target()
  const uniforms={
    speed:{value:0},time:{value:0},resolution:{value:new T.Vector2()},mirrorTex:{value:null},shade:{value:null},
    atlas:{value:atlas},grain:{value:paper()},raw:{value:raw.texture},nearGlow:{value:near.texture},midGlow:{value:mid.texture},farGlow:{value:far.texture}
  }
  const material=new T.ShaderMaterial({uniforms,vertexShader:vert,fragmentShader:pigment,side:T.DoubleSide})
  const road=new T.Mesh(new T.PlaneGeometry(150,150),new T.ShaderMaterial({
    uniforms,fragmentShader:roadway,vertexShader:`varying vec3 p;void main(){
      p=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`
  }))
  road.rotation.x=-Math.PI/2
  scene.add(road)
  const screen=new T.Mesh(new T.PlaneGeometry(2,2))
  screen.frustumCulled=false
  const post=new T.ShaderMaterial({uniforms,vertexShader:quad,fragmentShader:print,depthTest:false,depthWrite:false})
  const down=new T.ShaderMaterial({uniforms:{src:{value:null},stepUV:{value:new T.Vector2()}},depthTest:false,depthWrite:false,vertexShader:quad,
    fragmentShader:`varying vec2 st;
    uniform sampler2D src;
    uniform vec2 stepUV;
    void main(){
      vec2 dx=vec2(stepUV.x,0.),dy=vec2(0.,stepUV.y);
      vec3 c=texture2D(src,st).rgb*4.;
      c+=2.*(texture2D(src,st+dx).rgb+texture2D(src,st-dx).rgb+texture2D(src,st+dy).rgb+texture2D(src,st-dy).rgb);
      c+=texture2D(src,st+dx+dy).rgb+texture2D(src,st-dx-dy).rgb+texture2D(src,st+dx-dy).rgb+texture2D(src,st-dx+dy).rgb;
      gl_FragColor=vec4(c/16.,1.);
    }`})
  function blur(from,to,spread){
    down.uniforms.src.value=from.texture
    down.uniforms.stepUV.value.set(spread/from.width,spread/from.height)
    screen.material=down
    renderer.setRenderTarget(to)
    renderer.render(screen,camera)
  }
  function resize(scale=1){
    const ratio=Math.min(2,devicePixelRatio,Math.sqrt(2900000/(innerWidth*innerHeight)))*scale
    const w=Math.floor(innerWidth*ratio),h=Math.floor(innerHeight*ratio)
    renderer.setSize(w,h,false)
    uniforms.resolution.value.set(w,h)
    raw.setSize(w,h)
    for(const [t,d] of [[wet,2],[near,2],[mid,6],[far,18]])t.setSize(Math.ceil(w/d),Math.ceil(h/d))
    camera.aspect=w/h
    camera.updateProjectionMatrix()
  }
  function draw(t,velocity=0){
    uniforms.speed.value=velocity
    uniforms.time.value=t
    reflection.copy(camera)
    reflection.position.y*=-1
    reflection.rotation.x*=-1
    road.visible=false
    renderer.setRenderTarget(wet)
    renderer.render(scene,reflection)
    road.visible=true
    uniforms.mirrorTex.value=wet.texture
    renderer.setRenderTarget(raw)
    renderer.render(scene,camera)
    blur(raw,near,1.25)
    blur(near,mid,2.14)
    blur(mid,far,2.3)
    screen.material=post
    renderer.setRenderTarget(null)
    renderer.render(screen,camera)
  }
  function finish(){
    atmosphere(scene,uniforms)
    uniforms.shade.value=shadowMap()
    resize()
  }
  return {renderer,scene,camera,material,resize,draw,finish}
}

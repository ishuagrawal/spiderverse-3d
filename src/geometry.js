// All coordinates are in metres. Bake rigid geometry into indexed district chunks.
import * as T from 'three'
export const PI=Math.PI, TAU=PI*2, V=(...p)=>new T.Vector3(...p)
let seed=9123
export const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296)
export const pick=a=>a[Math.floor(rnd()*a.length)]
export const rand=(lo,hi)=>lo+(hi-lo)*rnd()
export const ink=0x0b0820, steel=0x474872, glow=(c,power=1)=>[c,power]
export const rgb=c=>[(c>>16)/255,((c>>8)&255)/255,(c&255)/255]
export const blockers=[], flares=[], shadows=[]
let pos=[], normal=[], tint=[], aux=[], uv=[], idx=[]
let matrix=new T.Matrix4(), m3=new T.Matrix3()
const a=V(), b=V()
export function local(x,y,z,angle,run,scale=1,rx=0,rz=0) {
  const old=matrix
  matrix=matrix.clone().multiply(new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,angle,rz,'YXZ')),V(scale,scale,scale)))
  m3.getNormalMatrix(matrix)
  run()
  matrix=old
  m3.getNormalMatrix(matrix)
}
export const point=(x,y,z)=>V(x,y,z).applyMatrix4(matrix)
const heading=()=>Math.atan2(matrix.elements[8],matrix.elements[10])
export function block(x,z,w,d,top=100,base=-2) {
  const p=point(x,0,z), angle=heading(), s=matrix.getMaxScaleOnAxis()
  blockers.push({x:p.x,z:p.z,w:w*s/2,d:d*s/2,c:Math.cos(angle),s:Math.sin(angle),top,base})
}
export function flare(x,y,z,w,h,color,strength=1,mode=0) {
  const s=matrix.getMaxScaleOnAxis()
  flares.push({p:point(x,y,z),w:w*s,h:h*s,color:rgb(color),strength,mode})
}
export function shadow(x,z,w,d,strength=.8,angle=0) {
  shadows.push({p:point(x,0,z),w,d,strength,angle:angle+heading()})
}
export function flush(scene,material,name){
  if (!idx.length) return
  const g=new T.BufferGeometry()
  for(const [key,data,n] of [['position',pos,3],['normal',normal,3],['pigment',tint,3],['traits',aux,2],['uv',uv,2]]) g.setAttribute(key,new T.Float32BufferAttribute(data,n))
  g.setIndex(idx)
  const mesh=new T.Mesh(g,material)
  mesh.name=name
  scene.add(mesh)
  pos=[];normal=[];tint=[];aux=[];uv=[];idx=[]
  return mesh
}
function paint(c) {
  const val=Array.isArray(c)?c[0]:c
  return [...rgb(val), Array.isArray(c)?c[1]:0,Array.isArray(c)?(c[2]||0):0]
}
function vert(p,n,c,u=0,v=0){
  a.copy(p).applyMatrix4(matrix)
  b.copy(n).applyMatrix3(m3).normalize()
  pos.push(a.x,a.y,a.z)
  normal.push(b.x,b.y,b.z)
  tint.push(c[0],c[1],c[2])
  aux.push(c[3],c[4])
  uv.push(u,v)
}
export function face(points,c,rect=[0,0,1,1]){
  const pts=points.map(p=>p.isVector3?p:V(...p)), k=pos.length/3, col=paint(c)
  const n=V().subVectors(pts[1],pts[0]).cross(V().subVectors(pts[2],pts[0])).normalize()
  const [x,y,w,h]=rect
  pts.forEach((p,i)=>vert(p,n,col,x+(i===1||i===2?w:0),y+(i>1?h:0)))
  for(let i=2;i<pts.length;i++)idx.push(k,k+i-1,k+i)
}
export function sign(x,y,z,w,h,rect,power=1,kind=1,color=0xffffff) {
  face([[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]],[color,power,kind],rect)
}
const cube=new T.BoxGeometry(), primitives=new Map()
function stamp(geom,x,y,z,w,h,d,c,rotation){
  const {position:P,normal:N}=geom.attributes, count=P.count, k=pos.length/3, col=paint(c)
  const p=V(),n=V(),s=V(w,h,d),off=V(x,y,z)
  for(let i=0;i<count;i++){
    p.fromBufferAttribute(P,i).multiply(s)
    n.fromBufferAttribute(N,i).divide(s)
    if(rotation){p.applyQuaternion(rotation);n.applyQuaternion(rotation)}
    vert(p.add(off),n,col)
  }
  for(const i of geom.index.array)idx.push(k+i)
}
export function box(x,y,z,w,h,d,c,rz=0,ry=0,rx=0){
  stamp(cube,x,y,z,w,h,d,c,rz||ry||rx?new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')):null)
}
export function oval(x,y,z,w,h,d,c,rz=0,ry=0,rx=0,seg=14) {
  if(!primitives.has(seg))primitives.set(seg,new T.SphereGeometry(1,seg,Math.ceil(seg*.68)))
  stamp(primitives.get(seg),x,y,z,w,h,d,c,rz||ry||rx?new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')):null)
}
const up=V(0,1,0)
export function bar(p,q,r,c,t=r,sides=8,square=false) {
  const u=V(...p),v=V(...q),dir=v.clone().sub(u), l=dir.length()
  if(l<.00001)return
  const key=sides+'-'+(t/r).toFixed(3)
  if(!square&&!primitives.has(key))primitives.set(key,new T.CylinderGeometry(t/r,1,1,sides))
  const center=u.lerp(v,.5)
  stamp(square?cube:primitives.get(key),center.x,center.y,center.z,r,l,r,c,new T.Quaternion().setFromUnitVectors(up,dir.normalize()))
}
export const beam=(p,q,w,c)=>bar(p,q,w,c,w,4,true)
export function line(path,r,c,sides=6) {
  for(let i=1;i<path.length;i++)bar(path[i-1],path[i],r,c,r,sides)
}
export function curve(path,r,c,n=16,sides=6){
  const path3=new T.CatmullRomCurve3(path.map(p=>V(...p)))
  const g=new T.TubeGeometry(path3,n,r,sides,false)
  stamp(g,0,0,0,1,1,1,c)
}
export function ring(x,y,z,r,t,c,rx=0,ry=0,arc=TAU,rz=0,n=40) {
  const g=new T.TorusGeometry(r,t,8,n,arc)
  stamp(g,x,y,z,1,1,1,c,new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')))
}
// Rounded cross sections along the x axis, used for custom fairings and bodywork.
export function shell(sections,c,sides=14,exponent=.74){
  const power=v=>Math.sign(v)*Math.abs(v)**exponent
  const rings=sections.map(([x,y,h,d,z=0])=>Array.from({length:sides},(_,i)=>[x,y+h*power(Math.cos(i*TAU/sides)),z+d*power(Math.sin(i*TAU/sides))]))
  for(let i=1;i<rings.length;i++)for(let j=0;j<sides;j++){
    let k=(j+1)%sides
    face([rings[i-1][j],rings[i-1][k],rings[i][k],rings[i][j]],c)
  }
  face(rings[0].reverse(),c)
  face(rings.at(-1),c)
}

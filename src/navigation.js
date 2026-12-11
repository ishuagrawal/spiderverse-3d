import {blockers,block,local} from './geometry.js'

// Collision volumes also have lower bounds for bridges, overhead signs and tracks.
export function elevatedBounds(){
  for(const s of [-1,1]){
    const start=s<0?-9.46:-16.21,base=s<0?3.44:4.3
    block(s<0?-6.55:7.89,(start+18)/2,3.52,18-start,base+1.93,base)
  }
  block(7.87,4.015,3.06,15.78,8.71,5.5)
  block(-6.52,-7.831,3.23,1.36,8.7,4.5)
  block(-3.87,4.5,2.3,27,7.82,6.6)
  block(-4.956,-7.63,1.032,2.12,7.29,4.27)
  block(.41,-8.94,11.9,2.01,9.73,6.93)
  block(.5,-3.6,11.29,.135,7.09,6.91)
  for(const z of [-8.96,5.7,14.7,-25.9]){
    block(.5,z,11.71,.987,7.72,6.86)
    for(const [x,w,low] of [[-4.47,.67,2.41],[-4.04,.51,3.47],[-3.11,1.39,4.54],[-1.17,2.59,5.38],[.993,1.85,5.51],[2.56,1.38,4.81],[3.87,1.31,4.13],[5.23,1.4,3.74]]){
      block(x,z,w,.821,7.16,low)
    }
  }
  local(-3.99,0,-21,-Math.atan2(10,11.65),()=>block(0,.85,16.81,1.75,6.27,2.87))
  block(-1.42,14.05,49,1.91,12.5,2.33)
  block(23.93,-3,2.3,40,12.5,2.56)
  block(-23.93,-3,2.3,43,12.5,2.56)
  block(13,-15.6,22.3,2.42,12.5,2.42)
  block(-17.3,-26.06,15.6,2.62,12.5,2.38)
}

export function resolveMotion(pos,oldY,flying){
  const r=.242, clearance=flying?.182:1.428
  const wall=1e-5
  for(let pass=0;pass<4;pass++){
    let hit=false
    for(const b of blockers){
      const low=b.base-.19,high=b.top+clearance
      if(pos.y>=high||pos.y<=low)continue
      const x=pos.x-b.x,z=pos.z-b.z
      const X=x*b.c-z*b.s,Z=x*b.s+z*b.c
      const dx=b.w+r-Math.abs(X),dz=b.d+r-Math.abs(Z)
      if(dx<wall||dz<wall)continue
      hit=true
      if(oldY<=low)pos.y=low
      else if(oldY>=high)pos.y=high
      else{
        const ax=dx<dz?Math.sign(X||1)*dx:0,az=dx>=dz?Math.sign(Z||1)*dz:0
        pos.x+=ax*b.c+az*b.s
        pos.z+=az*b.c-ax*b.s
      }
    }
    pos.x=Math.max(-24.14,Math.min(pos.x,24.14))
    pos.z=Math.max(-26.29,Math.min(pos.z,pos.x>-5.6&&pos.x<6.8?13.64:14.36))
    if(!hit)break
  }
}

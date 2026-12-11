import {PI,TAU,rand,rnd,pick,ink,steel,glow,local,block,flare,shadow,face,sign,box,oval,bar,beam,line,curve,ring} from './geometry.js'
import {art} from './graphics.js'

const ice=0x76faff,mag=0xfe397a,hot=0xff3445,lemon=0xffc276,iris=0x9761ff,frost=0xffedff
const girder=0x252444,edge=0x575480
const colors=[ice,mag,lemon,hot,iris,ice]
function pillar(x,z,h,i){
  local(x,0,z,0,()=>{
    const side=x<0?1:-1
    box(0,h/2,0,.49,h,.63,girder)
    block(0,0,.83,1,h)
    shadow(0,0,1.43,1.47)
    for(const s of [-1,1]){
      box(0,h/2,s*.36,.71,h,.1,edge)
      box(s*.25,h/2,.41,.06,h,.07,girder)
      box(s*.28,h/2,-.4,.052,h,.06,girder)
      for(let y=.63;y<h-.4;y+=.52)
        bar([s*.24,y,.425],[s*.24,y,.48],.033,steel,.03,6)
    }
    for(const [y,w,H] of [[.21,.85,.42],[.46,.91,.06],[.58,.75,.16],[h-.42,.91,.13],[h-.14,1.05,.29]])
      box(0,y,0,w,H,w+.13,y<.6?0x475170:girder)
    for(let j=0;j<3;j++)bar([-.39*side,.4,j*.125-.2],[-.39*side,h,j*.125-.2],.047,steel)
    sign(0,1.22,.434,.36,.72,art['print'+i],.49)
    box(0,2.4,.424,.43,.092,.03,glow(side===1?ice:mag,.91))
    for(let j=0;j<3;j++)box(side*.38,.78+j*.105,.13,.032,.049,.36,glow(lemon,.66))
  })
}
function arch(z,i){
  pillar(-4.92,z,7.04,i)
  pillar(6.04,z,7.04,i+2)
  local(0,0,z,0,()=>{
    const path=[[-4.92,.52],[-4.81,1.56],[-4.54,2.89],[-4.08,4.13],[-3.34,5.12],[-2.32,5.85],[-1.36,6.22],[-.28,6.35],[.94,6.21],[2.26,5.66],[3.56,4.82],[4.9,4.14],[6.04,3.93]]
    for(const s of [-1,1]){
      curve(path.map(([x,y])=>[x,y,s*.28]),.072,edge,48)
      curve(path.map(([x,y])=>[x,y+.24,s*.27]),.072,0x373465,48)
      curve(path.map(([x,y])=>[x,y-.064,s*.33]),.018,glow(i%2?0x766cdf:0x539aca,.64),48)
    }
    curve(path.map(([x,y])=>[x,y+.14,0]),.32,0x28204d,52,10)
    for(let k=1;k<path.length;k++){
      const [x,y]=path[k]
      bar([x,y,.38],[x,y,-.38],.036,0x777cab)
      if(k%2&&y<5.8)beam([x,y+.18,0],[x+(x<0?-.76:.76),6.95,0],.096,girder)
    }
    for(let j=0;j<3;j++){
      box(.55,7.12+j*.23,0,11.5,.24,[.94,.56,.79][j],j===0?0x36305f:girder)
      box(.55,7.05+j*.24,.46,11.55,.04,.06,edge)
    }
    for(let x=-4.5;x<5.9;x+=.79) {
      box(x,7.43,.36,.086,.53,.21,steel)
      if(x>2||x<-2)beam([x,7.2,.21],[x+.59,7.68,.21],.07,edge)
    }
    for(const x of i===0?[]:[-3.62,3.94]){
      box(x,6.88,.1,1.33,.15,.38,ink)
      box(x,6.79,.12,1.17,.036,.3,glow(x<0?ice:mag,1.28))
      flare(x,6.68,.12,3.7,1.93,x<0?0x2777ff:mag,.3)
    }
    if(i===0){
      flare(-3.45,5.04,.53,4.2,4.6,0x103efe,.446,1)
      flare(-4.21,4.36,.66,3.35,4.5,0x003bff,.249,1)
      flare(3.41,4.42,.71,4.07,4.27,0x9b51da,.27,1)
      flare(4.58,2.74,.84,4.52,5.12,0x5acadf,.36,1)
      flare(3.82,3.02,.29,1.09,1.83,0x75efff,.71)
      flare(3.74,3.46,.13,.78,1.56,0x73f3f7,.71)
      flare(-1.34,4.73,-.93,4.26,3.43,0xff2634,.29,1)
      flare(-4.62,1.1,.76,4.5,5,0x0ababf,.174,1)
      flare(5.4,4,.3,6,3.7,0xd236af,.37,1)
    }
  })
}
export function rail(){
  for(const [i,z] of [-8.96,5.7,14.7,-25.9].entries())arch(z,i)
  for(const s of [-1,1]){
    const x=s<0?-6.55:7.89, start=s<0?-9.46:-16.21, length=18-start, mid=18-length/2
    const c=s<0?0x1f4952:0x491c49
    local(x,s<0?-.86:0,0,0,()=>{
      box(0,5.14,mid,3.14,.33,length,c)
      for(let j=-2;j<=2;j++) {
        box(j*.765,4.88,mid,.077,.45,length,c)
        box(j*.765,4.68,mid,.22,.061,length,steel)
        bar([j*.742,4.59,start],[j*.742,4.59,19],.051,0x353e5a)
      }
      for(let z=start;z<18;z+=1.38){
        box(0,4.58,z,3.28,.126,.16,edge)
        box(0,5.34,z,3.67,.14,.27,ink)
        for(const j of [-1,1]){
          box(j*1.62,5.63,z,.068,1.08,.068,steel)
          box(j*1.62,5.18,z,.12,.62,.12,edge)
          bar([j*1.59,4.71,z],[j*1.59,5.29,z+.45],.043,girder)
        }
      }
      for(const z of [-7,1,10,16]){
        box(0,4.48,z,2.27,.052,.095,glow(s<0?ice:mag,1.04))
        flare(0,4.26,z,5,2,s<0?0x34ffee:mag,.235)
      }
      for(const j of [-1,1]){
        box(j*.89,5.51,mid,.11,.21,length,steel)
        box(j*1.64,6.13,mid,.094,.087,length,steel)
        box(j*1.64,5.78,mid,.063,.042,length,edge)
        bar([j*1.21,4.41,start],[j*1.21,4.41,19],.108,girder)
        for(let k=0;k<4;k++)bar([j*1.52,k*.095+4.75,start],[j*1.52,k*.095+4.75,19],.035,c)
      }
    })
    for(const z of [-8.96,5.7,14.7]){
      box(x,.23,z,.95,.46,.95,steel)
      box(x,2.39,z,.61,4.33,.62,girder)
      block(x,z,.89,.88,5.6)
      shadow(x,z,1.65,1.57)
      for(const j of [-1,1])beam([x,3.13,z],[x+j*1.36,4.58,z],.23,c)
    }
  }
  box(.41,8.42,-8.94,11.9,2.4,1.73,0x15152e)
  for(let i=0;i<4;i++){
    curve([[-5.23,4.2,-8.66+i*.31],[-4.62,5.646,-8.121+i*.31],[-3.35,6.561,-7.43+i*.31],[-.339,7.618,-7.41],[3.92,8.29,-8.831]],.113+i*.027,0x100f29,24)
    bar([-6.733,3.424,-8.665+i*.37],[-4.981,3.427,-8.665+i*.37],.042,glow(0x0aad71,.453))
    bar([-6.131,4.166,-6.032-i*.79],[-6.131,3.527,-6.812-i*.79],.069,girder)
  }
  for(let i=0;i<7;i++)bar([4.67,4.37+.31*i,-11.859],[8.24,4.51+.32*i,-10.677],.02,glow(0xff005e,.7))
  bar([-5.1,7.,-3.6],[6.1,7.,-3.6],.064,0x12102a)
  for(let j=0;j<2;j++){
    const s=j?-1:1
    for(let k=0;k<4;k++)box(.41,7.431+k*.607,-8.94+.891*s,12.18,.091,.137,girder)
    for(let k=-5;k<7;k++){
      const x=k-.083
      box(x,8.561,-8.94+.91*s,.123,2.371,.083,girder)
      for(let n=0;n<3;n++)box(x+.5,7.721+n*.605,-8.94+.89*s,.962,.551,.097,0x181931)
    }
    box(.477,8.33,-8.94+1.016*s,4.23,.87,.047,ink)
    local(.477,8.33,-8.94+1.047*s,j?PI:0,()=>sign(0,0,0,4.07,.669,art[13],.795))
  }
  box(-6.52,6.64,-7.831,3.23,4.114,1.36,0x101329)
  for(let n=0;n<6;n++)bar([-5.11+n*.21,4.23,-8.58],[-5.11+n*.21,7.286,-8.58],.072,girder)
  box(-6.531,4.32,-9.34,3.98,.491,.28,girder)
  box(7.86,5.15,-16.12,3.86,.693,.28,girder)
  for(let i=0;i<6;i++) {
    const r=[.25,.078,.15,.041,.073,.20][i],x=-4.79+i*.36
    bar([x,6.85+i*.13,-9.24],[x,6.85+i*.13,16],r,i%2?0x344168:0x222143,r,14)
    for(let z=-9;z<17;z+=2.83)ring(x,6.85+i*.13,z,r+.015,.021,edge,0,0,TAU,0,14)
  }
}
export function theatre(){
  const angle=-Math.atan2(10,11.65)
  local(-3.99,0,-21,angle,()=>{
    box(0,12.67,-3.35,15.8,25.34,6.45,0x742b58)
    block(0,-4,16.35,8.65)
    shadow(0,0,10,2)
    for(let y=10.6;y<22;y+=5){
      sign(0,y+2.5,-.09,15.7,5,art.wall2,.39)
      box(0,y,-.11,16.11,.16,.36,steel)
    }
    for(let i=0;i<8;i++){
      const x=(i-3.5)*1.91
      box(x,1.7,-.075,1.85,3.4,.18,0x28274b)
      sign(x,1.75,.024,1.78,3.12,art['wall'+(4+i%4)],.477)
      box(x-.93,1.68,.06,.12,3.36,.17,edge)
      box(x,1,.1,1.77,.057,.086,steel)
      box(x,3.15,.14,1.78,.054,.1,glow(lemon,.934))
    }
    box(0,3.46,.64,16.06,.39,1.57,0x8d3257)
    for(let j=0;j<4;j++)box(0,3.31+j*.114,1.43,16.03,.052,.042,glow(j===2?hot:lemon,.719))
    box(0,7.04,.036,15.75,6.08,.31,0x11244f)
    sign(0,7.10,.211,15.38,5.71,art.marquee,1.027,2)
    for(const s of [-1,1]){
      box(s*7.78,7.11,.11,.12,6.16,.21,girder)
      box(0,7.1+s*3,.202,15.68,.095,.093,steel)
      for(let j=0;j<12;j++){
        const x=s*(7.78+j*.094)
        box(x,6.5,-.56,.097,7.18,1.39,j%2?0x6b2756:0x231537)
        curve([[x,2.951,.166],[x+.09,3.98,.166],[x,4.75,.166],[x-.03,7.82,.166],[x,10.01,.166]],.021,glow(j%4?0xffcca1:mint,.84),20,5)
      }
    }
    // The glass doors sit under a backlit row of show cards.
    for(let j=-3;j<=3;j++){
      const x=j*1.908
      box(x,1.34,.169,.087,2.674,.184,0x444166)
      for(let s of [-1,1]){
        box(x+s*.184,1.25,.19,.044,.612,.09,steel)
        box(x+s*.184,1.25,.26,.04,.596,.03,0xb6999d)
      }
      if(j%2===0){
        box(x,1.746,.247,1.02,2.469,.203,girder)
        sign(x,1.749,.357,.967,2.175,art['print'+(j+3)],.584)
        box(x,2.884,.384,.989,.032,.124,glow(0xffb778,.934))
      }
    }
    for(let i=0;i<3;i++){
      const z=1.53+i*.084
      ring(5.483,4.38,z,1.62+.08*i,.017,glow(i===1?hot:lemon,.971))
      bar([4.66+i*.63,3.4,z],[5.82+i*.63,5.35,z],.042,glow(0xffc69a,.942))
    }
    flare(0,7.42,.7,22,10,0x63e5fc,.12,1)
    flare(4,4.27,2.02,11.5,5.048,0xffdf94,.683)
    flare(5.626,4.451,2.22,5.781,4.823,0xffedc7,.63)
    flare(-2,3.49,2.15,15,4,0xff9627,.27)
    flare(-5,1.01,2.85,14,6,0xff64ad,.16,1)
  })
  flare(-1.56,1.85,-13.53,18,5.7,0xfca8ff,.18,1)
  flare(2.96,2.85,-12,9.41,10,0xfd32a2,.22,1)
  flare(-.53,1.18,-10.68,7.54,2.46,0x80d9f3,.298,1)
  flare(-3.16,1.11,-13,8.699,2.825,0x6dbefe,.17,1)
  flare(-4.417,.546,-11.2,6.117,1.494,0x426cfc,.312,1)
  flare(-3.32,1.07,-12.37,5.207,2.065,0x2aabff,.29,1)
  flare(-3.925,2.93,-10.268,2.857,3.04,0x1bfdff,.393,1)
  flare(-.842,2.711,-14.1,5.44,3.36,0xff986d,.51,1)
  flare(-5.62,2.1,-12,4.3,8.2,0xff56ae,.37,1)
}
const mint=0x55fff9
function escapeStairs(w,h) {
  const x=-w*.21
  for(let y=5.1;y<h;y+=3.47){
    box(x,y,.87,3.69,.112,1.27,girder)
    for(const d of [.53,.97])box(x,y+d,1.48,3.67,.06,.061,edge)
    for(let j=0;j<13;j++)box(x-1.8+j*.30,y+.5,1.46,.049,1,.048,steel)
    for(const s of [-1,1]){
      beam([x+s*1.59,y-1.14,.22],[x+s*1.59,y,1.29],.106,girder)
      beam([x-1.41,y+.06,.89+s*.31],[x+1.41,y+3.46,.89+s*.31],.081,edge)
    }
    for(let j=0;j<11;j++)box(x-1.41+j*.262,y+.3*j,.89,.23,.05,.71,steel)
  }
}
function storefront(w,h,id){
  const color=colors[id%6],alt=colors[(id+2)%6],kind=id%4
  box(0,h*.5,-3.94,w,h,8,pick([0x522849,0x213458,0x393762,0x231834]))
  block(0,-4,w,8.5)
  shadow(0,0,w*.78,2.4)
  for(let i=0;i<3;i++){
    const x=(i-1)*w/3
    sign(x,1.53,.071,w/3-.12,2.91,art['wall'+(4+(id+i)%4)],.56+.25*rnd())
    box(x-w/6,1.61,.157,.15,3.24,.23,edge)
    box(x,2.9,.18,w/3-.23,.07,.18,glow(color,1.27))
    box(x,.21,.17,w/3-.07,.42,.27,ink)
    box(x,1.06,.12,w/3-.08,.047,.118,steel)
    box(x,.4,.18,w/3-.14,.076,.18,steel)
  }
  box(0,1.43,.2,1.56,2.86,.14,ink)
  sign(0,1.53,.281,1.35,2.56,art.wall7,.48)
  for(const s of [-1,1]){
    box(s*.34,.97,.31,.64,.064,.095,edge)
    bar([s*.18,.84,.4],[s*.18,1.32,.4],.026,0xc6a278)
  }
  box(0,3.52,.23,w-.17,.99,.34,ink)
  sign(0,3.52,.408,w-.23,.91,art[id%16],1.34)
  for(let j=0;j<2;j++)box(0,3.04+.95*j,.42,w-.17,.05,.05,glow(color,1.14))
  if(id%3===1){
    for(let j=0;j<18;j++){
      const x=-w*.5+w/18*(j+.5)
      box(x,2.93,.79,w/18,.075,1.38,j%2?0x952647:0xf5b88b,0,0,.28)
      box(x,2.68,1.45,w/18,.2,.045,j%2?0x942649:0xf4a98a)
    }
  }
  flare(0,3.37,.98,w*1.58,3.65,color,.26,1)
  flare(1,1.12,.77,6.21,4.61,alt,.145,1)
  for(let y=4.1;y<h;y+=9.8){
    sign(0,y+4.9,.074,w-.07,9.8,art['wall'+kind],.44+rnd()*.39)
    for(let j=0;j<4;j++)box(0,y+j*2.45,.11,w,.132,.21,girder)
    for(const s of [-1,1])box(s*(w/2-.14),y+4.9,.169,.27,9.8,.28,girder)
    if(y<13)for(let j=0;j<5;j++){
      const x=(Math.floor(rnd()*4)-1.5)*w*.25,py=y+.47+Math.floor(rnd()*4)*2.45
      box(x,py,.29,1.06,.47,.43,steel)
      for(let k=0;k<5;k++)box(x,py-.135+.065*k,.516,.83,.024,.02,ink)
    }
  }
  if(id%3===0)escapeStairs(w,Math.min(18,h-3))
  if(id%3!==2) {
    const x=w*.33
    box(x,6.26,.46,2.55,4.68,.48,ink)
    sign(x,6.26,.714,2.29,4.45,art['print'+(id%8)],id===9?.48:1.02,2)
    flare(x,6.2,.87,4.95,7.2,alt,.24)
  }
  if(id%2===1){
    local(-w*.44,6.8,1.25,PI/2,()=>{
      box(0,0,0,1.93,4.68,.28,ink)
      for(const s of [-1,1])local(0,0,.145*s,s===1?0:PI,()=>sign(0,0,.015,1.81,4.46,art['print'+((id+1)%8)],1.177))
      box(.98,0,0,.063,4.67,.3,glow(color,1.36))
      flare(1.33,0,0,4.6,7,color,.22)
    })
  }
  for(let j=0;j<4;j++){
    const x=w*(.431+.022*j)
    bar([x,0,.26],[x,h,.26],.05,j%2?edge:ink)
  }
  for(let j=0;j<2;j++)box(-w*.41,1.24+.72*j,.38,.55,.62,.26,girder)
  sign(-w*.41,1.21,.525,.35,.51,art['print'+(id+3)%8],.64)
}
function cityBlock(x,z,angle,width,n,start){
  for(let j=0;j<n;j++){
    local(x,0,z,angle,()=>local(width*((j+.5)/n-.5),0,0,0,()=>storefront(width/n,pick([13.9,23.7,33.5]),j+start)))
  }
}
export function blocks(flush){
  cityBlock(0,15.2,PI,50,6,2)
  flush('South / record row')
  for(const side of [-1,1]){
    cityBlock(side*24.85,-17.9,-side*PI/2,19.8,2,side===1?8:4)
    cityBlock(side*24.85,8.8,-side*PI/2,13.9,2,side===1?14:11)
    flush('Cross street '+side)
  }
  cityBlock(-17.4,-26.92,0,15.1,2,8)
  cityBlock(13.72,-16.48,0,22.95,3,5)
  // The back of the north block continues to the map boundary.
  block(10.92,-25.277,29.74,4.66)
  box(2.1,9.8,-18.32,1.62,19.6,2.89,0x341941)
  block(2.1,-18.32,1.62,2.89)
  flush('North / market street')
  for(const s of [-1,1])local(s*25,0,-3,(-s)*PI/2,()=>{
    for(let j=0;j<4;j++){
      const z=-j*5.8
      box(0,5.69,z,11.4,1.39,1.12,girder)
      box(0,4.95,z,7.81,.08,.14,glow(s>0?mag:ice,1.22))
      for(const side of [-1,1])box(side*5.19,2.66,z,.61,5.3,1.24,steel)
      flare(0,4.66,z,9,4,s>0?mag:ice,.46)
    }
    box(0,11.2,-1,11,10,2.54,0x392857)
    sign(0,10,.29,10,8,art.wall3,.84)
    sign(0,5.87,.57,7.7,.9,art[s>0?0:13],1.32)
    for(let j=-2;j<=2;j++){
      const x=j*1.95
      box(x,.38,0,1.83,.76,.57,steel)
      box(x,.79,0,1.84,.052,.59,glow(lemon,.81))
      for(let k=-3;k<=3;k++)box(x+.24*k,.44,.297,.13,.49,.01,k%2?ink:glow(lemon,.85),-.21)
    }
    block(0,0,10,.6,1)
    box(0,7,-26,13,14,1,0xce83cb)
    flare(0,1.73,-17,21,12,s>0?hot:ice,.87)
  })
  // Skyline seen through the station roof and down the two viaducts.
  for(let j=0;j<52;j++){
    const a=TAU*j/52
    local(45*Math.sin(a),0,45*Math.cos(a)-3,a+PI,()=>{
      const h=rand(24,71),w=rand(6,12)
      box(0,h/2,0,w,h,8,0x141034)
      for(let k=0;k<4;k++)sign(0,h*(k+.5)/4,4.021,w-.31,h/4-.18,art['wall'+(j%4)],.78)
      box(0,h+.6,0,w*.61,1.2,5,girder)
      bar([0,h,0],[0,h+5,0],.065,steel)
      flare(0,h+5,0,1.55,1.55,hot,1)
    })
  }
  for(let i=0;i<15;i++){
    const y=rand(8,17),z=rand(-17,13)
    curve([[-24,y+2,z],[-9,y,z-1],[6,y+.36,z+1],[24,y+1.7,z+3]],.019,ink,24,4)
  }
  flush('Junction throat and skyline')
}

// Elevated station, signed façades and food carts around the edges of the intersection.
import {PI,TAU,ink,glow,steel,box,face,flare,local,block,bar,ring,sign,shadow,oval,rand,pick} from './geometry.js'
import {art} from './graphics.js'
const ice=0x60fff2,pink=0xfe337f,honey=0xffb735,red=0xf92142,coal=0x141333,pearl=0xffebce
function canopyCart(x,z,a,c){
  local(x,0,z,a,()=>{
    block(0,0,1.77,.96,2.66)
    shadow(0,0,1.25,.88)
    for(let s of [-1,1]){
      for(let n of [-1,1]){
        bar([n*.603,.184,s*.338],[n*.603,.184,s*.412],.174,ink,.174,12)
        ring(n*.603,.184,s*.414,.113,.024,steel,0,0,TAU,0,14)
      }
      box(s*.749,1.321,0,.038,1.696,.051,steel)
      local(0,0,0,s<0?PI:0,()=>{
        sign(0,.591,.468,1.48,.262,art[15],1.06)
        sign(0,1.339,.451,1.61,.467,art.wall4,.58)
        box(0,1.616,.476,1.68,.049,.039,glow(c,1.41))
      })
    }
    box(0,.65,0,1.712,.854,.916,coal)
    box(0,1.089,0,1.819,.063,.962,steel)
    box(0,1.348,0,1.62,.477,.893,ink)
    bar([0,1.36,0],[0,2.662,0],.032,steel)
    for(let i=0;i<12;i++){
      let p=t=>[Math.cos(t*TAU/12)*1.467,2.166,Math.sin(t*TAU/12)*1.12]
      const a=p(i),b=p(i+1),h=i%2?c:0x2b2e5c
      face([[0,2.604,0],a,b],h)
      face([a,[a[0],2.034,a[2]],[b[0],2.034,b[2]],b],h)
      bar(a,b,.012,glow(ice,.95))
      oval(a[0]*.914,2.058,a[2]*.914,.041,.069,.041,glow(pearl,1.4),0,0,0,6)
    }
    for(let i=0;i<8;i++){
      const x=-.686+i*.197
      bar([x,1.594,0],[x,rand(1.696,1.846),0],.065,pick([honey,red,c,pearl]),.039)
    }
    flare(0,1.526,.312,3.82,2.91,c,.39,1)
  })
}
function panels(x,y,z,ang,w,h,id){
  local(x,y,z,ang,()=>{
    const color=[ice,pink,honey,red][id%4]
    box(0,0,-.25,w+.43,h+.48,.52,ink)
    sign(0,0,.021,w,h,art['print'+id],1.033,2)
    for(const s of [-1,1]){
      box(w*.531*s,0,.095,.064,h+.63,.056,glow(color,1.152))
      box(0,h*.515*s,.09,w+.434,.079,.063,steel)
      for(let k=0;k<4;k++)box(.509*w*s,-h*.456+k*.302*h,-.516,.11,.16,1.24,steel)
    }
    for(let k=0;k<8;k++)box(-w*.442+k*.126*w,h*.529,.097,w*.083,.071,.13,glow(color,.94))
    flare(0,.25,.62,w*1.684,h*1.691,color,.234,1)
  })
}
function ribbon(x,y,z,ang,w,height,id){
  local(x,y,z,ang,()=>{
    const c=id%2?pink:ice
    box(0,0,0,w+.24,height+.34,.59,coal)
    sign(0,0,.311,w,height,art[id],1.24,2)
    for(let j=0;j<4;j++)box(0,(-.657-j*.083)*height,.172,w+.13,.046,.212,glow(c,.881))
    for(let j=0;j<7;j++)box(-.46*w+j*.153*w,height*.61,-.38,.091,.131,.983,steel)
    flare(0,0,.417,w*1.5,height*2.91,c,.32,1)
  })
}
export function details(){
  flare(-22.08,3.17,-3.174,12.84,8.291,0xff6608,.95,1)
  flare(-23.152,2.53,-2.942,9.64,6.78,0xffbe56,.81,1)
  flare(-22.792,2.542,-3.27,6.7,.157,0xffe799,.786,2.014)
  flare(-19.436,.79,-3.126,3.7,.221,0xffab40,.326,2.048)
  canopyCart(-8.413,-10.985,-.25,0x079fa5)
  canopyCart(12.518,-13.822,.46,0xa32b5c)
  canopyCart(8.229,11.239,-2.674,0x107284)
  for(const a of [
    [-19.8,10.64,14.031,PI,4.97,9.84,0],[-3.82,13.62,14.241,PI,5.24,8.8,4],
    [12.251,12.1,14.06,PI,5.49,9.12,2],[20.593,11.54,14.241,PI,5.41,9.11,1],
    [23.916,12.512,7.98,-PI/2,4.19,7.82,7],[23.918,11.641,-13.424,-PI/2,5.122,9.214,3],
    [-23.82,12.821,-11.99,PI/2,6.146,10.91,1],[-23.831,12.83,10.98,PI/2,5.29,9.21,0],
    [-18.172,11.287,-26.15,0,4.74,8.98,5],[18.8,12.61,-15.56,0,4.289,8.15,4]
  ])panels(...a)
  ribbon(4.661,8.149,14.143,PI,9.61,1.639,6)
  ribbon(-12.13,10.211,14.21,PI,8.01,1.52,12)
  ribbon(23.812,9.039,-3.34,-PI/2,8.422,1.81,2)
  ribbon(-23.874,8.978,-2.95,PI/2,8.28,1.62,11)
  for(const s of [-1,1]){
    const x=s*24.04
    local(x,0,-3,(-s)*PI/2,()=>{
      for(let j=0;j<3;j++)for(let k=0;k<2;k++){
        const z=-4.57-j*6.87
        box(0,2.754,z,.01,5.233,.04,steel)
        box(k*9.88-4.941,2.456,z,1.378,5.157,6.86,coal)
        box(k*8.42-4.21,2.551,z,.039,.133,6.846,glow(k?red:ice,1.08))
        box(0,4.781,z,8.564,.065,6.862,ink)
      }
      for(let j=0;j<3;j++){
        const z=-6.07-j*3.32
        const x=(j%2?1:-1)*2.41
        box(x,.639,z,1.921,.932,3.11,coal)
        for(let k of [-1,1]){
          box(x+.636*k,.734,z+1.6,.477,.134,.066,glow(j%2?red:pearl,1.522))
          flare(x+.636*k,.741,z+1.674,2.511,1.482,j%2?red:pearl,.84)
        }
      }
    })
  }
  // Side of a local train on the southbound track.
  local(7.87,5.591,4.015,-PI/2,()=>{
    box(0,1.462,0,15.49,2.811,2.69,0x514667)
    box(0,2.943,0,15.267,.28,2.588,ink)
    for(let s of [-1,1]){
      local(0,0,0,s===1?0:PI,()=>{
        for(let y of [.38,.46,.54,.62,.713,2.512,2.61,2.73])box(0,y,1.361,15.413,.034,.058,steel)
        box(0,1.018,1.361,15.416,.398,.06,0x9f1338)
        box(0,2.575,1.398,15.451,.049,.068,glow(ice,.981))
        for(let i=0;i<12;i++){
          const x=(i-5.5)*1.257
          if(i%4===1){
            box(x,1.268,1.38,1.122,2.298,.084,coal)
            box(x,1.256,1.437,1.071,2.151,.044,steel)
            box(x,1.31,1.478,.04,2.223,.05,ink)
          }
          box(x,1.86,1.424,1.021,.948,.117,ink)
          box(x,1.858,1.496,.948,.862,.035,glow(i%3?0xcbaac3:0x7cbfe6,.886))
          box(x,2.183,1.524,.848,.042,.028,glow(pearl,1.223))
          box(x,1.877,1.524,.038,.92,.036,coal)
        }
      })
      for(let i of [-1,1]){
        box(s*7.76,1.784,i*.719,.06,1.331,.971,ink)
        oval(s*7.831,.68,i*.866,.068,.133,.133,glow(red,1.213))
      }
    }
  })
}

export function rooftops(){
  local(7.87,5.591,4.015,-PI/2,()=>{
    for(let i=-1;i<=1;i++){
      box(i*4.021,3.144,0,3.127,.164,1.486,steel)
      for(let s of [-1,1]){
        box(i*4.021+s*.71,3.229,0,1.294,.043,1.362,ink)
        ring(i*4.021+s*.71,3.278,0,.531,.031,steel,PI/2,0,TAU,0,24)
        for(let j=0;j<11;j++)box(i*4.021+s*.71,3.272,0,1.03,.04,.066,steel,0,j*PI/11)
      }
    }
    for(let j of [-1,1]){
      box(0,3.11,j*1.119,15.108,.041,.074,steel)
      box(0,3.105,j*1.238,15.074,.038,.055,glow(0x725dda,.743))
      for(let n=-3;n<=3;n++)box(n*2.039,3.169,j*1.03,.096,.062,.468,steel)
    }
  })
  for(let i=-4;i<=5;i++){
    box(i,9.71,-8.94,.923,.077,1.495,steel)
    for(let j=-3;j<=3;j++)box(i+j*.116,9.755,-8.94,.082,.024,1.226,ink)
    if(i%2===0)for(const s of [-1,1])bar([i,9.44,-8.94+s*.841],[i,10.16,-8.94+s*.841],.031,steel)
  }
  for(const s of [-1,1])bar([-4,10.17,-8.94+s*.841],[4,10.17,-8.94+s*.841],.034,steel)
}

import {PI,TAU,pick,rand,rnd,ink,steel,glow,local,block,shadow,oval,bar,curve,ring,box,face,flare} from './geometry.js'

const coats=[0x17132d,0x18243e,0x164560,0x5a1c51,0x471d46,0x773839,0x18263f,0x2b2144,0x27142e,0x0e1529]
const trim=[0xf5a564,0x51cce5,0xdf3877,0xede3cc,0x8775da]
const skinColors=[0xb56b56,0x804550,0x99645f,0xdba086,0x693f41]
const hairColors=[0x110b26,0x1f0e24,0x31143e,0x5a272f,0x0e1020,0x34294f]
function umbrella(color){
  const y=2.19
  bar([.24,1.14,0],[.24,y+.026,0],.012,steel)
  for(let i=0;i<12;i++){
    const at=(k,r,h)=>[.24+Math.cos(k*TAU/12)*r,h,Math.sin(k*TAU/12)*r]
    const c=i%2?color:0x292347
    face([[.24,y,0],at(i,.39,y-.086),at(i+1,.39,y-.086)],c)
    face([at(i,.39,y-.086),at(i,.66,y-.27),at(i+1,.66,y-.27),at(i+1,.39,y-.086)],c)
    bar(at(i,.66,y-.27),at(i+1,.66,y-.27),.009,glow(color,.76))
    bar(at(i,.66,y-.27),[.24,y-.26,0],.007,ink)
  }
}
// Local +X is forward. The tableau is held at the instant the courier passes.
function person(x,z,yaw=0,scale=1,walk=0,style='',jacket=pick(coats)){
  const trousers=pick(coats.slice(0,4)),hair=pick(hairColors),skin=pick(skinColors),accent=pick(trim)
  const slim=rnd()>.51,bust=slim?.147:.188,coat=style==='coat'||rnd()<.21
  const hat=rnd()<.32, bag=style==='bag'||rnd()<.25
  local(x,0,z,yaw,()=>{
    block(0,0,.36,.37,1.89)
    shadow(0,0,.69,.36,.92)
    for(let s of [-1,1]){
      const zz=s*.093,f=walk*s,toeX=f*.37
      const knee=[.043+f*.181,.506,zz],ankle=[toeX,.119,zz+s*.03]
      bar([0,.905,zz],knee,.102,trousers,.076)
      bar(knee,ankle,.079,trousers,.053)
      oval(...knee,.077,.084,.074,trousers,0,0,0,8)
      bar([toeX,.201,ankle[2]],ankle,.069,trousers,.064)
      oval(toeX+.041,.069,ankle[2],.145,.059,.063,ink,0,0,0,9)
      box(toeX+.05,.023,ankle[2],.249,.029,.112,0x6d5c7b)
      bar([toeX+.05,.086,ankle[2]+s*.046],[toeX+.103,.077,ankle[2]+s*.049],.014,accent)
    }
    oval(-.01,.946,0,.147,.16,bust, trousers,0,0,0,9)
    oval(0,1.224,0,.145,.303,bust*1.08,jacket,-.12,0,0,10)
    bar([-.02,coat?.727:.935,0],[.013,1.324,0],coat?.194:.159,jacket,bust,10)
    bar([.012,1.385,0],[.037,1.541,0],.069,skin,.071)
    oval(.007,1.427,0,.147,.099,bust*1.03,jacket,.23,0,0,9)
    bar([.146,1.406,0],[.146,coat?.732:1.01,0],.007,steel,.011,5)
    if(bag){
      box(-.169,1.18,0,.138,.344,.26,ink,-.11)
      box(-.236,1.126,0,.056,.168,.217,0x473957)
      box(-.27,1.14,0,.012,.021,.184,accent)
      for(let s of [-1,1])curve([[-.13,1.285,s*.119],[0,1.468,s*.132],[.121,1.33,s*.115],[.111,1.15,s*.129],[-.143,1.074,s*.17]],.023,ink,8,4)
    }
    for(const s of [-1,1]){
      const armZ=s*(bust+.015)
      const phone=style==='phone'&&s===1,holding=style==='rain'&&s===1
      let elbow=[-.028-s*walk*.172,1.118,armZ*1.192]
      let hand=[.113-walk*.27*s,.936,armZ*1.07]
      if(phone||holding){
        elbow=[.106,1.117,armZ*1.26]
        hand=phone?[.341,1.327,.107]:[.251,1.21,.014]
      }
      oval(0,1.344,armZ,.08,.112,.084,jacket,0,0,0,8)
      bar([0,1.37,armZ],elbow,.08,jacket,.069)
      oval(...elbow,.073,.078,.077,jacket,0,0,0,7)
      bar(elbow,hand,.071,jacket,.049)
      oval(...hand,.047,.071,.041,skin,-.17,0,0,8)
      if(phone){
        box(.343,1.388,.104,.024,.144,.079,ink,-.18)
        box(.33,1.394,.104,.007,.124,.068,glow(0x89cfff,1.34),-.18)
        flare(.29,1.451,.15,.5,.5,0x42bcff,.29)
      }
      if(style==='shop'&&s<0){
        box(hand[0],.592,hand[2],.34,.407,.158,accent)
        ring(hand[0],.792,hand[2],.115,.009,ink,0,0,PI,0,9)
      }
    }
    local(.046,1.609,0,0,()=>{
      oval(.004,-.017,0,.118,.15,.104,skin,0,0,0,11)
      oval(-.031,.039,0,.133,.143,.123,hair,0,0,0,11)
      oval(.112,-.046,0,.029,.027,.021,skin,0,0,0,7)
      for(let s of [-1,1]){
        oval(.004,-.034,s*.102,.03,.044,.018,skin,0,0,0,7)
        bar([.112,-.018,s*.018],[.086,-.012,s*.072],.007,hair)
        bar([.124,-.032,s*.032],[.101,-.03,s*.062],.005,ink)
      }
      bar([.106,-.081,-.031],[.106,-.081,.031],.005,ink)
      if(hat){
        oval(-.013,.099,0,.143,.095,.134,accent,.12,0,0,9)
        oval(.096,.066,0,.123,.015,.123,accent)
      }else if(slim){
        oval(-.094,.127,0,.088,.094,.091,hair)
        oval(-.116,.01,0,.069,.171,.105,hair,-.29,0,0,9)
      }else for(let i=0;i<7;i++){
        const a=TAU*i/7
        oval(.106*Math.cos(a),.103,.083*Math.sin(a),.052,.072,.061,hair,.19,0,0,7)
      }
    },1,0,style==='phone'?-.21:0)
    if(style==='rain')umbrella(accent)
  },scale)
}
export function crowd(){
  person(-3.235,-5.34,-1.66,.973,.06,'phone',0x1b2b5e)
  person(-.79,-11.26,-.13,1.099,.78,'coat',0x26304c)
  person(-4.82,-14.13,-1.14,1,.01,'bag',0x09274a)
  person(-3.83,-14.17,-.086,1.04,.01,'phone',0x174164)
  person(-6.09,-13.07,.95,.71,.26,'coat')
  person(-6.72,-13.49,-.55,.87,.23,'shop')
  flare(-3.139,1.534,-5.221,.43,.681,0x69edff,.401)
  flare(-3.268,1.343,-5.283,.721,.214,0x13b8fe,.219,2.13)
  flare(-3.36,.67,-4.91,1.49,1.89,0x0755fb,.524,1)
  flare(-3.34,1.34,-5.07,1,2.39,0x144bee,.372)
  flare(-3.725,.737,-5.32,1.14,2.01,0xff285d,1.138,1)
  flare(-3.494,1.024,-5.213,.72,1.744,0xf32977,.627,1)
  flare(-4.3,.49,-6.06,2.07,2.17,0xff4476,.83,1)
  for(const [x,z,a,kind] of [
    [-9.2,-17,-.47,'shop'],[-10.4,-17.4,-.31,'rain'],[-7.8,-21,-2,'bag'],[-14,-18,-.81,'phone'],
    [5.15,-12,-1.31,'rain'],[5.74,-12,.51,'coat'],[9.8,-13.51,.51,'bag'],[14.64,-11.4,1.18,'shop'],
    [16.5,-11.83,.82,'phone'],[20.31,-9.71,-2.18,'rain'],[-11.7,-8.9,-.34,'coat'],
    [-9.2,7.8,-2.06,'shop'],[-10,8.1,.16,'rain'],[-11,11.4,1.9,'bag'],[-15.71,5.6,1.5,'phone'],
    [1.8,9.2,-.14,'bag'],[.86,8.95,-.11,'shop'],[-2.92,4.14,2.51,'coat'],[12.7,5.82,.2,'rain'],
    [15,6.76,-.61,'phone'],[14.39,10.77,-1.53,'bag'],[20.89,5.49,-1.1,'coat'],[4.63,8.4,-1.13,'phone'],
    [-20.3,4.05,2.44,'rain'],[-20.92,4.15,-2.73,'bag'],[-19.92,-11.12,-2,'coat'],[-17.75,-15.91,-1.5,'rain']
  ])person(x,z,a,rand(.91,1.12),rand(-.86,.96),kind)
}

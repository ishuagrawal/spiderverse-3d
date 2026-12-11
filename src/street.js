import {PI,TAU,pick,rand,rnd,local,ink,steel,glow,block,shadow,flare,oval,shell,ring,box,bar,beam,curve,line,face,sign} from './geometry.js'
import {art} from './graphics.js'

const cream=0xffe0a2,blue=0x65f7ff,rose=0xff3271,red=0xff141e,taxi=0xf69813,trim=0x7677a4,dark=0x211933
function sedan(x,z,angle,paint,isCab=false){
  local(x,0,z,angle,()=>{
    block(0,0,4.42,1.91,1.5)
    shadow(0,0,3.04,1.29,.95)
    shell([[-2.25,.504,.174,.626],[-2.091,.564,.297,.876],[-1.41,.588,.353,.941],[-.573,.604,.356,.959],[1.411,.583,.324,.944],[2.142,.581,.29,.88],[2.236,.609,.167,.749]],paint,12,.45)
    shell([[-1.251,.911,.042,.766],[-.46,1.179,.274,.739],[.343,1.21,.271,.738],[.751,1.161,.263,.739],[1.486,.951,.031,.796]],0x1e2344,12,.44)
    shell([[-.514,1.411,.023,.685],[-.294,1.445,.036,.702],[.476,1.473,.034,.676],[.824,1.394,.019,.674]],paint,8,.45)
    for(let s of [-1,1]){
      const d=s*.917
      for(const t of [-1,1]){
        const a=t*1.447
        bar([a,.341,s*.71],[a,.341,s*.991],.347,ink,.342,20)
        ring(a,.347,s*.972,.257,.037,0x131328)
        bar([a,.341,s*.982],[a,.341,s*.997],.213,0x4a4866,.194,18)
        ring(a,.341,s*1.003,.18,.017,trim,0,0,TAU,0,20)
        for(let k=0;k<7;k++){
          const u=k*TAU/7
          bar([a,.34,s*1.004],[a+.181*Math.cos(u),.34+.181*Math.sin(u),s*1.009],.017,dark)
        }
        ring(a,.343,d,.39,.023,paint,0,0,PI,0,19)
        box(t*.49,.827,d*1.035,.187,.036,.06,trim)
        box(t*.52,.595,d*1.055,1.006,.015,.011,ink)
      }
      line([[-1.302,.917,d*.88],[-.468,1.419,d*.731],[.74,1.419,d*.739],[1.531,.909,d*.892]],.039,paint)
      bar([.231,.922,d*.877],[.264,1.446,d*.744],.049,ink)
      bar([.181,.96,d*1.006],[.182,.307,d*1.051],.011,ink)
      oval(-.892,.982,d*1.089,.134,.068,.111,paint)
      box(0,.281,d,2.049,.089,.06,dark)
      box(-2.16,.699,s*.562,.12,.126,.374,glow(cream,1.21))
      box(2.159,.72,s*.647,.11,.133,.324,glow(red,1.96))
      flare(-2.255,.707,s*.625,2.71,1.314,cream,isCab?.53:.19)
      flare(2.282,.706,s*.632,2.646,1.034,red,1)
      if(isCab)for(let i=0;i<20;i++)box(-.91+i*.094,.705+(i%2)*.071,s*.96,.093,.071,.028,ink)
    }
    for(let k=0;k<7;k++)box(-2.256,.382+k*.042,0,.04,.023,.699,k%2?ink:trim)
    box(2.242,.457,0,.05,.157,.497,cream)
    if(isCab){
      box(.15,1.606,0,.56,.21,.38,ink)
      for(const s of [-1,1])local(.15,1.613,s*.209,s<0?PI:0,()=>sign(0,0,0,.542,.17,art[10],1.29))
      flare(.123,1.649,.15,1.9,.83,cream,.46)
    }
  })
}
function newsstand(x,z,angle,id){
  const color=id%2?rose:blue
  local(x,0,z,angle,()=>{
    block(0,0,3.68,1.84,3.2)
    shadow(0,0,2.81,1.61,.92)
    box(0,1.314,-.655,3.53,2.63,.32,dark)
    box(0,.464,0,3.573,.928,1.697,0x39375c)
    for(let s of [-1,1]){
      box(s*1.69,1.48,0,.171,2.64,1.61,steel)
      local(s*1.793,1.63,.07,PI/2*s,()=>sign(0,0,0,1.251,2.39,art['print'+(id+2)%8],.89))
      local(0,0,0,s<0?PI:0,()=>{
        sign(0,2.79,1.002,3.58,.432,art[id],1.21)
        if(s<0)for(let j=-2;j<=2;j++)sign(j*.651,1.56,.83,.62,1.28,art['print'+(j+id+2)%8],.76)
      })
    }
    box(0,2.793,0,3.96,.51,1.97,ink)
    box(0,3.09,0,4.03,.11,2.046,steel)
    box(0,2.524,0,3.83,.048,1.94,glow(color,1.32))
    box(0,.961,.751,3.54,.072,.62,trim)
    sign(0,1.736,-.475,3.194,1.58,art['wall'+(4+id%4)],.88)
    flare(0,1.955,.917,4.5,2.53,color,.34,1)
    for(let i=0;i<15;i++){
      const f=-1.54+i*.221
      for(let j=0;j<2;j++){
        const h=rand(.326,.45)
        box(f,j*.389+.278,.891,.211,h,.098,dark)
        sign(f,j*.389+.278,.944,.203,h,art['print'+pick([1,2,3,4,5,6,7,0])],.89)
      }
      if(i<6)bar([f,1.002,.81],[f,1.216,.81],.063,pick([rose,blue,cream,red]),.052)
      if(i>=10)box(f,1.12,.725,.197,.23,.21,pick([0xc54f78,0x6382a6,taxi]))
    }
    box(0,.322,.962,3.49,.036,.024,steel)
    box(0,.712,.962,3.49,.036,.024,steel)
    bar([.774,3.11,.29],[.774,4.16,.29],.017,steel)
    bar([.621,4.12,.29],[1.137,4.12,.29],.017,steel)
  })
}
function machines(x,z,a){
  local(x,0,z,a,()=>{
    for(const s of [-1,1])local(.589*s,0,0,0,()=>{
      const c=s<0?rose:blue
      box(0,1.01,0,1.124,2.02,.754,s<0?0xb01e45:0x385b98)
      block(0,0,1.139,.814,2.09)
      shadow(0,0,1,.74)
      for(const k of [-1,1])local(k*.573,1,0,k*PI/2,()=>sign(0,0,0,.72,1.59,art[s<0?'print7':'print2'],.81))
      box(0,1.362,.407,1.024,1.126,.068,dark)
      box(0,1.841,.449,.987,.114,.035,glow(c,1.52))
      sign(-.064,.632,.39,.86,.177,art[10],1.203)
      box(.424,.593,.402,.139,.307,.051,ink)
      box(.424,.67,.437,.063,.032,.027,glow(blue,1.55))
      box(-.091,.276,.394,.779,.25,.043,ink)
      for(let j=0;j<4;j++){
        box(0,.864+.217*j,.468,.972,.032,.047,trim)
        for(let i=0;i<7;i++){
          const x=i*.133-.4,y=.96+j*.217
          bar([x,y-.076,.474],[x,y+.078,.474],.047,glow(pick([red,blue,cream,taxi]),.85),.043,7)
          box(x,y,.511,.071,.032,.014,glow(cream,1.1))
        }
      }
      flare(0,1.677,.532,2.02,2.62,c,.29)
    })
  })
}
function lamp(x,z,a,id){
  local(x,0,z,a,()=>{
    block(0,0,.37,.37,5.41)
    shadow(0,0,.53,.57)
    bar([0,0,0],[0,5.118,0],.104,dark,.059,10)
    bar([0,0,0],[0,.768,0],.187,steel,.129,8)
    for(let j=0;j<4;j++)bar([0,.13*j,0],[0,.13*j+.041,0],.181-j*.01,ink)
    curve([[0,4.83,0],[0,5.16,0],[.33,5.34,0],[1.46,5.34,0]],.058,steel)
    box(1.438,5.311,0,1.21,.141,.396,ink)
    box(1.55,5.237,0,.94,.058,.343,glow(cream,1.84))
    flare(1.553,5.12,0,3.46,2.15,cream,.56)
    flare(1.517,3.93,0,2.71,6.71,cream,.18,1)
    if(id%2===0){
      box(.682,3.782,0,1.59,.36,.136,ink)
      for(const s of [-1,1])local(.684,3.78,.074*s,s<0?PI:0,()=>sign(0,0,0,1.47,.27,art[id%4===0?0:13],1))
      bar([0,2.62,0],[.46,2.62,0],.058,trim)
      box(.472,2.62,0,.318,.882,.242,0x8d5a34)
      for(let i=0;i<3;i++){
        const y=2.885-.265*i
        bar([.472,y,.069],[.472,y,.211],.119,ink,.119,12)
        const lit=i===(id%4===0?0:2),c=i===0?red:0x26f4ca
        bar([.472,y,.208],[.472,y,.217],.088,lit?glow(c,1.8):0x312034,.088,12)
        if(lit)flare(.472,y,.276,1.6,1.6,c,.65)
      }
    }else{
      box(.425,3.052,0,.077,1.818,.07,steel)
      for(const s of [-1,1]){
        box(.424,3.044+.72*s,0,1.006,.044,.064,trim)
        local(.432,3.042,.041*s,s<0?PI:0,()=>sign(0,0,0,.814,1.406,art['print'+id%8],.81))
      }
    }
  })
}
function fence(x,z,a,length){
  local(x,0,z,a,()=>{
    const n=Math.ceil(length/.965)
    block(0,0,length,.091,1.07)
    for(let i=0;i<=n;i++){
      const x=(i/n-.5)*length
      bar([x,0,0],[x,1.038,0],.039,steel)
      bar([x,0,0],[x,.14,0],.084,dark)
      shadow(x,0,.31,.22)
      box(x,1.026,0,.08,.069,.08,glow(cream,.86))
    }
    for(let y of [.24,.79,.99])bar([-length/2,y,0],[length/2,y,0],.027,steel)
    for(let i=0;i<n*4;i++){
      const x=(i/n/4-.5)*length
      bar([x,.26,0],[x,.78,0],.016,dark)
    }
  })
}
function bench(x,z,a){
  local(x,0,z,a,()=>{
    block(0,0,2.144,.69,1)
    shadow(0,0,1.47,.63)
    for(let k=0;k<5;k++)box(0,.461,k*.121-.24,2.08,.071,.105,0x996153)
    for(let k=0;k<3;k++)box(0,.596+k*.125,-.263,2.08,.112,.056,0x925758)
    for(let s of [-1,1]){
      box(.761*s,.382,-.267,.106,.852,.088,steel)
      box(.761*s,.223,.169,.091,.442,.098,steel)
      curve([[s*.932,.49,.246],[s*.932,.679,.189],[s*.932,.679,-.228]],.032,steel)
    }
  })
}
function bin(x,z){
  block(x,z,.49,.49,.93)
  shadow(x,z,.572,.572)
  bar([x,.04,z],[x,.896,z],.225,dark,.273,10)
  for(let k=0;k<12;k++){
    const a=k*TAU/12
    bar([x+.228*Math.cos(a),.035,z+.228*Math.sin(a)],[x+.265*Math.cos(a),.861,z+.265*Math.sin(a)],.017,steel)
  }
  ring(x,.872,z,.262,.026,trim,PI/2,0,TAU,0,15)
}
function utility(){
  for(const [x,z] of [[-3.79,2.76],[4.49,-8.07],[14.7,2.09],[-9.77,-10.38],[9.04,9.31]]){
    shadow(x,z,1.21,.86)
    bar([x,0,z],[x,.027,z],.46,ink,.46,28)
    for(let j=0;j<5;j++)ring(x,.031,z,.106+.079*j,.009,steel,PI/2,0,TAU,0,24)
    for(let j=-3;j<=3;j++)box(x+.064*j,.037,z,.019,.01,.42,steel)
    for(let j=0;j<4;j++)flare(x+j*.14,.173+j*.256,z,2.29,1.42,0xa1abef,.134,1)
  }
  for(let j=0;j<146;j++){
    const x=rand(-23,23),z=rand(-15,14)
    if(Math.abs(z+3)<4.9||Math.abs(x)<5)continue
    box(x,.005,z,rand(.07,.2),.003,rand(.046,.21),pick([0x836796,0xb3a0bc,0x714571]),0,rand(0,PI))
  }
  for(let s of [-1,1]){
    for(let j=-1;j<2;j++){
      const x=s*11+j*1.51
      bar([x,0,2.4],[x,.86,2.4],.071,steel)
      bar([x,.69,2.4],[x,.812,2.4],.075,glow(cream,.84))
      block(x,2.4,.14,.14,.88)
      shadow(x,2.4,.38,.27)
    }
    for(let j=0;j<9;j++){
      const d=1.32*j
      box(s*(8.92+d),.027,1.951,1.292,.056,.132,steel)
      box(s*(9.03+d),.027,-7.91,1.292,.056,.132,steel)
    }
  }
}
export function street(bake){
  sedan(3.128,-11.28,-.096,0x13243d)
  sedan(-12.4,-5.76,0,taxi,true)
  sedan(-19.52,-5.81,.068,0x33142f)
  sedan(15.68,-.03,PI,0xb31d3a)
  sedan(20.65,.063,PI,taxi,true)
  sedan(8.97,-5.71,.012,0x164259)
  sedan(-15.36,.14,PI,0x312861)
  bake('Traffic')
  newsstand(-14.74,-10.49,-.19,3)
  newsstand(10.97,5.56,PI,7)
  newsstand(-3.12,10.31,PI,1)
  newsstand(17.227,-12.79,0,15)
  machines(-13.87,13.94,PI)
  machines(-23.77,-17.22,PI/2)
  machines(7.51,-15.21,0)
  machines(23.91,7.68,-PI/2)
  machines(-8.53,-22.13,-.71)
  bake('Night shops')
  for(const [i,[x,z,angle]] of [[-8.6,2.45,PI],[-16.6,2.55,0],[8.61,2.68,0],[20.55,3.12,PI],[9.3,-8.75,0],[-12.38,-8.33,PI],[19.113,-8.39,PI],[-18.23,-9,0],[-5.11,12.93,.72],[6.253,10.56,PI]].entries())lamp(x,z,angle,i)
  fence(-5.413,-12.1,-.19,3.61)
  fence(13.6,-8.48,0,5.03)
  fence(-17.42,2.538,0,5.52)
  fence(4.14,6.53,PI/2,5.95)
  fence(-19.025,-8.8,0,4.082)
  fence(16,2.63,0,4.64)
  for(let a of [[-16.3,4.96,PI],[-8.4,-15.63,.28],[12.14,-10.28,0],[16.54,5.08,PI],[3.03,7.71,PI/2],[-18.9,-12.2,0]])bench(...a)
  for(let a of [[-14.87,5.12],[-9.94,-15.28],[10.63,-10.56],[18.16,4.95],[2.88,6.13],[-18.62,-10],[-6.39,9.85],[-15.9,-13.9]])bin(...a)
  utility()
  bake('Street furniture')
}

// Narrow filaments in the long exposures follow the traffic lanes in world space.
export function exposures(){
  function stroke(x,y,z,span,angle,color,power,weight,slope=.04) {
    local(x,y,z,angle,()=>{
      flare(0,0,0,span,weight,color,power,2+slope)
      for(let j=0;j<6;j++){
        const pos=(j/5-.5)*span*.55
        flare(pos,rand(-.036,.036)+slope*pos,0,span*rand(.19,.47),weight*rand(.021,.139),color,power*rand(.22,.55),2+slope)
      }
    })
  }
  stroke(-1.527,1.168,-10.18,3.,0,0xffbc39,1.178,.691,.082)
  stroke(-3.475,.746,-10.08,5.731,.36,0x95bbfa,.554,.431,.101)
  stroke(-3.18,.964,-9.71,5.21,0,0xbbe8ff,.24,.311,.095)
  stroke(-3.858,.788,-5.739,2.35,.31,0x498fff,.49,.171)
  stroke(-3.76,.961,-5.812,2.38,.31,0x537cff,.59,.354)
  stroke(-3.746,.48,-5.741,2,.51,0x528fff,.46,.274)
  stroke(.68,.489,-10.13,4.34,0,0xa482db,.34,.291)
  stroke(3.446,1.116,-5.07,1.01,.1,0xff4706,1.427,.257,.146)
  for(const [x,z,c] of [[12.81,-.82,red],[17.64,-5.16,cream],[-9,-5.39,red],[-18.2,.13,cream],[-12.41,-.18,red]]){
    stroke(x,.714,z,5.89,0,c,.54,.36)
    stroke(x+.91,.531,z,4.58,.06,c,.37,.112)
  }
}

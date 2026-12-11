import * as T from 'three'
import {pick,rnd,rand,TAU} from './geometry.js'
export const art={}
const navy='#12102e', cream='#fff4ca', cherry='#ff314f', mint='#65fff4', pink='#ff76bd'
export const names=['東 口   EAST 12 ST','NIGHT  DELI','MERCURY','市 場   MARKET','CHROMA','金 星   HOTEL','★   COMET','RADIO   88.3','電 影   CINEMA','PALACE','OPEN   24 H','MIDNIGHT','VINYL   CLUB','7  •  LOCAL','LUNA   美容','麺    RAMEN']
export function graphics(){
  const map=document.createElement('canvas')
  map.width=map.height=4096
  const c=map.getContext('2d')
  const area=(id,x,y,w,h,f)=>{
    c.save()
    c.translate(x,y)
    c.beginPath();c.rect(0,0,w,h);c.clip()
    f(w,h)
    c.restore()
    art[id]=[(x+2)/4096,1-(y+h-2)/4096,(w-4)/4096,(h-4)/4096]
  }
  function rect(color,x,y,w,h){c.fillStyle=color;c.fillRect(x,y,w,h)}
  function path(color,d,width=0){
    const shape=new Path2D(d)
    if(width){c.lineWidth=width;c.strokeStyle=color;c.stroke(shape)}
    else {c.fillStyle=color;c.fill(shape)}
  }
  function text(str,x,y,size,col,max=2048,font='Helvetica Neue, Arial, sans-serif',weight=900){
    c.font=weight+' '+size+'px '+font;c.fillStyle=col;c.textAlign='center'
    c.fillText(str,x,y,max)
  }
  function circle(x,y,r,col,width=0){
    c.beginPath();c.arc(x,y,r,0,TAU)
    if(width){c.strokeStyle=col;c.lineWidth=width;c.stroke()}
    else {c.fillStyle=col;c.fill()}
  }
  function dots(w,h,scale,col){
    c.save()
    c.rotate(-.23)
    for(let j=0;j<h*1.65;j+=scale)for(let i=-w*.45;i<w;i+=scale) {
      const r=scale*(.237+.122*Math.sin(.004*i-.003*j)+.059*Math.cos(.012*i+.004*j))
      circle(i,j,r,col)
    }
    c.restore()
  }
  function sun(x,y,w,col){
    for(let i=0;i<64;i++){
      c.save();c.translate(x,y);c.rotate(i*TAU/64)
      path(col,'M 0 0 L '+w+' -4 L '+w+' '+rand(12,83)+'Z')
      c.restore()
    }
  }
  // Two-colour, offset ink plates for the cinema and the record shop.
  function portrait(hair,light,shadow){
    path(hair,'M53 904 Q-30 638 44 352 L6 461 Q-48 105 191 76 L145 56 C404 -68 581 198 490 403 L447 478 L540 875Z')
    path(shadow,'M170 527 L177 689 L46 781 L441 876 L367 649 L387 481 Z')
    path(light,'M406 149 Q475 222 439 345 L462 441 L411 476 Q381 651 322 649 Q256 645 131 495 Q59 330 192 195 Z')
    path(shadow,'M397 229 Q280 246 229 320 L245 402 L184 449 L336 627 L171 542 L89 340 L149 183 L339 103 Z')
    path(hair,'M37 510 Q240 331 286 199 L236 316 Q386 210 395 162 L465 279 L445 113 Q-41 -71 37 510Z')
    path(hair,'M205 319 Q290 275 346 329 L339 340 Q306 315 205 319 M391 332 L449 299 L453 316Z')
    path('#fffce0','M215 369 Q266 313 336 376 Q263 408 215 369 M397 369 L438 341 L435 369Z')
    path(hair,'M188 330 L233 345 Q294 324 339 376 Q258 334 227 381Z M388 381 L462 316 L434 355Z')
    circle(287,366,24,hair);circle(296,359,7,light);circle(425,354,12,hair)
    path(shadow,'M371 344 L383 454 L347 446 L363 470 L402 455 Z M295 510 L346 496 L362 502 L399 490 Q359 575 295 510')
    path(hair,'M299 509 L349 518 L395 496 Q362 541 299 509 M343 474 L368 479 L340 467Z')
    path(hair,'M165 438 L139 633 L114 486 Q76 700 14 757 L57 416 Z')
    circle(130,504,44,light,8)
    for(let i=0;i<25;i++)path(hair,'M'+(183+i*3)+' 455 l22 42',1.4)
    path(light,'M72 273 Q103 135 269 108 Q154 137 72 273 M173 211 L252 128 L230 171 Z')
  }
  area('marquee',0,0,2048,1024,(w,h)=>{
    const grad=c.createLinearGradient(0,0,w,480)
    for(const [at,col] of [[0,'#1f9386'],[.13,'#f7e87a'],[.34,'#fffad2'],[.6,'#74d9d8'],[.89,'#13e6bd'],[1,'#446abd']])grad.addColorStop(at,col)
    rect(grad,0,0,w,h)
    sun(918,565,1600,'#fffecb65')
    c.save();c.translate(180,1);c.scale(1.4,1.4);c.globalAlpha=.64
    portrait('#71c8ac','#fffebe','#fb95af')
    c.restore()
    for(let i=0;i<150;i++)rect(pick(['#fffbcc44','#fb537626','#38aaa024']),rand(-120,w),rand(0,h),rand(18,390),rand(1,15))
    circle(1480,387,365,'#fffdec81',21);circle(1480,387,415,'#fff871',5)
    text('夜 光',1538,671,449,'#fffacd94',800)
    c.save();c.translate(1048,791);c.transform(1,-.04,-.18,1,0,0)
    text('AFTERGLOW',0,202,359,'#bd5b69',2060)
    text('AFTERGLOW',-19,184,359,'#ffc393',2060)
    c.restore()
    const halo=c.createRadialGradient(759,309,78,759,309,528)
    halo.addColorStop(0,'#fffbeda3');halo.addColorStop(1,'#fefff500')
    rect(halo,0,0,w,h)
    circle(1390,714,199,'#fffec38c')
    path('#52f3cc97','M1320 577 Q1710 436 1773 54 L1986 50 Q1725 484 1320 577 Z')
    c.save()
    c.beginPath();c.rect(0,0,2048,1024);c.clip()
    const spray=(x,y,rad,key)=>{
      const brush=c.createRadialGradient(x,y,0,x,y,rad)
      brush.addColorStop(0,key+'ac');brush.addColorStop(1,key+'00')
      rect(brush,x-rad,y-rad,rad*2,rad*2)
    }
    spray(145,681,189,'#08c4a0')
    spray(486,505,331,'#e1ff4d')
    spray(260,299,264,'#31ede4')
    spray(462,696,203,'#a6749a')
    spray(331,766,207,'#972141')
    spray(1090,454,307,'#07dfef')
    spray(1485,157,201,'#fff426')
    spray(1507,814,421,'#ffdf9a')
    spray(2020,429,190,'#f848bb')
    spray(1792,444,244,'#05fff9')
    spray(901,362,312,'#ffffff')
    spray(1745,621,181,'#8dfff8')
    spray(917,240,418,'#ffffff')
    spray(777,630,224,'#def6ff')
    spray(1318,222,169,'#00ece9')
    spray(1476,677,193,'#fff5d3')
    path('#5be6c1a1','M641 978 Q640 556 873 317 Q652 497 675 978Z')
    c.restore()
    dots(w,h,30,'#8c184488')
    dots(w,h,24,'#077e5b6f')
    for(let i=0;i<200;i++)rect('#ffffea55',0,i*5,w,1.4)
  })
  const inks=[mint,pink,'#ffac32','#ff363d',cream,'#c68bff']
  for(let i=0;i<8;i++)area('print'+i,(i%4)*512+2048,Math.floor(i/4)*1024,512,1024,(w,h)=>{
    const key=inks[i%inks.length],alt=inks[(i+3)%6],title=['NOIR','流星','ORBIT','FEVER','SOUND','夜行','LOOP','SODA'][i]
    rect(key,0,0,w,h);sun(244,460,800,alt)
    if(i%2===0){
      c.save()
      if(i%4){c.translate(w,0);c.scale(-1,1)}
      if(i===4){
        c.translate(-62,-196);c.scale(1.32,1.32)
      }
      portrait(navy,key,alt)
      if(i===6){
        path(navy,'M162 299 L474 282 L445 386 L400 388 L359 354 L320 409 L204 404 Z')
        path(key,'M192 324 L451 298 L409 308 L211 369 Z')
        path(alt,'M266 382 L334 316 L310 316 Z')
      }
      if(i===2){
        circle(99,437,83,navy)
        circle(99,437,69,cream,5)
        for(let j=0;j<5;j++)circle(99,437,18+j*9,key,3)
      }
      c.restore()
    }else{
      circle(256,460,211,navy);circle(256,460,199,key,6)
      for(let j=0;j<19;j++)circle(256,460,85+j*5,alt,1.75)
      circle(256,460,72,alt);circle(256,460,11,navy)
      c.save();c.translate(256,452);c.rotate(-1.08);circle(0,12,267,cream,7);rect(key,-4,-450,8,900);c.restore()
      text(title,257,203,210,navy,473)
    }
    dots(w,h,12,'#25135065')
    rect(navy,0,737,w,300)
    text(title,254,890,187,key,469)
    text('01  /  LATE SHOW     ★     23.00',254,955,31,cream,460)
    for(let j=0;j<43;j++)rect(key,26+j*11,978,rand(1,7),20)
  })
  for(let i=0;i<names.length;i++)area(i,i%2*1024,1024+Math.floor(i/2)*128,1024,128,(w,h)=>{
    const key=inks[i%6],back=i%3===1?key:navy
    rect(back,0,0,w,h)
    const col=back===navy?key:navy
    rect(col,10,6,1004,4);rect(col,10,117,1004,4)
    text(names[i],512,99,101,col,969)
  })
  // Individual office bays, shutters, blinds and shop interiors.
  for(let i=0;i<8;i++)area('wall'+i,(i%4)*1024,2048+Math.floor(i/4)*1024,1024,1024,(w,h)=>{
    const t=inks[i%6]
    rect(['#33294a','#102e47','#3b1d41','#212139'][i%4],0,0,w,h)
    for(let y=0;y<h;y+=21)for(let x=-24;x<w;x+=51){
      rect(pick(['#290d3a42','#8f578235','#120e279e']),x+(y%2)*25,y,49,20)
    }
    const nx=i>=4?2:4,ny=i>=4?1:4
    for(let a=0;a<nx;a++)for(let b=0;b<ny;b++){
      c.save()
      const ww=w/nx,hh=h/ny
      c.translate(ww*a,hh*b)
      rect('#120a28',ww*.075,hh*.07,ww*.86,hh*.80)
      const lit=i>=4||rnd()>.69
      const grad=c.createLinearGradient(0,20,ww*.56,hh)
      grad.addColorStop(0,lit?pick([t,t,'#e49794']):'#372f64')
      grad.addColorStop(1,lit?'#48366b':'#0a112e')
      rect(grad,ww*.11,hh*.11,ww*.78,hh*.73)
      for(let j=0;j<14;j++)rect('#1d123353',rand(.11,.78)*ww,hh*.5,ww*.06,hh*.34)
      if(i>=4){
        for(let j=0;j<6;j++){
          rect(navy,58,380+j*90,397,12)
          for(let k=0;k<14;k++){
            const hh=rand(34,80)
            rect(pick([t,cream,'#3a1443',navy,'#896ba1']),66+k*27,380+j*90-hh,rand(17,26),hh)
          }
        }
        rect(cream,78,165,335,12)
        text(['夜間','RECORDS','DINER','東京'][i-4],252,314,88,navy,349)
      }
      const blind=rnd()*.47
      for(let j=0;j<blind;j+=.035)rect('#180e3099',ww*.1,hh*(.11+j),ww*.8,hh*.02)
      rect(navy,ww*.49,hh*.1,ww*.028,hh*.74)
      rect(navy,ww*.1,hh*.42,ww*.79,hh*.026)
      rect('#9772aa',ww*.055,hh*.86,ww*.89,hh*.022)
      rect('#110c28',ww*.055,hh*.88,ww*.89,hh*.041)
      path('#a8d8ff20',`M ${ww*.12} ${hh*.81} L ${ww*.69} ${hh*.12} H ${ww*.84} L ${ww*.32} ${hh*.81} Z`)
      c.restore()
    }
  })
  const texture=new T.CanvasTexture(map)
  texture.anisotropy=4
  return texture
}

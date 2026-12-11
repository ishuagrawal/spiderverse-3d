uniform sampler2D raw,nearGlow,midGlow,farGlow,grain;
uniform vec2 resolution;
uniform float time,speed;
// Short hand-inked radial dashes. Quantize only the ink animation on twos.
float hash(float x){return fract(sin(x*92.243+34.213)*14276.51);}
vec3 kinetic(vec2 v,float k,float frame,float wobble){
  float a=atan(v.y,v.x)*k;
  float sector=floor(a);
  float tick=floor(frame*.21+hash(sector)*5.);
  float id=sector+tick*71.;
  float r=length(v);
  float streak=abs(fract(a)-.5+(wobble-.5)*.18);
  float width=mix(.014,.095,hash(id+.772));
  float h=hash(id+.38);
  float start=.281+.591*h;
  float life=fract(frame*.21+hash(sector)*5.);
  float tail=start-.11+life*.25;
  float head=tail+.043+pow(hash(id+82.),2.)*.25;
  float pulse=smoothstep(tail,tail+.053,r)*(1.-smoothstep(head,head+.081,r));
  float edge=(1.-smoothstep(width*.12,width+.023,streak))*pulse;
  vec3 color=mix(vec3(.056,.782,1.),vec3(1.,.085,.331),step(.49,hash(sector)));
  if(hash(id+.885)>.876)color=vec3(1.,.686,.233);
  return edge*color*(.19+.81*hash(id+31.));
}
varying vec2 st;
float noise(vec2 q){return texture2D(grain,q).g;}
float luma(vec3 c){return dot(c,vec3(.27,.59,.14));}
void main(){
  vec2 px=1./resolution;
  vec2 co=gl_FragCoord.xy;
  float grainVal=noise(co/512.+fract(floor(time*10.)*.327));
  float wash=texture2D(grain,co/1450.).r;
  vec2 metric=co*810./resolution.y;
  float dry=texture2D(grain,metric*vec2(.00053,.0062)).r;
  float grain2=texture2D(grain,metric*vec2(.00014,.0021)+.124).r;
  float wobble=texture2D(grain,metric*vec2(.0019,.00041)).r;
  vec2 uv=st+(vec2(wash,grainVal)-.5)*px*1.02;
  uv+=(vec2(dry, wobble)-.5)*vec2(.0021,.0019);
  uv.x+=(grain2-.5)*.0015;
  float radius=length(st-.5);
  vec2 split=(st-.5)*px*(1.85+radius*2.)+px*vec2(.39,.0);
  vec3 core=texture2D(raw,uv).rgb;
  vec3 c=vec3(texture2D(raw,uv+split).r,core.g,texture2D(raw,uv-split).b);
  c=mix(c,core,.29);
  vec3 sharp=texture2D(nearGlow,uv).rgb;
  vec3 mid=texture2D(midGlow,uv).rgb;
  vec3 far=texture2D(farGlow,uv).rgb;
  // Break outlines into overlapping strokes on the shadow side of an edge.
  float center=luma(core);
  float dd=1.14+.73*wash;
  float hi=luma(texture2D(raw,uv+px*vec2(dd,.52)).rgb);
  float up=luma(texture2D(raw,uv+px*vec2(-.48,dd)).rgb);
  float pen=smoothstep(.066,.236,max(hi,up)-center);
  float dotsInk=smoothstep(.602,.833,dry*.51+wobble*.49);
  float tooth=smoothstep(.309,.731,grainVal*.52+wash*.48);
  c*=1.-pen*(.16+.47*tooth+.21*dotsInk);
  c+=vec3(.047,.014,.084)*smoothstep(.15,.42,center-min(hi,up))*tooth;
  float contour=clamp(luma(sharp-core)*1.9,0.,.82);
  c*=1.-contour*.5;
  c+=max(vec3(0.),sharp-.44)*.094+max(vec3(0.),mid-.34)*.17+max(vec3(0.),far-.23)*.244;
  c=mix(c,sharp,.338);
  vec2 smear=vec2(.0046,-.00081)*(.42+wash);
  vec3 inkBleed=texture2D(nearGlow,uv+smear).rgb*.46+texture2D(nearGlow,uv-smear).rgb*.34+texture2D(nearGlow,uv-2.*smear).rgb*.2;
  c=mix(c,inkBleed, .133);
  vec2 drag=vec2(.009+.009*grain2,-.0016)*smoothstep(.39,.73,dry);
  vec3 sprint=texture2D(raw,uv+drag).rgb;
  c=mix(c,sprint,.079*smoothstep(.34,.78,dry));
  c+=max(vec3(.0),sprint-c)*vec3(.1,.075,.14)*smoothstep(.47,.66,dry);
  c+=vec3(.07,.018,.067)*max(inkBleed-.19,0.);
  c*=vec3(.886,.895,.859);
  c+=vec3(.055,.024,.005)*smoothstep(.55,1.,c.r);
  c+=vec3(-.019,.02,.035)*smoothstep(.34,.67,c.b)*(1.-smoothstep(.25,.54,c.r));
  c.g-=.033*(1.-smoothstep(.216,.54,c.g))*(1.-smoothstep(.23,.45,c.r));
  c.b-=.01*(1.-smoothstep(.13,.46,c.b));
  c= min(c,vec3(.81))+.207*(1.-exp(-max(vec3(0.),c-.81)*5.1));
  float val=luma(c);
  vec2 dotP=mat2(.86,.5,-.5,.86)*co/(max(3.6,resolution.y*.0044));
  float dots=smoothstep(.2,.31,length(fract(dotP)-.5));
  float shadow=1.-smoothstep(.17,.53,val);
  c+=vec3(.018,.013,.038)*shadow;
  c+=.024*(dots-.72)*smoothstep(.04,.3,val)*(1.-smoothstep(.68,.94,val));
  c+=(.021+.048*val)*(wash-.5)+.034*(dry-.5)+.032*(wobble-.5)+(.016+.007*val)*(grainVal-.5);
  c*=1.035-.25*radius*radius;
  c=clamp((c-.17)*1.10+.163,vec3(.012,.009,.041),vec3(1.));
  if(speed>.01){
    vec2 v=st-vec2(.504,.503);
    v.x*=resolution.x/resolution.y;
    float t=floor(time*12.);
    float edge=smoothstep(.16,.7,length(v));
    vec3 lines=kinetic(v,47.,t,wash)+kinetic(v*vec2(1.17,.93),39.,t+14.,dry);
    vec3 spread=texture2D(raw,st-(st-.5)*.042).rgb;
    c=mix(c,spread,.144*edge*speed);
    c+=speed*edge*(lines*.784+vec3(.044,-.022,.061)*edge);
  }
  gl_FragColor=vec4(c,1.);
}

uniform float time;
uniform sampler2D grain;
uniform sampler2D atlas;
varying vec3 p,N,base;
varying vec2 prop,st;
float grainAt(vec2 t){return texture2D(grain,t).r;}
float band(float a,float cut){return smoothstep(cut-.035,cut+.035,a);}
float fall(vec3 v){return 1./(1.+dot(v,v));}
vec3 mist(vec3 col,float distanceToEye){
  float distanceFog=1.-exp(-max(0.,distanceToEye-5.)*.041);
  float height=exp(-max(p.y,0.)*.19);
  float wash=fall((p-vec3(-3.,1.,-17.))*vec3(.118,.42,.082));
  float side=.5+.5*sin(p.x*.33+p.z*.19+1.4);
  float blue=fall((p-vec3(-7.,3.,-7.))*.18);
  vec3 fog=mix(vec3(.105,.157,.42),vec3(.63,.196,.48),side);
  fog=mix(fog,vec3(.12,.45,.60),blue);
  fog+=vec3(.234,.18,.11)*height;
  fog=mix(fog,vec3(.98,.56,.71),wash);
  if(prop.x>0.92)wash*=.21;
  fog+=vec3(-.05,.152,.161)*fall((p-vec3(-3.,1.3,-10.))*vec3(.24,.6,.13));
  fog+=vec3(.038,-.04,.02)*sin(p.x*.61+p.y*.52);
  if(prop.y>1.5) return mix(col,fog,.089);
  float amount=distanceFog*(.80+.23*height)+wash*.21;
  amount*=1.-.59*fall((p-vec3(-5.,6.,-8.))*vec3(.21,.43,.17));
  amount*=1.-.32*smoothstep(8.,24.,p.y);
  amount*=1.-.46*fall((p-vec3(-4.,1.,-14.))*vec3(.44,1.,.77));
  return mix(col,fog,clamp(amount,.0,.96));
}
void main(){
  vec3 n=normalize(N);
  vec3 toEye=cameraPosition-p;
  float dist=length(toEye);
  vec3 v=toEye/dist;
  if(dot(n,v)<0.) n=-n;
  vec2 xy=abs(n.y)>.7?p.xz:vec2(p.x+p.z,p.y);
  float g=grainAt(xy*.075);
  float mark=grainAt(xy*vec2(.043,.61)+g*.002);
  float rough=(g-.5)*.1+(mark-.5)*.22+(grainAt(xy*.006)-.5)*.15;
  float rim=pow(1.-max(dot(v,n),0.),3.);
  vec3 reflection=reflect(-v,n);
  float d=dot(n,vec3(-.47,.83,-.29))+rough;
  vec3 albedo=base;
  bool printed=prop.y>.5;
  if(printed){
    vec4 tex=texture2D(atlas,st);
    if(tex.a<.38)discard;
    albedo*=tex.rgb;
    if(prop.y>1.5 && st.x<.5 && st.y>.75){
      albedo*=vec3(.853,.846,.914)+vec3(.092,.155,.122)*smoothstep(.18,.34,st.x);
    }
    if(prop.y>1.5){
      vec2 led=st*vec2(640.,960.);
      float grid=sin(led.y*6.28)*cos(led.x*6.28);
      albedo*=1.+.085*grid*(1.-smoothstep(.35,1.,fwidth(led.y)))+.018*sin(st.y*118.+time*1.85);
    }
  }
  float signLight=fall((p-vec3(-3.,4.,-15.))*vec3(.155,.22,.16));
  float red=fall((p-vec3(5.,2.4,-6.))*.22);
  float blue=fall((p-vec3(-5.,2.2,-5.))*.245);
  float zone=.5+.5*sin(p.x*.38+p.z*.27+rough*1.2);
  vec3 rose=vec3(1.,.16,.45),sky=vec3(.07,.73,1.);
  vec3 key=mix(sky,rose,zone);
  vec3 reflectedLight=vec3(.46,.45,1.)*(.35+band(d,-.44)*.27+band(d,.22)*.28+band(d,.78)*.32);
  reflectedLight+=mix(rose,sky,zone)*(.12+.50*band(n.x,.51));
  reflectedLight+=red*rose*(.25+max(.0,n.x)) + blue*sky*(.16+max(.0,-n.x));
  reflectedLight+=signLight*vec3(.77,.65,.50)*(.45+.55*d);
  vec3 col=.74*albedo*reflectedLight*(1.+rough*1.6);
  float steel=clamp((albedo.b-.04)*3.,.08,1.);
  float hard=band(reflection.y+rough,.83)*.26+band(dot(reflection,normalize(vec3(.1,.45,-.9)))+rough,.94)*.85;
  vec3 edge=mix(key,vec3(.89,.85,1.),.32);
  col+=.56*steel*(edge*(hard+rim*.18)+vec3(.07,.015,.14)*band(rough,.055));
  col+=.59*rim*rim*(.22+steel*.16)*mix(rose,sky,step(n.x,0.));
  float pavement=fall((p-vec3(.0,.0,-13.))*vec3(.113,1.1,.107));
  col+=vec3(.06,.2,.28)*pavement;
  float port=fall((p-vec3(-5.,4.,-8.))*vec3(.21,.5,.27));
  col=mix(col,col*vec3(.18,.89,.64),port);
  col+=vec3(.0,.169,.175)*fall((p-vec3(-4.9,1.25,-8.9))*vec3(1.,.54,.8));
  col+=vec3(.19,.005,.061)*fall((p-vec3(6.,4.,-9.))*vec3(.56,.31,.31));
  col+=vec3(.26,.05,.024)*fall((p-vec3(-3.,7.2,-14.))*vec3(.17,.3,.31));
  col+=vec3(.025,.161,.083)*port*step(3.4,p.y)*step(p.x,-5.);
  if(p.x< -4.2&&p.y>3.55)col*=vec3(.38,.79,.68);
  float shineMask=fall((p-vec3(2.,.61,-5.))*vec3(.75,1.,2.));
  col+=vec3(.84,.77,.54)*shineMask*band(reflection.y+rough,.954)*step(.13,albedo.b);
  col*=1.-.49*shineMask;
  float west=smoothstep(8.,23.,-p.x);
  float reflectedSun=fall((p-vec3(-20.,3.6,-3.))*vec3(.24,.21,.168));
  col+=vec3(1.,.49,.095)*reflectedSun*(rim*.59+.44*band(d,.36)+.34*band(n.x,.17));
  // Vary the ink coverage across a surface, including at close range.
  float dust=texture2D(grain,xy*.122).g;
  float hatch=grainAt(xy*vec2(.012,.36)+g*.034);
  float crack=smoothstep(.69,.87,hatch+max(0.,dust-.74)*.37);
  float splotch=smoothstep(.67,.76,.58*g+.33*mark+.25*rough+.2*dust);
  col*=1.-(.52*splotch+.53*crack)*(.55+west*.45);
  col+=vec3(.054,.068,.118)*smoothstep(.77,.883,mark)*band(n.y,.03);
  float under=fall((p-vec3(-5.1,5.2,-7.8))*vec3(.34,.36,.34));
  col*=vec3(1.)-under*vec3(.66,.66,.52);
  col*=1.-.43*fall((p-vec3(-1.,7.,-8.))*vec3(.32,.45,.36));
  col+=vec3(.014,.038,.18)*fall((p-vec3(-3.2,5.14,-8.76))*vec3(.67,.77,2.));
  col+=vec3(.06,.1,.19)*fall((p-vec3(-3.1,.26,-5.3))*vec3(1.6,1.8,3.));
  col+=vec3(.027,.43,.39)*fall((p-vec3(-3.21,1.592,-5.28))*vec3(7.,7.,7.));
  vec3 bike=(p-vec3(2.02,.53,-5.035))*vec3(.64,1.08,2.9);
  float chassis=1.-smoothstep(.83,1.37,length(bike));
  col=mix(col,col*vec3(.72,.54,.49)+vec3(.046,.0,.021)*smoothstep(1.35,2.51,p.x),chassis);
  col+=vec3(.85,.82,.66)*chassis*band(reflection.y+rough,.901)*smoothstep(.132,.36,albedo.r);
  col+=vec3(.24,.043,.195)*fall((p-vec3(1.74,1.524,-4.968))*vec3(5.,6.,3.7));
  col+=vec3(0.,.086,.05)*under*step(p.x,-5.)*smoothstep(2.8,3.92,p.y);
  col+=vec3(0.,.116,.032)*fall((p-vec3(-4.81,.73,-8.68))*vec3(2.,.86,.4));
  col+=vec3(.011,.17,.22)*fall((p-vec3(2.22,1.645,-4.974))*vec3(5.,8.,4.1));
  col+=vec3(.019,.062,.107)*fall((p-vec3(1.62,1.12,-4.87))*vec3(3.6,6.1,4.8));
  col*=1.-.24*fall((p-vec3(2.986,.36,-5.))*vec3(4.,3.,2.8));
  if(prop.x>0.)col=mix(col,albedo*prop.x,min(1.,prop.x*1.35));
  vec3 result=mist(col,dist);
  if(prop.y<1.5)result+=max(vec3(0.),col-.44)*smoothstep(.65,1.,prop.x)*min(.6,dist*.027);
  gl_FragColor=vec4(result,1.);
}

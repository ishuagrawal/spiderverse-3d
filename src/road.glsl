uniform sampler2D grain,mirrorTex,shade;
uniform float time;
uniform vec2 resolution;
varying vec3 p;
float field(vec2 t){return texture2D(grain,t).r;}
float grid(float v,float w){return 1.-smoothstep(w,w+max(fwidth(v),.0001),abs(fract(v+.5)-.5));}
float stripe(float d,float w){return 1.-smoothstep(w,w+max(fwidth(d),.0001),abs(d));}
float gauss(float a){return exp(-a*a);}
void main(){
  vec3 v=cameraPosition-p;
  float dist=length(v);
  vec2 uv=gl_FragCoord.xy/resolution;
  uv.y=1.-uv.y;
  vec2 t=p.xz;
  float h=field(t*.029),fine=field(t*.72),g=field(t*.134);
  float streak=field(t*vec2(.013,.391)+g*.001);
  float pooled=smoothstep(.20,.64,h+.18*g);
  float facets=field(t*vec2(.036,1.1));
  vec2 delta=vec2((g-.5)*.045+(streak-.5)*.09,(h-.5)*.08+(streak-.5)*.12+(facets-.5)*.13);
  delta*=mix(.45,1.45,pooled);
  vec2 center=clamp(uv+delta,vec2(.001),vec2(.999));
  vec3 blurred=texture2D(mirrorTex,center).rgb*.34;
  vec2 axis=vec2(.003,.014)*(.5+pooled);
  for(int i=1;i<4;i++){
    vec2 off=axis*float(i);
    blurred+=(texture2D(mirrorTex,center+off).rgb+texture2D(mirrorTex,center-off).rgb)*.11;
  }
  vec3 road=mix(vec3(.022,.012,.094),vec3(.147,.073,.236),h);
  float border=min(abs(t.y+3.)-4.85,abs(t.x)-4.42);
  float shoulder=smoothstep(-.03,.03,border);
  vec2 tiles=t*vec2(.74,1.3)+.0015*fine;
  float joints=max(grid(tiles.x,.004),grid(tiles.y,.009));
  road+=shoulder*(.085-.106*joints);
  road+=vec3(.12,.087,.09)*stripe(border,.06);
  float broken=step(.32,fract(t.x*.21));
  float paint=broken*stripe(t.y+2.82,.052)+stripe(abs(t.y+7.31)-.08,.037);
  paint+=stripe(abs(t.x)-3.81,.062)*step(5.,abs(t.y+3.));
  paint+=step(.37,fract(t.y*1.17))*stripe(abs(t.x)-7.05,1.61)*stripe(t.y+3.,4.4);
  paint+=step(.41,fract(t.x*1.03))*stripe(abs(t.y+3.)-6.26,1.05)*stripe(t.x,4.3);
  paint*=smoothstep(.16,.54,fine*.6+g*.4);
  road+=vec3(.25,.178,.18)*paint;
  road+=.092*(fine-.45)+.075*(g-.5);
  float fres=pow(1.-max(0.,normalize(v).y),2.);
  float shine=.16+.49*fres+.26*pooled;
  vec3 col=road*(1.-shine*.48)+min(blurred,vec3(.8))*shine*(.52+streak*.39);
  float poolL=gauss((t.x+1.25)*.62)*gauss((t.y+1.4)*.72);
  float poolR=gauss((t.x-2.86)*.6)*gauss((t.y+3.1)*.49);
  float light=.45+streak*.85+smoothstep(.61,.73,facets)*.4;
  col+=light*(vec3(.086,.017,.058)*poolL+vec3(.48,.01,.071)*poolR);
  col+=light*vec3(.126,.185,.232)*gauss((t.y+5.)*1.6)*gauss((t.x+.2)*.45);
  float lines=stripe(t.y+.97,.018)+stripe(t.y+1.07,.012)+stripe(t.y+1.36,.042);
  col+=vec3(.073,.041,.068)*lines*gauss((t.x+1.12)*1.34);
  // Directional glints from the lamps along a second set of paving grooves.
  vec2 span=vec2(t.x-t.y*.803,t.y);
  float grooves=field(span*vec2(1.14,.021));
  float striations=field(span*vec2(.49,.011));
  float grazed=smoothstep(.21,.843,fres);
  float head=grazed*gauss((span.x-.413)*4.89)*gauss((span.y+1.38)*1.47);
  float edge=grazed*gauss((span.x-.34)*7.2)*gauss((span.y+1.42)*1.47);
  float ruts=pow(max(0.,grooves-.09),1.65);
  ruts+=.26*pow(abs(sin(79.*span.x)+.35*sin(101.*span.x)),3.);
  ruts*=.65+.35*gauss((t.y+1.)*.65);
  col+=vec3(1.,.604,.663)*head*(.133+.88*ruts+.11*striations);
  col+=vec3(.812,.935,.679)*edge*(.171+.72*ruts);
  col+=grazed*vec3(.267,.011,.064)*gauss((span.x-.676)*5.94)*gauss((span.y+.99)*1.64)*(.37+ruts);
  col+=vec3(.21,.076,.167)*gauss((t.x-.45)*.94)*gauss((t.y+1.811)*2.74)*smoothstep(.48,.68,streak);
  col+=vec3(.035,.043,.096)*smoothstep(.48,.68,streak);
  col*=vec3(.806,.756,.94);
  col+=grazed*vec3(.19,.065,.094)*gauss((span.x-.367)*6.)*gauss((span.y+1.21)*1.33);
  col+=grazed*vec3(.253,.239,.042)*gauss((span.x-.297)*6.3)*gauss((span.y+1.66)*1.4);
  col*=1.-.35*gauss((t.y+.63)*1.72);
  col+=vec3(.41,.011,.052)*gauss((t.x-.846)*4.27)*gauss((t.y+1.371)*1.38)*(.45+.69*facets);
  col+=vec3(.313,.028,.211)*gauss((t.x-.418)*8.)*gauss((t.y+.721)*3.44)*(.65+.71*facets);
  col+=grazed*vec3(.451,.171,.219)*stripe(span.x-.619,.008)*gauss((t.y+1.02)*3.86);
  col+=grazed*vec3(.326,.081,.152)*stripe(span.x-.536,.004)*gauss((t.y+1.101)*3.93);
  col+=grazed*vec3(.32,.039,.093)*stripe(span.x-.723,.005)*gauss((t.y+1.137)*4.19);
  float sunset=gauss((p.x+19.4)*.162)*gauss((p.z+3.)*.339);
  float chip=field(t*vec2(.14,.86)+g*.029);
  col+=vec3(.851,.382,.053)*sunset*(.137+chip*chip);
  float charcoal=smoothstep(.616,.796,chip*.65+fine*.35);
  col*=1.-charcoal*mix(.27,.71,sunset);
  col*=1.-texture2D(shade,t/80.+.5).r*.94;
  col=mix(col,vec3(.55,.29,.58),1.-exp(-max(0.,dist-4.)*.029));
  gl_FragColor=vec4(col,1.);
}

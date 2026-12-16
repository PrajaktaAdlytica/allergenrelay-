import {SVGLoader} from 'three/examples/jsm/loaders/SVGLoader.js';
import * as T from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const {sin,cos,PI}=Math, X=PI/2, clamp=(v,l=0,h=1)=>Math.min(Math.max(l,v),h);
const colors=['ECECE9','6938bc','ffc817','252a35','c3c8ce','fcfbf6','401582','a39db2','abb1bb','b98854','915be2','dfe6f5','f2dc9c','2d4056'];
const ink=['faf2ed','a22a49','f4d064','42182d','e5dbda','fff8ec','701735','c38b93','cdbabe','bd8658','b15d78','f6eddc','ffea9a','4a2644'];
const W=0,P=1,Y=2,D=3,M=4,A=5,B=6,L=7,S=8,K=9,U=10,V=11,TAPE=12,G=13;
const vertex=`
attribute float code;
varying vec3 n,pt;
varying vec4 pigment;
uniform vec3 palette[22];
void main(){
  pt=(modelMatrix*vec4(position,1.)).xyz;
  n=mat3(modelMatrix)*normal;
  pigment=vec4(palette[int(code+.1)],code);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}
`;
const lighting=`// Linear working light. Environment directions stay fixed in the factory.
uniform highp sampler2DShadow lightDepth;
uniform mat4 sunView;
uniform vec3 sunDir;
uniform float evening, strength, tick;
float penumbra(vec3 p,vec3 N) {
  vec3 lp=(sunView*vec4(p+N*.011,1.)).xyz*.5+.5;
  if(strength<.01||abs(lp.x-.5)>.496||abs(lp.y-.5)>.496||lp.z<.0||lp.z>1.) return 1.;
  float bias=(.00024+.00054*(1.-clamp(dot(N,sunDir),0.,1.)));
  float lit=0.;
  vec2 uv=lp.xy;
  float rad=.00136;
  vec2 o=vec2(.21,.57);
  for(int k=0;k<9;k++){
    float d=texture(lightDepth, vec3(uv+o*rad,lp.z-bias));
    lit+=d;
    o=mat2(-.7374,.67549,-.67549,-.7374)*o*1.115;
  }
  return mix(1.,lit/9.,strength);
}
vec3 encode(vec3 x){
 // Roll off specular peaks while preserving pigment in the midtones.
 vec3 a=max(vec3(0.),x-.69);
 return pow(min(x,vec3(.69))+.31*a/(a+.31),vec3(.454545));
}
float bar(float v,float w,float b){return 1.-smoothstep(w,w+b,abs(v));}
float printNoise(vec2 p){return fract(52.982*fract(dot(floor(p),vec2(.06711056,.00583715))))-.5;}
vec3 studio(vec3 p,vec3 R,float r){
  vec3 sky=vec3(.50,.64,.78);
  vec3 sun=mix(vec3(1.,.89,.7),vec3(1.,.52,.24),evening);
  vec3 env=mix(vec3(.075,.083,.065),vec3(.028,.049,.043),smoothstep(-.9,-.15,R.y));
  env+=sky*(.09+.31*smoothstep(.04,.8,R.y));
  // Tall strip lights, clerestory and skylights with window bars.
  vec2 a=vec2(R.z+.028*p.z,R.y+.019*p.y);
  float band=bar(a.x-.38,.43,r)*bar(a.y-.23,.57,r);
  float mullion=bar(fract((a.x+.55)*3.9)-.5,.043,r*1.6);
  env+=sun*(1.72-.82*mullion)*band*smoothstep(.2,.57,-R.x);
  env+=sky*bar(a.x-.03,.42,r)*bar(a.y-.25,.67,r)*smoothstep(.32,.68,R.x)*1.26;
  env+=sun*bar(R.z+.37,.14,r)*max(R.y,0.)*1.55;
  env+=vec3(.47,.59,.54)*bar(a.y+.37,.064,r);
  env+=vec3(.23,.32,.31)*bar(a.y-.17,.035,r);
  env+=sun*bar(R.x+.32,.11,r)*max(0.,R.z)*.92;
  env+=sky*bar(R.x-.56,.18,r)*max(0.,R.z)*.53;
  return env;
}
vec3 shade(vec3 albedo,vec3 p,vec3 N,float steel,float polish,float paper,float glass,float visible){
  vec3 V=normalize(cameraPosition-p);
  vec3 R=reflect(-V,N);
  vec3 H=normalize(V+sunDir);
  float facing=clamp(dot(N,V),0.,1.);
  float up=.5+.5*N.y;
  float fres=pow(1.-facing,4.);
  float sun=max(0.,dot(N,sunDir))*visible;
  vec3 key=mix(vec3(1.46,1.335,1.14),vec3(1.62,.929,.512),evening);
  vec3 fill=mix(vec3(.108,.083,.067),vec3(.335,.414,.516),up)*(1.-.25*evening);
  float rim=max(0.,dot(N,normalize(vec3(.72,.51,-.76))));
  vec3 base=pow(max(albedo,vec3(.001)),vec3(2.2));
  // Soft bounce from the opposite bank of windows.
  float window=max(0.,dot(N,normalize(vec3(.55,.176,.66))));
  fill+=vec3(.115,.137,.147)*window;
  fill*=.76+.24*visible;
  vec3 c=base*(fill+sun*key+rim*vec3(.36,.47,.50));
  float rough=mix(.27,.048,polish);
  float grain=printNoise(vec2(p.x*6.+p.z*11.,p.y*370.))*(1.-smoothstep(.003,.026,fwidth(p.y)));
  float banding=.5+.5*sin((p.x+.6*p.z)*11.1+sin(p.y*4.)*.14);
  vec3 env=studio(p,R,rough+grain*.028);
  float glint=pow(max(dot(N,H),0.),mix(14.,110.,polish))*visible;
  c+=env*(.005+.052*polish*polish+.156*fres)+key*glint*(.029+.248*polish);
  c*=1.+grain*.023;
  c+=pow(rim,4.)*(.065+.45*fres)*vec3(.86,.93,1.);
  if(steel>.5){
    c=env*mix(vec3(.61,.67,.68),vec3(.82),fres)*(.68+.32*visible);
    c+=key*(.13*sun+glint*.58);
    c*=.93+grain*.155+.07*banding;
    c+=vec3(.16,.189,.205)*bar(R.y+.065,.039,.065);
    c+=vec3(.29,.275,.245)*bar(R.x-.69,.034,.072)*smoothstep(.13,.68,R.z);
  }
  if(glass>.5){
    vec3 reflection=mix(env,vec3(.071,.118,.154)+vec3(.87,.435,.177)*smoothstep(.07,.18,R.y)*(.86-.62*smoothstep(.14,.46,R.y)),evening);
    c=base*.31+reflection*(.151+.41*fres);
    c+=vec3(.12,.14,.15)*bar(p.x+1.31*p.y-.71*p.z-13.67,.064,.13);
  }
  if(paper>.5)c+=vec3(.012,.009,.006)*up;
  return c;
}
`;
const frag=lighting+`varying vec3 n,pt;
varying vec4 pigment;
uniform float time;
void main(){
 vec3 N=normalize(n);
 float k=pigment.a;
 float steel=float(abs(k-4.)<.1);
 float paper=float(abs(k-5.)<.1||abs(k-2.)<.1||abs(k-12.)<.1);
 float glass=float(abs(k-14.)<.1);
 float tire=float(abs(k-15.)<.1);
 float shine=mix(.50,.06,paper);
 shine=mix(shine,.91,steel);
 vec3 c=shade(pigment.rgb,pt,N,steel,shine,paper,glass,penumbra(pt,N));
 if(k>17.5&&k<19.5){
   float fiber=printNoise(vec2(pt.x+pt.z,pt.y)*vec2(167.,480.));
   float flute=cos(522.*(pt.x+pt.z))*max(0.,1.-fwidth(pt.x+pt.z)*95.);
   c*=.978+.089*fiber+.026*flute;
 }
 if(tire>.5)c=.48*pow(pigment.rgb,vec3(2.2))+.12*c;
 if(abs(k-16.)<.1)c+=vec3(1.4,1.06,.57);
 if(abs(k-17.)<.1)c+=vec3(.33,.74,.47)*(.8+.19*sin(time*2.7));
 c*=.69+.31*smoothstep(.04,.68,pt.y);
 gl_FragColor=vec4(encode(c),1.);
}
`;
const post=`
varying vec2 vUv;
uniform sampler2D depths,tex;
uniform vec2 res;
uniform vec3 edgeInk,trace;uniform float engraved,dpr,viewW;
uniform float focalDistance, wire, fade, mode, dawn, scan;
float Z(vec2 u){return .08/(1.0-texture2D(depths,u).x*.999652174);}
float rand(vec2 p){return fract(52.982*fract(dot(floor(p),vec2(.06711056,.00583715))));}
void main(){
  vec2 uv=vUv;vec2 px=1./res;
  float z=Z(uv);vec3 gold=vec3(.97,.79,.33);vec3 black=edgeInk;
  vec4 raw=texture2D(tex,uv);vec3 col=raw.rgb;
  if(raw.a>.38&&raw.a<.66){gl_FragColor=vec4(col,1.);return;}
  vec2 P=gl_FragCoord.xy;float seed=rand(P);float o=0.;float edge=0.;
  float u=viewW/res.x;
  float a=seed*6.283;
  vec2 dir=vec2(cos(a),sin(a));float occ=0.;
  if(z>208.){ gl_FragColor=vec4(0.);return; }
  // Aperture closes as the camera clears the belt. Leave print in focus.
  float blurRadius=min(5.5,29.*abs(1.-focalDistance/z))*dawn*dpr;
  if(blurRadius>.52){
    vec2 a=vec2(.29,.17);
    float samples=1.;
    for(int i=0;i<12;i++){
      vec4 tap=texture2D(tex,uv+px*a*blurRadius);
      float weight=step(.8,tap.a);
      col+=tap.rgb*weight;
      samples+=weight;
      a=mat2(-.7374,.67549,-.67549,-.7374)*a*1.109;
    }
    col/=samples;
  }
  for(int i=0;i<8;i++){
    float r=.024+.42*pow(float(i+1)/8.,2.);
    float zd=z-Z(uv+px*dir*r/u);
    occ+=smoothstep(.012,r*.82+.03,zd)*(1.-smoothstep(.08,.94,zd));
    dir=mat2(-.7374,.67549,-.67549,-.7374)*dir;
  }
  occ=occ/8.;
  col*=1.-occ*.52;
  col*=1.-dawn*min(.27,.985*dot(uv-.5,uv-.5));
  if(engraved>.5){
    float t=max(1.,.77*dpr);
    vec2 x=vec2(t*px.x,0.),y=vec2(0.,t*px.y);
    float d=max(abs(Z(uv+x)+Z(uv-x)-2.*z),abs(Z(uv+y)+Z(uv-y)-2.*z));
    edge=smoothstep(.015,.098,d);
    col*=1.-edge*.022;
    col+=(seed-.5)*.006;
  }else{
    col+=(seed-.5)*.019;
  }
  float bar=1.-smoothstep(0.,.038,abs(uv.x-scan));
  float b=fract(dot(P,vec2(.008,.005)));
  vec3 neon=trace;
  float contour=edge*.76+.22*step(.994,seed)+.19*pow(b,8.)+.18*bar;
  vec3 wireColor=mix(edgeInk*.72,neon,min(1.,contour+bar*.41));
  float wt=wire;
  col=mix(col,wireColor,wt);
  float op=mix(1.,.43+.57*min(1.,contour*1.6),wt);
  col=mix(col,(col*vec3(.93,.79,.63)+vec3(.12,.052,.01))*(.54+.63*uv.x)+vec3(.26,.146,.06)*smoothstep(.45,.94,uv.x),dawn*.29);
  gl_FragColor=vec4(col,op*(1.-fade));
}
`;
export function engine(canvas){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,powerPreference:'high-performance',antialias:false,preserveDrawingBuffer:true})
 const scene=new T.Scene(), cam=new T.PerspectiveCamera(32,1,.08,230)
 const map=new T.WebGLRenderTarget(2,2,{depthTexture:new T.DepthTexture(2,2),minFilter:T.LinearFilter,magFilter:T.LinearFilter});
 const engr={value:0},pal={value:[]},clock={value:0},res={value:new T.Vector2(2,2)},dpr={value:1},viewW={value:15}
 const edgeInk={value:new T.Vector3()},trace={value:new T.Vector3()}
 // Window light and a single shared depth atlas for all stations.
 const sunDir=new T.Vector3(-.72,1.18,.72).normalize()
 const sunCam=new T.OrthographicCamera(-10,10,10,-10,.1,52)
 const sideLen=1280
 const sunMap=new T.WebGLRenderTarget(sideLen,sideLen,{depthTexture:new T.DepthTexture(sideLen,sideLen,T.UnsignedIntType),minFilter:T.NearestFilter,magFilter:T.NearestFilter})
 sunMap.depthTexture.compareFunction=T.LessEqualCompare
 sunMap.depthTexture.magFilter=sunMap.depthTexture.minFilter=T.LinearFilter
 const depthOnly=new T.MeshBasicMaterial({colorWrite:false,side:T.DoubleSide})
 const lightUniforms={sunDir:{value:sunDir},sunView:{value:new T.Matrix4()},lightDepth:{value:sunMap.depthTexture},evening:{value:0},strength:{value:1},tick:clock}
 const focalDistance={value:1}
 const mat=new T.ShaderMaterial({vertexShader:vertex,fragmentShader:frag,uniforms:{...lightUniforms,edgeInk,palette:pal,engraved:engr,time:clock}})
 const postScene=new T.Scene(),screen=new T.OrthographicCamera(-1,1,1,-1,0,2)
 const wire={value:0},fade={value:0},mode={value:0},dawn={value:0},scan={value:0}
 const fx=new T.ShaderMaterial({transparent:true,vertexShader:'varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:post,uniforms:{focalDistance,trace,edgeInk,tex:{value:map.texture},depths:{value:map.depthTexture},engraved:engr,dpr,res,viewW,wire,fade,mode,dawn,scan}})
 postScene.add(new T.Mesh(new T.PlaneGeometry(2,2),fx))
 const swatches=[colors,ink].map(set=>set.map(t=>new T.Color(parseInt(t,16)).convertLinearToSRGB()))
 // Geometry is combined by moving assembly to keep the draw count independent of detail.
 let pos=[],nm=[],id=[],ix=[]
 function bake(){
   let g=new T.BufferGeometry()
   g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nm,3));g.setAttribute('code',new T.Float32BufferAttribute(id,1));g.setIndex(ix)
   let m=new T.Mesh(g,mat);scene.add(m);pos=[];nm=[];id=[];ix=[];return m
 }
 const unit=new T.BoxGeometry()
 function put(g,x,y,z,k,rx=0,ry=0,rz=0,scale=null){
   let m=new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz));if(scale)m.scale(scale)
   let a=g.attributes.position,b=g.attributes.normal,v=new T.Vector3(),q=id.length
   for(let j=0;j<a.count;j++){v.fromBufferAttribute(a,j).applyMatrix4(m);pos.push(v.x+x,v.y+y,v.z+z);v.fromBufferAttribute(b,j).transformDirection(m);nm.push(v.x,v.y,v.z);id.push(k)}
   if(g.index){for(let j of g.index.array)ix.push(j+q)}else for(let j=0;j<a.count;j++)ix.push(q+j)
 }
 const house=new SVGLoader().parse("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 96\"><path fill=\"#163D30\" d=\"M0 77Q7 77 11 68L32 16Q36 3 53 3Q48 6 55 21L43 23 39 14 11 78H21V82H0ZM47 33 58 55 74 61 62 33Z\"/><path fill=\"#754332\" d=\"M8 52Q1 33 23 29L21 35Q10 38 8 52ZM33 27C92 11 103 53 72 60L65 55C85 48 77 21 31 33ZM36 36H48V51H36ZM36 61Q36 85 25 93Q37 87 55 88Q46 85 48 62Z\"/><path fill=\"#163D30\" d=\"M6 73C20 40 62 46 78 72Q93 94 99 76C99 98 76 96 64 77Q39 40 6 73Z\"/></svg>").paths.flatMap((path,j)=>SVGLoader.createShapes(path).map(shape=>{
  const g=new T.ShapeGeometry(shape,8);g.translate(-50,-48,0);g.scale(.01,-.01,1)
  const buf=g.index.array;for(let a=0;a<buf.length;a+=3){[buf[a],buf[a+2]]=[buf[a+2],buf[a]]}
  g.computeVertexNormals();return [g,j===1?K:D]
 }))
 function stamp(x,y,z,width,reverse=false){for(const [g,k] of house)put(g,x,y,z,k,0,reverse?PI:0,0,new T.Vector3(width,width,width))}
 const box=(x,y,z,w,h,d,k,r=0,rot=0,rz=0)=>r?put(new RoundedBoxGeometry(w,h,d,r>.036?2:1,r),x,y,z,k,0,rot,rz):put(unit,x,y,z,k,0,rot,rz,new T.Vector3(w,h,d))
 const cy=(x,y,z,r,h,k,rot=0,top=r,N=32)=>put(new T.CylinderGeometry(top,r,h,N),x,y,z,k,rot===1?X:0,0,rot===2?X:0)
 const p=(...q)=>new T.Vector3(...q)
 function pipe(pts,r=.08,k=M){
   let path=new T.CurvePath(),pt=pts.map(a=>p(...a)),start=pt[0]
   for(let i=1;i<pt.length-1;i++){
     let mid=pt[i],d=Math.min(.25,.37*mid.distanceTo(pt[i-1]),.37*mid.distanceTo(pt[i+1]))
     let a=mid.clone().lerp(pt[i-1],d/mid.distanceTo(pt[i-1])),b=mid.clone().lerp(pt[i+1],d/mid.distanceTo(pt[i+1]))
     path.add(new T.LineCurve3(start,a));path.add(new T.QuadraticBezierCurve3(a,mid,b));start=b
   }
   path.add(new T.LineCurve3(start,pt.at(-1)))
   put(new T.TubeGeometry(path,pts.length*10,r,10,false),0,0,0,k)
 }
 // Extend the production floor under the entire line.
 box(0,-.095,0,38,.28,11,W,.05)
 for(let z of [-3.66,3.68,3.84])box(0,.07,z,35,.015,.061,P)
 for(let x=-14;x<14;x+=.44)box(x,.076,3.42,.21,.016,.29,Math.abs(x)>3?Y:S,0,.52)
 for(let xx of [-1,1]){
   box(9.8*xx,1.13,2,8,.21,1.35,D)
   for(let i=0;i<50;i++)cy(xx*(6+i*.159),1.255,2,.074,1.32,M,1,.074,12)
   for(let z of [1.28,2.72]){
    box(9.8*xx,1.179,z,8,.306,.114,P,.027)
    for(let y of [1.48,1.65])cy(9.8*xx,y,z,.028,8,M,2)
    for(let i=0;i<6;i++)box((6.4+i*1.33)*xx,.77,z,.095,1.62,.09,M)
   }
 }
 // Cylindrical wash tanks, bolted lids, valves, pipes and motor fins.
 function tank(x,z,h,R){
  for(let i=0;i<4;i++){let a=i*X+.55,xx=x+.75*R*cos(a),zz=z+.75*R*sin(a);cy(xx,.61,zz,.089,1.06,M);cy(xx,.128,zz,.157,.1,D)}
  cy(x,.87,z,.32,.62,S,0,R,48);cy(x,(1.18+h)*.5,z,R,h-1.18,M,0,R,56)
  cy(x,h+.12,z,R,.24,M,0,R*.73,56)
  for(let y of [1.16,1.26,h-.1,h+.02])cy(x,y,z,R+.042,.055,M,0,R+.042,48)
  cy(x,1.72,z,R+.017,.47,M,0,R+.017,56)
  for(let y of [1.43,2.02])cy(x,y,z,R+.02,.044,B,0,R+.02,56)
  for(let i=0;i<16;i++){let a=i*PI/8;cy(x+R*cos(a),h,z+R*sin(a),.052,.21,D,0,.052,6)}
  cy(x,h+.28,z,.43,.15,M);cy(x,h+.43,z,.23,.25,D);cy(x,h+.76,z,.33,.62,P)
  for(let i=0;i<20;i++)box(x+.34*cos(i*PI/10),h+.74,z+.34*sin(i*PI/10),.045,.51,.047,B,0,-i*PI/10)
  cy(x,h+1.08,z,.38,.12,M);cy(x,h+1.17,z,.33,.08,P,0,.28)
  for(let i of [-1,1]){cy(x+.5*i,h+.32,z+.27,.159,.17,M);cy(x+.5*i,h+.49,z+.27,.07,.21,M)}
  cy(x,h-.53,z+R,.23,.17,D,1);cy(x,h-.53,z+R+.1,.196,.04,A,1);box(x-.028,h-.49,z+R+.134,.014,.164,.021,D,0,0,.62)
  cy(x,h-.53,z+R+.151,.023,.023,D,1)
  put(new T.TorusGeometry(.21,.015,7,40),x,h-.53,z+R+.103,M)
  for(let j=0;j<13;j++){
    const a=-2.18+j*.364
    box(x+.154*sin(a),h-.53+.154*cos(a),z+R+.128,.013,j%3?.019:.041,.012,j>9?K:D,0,0,-a)
  }
  for(let y of [2.2,h-.25])box(x-.48,y,z+R*.92,.15,.09,.22,D)
  cy(x-.48,(2.2+h-.25)*.5,z+R*1.02,.048,h-2.45,Y)
 }
 tank(-4.23,-1.45,4.14,1.15);tank(-1.77,-2.05,3.58,.93)
 for(let [x,z,y] of [[-4.23,-1.45,4.14],[-1.77,-2.05,3.58]]){
  pipe([[x-.5,y+.42,z+.27],[x-.5,y+.94,z+.27],[x-1.37,y+.94,z+.27],[x-1.37,.47,z+.27],[x,.47,z+.27],[x,1,z+.27]],.093)
  for(let b of [1,2.77,y+.13])cy(x-1.37,b,z+.27,.14,.12,M)
  pipe([[x+.5,y+.4,z+.27],[x+.5,5.56,z+.27],[x+.5,5.56,-2.85],[1.34,5.56,-2.85],[1.34,3.3,-2.85]],.083)
 }
 // Elevated access walk, rail and anti-slip stair treads.
 box(.23,2.71,-.29,5.96,.16,1.36,S,.032);box(.23,2.62,.375,5.98,.17,.09,D)
 for(let q of [-2.58,-.22,2.96])for(let z of [-.85,.22]){box(q,1.37,z,.1,2.55,.1,M);box(q,.13,z,.26,.12,.26,D)}
 for(let j=0;j<2;j++){let z=j===0?.32:-.85
  for(let i=0;i<6;i++)cy(-2.58+i*1.115,3.19,z,.031,.89,Y)
  for(let y of [3.18,3.66])pipe([[-2.62,y,z],[3.17,y,z],[5.67,y-2.51,z]],.042,Y)
  for(let i=0;i<3;i++)cy(3.25+i*1.15,3.14-i*1.15,z,.035,.84,Y)
  box(4.46,1.39,z,3.75,.14,.087,M,0,0,-PI/4)
 }
 for(let i=0;i<11;i++){box(3.18+i*.24,2.69-i*.239,-.27,.27,.083,1.21,D);box(3.303+i*.24,2.74-i*.239,-.27,.043,.03,1.2,Y)}
 // Motors, cabinets, manifold and ducts.
 for(let j=0;j<3;j++){
 let x=.36+j*1.47;box(x,1.63,-2.46,1.42,3.08,1.56,W,.078);box(x,1.72,-1.66,1.29,2.61,.055,L);box(x,3.19,-2.46,1.44,.17,1.59,P,.04);cy(x,3.39,-2.46,.29,.26,M)
 for(let u=0;u<9;u++)box(x,3.29,-2.9+.094*u,.86,.03,.028,D)
 pipe([[x,3.43,-2.49],[x,4.46,-2.49],[x,4.46,.66],[x,3.1,.66]],.085,M)
 }
 // Roller conveyor and guide rails.
 const z=2
 box(0,1.13,z,11.77,.21,1.35,D)
 for(let i=0;i<74;i++)cy(-5.82+i*.159,1.255,z,.074,1.32,M,1,.074,12)
 for(let i of [-1,1]){
 let b=z+i*.72
 box(0,1.179,b,11.92,.306,.114,P,.027);box(0,1.25,b+i*.056,11.9,.032,.019,U)
 for(let j=-5.4;j<=5.4;j+=1.33){
 box(j,.59,b,.115,1,.12,S);box(j,.147,b,.26,.133,.27,D);box(j,1.39,b,.043,.40,.056,M);cy(j,1.15,b+i*.08,.052,.11,S,1,.052,6)
 }
 for(let y of [1.432,1.561])cy(0,y,b,.017,11.75,M,2)
 }
 function portal(x,wd,h,col){
 for(let s of [-1,1]){
 let zz=z+s*.998
 box(x,h/2,zz,wd,h-.16,.44,M,.024)
 box(x,1.21,zz+s*.216,wd-.168,1.917,.057,20,.011)
 box(x,1.21,zz+s*.229,wd-.205,1.881,.05,W,.012)
 box(x,1.86,zz+s*.245,wd-.233,.376,.024,col,.007)
 for(const u of [-1,1]){
   box(x-wd*.375,1.20+u*.514,zz+s*.27,.055,.218,.06,M,.008)
   for(const v of [-1,1])cy(x+u*wd*.364,1.17+v*.837,zz+s*.259,.023,.021,20,1,.023,6)
 }
 box(x+wd*.293,1.282,zz+s*.262,.115,.329,.031,D,.012)
 box(x+wd*.293,1.277,zz+s*.291,.055,.27,.048,M,.011)
 for(let k=0;k<12;k++)box(x-.235+k*.032,1.419,zz+s*.261,k%3?.013:.021,.105,.007,D)
 box(x,1.01,zz+s*.259,wd*.8,.024,.012,M)
 for(let j=0;j<5;j++)box(x,.53+.084*j,zz+s*.26,wd*.64,.03,.034,D)
 box(x,h-.76,zz+s*.26,wd*.65,.38,.04,D,.018)
 box(x,h-.76,zz+s*.285,wd*.58,.302,.025,14,.012)
 for(let i=0;i<8;i++)box(x-.283+i*.081,h-.798,zz+s*.301,.044,.075+.09*(1+sin(i*1.24)),.012,i>5?16:17)
 for(let i of [-1,1])cy(x+i*wd*.368,1.674,zz+s*.258,.033,.042,M,1,.033,6)
 for(let j=0;j<3;j++)cy(x-.21+.21*j,1.83,zz+s*.27,.062,.074,[D,Y,A][j],1)
 }
 box(x,h-.084,z,wd+.04,.44,2.46,col,.035)
 box(x,h-.35,z,wd-.18,.2,1.5,D,.027)
 for(let i=0;i<6;i++)box(x,h+.14,z-.5+i*.16,wd*.63,.02,.061,B)
 }
 portal(-5.55,1.38,2.94,P);portal(5.53,1.45,2.98,P)
 // Filling manifold, height-adjustable nozzles.
 box(-2.37,3.08,2,2.28,.24,1.44,W,.065);box(-2.37,3.31,2,1.89,.27,1.06,P,.067)
 for(let j=0;j<4;j++){
 let x=-3.07+.46*j
 cy(x,2.82,2,.127,.43,M);cy(x,2.555,2,.046,.16,D,0,.108)
 pipe([[x,3.29,2],[x,3.96,2],[x,3.96,.59],[x,2.31,.59]],.054,M)
 }
 for(let xx of [-3.39,-1.35])for(let zz of [1.31]){cy(xx,2.07,zz,.055,1.93,M);cy(xx,2.83,zz,.094,.22,D)}
 for(let xx of [-3.39,-1.35]){
   box(xx,2.881,1.813,.154,.135,1.174,M,.019)
   box(xx,2.63,1.59,.115,.84,.116,D,.015,0,0)
   cy(xx,2.89,2.42,.057,.04,D,1,.057,6)
 }
 // Roll-fed packaging machine with spindle, take-up reel and peel plate.
 let x=1.38
 box(x,1.91,1.06,1.81,3.61,.55,B,.08);box(x,2.565,1.948,1.52,.154,1.55,P,.04)
 box(x,3.06,1.45,2.57,1.27,.16,P,.04)
 for(let xx of [.57,2.25]){cy(xx,3.59,1.91,.116,1.31,M,1);cy(xx,3.59,2.09,.74,.57,A,1,.74,52);cy(xx,3.59,2.38,.69,.036,W,1,.69,52);cy(xx,3.59,2.426,.19,.106,D,1);cy(xx,3.59,2.5,.13,.12,M,1)}
 for(let i=0;i<4;i++){cy(.52+i*.58,2.67,2,.083,.94,M,1)}
 box(1.39,2.67,2.51,1.99,.18,.08,Y);box(1.42,2.452,2,.63,.065,.72,M)
 // Guide bar, retainer plates, optical interrupter and indicator lens.
 for(let xx of [.54,2.26]){
  cy(xx,2.67,2.575,.069,.071,M,1)
  cy(xx,2.67,2.621,.032,.041,G,1,.032,6)
  box(xx,2.55,2.742,.104,.102,.055,D,.015)
  box(xx,2.55,2.78,.067,.031,.026,17,.008)
 }
 box(1.38,2.576,2.731,.98,.033,.025,M)
 for(let i=0;i<15;i++)box(.96+i*.06,2.673,2.561,.009,i%5?.039:.093,.026,G)
 // Radial pump flanges and measuring tubes
 for(let j=0;j<7;j++){
  const xx=-4.99+j*.98
  box(xx,1.13,2.799,.054,.125,.046,D)
  for(let i=0;i<3;i++)box(xx+.15+i*.084,1.17,2.79,.043,.07,.042,W,0,0,-.44)
 }
 for(let xx of [.57,2.25]){
  for(let h of [.62,.58,.54,.30,.26])put(new T.TorusGeometry(h,.0052,5,72),xx,3.59,2.405,S)
 }
 for(let xx of [-4.23,-1.77]){
  let z=xx===-4.23?-1.45:-2.05
  for(let j=0;j<6;j++){
   const y=1.33+.15*j
   cy(xx,y,z,(xx===-4.23?1.15:.93)+.023,.015,j%2?B:M,0,undefined,56)
  }
 }
 // Front station label, control screen, screws, pneumatic lines.
 box(1.32,.57,2.49,2.03,.99,1.05,W,.049);box(1.3,.61,3.02,1.83,.79,.035,P,.025)
 for(let xx of [.51,2.08])for(let yy of [.33,.89])cy(xx,yy,3.053,.049,.038,M,1,.049,6)
 for(let x of [3.41,-4.2]){
  cy(x,1.4,1,.061,2.59,M);cy(x,2.67,1,.115,.17,D);cy(x,2.86,1,.093,.24,Y);cy(x,3.04,1,.093,.11,D)
  box(x,1.74,2.81,.088,1.31,.093,M);box(x,2.22,2.87,.87,.72,.18,W,.052);box(x,2.25,2.967,.744,.52,.025,D);box(x,2.25,2.99,.63,.408,.012,14);
  for(let j=0;j<4;j++)box(x-.19+.127*j,2.2,3.002,.059,.1+j*.062,.01,j===3?Y:17)
 }
 // Number 03 on front plate
 for(let j=0;j<2;j++){
  let xx=1.11+j*.41
  for(let a of [-1,1])box(xx,.61+.225*a,3.044,.289,.061,.012,A)
  if(j)box(xx,.61,3.044,.25,.06,.012,A)
  box(xx+.12,.61,3.044,.062,.47,.012,A)
  if(!j)box(xx-.12,.61,3.044,.062,.47,.012,A)
 }
 bake()
 const moving=[]
 function assembly(x,y,z,speed){
 const m=bake();m.position.set(x,y,z);moving.push({m,speed});return m
 }
 for(let xx of [.57,2.25]){
  for(let i=0;i<8;i++){let a=i*PI/4;box(cos(a)*.407,sin(a)*.407,.017,.38,.032,.028,i===1?Y:S,0,0,a)}
  for(let i=0;i<4;i++){let a=i*X;cy(.091*cos(a),.091*sin(a),.195,.027,.049,D,1,.027,8)}
  put(new T.TorusGeometry(.645,.013,8,64),0,0,.029,M)
  put(new T.TorusGeometry(.183,.018,8,48),0,0,.074,M)
  for(let step=0;step<8;step++){
    const a=step*PI/4
    cy(.591*cos(a),.591*sin(a),.039,.023,.026,G,1,.023,8)
    box(.429*cos(a),.429*sin(a),.034,.316,.014,.018,M,0,0,a)
  }
  cy(0,0,.198,.064,.067,M,1,.064,6)
  cy(0,0,.234,.031,.013,G,1,.031,6)
  assembly(xx,3.59,2.405,-1.12)
 }
 // Cartons fold shut at the top with wraparound tape and a printed lot barcode.
 box(0,.439,0,.821,.868,.828,18,.009)
 // Folded flaps, kraft tape and paper fibre at the open end of the seam.
 for(const sg of [-1,1]){
   box(.206*sg,.874,0,.409,.012,.827,18,.003)
   box(0,.799,.415*sg,.141,.159,.004,19)
   box(0,.8,.418*sg,.006,.159,.004,K)
   box(0,.044,.416*sg,.137,.073,.004,19)
 }
 box(0,.882,0,.141,.004,.833,19)
 box(0,.884,0,.005,.004,.834,K)
 box(0,.428,.416,.548,.379,.005,A)
 box(0,.55,.421,.546,.099,.006,Y)
 box(-.141,.548,.425,.204,.025,.005,D)
 for(let j=0;j<3;j++)box(-.165,.447-j*.028,.424,.164-.033*j,.012,.005,G)
 for(let i=0;i<31;i++)box(-.231+i*.015,.318,.424,i%3?.006:.013,.091,.005,15)
 for(let i=0;i<6;i++)for(let j=0;j<5;j++)if((i*j+2*i+j)%5<3)box(.13+i*.018,.39+j*.018,.424,.017,.017,.005,D)
 for(let sg of [-1,1]){
   box(.411*sg,.41,0,.005,.216,.312,A)
   for(let j=0;j<5;j++)box(.415*sg,.352+j*.029,.012*j,.004,.012,.228-.023*j,D)
   for(let j=0;j<2;j++)box(.413*sg,.71,-.31+.047*j,.004,.12,.018,G)
 }
 const carton=bake(), carts=[carton];for(let i=1;i<23;i++){let m=carton.clone();carts.push(m);scene.add(m)}
// Oat Crisps study. Each face is printed once before the first frame.
function cartonMaps(pal){
 const ink='#594334',cream='#f8f8ef',sun='#F2CDD4',ivory='#f8f8ef'
 function face(side){
  const c=document.createElement('canvas');c.width=side==1?600:900;c.height=side===2?600:960
  const g=c.getContext('2d'),w=c.width,h=c.height
  const rect=(x,y,a,b,col)=>{g.fillStyle=col;g.fillRect(x,y,a,b)}
  function type(msg,x,y,sz,font='Archivo',weight=650,color=ink,tracking=-2,align='center'){
   g.font=weight+' '+sz+'px "'+font+'"';g.textAlign=align;g.letterSpacing=tracking+'px';g.fillStyle=color;g.fillText(msg,x,y)
  }
  function rule(x,y,a,b,k=ink,d=2){g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.strokeStyle=k;g.lineWidth=d;g.stroke()}
  function circle(x,y,r,color){g.fillStyle=color;g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.fill()}
  function grain(x,y,angle,sc,col){
    g.save();g.translate(x,y);g.scale(sc,sc);g.rotate(angle)
    g.strokeStyle=col;g.lineWidth=4;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(10,-95,0,-219);g.stroke()
    for(let i=0;i<6;i++)for(let s of [-1,1]){
      g.save();g.translate(3+5*s,-96-i*21+(s<0?-8:0));g.rotate(s*(.86-i*.07))
      g.fillStyle=col;g.beginPath();g.moveTo(0,0);g.bezierCurveTo(-19,-12,-6,-35,1,-40);g.bezierCurveTo(17,-27,10,-8,0,0);g.fill();rule(0,-31,1,-59,col,1.8);g.restore()
    }
    g.restore()
  }
  rect(0,0,w,h,cream)
  if(side===0){
    type('G R A I N   &   M I L L',450,94,31,'DM Sans',650,ink,2.1)
    type('Oat',445,306,238,'Archivo',620,ink,-13)
    type('Crisps',441,494,222,'Archivo',620,ink,-13)
    circle(454,704,173,sun)
    for(let i of [-1,1])for(let j=0;j<4;j++)grain(450+i*(237+j*74),791+j*15,i*(.29-j*.18),.92+j*.15,ink)
    function hill(y,mid,end,col){g.fillStyle=col;g.beginPath();g.moveTo(0,y);g.quadraticCurveTo(420,mid,w,end);g.lineTo(w,h);g.lineTo(0,h);g.fill()}
    hill(697,782,634,'#'+pal[5]);hill(631,687,852,'#'+pal[6]);hill(826,654,709,'#'+pal[6]);hill(740,865,764,ink)
    for(let i=0;i<13;i++){g.beginPath();g.moveTo(-10,680+i*7);g.quadraticCurveTo(228,687+i*11,575,801);g.strokeStyle='#f4e4a5';g.lineWidth=2;g.stroke()}
    for(let i=0;i<8;i++){g.beginPath();g.moveTo(910,746+i*7);g.quadraticCurveTo(720,739+i*10,529,800);g.strokeStyle='#ffe5a5';g.lineWidth=1.6;g.stroke()}
    rect(0,806,900,154,ink);type('L O T   L – 2 4 8',450,891,39,'JetBrains Mono',600,ivory,-1)
    type('OC-12',108,887,31,'DM Sans',600,cream,.2);type('120 g',790,887,32,'DM Sans',600,cream,0)
    for(let x of [212,687])rule(x,852,x,901,cream)
  }else if(side===1){
    rect(0,0,w,h,ink)
    type('Lot record',300,156,90,'Archivo',630,cream,-4)
    const row=(label,val,y)=>{rule(57,y,543,y,'#'+pal[8],2);type(label,60,y+60,32,'DM Sans',550,'#fff0e1',0,'left');type(val,540,y+60,34,'JetBrains Mono',580,cream,-1,'right')}
    row('Lot','L-248',221);row('Line','03',312);row('Start','08:20',403);row('SKU','OC-12',494)
    rect(55,647,490,205,cream)
    for(let x=77,i=0;x<520;i++){let k=[7,4,3,6,10,7,4,8,3,5,4,7,6][i%13];if(i%2===0)rect(x,674,k,111,ink);x+=k}
    type('0 0 3    2 4 8    1 2',300,827,25,'JetBrains Mono',600,ink,0)
    type('ILLUSTRATIVE PACK',300,912,24,'DM Sans',600,cream,3)
  }else{
    rect(0,0,w,h,sun);for(let y of [39,559])rule(0,y,w,y,ink,4)
    type('Oat Crisps',450,361,149,'Archivo',640,ink,-7)
    type('L O T   L – 2 4 8',450,465,36,'JetBrains Mono',600,ink,0)
  }
  // Printed register marks, folding crease and a glued top flap.
  if(side===2){
    rect(0,0,w,32,'#c49c88');rect(0,3,w,22,'#dfb4ac')
    rect(0,29,w,4,'#69432d');rect(0,34,w,4,'#fff0e7')
    for(let i=0;i<48;i++)rect(65+16*i,536,7,2,ink)
    type('LINE 03   /   OC-12      08:20',451,116,24,'JetBrains Mono',550,ink,1.4)
  }
  if(side===0){
    for(const xx of [23,868])for(let i=0;i<4;i++)rect(xx+i*2,25,1,36,ink)
    rule(40,922,860,922,'#b79871',1)
    type('GRAIN & MILL    /    CRISPS    •    OC-12     /     03',450,944,12,'JetBrains Mono',600,cream,1.8)
  }
  let seed=7
  let pix=g.getImageData(0,0,w,h)
  for(let k=0;k<pix.data.length;k+=4){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let f=(seed/4294967296-.48)*19;for(let j=0;j<3;j++)pix.data[k+j]+=f}
  g.putImageData(pix,0,0)
  let tex=new T.CanvasTexture(c);tex.anisotropy=4;return tex
 }
 return [face(0),face(1),face(2)]
}
 // Tileable fibre height field. Low-frequency pulp variation is separated
 // from the relief so it can be mipmapped without a shimmering specular edge.
 function paperStock(){
   let seed=19
   const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
   const size=768
   const h=new Float32Array(size*size)
   const data=new Uint8Array(size*size*4)
   for(let i=0;i<h.length;i++)h[i]=(rand()-.5)*.51
   for(let i=0;i<91000;i++){
     const x=rand()*size,y=rand()*size,ang=rand()*3.14+.36*sin(x*.018)
     const len=3+rand()*15,dx=cos(ang),dy=sin(ang)*.68
     const weight=(rand()-.5)*.64
     for(let j=0;j<len;j++){
       const fx=x+dx*j,fy=y+dy*j+.55*sin(j*.32)
       const u=Math.floor(fx),v=Math.floor(fy)
       h[(v+size)%size*size+(u+size)%size]+=weight*sin(PI*j/len)
     }
   }
   for(let i=0;i<h.length;i++){
     const u=i%size,v=(i-u)/size
     data[i*4]=128+116*clamp(h[i]-h[v*size+(u+1)%size],-1,1)
     data[i*4+1]=128+116*clamp(h[i]-h[(i+size)%h.length],-1,1)
     data[i*4+2]=128+116*clamp(h[i],-1,1)
     data[i*4+3]=255
   }
   const tx=new T.DataTexture(data,size,size)
   tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.generateMipmaps=true
   tx.minFilter=T.LinearMipMapLinearFilter;tx.magFilter=T.LinearFilter;tx.needsUpdate=true
   return tx
 }
 const stock=paperStock()

 const maps=cartonMaps(window.currentPalette)
 const special=new T.Group();scene.add(special)
 const lifted={value:0}
 const printMats=maps.map((tex,j)=>new T.ShaderMaterial({
  uniforms:{...lightUniforms,lifted,stock:{value:stock},art:{value:tex},side:{value:j}},
  vertexShader:`varying vec2 st; varying vec3 normalW,worldP,rail;
  void main(){
    st=uv;
    normalW=mat3(modelMatrix)*normal;
    vec3 across=abs(normal.x)>.7?vec3(0.,0.,-sign(normal.x)):vec3(normal.z<-.69?-1.:1.,0.,0.);
    rail=mat3(modelMatrix)*across;
    worldP=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,
  fragmentShader:lighting+`varying vec2 st;
varying vec3 normalW,worldP,rail;
uniform sampler2D art,stock; uniform float lifted;
uniform float side;
void main(){
 vec3 N=normalize(normalW);
 vec2 uv=st;
 vec2 toFold=min(uv,1.-uv);
 float edge=min(toFold.x,toFold.y);
 vec2 warp=.007*vec2(sin(14.*uv.x+27.*uv.y),cos(23.*uv.x-13.*uv.y));
 vec3 fibres=texture2D(stock,uv*1.49+warp).rgb-.5;
 vec3 texel=texture2D(art,uv+fibres.xy*.00026).rgb;
 vec3 tangent=normalize(rail);
 vec3 bitangent=normalize(cross(N,tangent));
 vec3 V=normalize(cameraPosition-worldP);
 float lid=step(1.5,side);
 float groove=exp(-18000.*pow(abs(toFold.x-.017),2.));
 float crimp=exp(-23000.*pow(abs(toFold.y-.015),2.));
 vec2 lines=vec2(groove,crimp)*sign(.5-uv);
 vec2 wave=.005*vec2(sin(uv.x*9.+uv.y),cos(uv.x*3.-uv.y*8.));
 vec2 slope=wave+fibres.xy*.086+.035*lines;
 N=normalize(N+tangent*slope.x+bitangent*slope.y);
 float ink=1.-smoothstep(.23,.7,texel.r);
 float face=1.-step(.5,side);
 float varnish=ink*face*smoothstep(.45,.53,uv.y);
 float cut=1.-smoothstep(.0003,.0032,edge);
 float seam=bar(uv.y-.946,.0013,.0024)*lid;
 texel=mix(texel,vec3(.75,.575,.385),cut*.38);
 texel*=1.-.44*seam-.073*(groove+crimp)+.075*fibres.z;
 float sun=mix(penumbra(worldP,N),1.,lifted);
 vec3 c=shade(texel,worldP,N,0.,.06+.47*varnish,1.,0.,sun);
 float facing=max(dot(V,N),0.);
 float streak=dot(reflect(-V,N),normalize(vec3(-.61,.26,.81)))+.18*uv.x;
 c+=vec3(1.,.88,.64)*(.023+.048*varnish)*bar(streak-.899,.021,.128);
 c*=.81+.211*uv.y;
 c*=1.-.22*exp(-uv.y*29.)*(1.-lifted);
 c+=vec3(.054,.042,.032)*pow(1.-facing,3.);
 gl_FragColor=vec4(encode(c),.5);

}
`
 }))
 function colorScene(entry,first=false){
   const rgb=x=>new T.Color(parseInt(x,16)).convertLinearToSRGB()
   const c=entry
   swatches[1]=['f8f8ef','a7ce87','f2cdd4','193d30','c5d2cb','fcfaf0','456d46','c6dfa8','9cae90','89654d','819e65','d4e7bb','f2e5bd','594334','193440','1a2121','ffda92','aeeaca','be9469','c69561','44494a','ded4bb'].map(rgb)
   edgeInk.value.fromArray(rgb('163a2d').toArray());trace.value.fromArray(rgb('cceda8').toArray())
   if(!first){let atlas=cartonMaps(c);printMats.forEach((m,i)=>{m.uniforms.art.value.dispose();m.uniforms.art.value=atlas[i]})}
 }
 colorScene(window.currentPalette,true)
 let [face,side,top]=printMats
 let obj=new T.Mesh(new RoundedBoxGeometry(.855,.90,.57,3,.007),[side,side,top,top,face,face])
 special.add(obj)
 special.rotation.order='YXZ'
 // The same physical carton travels from the label station to the archive and loading dock.
 // Group the post-line assemblies independently so we can drive them on the camera rail.
 const workshop=new T.Group()
 for (const node of [...scene.children])if(node!==special)workshop.add(node)
 scene.add(workshop)
 function station(){const g=new T.Group();scene.add(g);return g}
 function mount(parent,x=0,y=0,z=0){const m=bake();parent.add(m);m.position.set(x,y,z);return m}
 const printer=station(),shelf=station(),pilot=station(),van=station()
 const strips=[],books=[],sampleCases=[],wheels=[]
 // Stamped steel printer, inset control panel and feed rollers.
 box(0,.13,0,3.92,.25,2.34,K,.07)
 box(0,.29,0,4,.09,2.42,A,.035)
 box(-.55,.69,-.13,2.2,.69,1.44,P,.034)
 box(-.55,.86,-.13,2.23,.11,1.45,B,.043)
 box(-.55,.47,.596,1.86,.205,.04,D,.02)
 box(-.55,1.14,-.38,2.14,.42,.88,W,.029)
 box(-.55,1.34,-.38,1.83,.13,.21,G,.03)
 box(-.55,1.357,-.34,1.71,.13,.08,D)
 for(let x of [-1.47,.37])cy(x,1.374,-.34,.072,.12,M,2)
 for(let i=0;i<10;i++)box(.57,.582+i*.031,-.12,.02,.012,.65,B)
 box(-1.13,1.012,.47,.683,.065,.19,D,.016)
 for(let i=0;i<4;i++)cy(-.08+.111*i,1.03,.47,.035,.043,[D,M,B,Y][i])
 for(let i=0;i<6;i++)box(-.55,.356+i*.012,.87,1.49,.011,.61,i%2===0?A:S)
 for(let i=0;i<3;i++)box(-.75,.435,.72+i*.095,.91,.012,.025,D)
 mount(printer)
 // The paper advances in the slot. Index bars and registration marks are raised ink.
 box(0,0,0,1.48,1.76,.028,A)
 box(0,.756,.02,1.28,.045,.01,D)
 for(let j=0;j<3;j++){
   if(!j)stamp(-.425,.55,.039,.27)
  box(.22,.56-j*.061,.023,.72,.027,.018,j===1?K:B)
 }
 for(let j=0;j<7;j++){
  box(-.48,.284-j*.119,.022,.22,.045,.016,j===2?Y:U)
  box(.125,.284-j*.119,.022,.76,.026,.01,D)
  box(.557,.284-j*.119,.022,.12,.026,.01,B)
 }
 for(let j=0;j<26;j++)box(-.59+.026*j,-.617,.025,j%3?.009:.021,.154,.012,D)
 const sheet=mount(printer,-.55,1.82,-.34);sheet.rotation.x=-.116
 // Archive trolley with leather spines, rivets and numbered file tabs.
 for(let y of [.24,1.72]){box(0,y,0,3.53,.14,1.6,K,.05);box(0,y+.065,0,3.47,.045,1.56,A,.02)}
 for(let x of [-1.65,1.65])for(let z of [-.67,.67]){
 cy(x,.99,z,.047,1.7,M);cy(x,.12,z,.12,.117,D,1);cy(x,.12,z+.061,.046,.016,S,1)
 }
 for(let x of [-1.43,1.43])pipe([[x,1.76,.63],[x,2,.63],[x,2,-.63],[x,1.76,-.63]],.037,M)
 mount(shelf)
 for(let i=0;i<4;i++){
  let k=[P,U,K,B][i]
  box(0,0,0,.578,1.207,1.015,k,.044)
  box(0,.052,0,.477,1.14,.95,A,.018)
  box(0,.21,.52,.451,.516,.032,W,.025)
  box(0,.37,.542,.336,.055,.014,D)
   stamp(0,.222,.56,.204)
  for(let j=0;j<10;j++)box(-.152+j*.033,.034,.54,j%3?.012:.022,.069,.018,G)
  cy(0,-.309,.522,.132,.044,M,1);cy(0,-.309,.546,.085,.018,G,1)
  books.push(mount(shelf,(i-1.5)*.655,.976,0))
 }
 // Forty retrospective case folders, standing on a two-level pick cart.
 for(let i=0;i<3;i++)box(0,.21+i*.102,0,4.32,.082,2.36,i===1?K:P,.028)
 for(let x of [-1.8,1.8])for(let z of [-.9,.9]){cy(x,.11,z,.112,.225,D,1);cy(x,.11,z+.129,.06,.034,M,1)}
 box(-1.45,.61,0,1.14,.34,1.7,B,.062)
 for(let i=0;i<4;i++)box(-1.45,.51+i*.055,.87,.71,.019,.017,A)
 mount(pilot)
 for(let i=0;i<40;i++){
  const col=i%8,row=Math.floor(i/8)
  let k=[W,P,A,U,18][(row+col*2)%5]
  box(0,0,0,.309,.53,.383,k,.004);box(0,.272,0,.066,.018,.36,K)
  box(0,.051,.195,.23,.158,.01,A)
  for(let j=0;j<7;j++)box(-.084+j*.028,.048,.207,j%3?.009:.019,.096,.009,D)
  let m=mount(pilot,-.65+col*.337,.734+row*.578,-.27)
  m.userData={row,col};sampleCases.push(m)
 }
 // Short-wheelbase box truck. Profiled pressings share the same cab sill.
 const rubber=15, smoked=14, graphite=20
 function pressing(profile,z,d,k,r=.008){
   let path=new T.Shape(profile.map(([x,y])=>new T.Vector2(x,y)))
   const geo=new T.ExtrudeGeometry(path,{depth:d,bevelEnabled:r>0,bevelSegments:3,bevelThickness:r,bevelSize:r,steps:1})
   put(geo,0,0,z-d/2,k)
 }
 box(.01,.471,0,4.89,.183,1.504,rubber,.018)
 box(-.81,1.515,0,3.32,1.79,1.862,W,.032)
 box(-.81,2.422,0,3.386,.065,1.913,M,.013)
 box(-.81,2.456,0,3.338,.021,1.835,S,.009)
 for(let x of [-2.452,.833])box(x,1.511,0,.072,1.823,1.913,M,.01)
 box(-.81,.64,0,3.4,.118,1.91,M,.012)
 for(let z of [-.459,.459]){
   box(-2.498,1.526,z,.05,1.704,.888,W,.012)
   cy(-2.549,1.51,z*.37,.022,1.622,M)
 }
 // Continuous roof, bonnet and recessed windshield. Curved wraparound corner.
 const profile=[[.898,.536],[2.567,.536],[2.567,.939],[2.493,1.092],[2.262,1.241],[1.956,1.887],[1.855,1.976],[1.666,2.014],[.988,2.014],[.898,1.96]]
 pressing(profile,0,1.647,B,.038)
 const windowBand=[[1.007,1.239],[2.184,1.239],[1.896,1.846],[1.817,1.904],[1.025,1.904]]
 const pane=[[1.049,1.283],[2.107,1.283],[1.853,1.826],[1.782,1.866],[1.049,1.866]]
 const windshield=[[2.22,1.296],[2.271,1.296],[1.985,1.903],[1.939,1.903]]
 pressing(windshield,0,1.573,rubber,.008)
 pressing([[2.249,1.322],[2.278,1.322],[2.009,1.888],[1.989,1.888]],0,1.485,smoked)
 box(1.438,2.02,0,.957,.038,1.736,P,.018)
 for(let i=-2;i<=2;i++)box(1.41,2.044,i*.298,.687,.013,.024,M)
 for(let z of [-1,1]){
   pressing(windowBand,.864*z,.011,rubber)
   pressing(pane,.878*z,.009,smoked,.004)
   box(1.228,1.57,.89*z,.048,.628,.018,graphite)
   box(1.116,1.144,.865*z,.211,.072,.015,rubber,.01)
   box(1.122,1.161,.883*z,.158,.03,.031,M,.006)
   box(1.006,.902,.863*z,.011,.649,.01,rubber)
   box(1.286,.842,.87*z,.517,.027,.015,graphite)
   box(1.283,.589,.872*z,.659,.117,.075,graphite,.018)
   box(1.229,.446,.9*z,.721,.068,.256,M,.012)
   box(1.217,.493,.934*z,.627,.018,.137,rubber)
   pipe([[2.081,1.248,z*.811],[2.088,1.269,z*1.061],[2.088,1.523,z*1.09]],.026,rubber)
   box(2.069,1.524,z*1.098,.104,.294,.188,rubber,.042)
   box(2.013,1.518,z*1.098,.013,.233,.145,M,.006)
   pipe([[2.295,1.326,z*.43],[2.247,1.451,z*.121]],.016,rubber)
   box(2.242,1.445,z*.354,.035,.028,.586,rubber)
   // Load body. Folded mouldings, rub rail, rivets and marker lamps.
   box(-.817,.806,z*.94,3.257,.209,.023,P)
   box(-.817,.68,z*.957,3.316,.054,.032,graphite)
   box(-.817,2.318,z*.942,3.25,.071,.017,P)
   for(let x of [-2.38,.761])box(x,1.504,z*.947,.036,1.744,.026,M)
   for(let i=0;i<18;i++)for(let y of [.692,2.345])cy(-2.345+i*.18,y,z*.97,.013,.014,M,1,.013,6)
   for(const x of [-2.318,-.811,.692])box(x,.675,z*.983,.101,.035,.021,16)
   box(-2.428,.541,z*.861,.095,.111,.211,G,.011)
   box(-2.432,.54,z*.968,.096,.093,.022,Y)
   stamp(-1.416,1.529,z*.949,.925,z<0)
   for(let j=0;j<15;j++)box(-.65+j*.053,1.415,z*.944,j%3?.018:.034,.221,.013,K)
   box(-.282,1.758,z*.945,.822,.043,.016,D)
   box(-.393,1.672,z*.945,.6,.024,.016,G)
   for(let x of [-1.63,1.944]){
     put(new T.TorusGeometry(.459,.034,9,38,PI),x,.423,.963*z,graphite)
     box(x-.463,.342,.866*z,.029,.292,.211,rubber,.008)
   }
 }
 // Curved nose, grille slats, trim and headlight clusters.
 box(2.576,.767,0,.066,.341,1.239,rubber,.03)
 for(let j=0;j<6;j++)box(2.617,.629+j*.051,0,.024,.016,1.129,M)
 box(2.584,.456,0,.142,.238,1.816,graphite,.04)
 box(2.664,.466,0,.024,.11,.479,W,.008)
 box(2.576,.991,0,.041,.045,1.332,M,.011)
 for(let z of [-.713,.713]){
    box(2.567,.844,z,.089,.224,.328,20,.038)
    box(2.615,.872,z,.034,.124,.264,16,.016)
    box(2.624,.769,z,.032,.036,.263,M,.006)
    cy(2.658,.451,z,.056,.052,M,2)
 }
 mount(van)
 for(let x of [-1.63,1.944])for(let z of [-.9,.9]){
   const side=Math.sign(z)
   // Recessed wheel hubs. Separate bead, sidewall and tread shoulders.
   cy(0,0,0,.42,.215,rubber,1,.42,48)
   put(new T.TorusGeometry(.348,.069,12,56),0,0,.071*side,rubber)
   for(let r of [.298,.395])put(new T.TorusGeometry(r,.007,5,48),0,0,.126*side,graphite)
   cy(0,0,0,.257,.254,M,1,.257,42)
   cy(0,0,.136*side,.219,.016,graphite,1)
   put(new T.TorusGeometry(.226,.017,8,36),0,0,.142*side,M)
   cy(0,0,.146*side,.178,.032,M,1,.174,28)
   cy(0,0,.171*side,.079,.056,graphite,1,.077,8)
   for(let i=0;i<8;i++){
     const a=i*PI/4
     cy(.199*sin(a),.199*cos(a),.146*side,.026,.02,rubber,1,.026,9)
     cy(.122*sin(a),.122*cos(a),.171*side,.021,.034,M,1,.021,6)
   }
   wheels.push(mount(van,x,.421,z))
 }

 // A file for each source in AR-041. They open individually behind the pack.
 const recordsFan=station(), quote=station(),cards=[],keys=[]
 for(let i=0;i<5;i++){
   box(0,0,0,1.31,1.89,.057,[P,K,U,K,P][i],.027)
   box(0,0,.042,1.23,1.79,.032,A,.012)
   box(-.32,.767,.07,.44,.125,.024,[U,B,K,U,G][i],.009)
   stamp(.406,.754,.084,.203)
   box(0,.58,.069,1.02,.022,.02,D)
   for(let k=0;k<5;k++)box(-.10*(k%2),.43-k*.11,.07,k%2?.847:1.04,.034,.023,k%3?M:G)
   box(0,-.331,.066,1.024,.225,.02,i===3?Y:V)
   for(let k=0;k<16;k++)box(-.48+k*.045,-.657,.067,k%2?.013:.031,.188,.022,D)
   cards.push(mount(recordsFan))
 }
 // Pocket calculator with seven-segment display and raised individual keys.
 box(0,0,-.11,2.16,2.97,.45,G,.135)
 box(0,.028,.025,2.1,2.908,.327,P,.105)
 box(0,1.005,.183,1.82,.602,.13,D,.062)
 box(0,1.008,.25,1.65,.418,.025,V,.017)
 const segs=[[0,.142,0],[.085,.073,1],[.085,-.073,1],[0,-.142,0],[-.085,-.073,1],[-.085,.073,1],[0,0,0]]
 for(let d=0;d<5;d++){
   for(let i=0;i<7;i++){
    if(i===(d===0?1:6))continue
    const [x,y,k]=segs[i]
    box(-.51+d*.27+x+(d>1?.06:0),1.008+y,.274,k?.025:.146,k?.116:.025,.012,D)
   }
 }
   stamp(-.70,.541,.212,.255)
 for(let i=0;i<14;i++)box(.08+i*.058,.55,.202,i%3?.017:.036,.106,.018,K)
 mount(quote)
 for(let j=0;j<4;j++)for(let i=0;i<4;i++){
   let accent=i===3
   box(0,0,0,.394,.343,.177,accent?(j===3?Y:D):W,.051)
   if(accent){
    box(0,j===3?.044:0,.09,.197,.028,.019,j===3?D:A)
    if(j===0)box(0,0,.09,.028,.197,.019,A)
    if(j===3)box(0,-.044,.09,.197,.028,.019,D)
    if(j===2)for(let k of [-1,1])box(0,k*.071,.09,.028,.028,.019,A)
   }else{
    const masks=[63,6,91,79,102,109,125,7,127,111]
    const digit=[7,8,9,4,5,6,1,2,3,0,-1,-2][j*3+i]
    if(digit===-1)cy(0,-.062,.097,.018,.019,D,1)
    else if(digit===-2){
      box(0,0,.095,.16,.022,.017,D)
      for(const a of [-1,1])box(-.049,.029*a,.095,.089,.021,.017,D,0,0,.68*a)
    }else segs.forEach(([x,y,v],idx)=>{
      if(masks[digit]&(1<<idx))box(x*.64,y*.64,.095,v?.019:.105,v?.083:.019,.016,D)
    })
   }
   keys.push(mount(quote,(i-1.5)*.461,.181-j*.421,.24))
 }
 function extraStations(t){
    const r=pathPose.fan,c=pathPose.calc
    recordsFan.visible=r>.002
    quote.visible=c>.002
    if(r>.002){
     recordsFan.position.set(7.69,2.17-(1-r)*6.85,1.81);recordsFan.scale.setScalar(.55+.45*r)
     recordsFan.rotation.y=.39
     for(let i=0;i<cards.length;i++){
      const m=cards[i],u=i-2
      m.rotation.z=-u*.34*r+.032*sin(t+i)
      m.position.set(u*.715*r,.42-u*u*.139+.052*sin(t*1.15+i),.2-Math.abs(u)*.153)
     }
    }
    if(c>.002){
     quote.position.set(7.98,2.16-(1-c)*7.8,1.88);quote.scale.setScalar(.55+.45*c)
     quote.rotation.set(-.19+.05*sin(t*.92),.16+.105*sin(t*.59),-.123-.35*(1-c))
     keys.forEach((k,i)=>k.position.z=.256-.065*Math.pow(Math.max(0,cos(2.3*t-i*2.79)),16))
    }
    pilot.position.y-=4.69*Math.max(c,r)
    pilot.scale.multiplyScalar(1-.76*Math.max(c,r))
    if(onPage||browsing)van.rotation.y+=pathPose.vanTurn
 }


 const bases=[printer,shelf,pilot,van]
 function arrange(s,t){
    workshop.visible=s<3.335
    for(let i=0;i<4;i++){
      const g=bases[i],d=s-(4+i)
      g.visible=Math.abs(d)<.80
      const a=ease((.80-Math.abs(d))/.62)
      g.position.set(7.69-Math.sign(d)*9.7*ease((Math.abs(d)-.15)/.625), .43-(1-a)*2.35,2)
      g.rotation.y=.37*d
      g.scale.setScalar(.0001+.9999*ease((.8-Math.abs(d))/.28))
    }
    if(onPage||browsing)extraStations(t)
    else {quote.visible=false;recordsFan.visible=false}
    sheet.position.y=1.97+.273*sin(t*1.34)
    books.forEach((m,i)=>{const q=(i===window.feature?1:0);m.position.z+=(q*.34+.051*sin(t*1.4+i*1.52)-m.position.z)*(paused?1:.14)})
    for (let m of sampleCases){let {row,col}=m.userData;m.position.z=.16-.34*ease(((6.1-s)*1.9+row*.04+col*.04))+.037*sin(t*1.85+col*.82+row*.7)}
    for(let wheel of wheels)wheel.rotation.z=-t*1.89
    van.position.y+=.009*sin(t*4.6)
 }

 const ease=x=>{let v=clamp(x);return v*v*(3-2*v)}, lerp=(a,b,t)=>a+(b-a)*t,rad=(v)=>v*PI/180
 let size=[0,0],phone=false,lastPose
 function resize(w,h,d,compact){
  phone=compact
  let x=Math.round(w*d),y=Math.round(h*d)
  if(size[0]===x&&size[1]===y)return
  size=[x,y];renderer.setSize(x,y,false);res.value.set(x,y);map.setSize(x,y);dpr.value=d
 }
 function draw(s,t,intro,turn=0){
   // Keys specify target, azimuth, elevation, horizontal span, screen centre and vertical FOV.
   const a=size[0]/size[1],mobile=phone
   let rise=ease((intro-2.39)/2.78),travel=ease((intro-1.1)/2.6)
   let axial=ease((s-2.1)/.83)
   let heroWidth=mobile?Math.max(15.45,21.1*a):Math.max(19.3,a*11.1)
   let tx=lerp(-3.0,.04,travel)
   let run=tx+.50*ease(s)+1.25*ease(s-1)+5.9*ease(s-2)
   const az=mobile?.21:.29
   const back=mobile?.688:.54
   const k=[
     [tx,1.798,2,.58-.62*travel,.246-.155*travel,mobile?1.59:2.39,.5,.514,25+5*travel],
     [0,2.20,0,az,mobile?.32:.30,heroWidth,mobile?.5:.739,back,26],
     [-2.51,2.56,.34,-.5,.34,mobile?Math.max(13.8,21.5*a):Math.max(15.9,9.5*a),mobile?.5:.26,mobile?.689:.55,30],
     [1.38,2.71,2,.24,.236,mobile?Math.max(6.2,a*10.6):Math.max(10.4,5.8*a),mobile?.5:.738,mobile?.655:.543,28],
     [7.69,1.78,2,.64,.234,mobile?Math.max(2.07,4.2*a):Math.max(3.1,2*a),mobile?.5:.27,mobile?.683:.523,27],
     [7.69,1.79,2,.36,.23,mobile?Math.max(6.23,12*a):Math.max(9.2,5.65*a),mobile?.5:.752,mobile?.694:.528,29],
     [7.69,1.91,2,-.32,.294,mobile?Math.max(5.86,11.83*a):Math.max(8.73,5.36*a),mobile?.5:.254,mobile?.706:.526,27],
     [7.69,2.05,2,.456,.31,mobile?Math.max(6.55,12.65*a):Math.max(10.52,6.42*a),mobile?.5:.746,mobile?.70:.533,30],
     [7.69,1.87,2,.53,.17,mobile?Math.max(7.3,12.36*a):Math.max(11.74,6.22*a),mobile?.5:.26,mobile?.682:.533,26]
   ]
   let j=Math.min(6,Math.floor(s)),f=ease(s-j)
   let v=k[j+1].map((x,i)=>lerp(x,k[j+2][i],f))
   if(rise<1)v=v.map((x,i)=>lerp(k[0][i],x,rise))
   let [x,y,z,yaw,pitch,width,hx,hy,fov]=v
   if(browsing){
     hx=lerp(.5,.50,rise)
     hy=lerp(.514,mobile?.681:.718,rise)
     width=lerp(width,mobile?Math.max(10.6,18.0*a):Math.max(15.6,a*9.35),rise)
     if(rise<1)width=(mobile?1.59:2.39)*(width/(mobile?1.59:2.39))**(.68+.32*rise)
     yaw=lerp(yaw,.105,rise*(1-ease(full)))
     pitch=lerp(pitch,.178,rise*(1-ease(full)))
   }
   const swing=(start,end)=>sin(PI*ease((s-start)/(end-start)))
   yaw+=turn*.075+.29*swing(2,3)-.215*swing(0,1)-.194*sin(rise*PI)
   pitch+=.17*sin(PI*rise)+.18*swing(1,2)+.218*swing(2,2.97)+.16*swing(3,4)
   width+=swing(1,2)*3.4+swing(2,3)*1.48
   const breeze=Math.sin(t*.42)
   yaw+=.027*breeze*rise
   pitch+=.018*Math.sin(t*.61)*rise
   width*=1+.026*(Math.cos(t*.42)-1)*rise
   const film=ease(full)
   if(film>0){
     hx=lerp(hx,(browsing||onPage)?homeX:.5,film)
     hy=lerp(hy,(browsing||onPage)?homeY:.486,film)
     let filmWidth=mobile?[16.9,12.6,6.8,2.1,5.65,5.45,6.05,7.05]:[15.45,11.7,7.8,3.5,8.55,7.95,9.3,10.45]
     width=lerp(width,Math.max(lerp(filmWidth[j],filmWidth[j+1],f),width*(mobile?.83:.737),a*1.85)*((browsing||onPage)?homeZoom:1),film)
     yaw+=film*(.053*sin(t*.49)+.018*cos(t*.39))
     pitch+=film*(.016*sin(t*.64))
   }
   // Independent, periodic camera path for the full-bleed background view.
   const sceneOnly=window.soloMode&&s<1
   const phase=2*PI*(t/10)
   const blend=sceneOnly?1-ease(s):0
   if(sceneOnly){
     const push=(1-cos(phase))*.5
     const sway=sin(phase)
     x=lerp(x,.18+.42*push+.39*sway,blend)
     y=lerp(y,2.21+.19*push,blend)
     z=lerp(z,.15+1.36*push,blend)
     yaw=lerp(yaw,.17+.28*sway,blend)
     pitch=lerp(pitch,.284-.115*push+.043*sin(phase*2),blend)
     width=lerp(width,(mobile?Math.max(8.5,11.3*a):Math.max(15.4,8.96*a))*(1-.405*push),blend)
     hx=lerp(hx,.5,blend)
     hy=lerp(hy,.526,blend)
     run=lerp(run,((t/10)%1-.5)*25.8,blend)
   }
   yaw+=.139*swing(4,5)-.142*swing(5,6)-.108*swing(6,7)
   pitch+=.11*swing(4,5)+.15*swing(5,6)+.14*swing(6,7)
   width+=swing(4,5)*1.5+swing(5,6)*2.2+swing(6,7)*1.8
   if(browsing||onPage)width*=1-film*.074*sin(PI*f)
   let dist=width/(2*a*Math.tan(rad(fov)*.5))
   cam.aspect=a;cam.fov=fov
   cam.position.set(x+sin(yaw)*dist*cos(pitch),y+sin(pitch)*dist,z+cos(yaw)*dist*cos(pitch))
   cam.lookAt(x,y,z);cam.updateProjectionMatrix()
   cam.projectionMatrix.elements[8]=1-2*hx
   cam.projectionMatrix.elements[9]=2*hy-1
   cam.updateMatrixWorld()
   lastPose={x,y,z,width,hx,hy,dist}
   viewW.value=width;clock.value=sceneOnly?t*.8:t;engr.value=1;pal.value=swatches[1]
   wire.value=ease((s-1.12)/.79)*(1-ease((s-3.15)/.39))
   fade.value=(.78*ease((s-2.24)/.67)+.22*ease((s-3.02)/.30))*(1-ease((s-3.34)/.39))
   scan.value=1.2-1.4*ease((s-1.12)/.79)
   dawn.value=1-rise
   for(let {m,speed} of moving)m.rotation.z=(sceneOnly?phase*2*(m.speed<0?-1:1):(t*.56+s*2.4)*speed)
   // The conveyor advances during the establishing shot, then hands off to scroll.
   run+=(1-blend)*rise*(1-ease(s))* .77*Math.sin(t*.51)
   arrange(s,t)
   // All angles and lens movements follow the same reversible take. Keep
   // the physical carton at unit scale and solve the lens around its centre.
   const tracking=browsing||onPage
   const q=pathPose, w=tracking?q.weight:0
   const axis=new T.Vector3(0,0,1).applyQuaternion(cam.quaternion)
   const seat=new T.Vector3(x,y,z)
   const focal=1/(2*a*Math.tan(rad(fov)*.5))
   const carrier=new T.Vector3(run,1.781,2)
   const dock=ease((s-6.25)/.75)
   const rests=[
     [7.69,1.781,2],[8.76,1.225,2.16],[8.17,2.696,2.14],[6.24,1.675,2],[6.84,3.353,2]
   ]
   if(s>=3){
     carrier.fromArray(rests[j-3]).lerp(new T.Vector3(...rests[j-2]),f)
     carrier.y+=.604*sin(PI*f)+dock*.009*sin(t*4.6)
   }
   const beltTurn=-.228+.029*sin(.56*t)
   const inspect=ease((s-2.06)/.94)
   const dockTurn=van.rotation.y-.035
   special.position.copy(carrier)
   special.rotation.set(.116*sin(PI*f)*inspect*(1-dock),
      lerp(beltTurn,-.122,inspect)+.31*sin(PI*f)*inspect*(1-dock)+dock*(dockTurn+.122),
      .038*sin(PI*f)*inspect*(1-dock),'YXZ')
   if(w>0){
     // From the support to a continuous rail just ahead of the workstations.
     // Offset the rail along the optical axis. The camera follows its true
     // 3D coordinates. Lens shift holds the carton in the gap beside the copy.
     let span=1/q.size
     const clearance=lerp(2.95,2.11,ease((s-2.4)/1.27))
     const lead=Math.max(clearance,dist-span*focal)
     const right=new T.Vector3(1,0,0).applyQuaternion(cam.quaternion)
     const up=new T.Vector3(0,1,0).applyQuaternion(cam.quaternion)
     const sweep=seat.clone().addScaledVector(axis,lead)
       .addScaledVector(right,(q.x-hx)*span*.82)
       .addScaledVector(up,(hy-q.y)*span*.82/a)
     // Clear the guide bar early, then let the package settle on the rack.
     special.position.lerp(sweep,w)
     special.position.y+=.32*sin(PI*w)
     const spin=new T.Quaternion().setFromEuler(new T.Euler(q.pitch,q.yaw,q.roll,'YXZ'))
     special.quaternion.slerp(spin.premultiply(cam.quaternion),w)
     const originalDepth=cam.position.clone().sub(carrier).dot(axis)
     const depth=originalDepth*Math.pow(span*focal/originalDepth,w)
     // Use a geometric pull so image growth is distributed over the full move.
     special.position.addScaledVector(axis,lerp(originalDepth,span*focal,w)-depth)
     const origin=carrier.clone().sub(seat)
     const fromX=hx+origin.dot(right)*focal/originalDepth
     const fromY=hy-origin.dot(up)*a*focal/originalDepth
     const cx=lerp(fromX,q.x,w),cy=lerp(fromY,q.y,w)
     cam.position.copy(special.position).addScaledVector(axis,depth)
       .addScaledVector(right,(hx-cx)*depth/focal)
       .addScaledVector(up,(cy-hy)*depth/(a*focal))
     cam.updateMatrixWorld()
     viewW.value=(cam.position.clone().sub(seat).dot(axis))/focal
   }
   lastPose.subject=special.position.toArray()
   lastPose.lens=cam.position.toArray()
   lastPose.direction=special.quaternion.toArray()
   lastPose.span=focal/cam.position.clone().sub(special.position).dot(axis)

   // The selected pack has the same world-space track as the rest of this run.
   let count=0
   for(let i=-22;i<=22;i++){if(!i)continue
    let u=run+i*1.29
    if(u< -13.64||u>13.6)continue
    if(s>2.28&&u>5.04)continue
    let cart=carts[count++]
    cart.visible=true;cart.position.set(u,1.331,2)
    cart.scale.x=clamp((13.64-Math.abs(u))/.51,.003,1)
   }
   for(;count<carts.length;count++)carts[count].visible=false
   obj.renderOrder=3
   focalDistance.value=-special.position.clone().applyMatrix4(cam.matrixWorldInverse).z
   lightUniforms.evening.value=ease((s-6.13)/.86)
   const slide=ease((s-2.3)/1.45)
   const center=new T.Vector3(7.69*slide,2-.3*slide,2*slide)
   center.lerp(special.position,1-rise)
   const extent=lerp(2.48,10-5.48*slide,rise)
   sunCam.left=sunCam.bottom=-extent
   sunCam.right=sunCam.top=extent
   sunCam.position.copy(center).addScaledVector(sunDir,24)
   sunCam.lookAt(center)
   sunCam.updateProjectionMatrix()
   sunCam.updateMatrixWorld()
   lightUniforms.sunView.value.multiplyMatrices(sunCam.projectionMatrix,sunCam.matrixWorldInverse)
   scene.overrideMaterial=depthOnly
   lifted.value=ease(w/.29)
   special.visible=w<.32
   renderer.setRenderTarget(sunMap)
   renderer.render(scene,sunCam)
   scene.overrideMaterial=null
   special.visible=true
   renderer.setRenderTarget(map);renderer.render(scene,cam)
   renderer.setRenderTarget(null);renderer.render(postScene,screen)
   // Project the contact patch beneath the axles in screen space.
   if(van.visible){
     const ground=van.localToWorld(new T.Vector3(0,0,.29))
     const mark=project(...ground.toArray())
     lastPose.contact={left:mark[0],top:mark[1],width:100*5.95*van.scale.x/width}
   }
 }
 const project=(x,y,z)=>{let v=new T.Vector3(x,y,z).project(cam);return[(v.x+1)*50,(1-v.y)*50]}
 return {colorScene,draw,resize,project,renderer,get pose(){return lastPose},get carton(){return project(...special.position.toArray())}}
}
window.makeEngine=engine

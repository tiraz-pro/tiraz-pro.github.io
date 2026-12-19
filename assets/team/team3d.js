/* مشهدين 3D لصفحة الفريق: شقة بتتبني على 4 مراحل، ومدينة بمشاريع م. محمود. WebGL خام من غير مكتبات. */
(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches||/[?&]calm/.test(location.search),$=q=>document.querySelector(q);
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;

/* ---------- المحرّك ---------- */
const COMMON=`precision highp float;attribute vec3 aP,aN;attribute vec4 aC,aG;attribute vec2 aU;uniform mat4 uM;uniform float uT[9];uniform float uMin[9];uniform float uH;
varying vec3 vP,vN;varying vec4 vC;varying vec2 vU;varying float vW,vS;
void main(){int g=int(aG.z+.5);float t=0.,mn=0.;for(int i=0;i<9;i++)if(i==g){t=uT[i];mn=uMin[i];}
float k=max(smoothstep(aG.y,aG.y+.35,t*1.35),mn);vec3 p=aP;p.y=aG.x+(p.y-aG.x)*k;float s=fract(aC.a*7.31);
if(g==1)p.y+=uH*(1.2+s*3.4);
vP=p;vN=aN;vC=aC;vU=vec2(aU.x,aU.y*k);vW=aG.w;vS=s;gl_Position=k<.004?vec4(2.,2.,2.,1.):uM*vec4(p,1.);}`;
const FRAG=`precision highp float;varying vec3 vP,vN;varying vec4 vC;varying vec2 vU;varying float vW,vS;
uniform vec3 uE,uF;uniform vec4 uLP[6];uniform vec3 uLC[6];uniform float uA,uFog,uWin,uGlow,uTm;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){vec3 a=vC.rgb,n=normalize(vN),c=a*mix(vec3(.05,.045,.05),vec3(.2,.18,.165),n.y*.5+.5)*uA+a*vec3(1.,.86,.66)*max(dot(n,normalize(vec3(-.45,.75,.55))),0.)*.55*uA;
for(int i=0;i<6;i++){vec3 d=uLP[i].xyz-vP;c+=a*uLC[i]*max(dot(n,normalize(d))*.8+.2,0.)/(1.+uLP[i].w*dot(d,d));}
if(vW>.5&&vW<1.5&&abs(n.y)<.5){vec2 q=vU/vec2(1.5,1.7),f=fract(q),b=floor(q);float m=step(.16,f.x)*step(f.x,.84)*step(.22,f.y)*step(f.y,.86),r=h(b+vS*91.);
 c=mix(c,vec3(.03,.035,.045)*uA+step(1.-uWin,r)*vec3(1.5,.92,.42)*(.35+.9*h(b+3.)),m);}
if(vW>1.5)c=a*uGlow;if(vW>2.5)c=a*(.34+1.5*pow(.5+.5*sin((vP.x-vP.y+vP.z)*1.7-uTm*4.),6.));
c=vW>1.5?c/max(1.,max(c.r,max(c.g,c.b))):c/(1.+c*.5);c=pow(c,vec3(.5));float d=length(uE-vP);c=mix(c,uF,1.-exp(-d*d*uFog));gl_FragColor=vec4(c,1.);}`;
const LFR=`precision highp float;varying vec3 vP;varying float vW;uniform vec3 uE;uniform float uEd,uFog;void main(){float d=length(uE-vP);float a=uEd*exp(-d*d*uFog)*(vW>1.5?0.:1.);gl_FragColor=vec4(vec3(.92,.8,.58)*a,a);}`;

function mul(a,b){const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++){let s=0;for(let k=0;k<4;k++)s+=a[k*4+j]*b[i*4+k];o[i*4+j]=s}return o}
const nrm=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)},crs=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
function look(e,t){const z=nrm([e[0]-t[0],e[1]-t[1],e[2]-t[2]]),x=nrm(crs([0,1,0],z)),y=crs(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,e),-dot(y,e),-dot(z,e),1])}

function Stage(cv,boxes){
  const gl=cv.getContext('webgl',{antialias:true,alpha:false,powerPreference:'low-power'});if(!gl)return null;
  const V=[],L=[],F=[[[1,0,0],[0,0,-1]],[[-1,0,0],[0,0,1]],[[0,1,0],[1,0,0]],[[0,-1,0],[1,0,0]],[[0,0,1],[1,0,0]],[[0,0,-1],[-1,0,0]]];
  for(const b of boxes){const {x,y,z,w,h,d,c,g=0,dl=0,win=0}=b,s=[w/2,h/2,d/2],o=[x,y+h/2,z],sdv=rnd(),put=(A,p,n,u)=>A.push(...p,...n,...c,sdv,y,dl,g,win,...u);
    /* أسطوانة: عملات وأختام */
    if(b.cy){const N=b.cy,R=w/2;for(let i=0;i<N;i++){const a1=i/N*6.28319,a2=(i+1)/N*6.28319,p=(a,yy,r=R)=>[x+Math.cos(a)*r,yy,z+Math.sin(a)*r],am=(a1+a2)/2,nn=[Math.cos(am),0,Math.sin(am)],T1=y+h;
      for(const q of[p(a1,y),p(a2,y),p(a2,T1),p(a1,y),p(a2,T1),p(a1,T1)])put(V,q,nn,[0,0]);for(const q of[p(a1,T1),p(a2,T1),p(0,T1,0)])put(V,q,[0,1,0],[0,0])}continue}
    for(const[n,u]of F){const v=crs(n,u),pt=(a,e)=>[0,1,2].map(i=>o[i]+(n[i]+u[i]*a+v[i]*e)*s[i]),su=Math.abs(dot(u,[w,h,d])),sv=Math.abs(dot(v,[w,h,d]));
      for(const[a,e]of[[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]])put(V,pt(a,e),n,[(a+1)/2*su,(e+1)/2*sv])}
    if(win<2&&!b.ne){const q=(i,j,k)=>[o[0]+i*s[0],o[1]+j*s[1],o[2]+k*s[2]];for(const[p1,p2]of[[[-1,-1,-1],[1,-1,-1]],[[-1,1,-1],[1,1,-1]],[[-1,-1,1],[1,-1,1]],[[-1,1,1],[1,1,1]],[[-1,-1,-1],[-1,1,-1]],[[1,-1,-1],[1,1,-1]],[[-1,-1,1],[-1,1,1]],[[1,-1,1],[1,1,1]],[[-1,-1,-1],[-1,-1,1]],[[1,-1,-1],[1,-1,1]],[[-1,1,-1],[-1,1,1]],[[1,1,-1],[1,1,1]]]){put(L,q(...p1),[0,1,0],[0,0]);put(L,q(...p2),[0,1,0],[0,0])}}}
  const prog=f=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,COMMON],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}
    ['aP','aN','aC','aG','aU'].forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);const c={};p.u=n=>n in c?c[n]:(c[n]=gl.getUniformLocation(p,n));return p};
  const P1=prog(FRAG),P2=prog(LFR),buf=A=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(A),gl.STATIC_DRAW);return[b,A.length/16]},bV=buf(V),bL=buf(L);
  for(let i=0;i<5;i++)gl.enableVertexAttribArray(i);
  const bind=b=>{gl.bindBuffer(gl.ARRAY_BUFFER,b[0]);let o=0;[3,3,4,4,2].forEach((n,i)=>{gl.vertexAttribPointer(i,n,gl.FLOAT,false,64,o);o+=n*4})};
  gl.enable(gl.DEPTH_TEST);gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(1,1);
  const BG=[.043,.035,.031];
  return s=>{const dpr=Math.min(devicePixelRatio||1,innerWidth<900?1.5:1.75),W=Math.round(cv.clientWidth*dpr),H=Math.round(cv.clientHeight*dpr);if(!W||!H)return;
    if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}
    gl.viewport(0,0,W,H);gl.clearColor(...BG,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const f=1/Math.tan(s.fov*Math.PI/360),n=s.near||.3,r=s.far||160,as=W/H,M=mul(new Float32Array([f/as,0,0,0,0,f,0,0,s.ox||0,s.oy||0,(r+n)/(n-r),-1,0,0,2*r*n/(n-r),0]),look(s.eye,s.at));
    const T=new Float32Array(9),Mn=new Float32Array(9);s.T.forEach((v,i)=>T[i]=v);(s.min||[]).forEach((v,i)=>Mn[i]=v||0);
    const lp=new Float32Array(24).fill(1),lc=new Float32Array(18);s.lights.slice(0,6).forEach((l,i)=>{lp.set([l[0],l[1],l[2],l[3]],i*4);lc.set(l[4],i*3)});
    for(const[p,b,m]of[[P1,bV,gl.TRIANGLES],[P2,bL,gl.LINES]]){if(p===P2&&s.edge<.01)continue;gl.useProgram(p);bind(b);gl.uniformMatrix4fv(p.u('uM'),false,M);gl.uniform1fv(p.u('uT'),T);gl.uniform1fv(p.u('uMin'),Mn);gl.uniform1f(p.u('uH'),s.hover||0);gl.uniform3fv(p.u('uE'),s.eye);gl.uniform1f(p.u('uFog'),s.fog);
      if(p===P1){gl.disable(gl.BLEND);gl.uniform3fv(p.u('uF'),BG);gl.uniform4fv(p.u('uLP'),lp);gl.uniform3fv(p.u('uLC'),lc);gl.uniform1f(p.u('uA'),s.amb);gl.uniform1f(p.u('uWin'),s.win||0);gl.uniform1f(p.u('uGlow'),1);gl.uniform1f(p.u('uTm'),(s.tm||0)%1000)}
      else{gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.uniform1f(p.u('uEd'),s.edge)}
      gl.drawArrays(m,0,b[1])}}}

/* ---------- الشقة ---------- */
const CR=[.78,.72,.63],WAL=[.3,.19,.11],BLK=[.07,.066,.064],BR=[.72,.5,.24];
function flat(){const B=[],b=(x,y,z,w,h,d,c,o={})=>B.push({x,y,z,w,h,d,c,...o});
  b(0,-.75,0,17.4,.35,12.4,[.17,.1,.06],{ne:1});b(0,-.4,0,14.8,.4,9.8,[.2,.19,.18]);
  /* الأرضيات: بلاطة بلاطة */
  for(let i=0;i<16;i++)for(let j=0;j<10;j++){const x=-7+.4375+i*.875,z=-4.5+.45+j*.9,k=rnd()*.12-.06,r=x<-1.5&&z<0?0:x>3&&z<.5?1:x>3?2:3,c=[[.44,.28,.15],[.34,.38,.32],[.11,.1,.1],[.66,.58,.47]][r];
    b(x,0,z,.85,.07,.875,c.map(v=>v*(1+k)),{g:1,dl:(i+j)/26*.95,ne:1})}
  /* الحيطان */
  const H=2.5,w=(x,z,a,d,h=H)=>b(x,0,z,a,h,d,CR,{g:2,dl:cl((x+7)/14)*.6});
  w(0,-4.5,14.2,.2);w(-7,0,.2,9);w(7,-3.2,.2,2.8);w(7,-.5,.2,2.6,.9);w(7,3,.2,3.2);
  w(-5.6,4.5,2.8,.2);w(-2.4,4.5,3.6,.2,.45);w(.4,4.5,2,.2);w(2.3,4.5,1.8,.2,.45);w(5.1,4.5,3.8,.2,.9);
  w(-1.5,-2.8,.16,3.4);w(-5.4,0,3.2,.16);w(-2.1,0,1.2,.16);w(3,-3,.16,3);w(3,.4,.16,1);w(3,3.2,.16,2.6);w(5.9,.5,2.2,.16);
  /* التأسيسات */
  const p=(x,y,z,a,h,d,c)=>b(x,y,z,a,h,d,c,{g:3,win:2,dl:rnd()*.5});
  const RD=[1.5,.22,.1],BL=[.12,.42,1.3],OR=[1.5,.75,.16];
  for(const x of[3.6,4.2])p(x,.08,-4.32,.05,2,.05,x<4?RD:BL);p(5.2,.9,-4.32,3.2,.05,.05,RD);p(5.2,.7,-4.32,3.2,.05,.05,BL);p(0,2.2,-4.34,13.6,.05,.05,OR);for(const x of[-6,-3,-.6,1.4])p(x,.4,-4.34,.05,1.8,.05,OR);p(-6.84,2.2,0,.05,.05,8.6,OR);for(const z of[-3,1.6,3.6])p(-6.84,.4,z,.05,1.8,.05,OR);
  /* الفرش */
  const f=(x,y,z,a,h,d,c,o)=>b(x,y+.07,z,a,h,d,c,{g:4,dl:rnd()*.55,ne:1,...o}),SO=[.62,.53,.42],DK=[.16,.1,.07];
  f(-3.6,0,2.5,5,.03,3,[.5,.43,.34]);f(-3.6,0,3.6,3.4,.42,.95,SO);f(-3.6,.42,3.98,3.4,.42,.22,SO);f(-5.2,.42,3.6,.22,.24,.95,SO);f(-2,.42,3.6,.22,.24,.95,SO);f(-3.6,0,2.1,1.5,.32,.8,WAL);f(-3.6,0,.36,3.2,.42,.4,DK);f(-3.6,.8,.16,2.2,1.15,.06,BLK);f(-6.2,0,1.5,.8,.4,.8,SO);f(-6.5,.4,1.5,.2,.4,.8,SO);
  f(.9,0,2.3,1.9,.74,1,WAL);for(const x of[.3,1.5])for(const z of[1.5,3.1]){f(x,0,z,.46,.45,.46,SO);f(x,.45,z+(z>2?.2:-.2),.46,.42,.07,SO)}
  f(-4.4,0,-3.1,2.1,.4,2.3,[.7,.64,.55]);f(-4.4,0,-4.28,2.6,1.15,.16,WAL);f(-4.4,.4,-2.7,2.12,.1,1.4,[.4,.3,.2]);for(const x of[-4.9,-3.9])f(x,.4,-3.85,.8,.16,.45,[.85,.8,.72]);for(const x of[-5.9,-2.9])f(x,0,-4,.5,.45,.5,WAL);f(-2,0,-1.9,.6,2.15,2.2,WAL);
  f(5,0,-4.05,3,.82,.6,DK);f(5,.82,-4.05,3.02,.05,.62,[.75,.7,.63]);f(6.1,0,-2.1,1.4,.5,.8,[.85,.82,.76]);f(4,0,-1.1,.5,.4,.6,[.85,.82,.76]);
  f(6.55,0,2.6,.62,.86,3,DK);f(6.55,.86,2.6,.64,.05,3,[.75,.7,.63]);f(4.6,0,2.8,.9,.9,2,BLK);f(4.6,.9,2.8,1,.05,2.1,[.2,.18,.17]);for(const z of[2.2,3.4])f(3.75,0,z,.36,.62,.36,BR);
  f(.8,0,-2.6,2.6,.72,.8,WAL);f(.8,0,-1.8,.5,.45,.5,SO);f(.8,.72,-2.7,.8,.5,.05,BLK);f(-1.1,0,-3.9,.5,2.1,.9,WAL);
  /* الإضاءة */
  const e=(x,y,z,a,h,d)=>b(x,y,z,a,h,d,[2.2,1.4,.66],{g:5,win:2});
  e(.6,1.95,2.3,.24,.22,.24);e(1.2,1.95,2.3,.24,.22,.24);e(-5.9,.62,-4,.2,.28,.2);e(-2.9,.62,-4,.2,.28,.2);e(-4.4,1.28,-4.33,2.6,.04,.05);e(-6.4,1.5,3.8,.3,.34,.3);e(5,1.5,-4.36,2.8,.04,.05);for(const z of[2.2,2.8,3.4])e(4.6,1.95,z,.13,.2,.13);e(-3.6,.1,.6,3,.03,.05);
  /* خطوط المقاسات */
  const d=(x,z,a,c)=>b(x,.02,z,a,.02,c,[.9,.62,.28],{g:6,win:2});d(0,-5.5,14,.035);d(-7.7,0,.035,9);for(const x of[-7,-1.5,3,7])d(x,-5.5,.035,.4);for(const z of[-4.5,0,4.5])d(-7.7,z,.4,.035);
  return B}

/* ---------- المدينة ---------- */
const C0=[0,110,235,330];
function city(){const B=[],b=(x,y,z,w,h,d,c,o={})=>B.push({x,y,z,w,h,d,c,...o}),G=[.3,.27,.24];
  b(160,-1,0,760,1,420,[.04,.034,.03],{ne:1});
  for(const z of[42,-46])for(let x=-70;x<390;x+=9)b(x,0,z,.35,.5,.35,[2,1.2,.5],{win:2});
  /* برج إداري */
  let q=o=>({g:1,...o});b(0,0,0,24,5,22,G,q({win:1}));b(0,5,0,12,44,12,[.24,.23,.23],q({win:1,dl:.15}));b(0,49,0,9,4,9,G,q({dl:.5}));b(0,53,0,.5,8,.5,BR,q({dl:.6}));
  [[-34,-14,12,34],[20,-40,13,40],[-26,-38,14,26],[-2,-60,15,48],[-64,-26,12,30],[-46,14,12,18]].forEach(([x,z,w,h])=>b(x,0,z,w,h,w,[.14,.13,.125],q({win:1,dl:rnd()*.4})));
  /* 221 مبنى بالظبط */
  q=o=>({g:2,...o});for(let i=0;i<17;i++)for(let j=0;j<13;j++){const x=C0[1]+(i-8)*5.4,z=(j-6)*5.6,dl=Math.hypot(i-8,j-6)/10*.6,k=1+(rnd()-.5)*.3;
    if(i===8&&j===6){b(x,0,z,4.6,3.4,4,[.6,.5,.36],q({win:1}));b(x,3.4,z,2.6,1.8,2.4,[.6,.5,.36],q({}));continue}
    b(x,0,z,3.1,1.7,2.7,G.map(v=>v*k*1.25),q({win:1,dl}));b(x+(j%2?.5:-.5),1.7,z,1.9,1.5,2.2,G.map(v=>v*k*1.4),q({win:1,dl:dl+.04}));b(x+1.9,0,z+1.9,.8,.9,.8,[.1,.15,.08],q({ne:1,dl}))}
  /* كلية الطب: كتلة رئيسية + 8 مدرجات */
  q=o=>({g:3,...o});const X=C0[2];b(X,0,-6,58,13,14,[.38,.34,.29],q({win:1}));b(X,13,-6,60,1,16,[.5,.44,.36],q({dl:.3}));for(const s of[-1,1]){b(X+s*23,0,14,12,10,26,[.34,.31,.27],q({win:1,dl:.2}));b(X+s*23,10,14,13,.8,27,[.5,.44,.36],q({dl:.45}))}
  b(X,0,4,16,17,10,[.46,.4,.33],q({win:1,dl:.35}));for(let i=0;i<8;i++)b(X-24.5+i*7,0,-19,5.4,7.5,9,[.5,.42,.32],q({dl:.4+i*.05}));for(let i=0;i<7;i++)b(X-9+i*3,0,11.5,.6,9,.6,BR,q({dl:.6}));
  for(let i=0;i<26;i++)b(X-14+rnd()*28,0,18+rnd()*16,1.2,1.6+rnd(),1.2,[.1,.16,.08],q({ne:1,dl:.6}));
  /* عمارتك */
  q=o=>({g:4,...o});const Y=C0[3];for(const[x,z,h]of[[-24,-6,21],[25,-4,24],[-14,-28,27],[16,-30,21],[48,-12,18],[-48,-14,24]])b(Y+x,0,z,15,h,13,[.13,.12,.115],q({win:1,dl:rnd()*.3}));
  for(let f=0;f<8;f++){b(Y,f*3.2,0,15,3,12,[.36,.31,.26],q({dl:f*.06}));b(Y,f*3.2+3,0,15.6,.2,13.4,[.5,.43,.34],q({dl:f*.06}));for(let k=0;k<4;k++){const me=f===4&&k===2;b(Y-5.6+k*3.75,f*3.2+.7,6.02,2.5,1.9,.1,me?[3,1.9,.85]:[.035,.04,.05],me?{g:5,win:2}:q({dl:f*.06+.05}))}b(Y-3.7,f*3.2,6.9,6.6,.9,.12,[.3,.26,.21],q({dl:f*.06+.05}));b(Y+3.8,f*3.2,6.9,6.6,.9,.12,[.3,.26,.21],q({dl:f*.06+.05}))}
  return B}

/* ---------- أوضة على الطوب: الأنظمة اللي جوه الحيطة ---------- */
function room(){const B=[],b=(x,y,z,w,h,d,c,o={})=>B.push({x,y,z,w,h,d,c,...o});
  b(0,-.35,0,10.8,.35,8.8,[.17,.16,.15]);
  /* طوب بالمدماك */
  for(let r=0;r<12;r++){const y=r*.25,k=()=>[.46,.2,.115].map(v=>v*(.82+rnd()*.36)),o=r%2?.25:0;
    for(let i=0;i<21;i++){const x=-5+i*.5+o-.12;if(x<5)b(x,y,-4.12,.48,.235,.24,k(),{ne:1})}
    for(let i=0;i<17;i++){const z=-4+i*.5+o;if(z<4)b(-5.12,y,z,.24,.235,.48,k(),{ne:1})}}
  /* مواسير: g المجموعة، على الحيطة الخلفية (B) والشمال (L) */
  const t=.055,run=(g,c)=>({bh:(x1,x2,y,n=0)=>b((x1+x2)/2,y,-3.95,Math.abs(x2-x1)+t,t,t,c,{g,win:3,dl:n}),bv:(x,y1,y2,n=0)=>b(x,y1,-3.95,t,y2-y1,t,c,{g,win:3,dl:n}),lh:(z1,z2,y,n=0)=>b(-4.95,y,(z1+z2)/2,t,t,Math.abs(z2-z1)+t,c,{g,win:3,dl:n}),lv:(z,y1,y2,n=0)=>b(-4.95,y1,z,t,y2-y1,t,c,{g,win:3,dl:n}),
    bx:(x,y,w=.2,h=.2,n=.3)=>b(x,y-h/2,-3.94,w,h,.1,c.map(v=>v*.55),{g,dl:n}),lx:(z,y,w=.2,h=.2,n=.3)=>b(-4.94,y-h/2,z,.1,h,w,c.map(v=>v*.55),{g,dl:n}),
    rf:(x,z1,z2,n=0)=>b(x,2.95,(z1+z2)/2,t,t,Math.abs(z2-z1),c,{g:8,win:3,dl:n})});
  let q=run(1,[1.6,.86,.2]);q.lx(2.6,1.4,.7,.9,0);q.lv(2.6,1.85,2.8);q.lh(2.6,-3.95,2.8,.05);q.bh(-4.95,4.8,2.8,.15);for(const[x,y]of[[-3.6,.4],[-1.1,.4],[1.6,.4],[4.2,.4],[3.1,1.2]]){q.bv(x,y,2.8,.3);q.bx(x,y)}for(const[z,y]of[[1,.4],[-1.4,1.2],[-3,.4]]){q.lv(z,y,2.8,.25);q.lx(z,y)}
  for(const x of[-3,0,3]){q.rf(x,-3.95,2.4,.4);for(const z of[-2.4,0,2.4])b(x,2.9,z,.2,.12,.2,[.8,.5,.2],{g:8,dl:.55})}
  q=run(2,[.2,.62,1.7]);q.lx(1.8,.75,.5,.6,0);q.lv(1.8,.2,.5);q.lh(1.8,-3.95,.2,.05);q.bh(-4.95,2.4,.2,.15);for(const[x,y]of[[-.6,1.3],[.2,1.3],[2.4,.45]]){q.bv(x,.2,y,.35);q.bx(x,y,.22,.22)}q.lv(-.2,.2,.45,.2);q.lx(-.2,.45);q.bh(-.6,.2,1.5,.45);b(-4.9,2.2,.2,.12,.1,.6,[.2,.62,1.7],{g:2,win:2,dl:.55});q.lv(.2,.2,2.2,.35);
  q=run(3,[1.7,.3,.18]);q.lh(3.6,-3.95,2.62);q.bh(-4.95,4.6,2.62,.1);q.lv(3.6,1.3,2.62,.2);q.lx(3.6,1.3,.2,.34);q.bv(4.6,1.3,2.62,.25);q.bx(4.6,1.3,.2,.34);
  for(const[x,z]of[[-4.6,-3.6],[4.5,-3.6],[-4.6,3.4]]){b(x,2.5,z,.2,.2,.42,[.75,.73,.7],{g:3,dl:.4});b(x,2.55,z+.22,.1,.1,.05,[2,.3,.2],{g:3,win:2,dl:.45})}
  q=run(4,[.25,1.5,.95]);q.bx(.9,1.3,.5,.36,0);b(.9,1.16,-3.88,.4,.26,.04,[.3,1.6,1],{g:4,win:2,dl:.05});q.bv(.9,1.48,2.45,.1);q.bh(-4.95,3.9,2.45,.2);q.lh(-3.95,1.6,2.45,.3);q.bv(-2.6,1.9,2.45,.35);q.bv(3.9,2.1,2.45,.35);b(3.6,2.05,-3.84,1.3,.34,.24,[.8,.79,.76],{g:4,dl:.5});b(-4.82,2.45,-1.2,.1,.1,4.6,[.6,.58,.55],{g:4,dl:.5});
  /* التقفيل: بياض وأرضية وإطار سقف */
  q=o=>({g:5,...o});for(let i=0;i<10;i++)b(-4.5+i,0,-3.78,1.002,3,.14,CR,q({ne:1,dl:i*.05}));for(let i=0;i<8;i++)b(-4.78,0,-3.5+i,.14,3,1.002,CR,q({ne:1,dl:i*.06}));
  for(let i=0;i<9;i++)for(let j=0;j<7;j++)b(-4.2+i*1.1,0,-3.2+j*1.13,1.08,.06,1.11,[.6,.52,.42].map(v=>v*(.94+rnd()*.12)),q({ne:1,dl:(i+j)/16*.5}));
  for(let i=0;i<17;i++)b(-1.95+i*.24,.06,-3.66,.13,2.94,.1,[.34,.2,.11],q({ne:1,dl:.35+i*.015}));
  b(0,2.86,-3.3,9.6,.14,.8,CR,q({dl:.55}));b(-4.3,2.86,.2,.8,.14,7.4,CR,q({dl:.55}));
  /* الفرش والأجهزة */
  q=o=>({g:6,ne:1,...o});const S=[.62,.53,.42];b(0,1,-3.56,2.5,1.4,.08,[.05,.05,.055],q({dl:.1}));b(0,.2,-3.4,3.8,.36,.5,WAL,q());b(3.6,2.1,-3.55,1.3,.34,.26,[.85,.84,.8],q({dl:.2}));
  for(let i=0;i<19;i++)b(-4.6,.06,-3.2+i*.22,.12,2.75,.15,[.62,.56,.48],q({dl:.1+i*.02}));
  b(.2,.06,1.5,3.2,.42,1,S,q());b(.2,.48,1.92,3.2,.42,.2,S,q({dl:.1}));b(-1.35,.48,1.5,.22,.22,1,S,q({dl:.1}));b(1.75,.48,1.5,.22,.22,1,S,q({dl:.1}));b(.2,.06,-.5,1.5,.34,.8,WAL,q({dl:.05}));b(.2,.065,0,4.6,.02,3.6,[.46,.39,.31],q());b(3.9,.06,1.2,.9,.42,.9,S,q());b(4.3,.48,1.2,.18,.5,.9,S,q({dl:.1}));
  for(const[x,y]of[[3.1,1.2],[4.3,.4],[-3.4,.4]])b(x,y-.06,-3.69,.16,.12,.03,[.9,.88,.84],q({dl:.3}));
  /* النور */
  q=o=>({g:7,win:2,...o});b(0,2.8,-3.62,9.4,.05,.06,[2.2,1.4,.66],q());b(-4.62,2.8,.2,.06,.05,7.2,[2.2,1.4,.66],q());b(0,.1,-3.12,3.7,.04,.04,[2.2,1.4,.66],q());b(0,1.04,-3.51,2.4,1.3,.02,[.035,.075,.13],q());b(2.85,1.2,-3.67,.34,.24,.03,[.3,1.6,1],q());b(4.5,2.5,-3.3,.16,.14,.2,[1.4,1.3,1.2],q());b(4.5,2.53,-3.18,.05,.05,.03,[2,.3,.2],q());
  return B}

/* ---------- ترابيزة التفاوض: عينات ← أسعار ← عقد ← دفعات ← أطراف ---------- */
function deal(){const B=[],b=(x,y,z,w,h,d,c,o={})=>B.push({x,y,z,w,h,d,c,ne:1,...o}),cy=(x,y,z,r,h,c,o={})=>b(x,y,z,r*2,h,r*2,c,{cy:28,...o}),GO=[.86,.58,.2],PA=[.9,.83,.68],IN=[.16,.12,.08];
  b(0,-3.1,0,60,.1,50,[.07,.06,.052]);b(0,-.3,0,11,.3,5.6,[.27,.155,.08],{ne:0});b(0,-.002,0,10.4,.006,5,[.12,.2,.15]);for(const x of[-4,4])b(x,-3,0,.5,2.7,3.6,[.14,.08,.05]);
  /* كراسي */
  const ST=[[-3.1,-3.9,1],[0,-3.9,1],[3.1,-3.9,1],[-3.1,3.9,-1],[0,3.9,-1],[3.1,3.9,-1]];for(const[x,z,s]of ST){b(x,-1.4,z,1.5,.28,1.4,[.2,.13,.08]);b(x,-1.15,z-s*.7,1.5,1.9,.2,[.24,.155,.1]);b(x,-3,z,.16,1.6,.16,[.5,.36,.18]);for(const k of[-.75,.75])b(x+k,-1.1,z,.12,.5,1.2,[.16,.1,.06])}
  /* 1: عينات 3 موردين */
  const M=[[[.72,.64,.53],[.46,.29,.15],[.62,.5,.36]],[[.09,.085,.085],[.72,.42,.22],[.36,.42,.34]],[[.82,.78,.7],[.3,.18,.1],[.5,.47,.43]]],X=[-3.2,0,3.2];
  X.forEach((x,i)=>{b(x,0,.3,2.2,.05,2.6,[.2,.13,.08],{g:1,dl:i*.2});M[i].forEach((c,k)=>b(x-.35+k*.16,.05+k*.13,.1+k*.3,1.1,.12,1.1,c,{g:1,dl:i*.2+.08+k*.05}))});
  /* 2: الأسعار. عمود النص بينزل بعد التفاوض (المجموعة 3) */
  const stack=(x,z,n,o,y0=0,r=.36)=>{for(let k=0;k<n;k++)cy(x+(rnd()-.5)*.05,y0+k*.092,z+(rnd()-.5)*.05,r,.078,GO.map(v=>v*(.86+rnd()*.28)),{...o,dl:(o.dl||0)+k/n*.5})};
  stack(X[0]+.72,-.55,17,{g:2});stack(X[1]+.72,-.55,8,{g:2,dl:.1});stack(X[2]+.72,-.55,14,{g:2,dl:.2});stack(X[1]+.72,-.55,8,{g:3},.736);
  for(const[w,d,x,z]of[[2.5,.05,0,1.75],[2.5,.05,0,-1.15],[.05,2.95,-1.25,.3],[.05,2.95,1.25,.3]])b(x,.01,z,w,.03,d,[1.7,1.1,.45],{g:5,win:2});
  /* 3: العقد */
  let q=o=>({g:4,...o});b(.1,0,.06,3,.03,3.9,PA.map(v=>v*.86),q());b(0,.03,0,3,.03,3.9,PA,q({dl:.05}));b(0,.062,-1.62,1.3,.012,.14,[.5,.33,.1],q({dl:.15}));b(0,.062,-1.4,2.5,.01,.025,[.5,.33,.1],q({dl:.18}));
  for(let i=0;i<11;i++){const w=i%4===3?1.5:2.4-(i*37%5)*.06;b(1.2-w/2,.062,-1.16+i*.18,w,.01,.05,IN,q({dl:.2+i*.035}))}
  for(const x of[-.75,.75])b(x,.062,1.55,1,.01,.025,IN,q({dl:.58}));
  for(const x of[-.75,.75])for(let i=0;i<9;i++)b(x-.34+i*.085,.066,1.4+Math.sin(i*2.3+x)*.07,.05,.012,.13,[.08,.14,.34],q({dl:.6+i*.005}));
  cy(-1.05,.062,1.02,.3,.06,[.5,.09,.06],q({dl:.63}));cy(-1.05,.12,1.02,.2,.025,[.62,.14,.09],q({dl:.64}));b(1.95,.02,.5,.1,.1,2,BLK,q({dl:.5}));b(1.95,.02,1.55,.07,.07,.22,GO,q({dl:.5}));b(1.95,.02,-.1,.115,.115,.09,GO,q({dl:.5}));
  /* 4: دفعات بمراحل */
  for(let i=0;i<4;i++){const x=-3.9+i*.0+(i<2?i*1.15:0)+(i>1?5.5+(i-2)*1.15:0);b(x,0,1.2,.98,.06,1.5,[.16,.27,.2],{g:6,dl:i*.16});stack(x,.9,5+i*2,{g:6,dl:i*.14},.06,.33);b(x,.06,1.68,.5,.03,.22,[.4,1.5,.8],{g:6,win:2,dl:i*.16+.12})}
  /* 5: الأطراف متوصلين بالعقد */
  for(const[x,z,s]of ST){const L=2.0;if(x)b(x/2+Math.sign(x)*.78,.02,s*-1.1,Math.abs(x)-1.5,.035,.05,[1.5,1.05,.5],{g:7,win:3,dl:.1});b(x,.02,s*-1.75,.05,.035,1.34,[1.5,1.05,.5],{g:7,win:3,dl:.2});cy(x,-.0,s*-2.38,.2,.07,[2,1.4,.7],{g:7,win:2,dl:.35});cy(x,-.86,z+s*.1,.42,.03,[1.5,1,.45],{g:7,win:2,dl:.45})}
  /* نجفة */
  b(0,4.4,0,6.4,.09,.14,[.5,.36,.18]);b(0,4.36,0,6.3,.04,.1,[2.4,1.6,.8],{win:2});for(const x of[-2.6,2.6])b(x,4.49,0,.02,4,.02,[.3,.22,.12]);
  return B}

/* ---------- التشغيل ---------- */
let mx=0,my=0,tx=0,ty=0;if(matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5},{passive:true});
const prog=s=>{const r=s.getBoundingClientRect();return cl(-r.top/(r.height-innerHeight))},vis=s=>{const r=s.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight};
const keys=(K,s)=>{const i=cl(Math.floor(s),0,K.length-2),t=ss(0,1,s-i);return K[i].map((v,k)=>mix(v,K[i+1][k],t))};
const pick=(sec,n)=>{sec.querySelectorAll('[data-st]').forEach((e,i)=>e.classList.toggle('on',i===n));sec.style.setProperty('--n',n)};
const A=$('#ap'),Bc=$('#ct'),sA=Stage(A.querySelector('canvas'),flat()),sB=sA&&Stage(Bc.querySelector('canvas'),city()),Wr=$('#wr'),sC=sB&&Stage(Wr.querySelector('canvas'),room()),Tb=$('#tb'),sD=sC&&Stage(Tb.querySelector('canvas'),deal());
if(!sD||calm)document.documentElement.classList.add('flat');
const t0=performance.now();let pa=0,pb=0,pc=0,pd=0,still=calm,last=0;
function frame(now){const T=still?9:(now-t0)/1000,m=innerWidth<900,dt=cl((now-last)/1000,0,1),kk=still?1:1-Math.exp(-dt*6.5),km=1-Math.exp(-dt*3);last=now;mx+=(tx-mx)*km;my+=(ty-my)*km;
  if(sA&&vis(A)){const g=still?0:prog(A)*4.35;pa+=(g-pa)*kk;const s=pa,up=ss(.1,1.9,T),off=1-ss(.12,.85,s),
      [az,el,ds,y0]=keys([[-.6,.66,22.5,0],[0,1.36,23,0],[-.5,.46,24,1.4],[.5,.68,22.5,.3],[.78,.6,20,.2]],cl(s,0,3.999)),a=az+(still?0:Math.sin(T*.22)*.1)+mx*.22,e=el-my*.1,d=ds*(m?1.62:1.06);
    const li=Math.max(off*up,ss(3.4,4.05,s)),w=Math.max(off*ss(.2,2.2,T),ss(2.45,3.05,s)),ti=Math.max(1-ss(.2,.8,s),ss(1.45,2.05,s)),fu=Math.max(off*ss(.9,2.6,T),ss(3.35,3.9,s)),L=[2.3,1.32,.6].map(v=>v*li);
    sA({eye:[Math.sin(a)*Math.cos(e)*d,y0+Math.sin(e)*d,Math.cos(a)*Math.cos(e)*d],at:[0,y0,0],fov:38,ox:m?0:.42,oy:m?-.36:-.02,T:[2,ti,w,ss(2.3,2.8,s)*(1-ss(3.5,4,s)),fu,li,ss(.5,1,s)],min:[0,0,.012],hover:ss(1.3,1.6,s)*(1-ss(2.35,2.9,s)),
      fog:m?.00016:.00045,amb:mix(mix(.34,.85,Math.max(w,ss(1.4,1.8,s))),.5,li),edge:mix(.75,.1,Math.max(li,w*.7)),lights:[[-3.6,2.3,2.4,.16,L],[.9,1.8,2.3,.3,L],[-4.4,1.7,-3.4,.22,L],[5,1.8,-3,.25,L],[4.8,1.8,2.6,.28,L],[.6,2.2,-2.4,.25,L]]});
    pick(A,Math.round(s-.08))}
  if(sB&&vis(Bc)){const g=still?3:prog(Bc)*3.25;pb+=(g-pb)*kk;const s=cl(pb,0,3),r=Bc.getBoundingClientRect(),inn=still?1:ss(innerHeight*.8,0,r.top),
      K=keys([[58,36,84,0,24,0],[C0[1]+46,64,92,C0[1],-2,2],[C0[2]+46,42,92,C0[2],4,2],[C0[3]+9,17.5,m?46:34,C0[3]+1.8,14.4,6]],Math.min(s,2.9999)),k=m?1.28:1;
    sB({eye:[K[3]+(K[0]-K[3])*k+mx*9+(still?0:Math.sin(T*.2)*2),K[1]*k-my*5,K[5]+(K[2]-K[5])*k],at:[K[3],K[4],K[5]],fov:40,near:1,far:700,ox:m?0:.4,oy:m?-.3:0,
      T:[2,inn,still?1:ss(.35,1.1,pb),still?1:ss(1.35,2.1,pb),still?1:ss(2.2,2.8,pb),ss(2.6,2.9,pb)],fog:m?.000018:.000035,amb:.8,edge:.2,win:.42*(1-ss(2.5,3,s)*.85),
      lights:[[12,14,26,.004,[1.3,.8,.4]],[C0[1],16,10,.003,[1.3,.8,.4]],[C0[2],12,28,.003,[1.3,.82,.42]],[C0[3]+1.9,14.6,8,.08,[2.2,1.35,.6].map(v=>v*ss(2.6,3,s))],[C0[2]-30,16,20,.004,[.6,.38,.2]],[C0[3],6,24,.006,[.5,.34,.2]]]});
    pick(Bc,Math.round(s))}
  if(sC&&vis(Wr)){const g=still?5:prog(Wr)*5.3;pc+=(g-pc)*kk;const s=cl(pc,0,5),o=i=>ss(i-.62,i-.02,pc),fin=ss(4.35,4.95,pc),li=ss(4.75,5,pc),
      [az,el,ds,ax,ay,azt]=keys([[.62,.34,14.5,-.6,1.2,-1],[.5,.2,11.5,-.8,1.5,-2],[.95,.16,10,-2.6,1,-1.6],[.42,.04,10.5,-.8,1.9,-2],[.18,.12,9,.9,1.6,-3],[.5,.3,13.6,-.4,1.2,-1]],Math.min(s,4.9999)),a=az+mx*.2+(still?0:Math.sin(T*.24)*.05),e=el-my*.08,d=ds*(m?1.42:1),L=[2.1,1.2,.56].map(v=>v*li),
      hi=[[0,0,0],[1.5,.85,.25],[.3,.7,1.5],[1.4,.4,.25],[.35,1.3,.85],[0,0,0]][Math.round(s)].map(v=>v*.75*(1-fin));
    sC({eye:[ax+Math.sin(a)*Math.cos(e)*d,ay+Math.sin(e)*d,azt+Math.cos(a)*Math.cos(e)*d],at:[ax,ay,azt],fov:38,ox:m?0:.4,oy:m?-.34:0,tm:T,T:[2,o(1),o(2),o(3),o(4),fin,ss(4.6,5,pc),li,o(1)*(1-ss(4.3,4.6,pc))],fog:m?.0005:.0012,amb:mix(.62,.5,li),edge:.12,
      lights:[[-2.5,2.4,-2.2,.14,L],[2.5,2.4,-2.2,.14,L],[-3.6,2.2,1.6,.16,L],[0,1.4,-2.4,.4,[.1,.2,.32].map(v=>v*li)],[-1,1.8,-2.2,.14,hi],[-3.2,1.6,.6,.16,hi]]});
    pick(Wr,Math.round(s))}
  if(sD&&vis(Tb)){const g=still?5:prog(Tb)*5.3;pd+=(g-pd)*kk;const s=cl(pd,0,5),o=(i,e=9)=>ss(i-.62,i-.05,pd)*(1-ss(e,e+.4,pd)),
      [az,el,ds,ax,ay,azt]=keys([[.62,.3,16.5,0,0,0],[.42,.5,12,0,.2,.1],[-.4,.36,10.8,.1,.5,0],[.22,.98,9.2,0,0,.1],[-.34,.5,11.6,0,.1,.5],[.6,.62,17,0,-.6,0]],Math.min(s,4.9999)),a=az+mx*.2+(still?0:Math.sin(T*.22)*.06),e=el-my*.08,d=ds*(m?1.45:1.05),L=[1.9,1.2,.62];
    sD({eye:[ax+Math.sin(a)*Math.cos(e)*d,ay+Math.sin(e)*d,azt+Math.cos(a)*Math.cos(e)*d],at:[ax,ay,azt],fov:38,ox:m?0:.4,oy:m?-.34:0,tm:T,
      T:[2,o(1,2.4),o(2,2.4),ss(1.3,1.75,pd)*(1-ss(1.8,2.15,pd)),o(3),ss(2.05,2.3,pd)*(1-ss(2.4,2.7,pd)),o(4),o(5)],hover:(1-ss(.35,.98,pd))*1.1,fog:m?.0005:.0013,amb:.42,edge:.1,
      lights:[[-2.2,3.6,0,.06,L],[0,3.6,0,.06,L],[2.2,3.6,0,.06,L],[0,1.6,4.6,.3,[.35,.22,.1]],[-5,1,-3,.1,[.1,.22,.15]],[5,1,3,.1,[.1,.22,.15]]]});
    pick(Tb,Math.round(s))}
  if(!still)requestAnimationFrame(frame)}
requestAnimationFrame(frame);if(calm)for(const e of['scroll','resize'])addEventListener(e,()=>frame(0),{passive:true});

/* ---------- النور على صورة محمود + حيطة الخامات ---------- */
const P=$('#ph'),Y=$('#yo'),Am=$('#am'),W=$('#mw'),li=[...W.querySelectorAll('i')],cnt=$('#mwN');
const ord=li.map((e,i)=>[(i%10)*.6+Math.floor(i/10)+((i*37)%11)*.25,e]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
const tick=()=>{const h=innerHeight,q=P.getBoundingClientRect(),r=W.getBoundingClientRect(),p=calm?1:cl((h*.92-r.top)/(h*.62+r.height*.25)),n=Math.round(p*100);
  P.style.setProperty('--l',calm?1:ss(h*.85,h*.1,q.top)||0);Am.style.setProperty('--l',calm?1:ss(h*.85,h*.1,Am.getBoundingClientRect().top)||0);Y.style.setProperty('--l',calm?1:ss(h*.85,h*.1,Y.getBoundingClientRect().top)||0);P.style.setProperty('--y',calm?0:cl(q.top/h,-1,1));
  ord.forEach((e,i)=>e.classList.toggle('ok',i<n));cnt.textContent=n};
addEventListener('scroll',tick,{passive:true});addEventListener('resize',tick);tick();
})();

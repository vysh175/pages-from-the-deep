// The animals and the reef, sculpted in code with three.js.
// makeLife(THREE, E) builds everything; E is the live state shared with index.html.
const CAST = [
{key:'dolphin', name:'Pip', kind:'dolphin calf', speed:.95, size:.5, z:[-2,1.2],
 think:`I can hold my breath for ages. Watch. Okay, not that long.
What if the sky is just someone else's ocean?
I sleep with half my brain at a time. The other half is thinking about fish.
I named a wave today. It left.
Everyone has a whistle that means their name. Mine goes up at the end.
Is it still a race if nobody else knows?
I did a flip and nobody saw. It still counts.
Bubbles are just air with ambition.
I think the whale is humming at me. Rude. Lovely.
Somewhere, a boat is having a nice day.
I wonder what stairs are for.
If I go fast enough, do my worries get wet?`,
 visit:`I'm going to go and bother {f}.
{f}! {f}! Look at me!
Racing {f}. {f} doesn't know yet.`,
 look:`Who's that behind the glass? Oh. It's you!
Hi. Hi. Hi.`},
{key:'whale', name:'Moss', kind:'baby humpback', speed:.34, size:.74, z:[-3,-.8],
 think:`I drank a lot of milk today. An actual bathtub of it.
My song isn't finished. It might take all winter.
I'm small for a whale. Everyone else disagrees.
It's nice to be slow. You see more.
I can hear something lovely very far away.
One day I'll jump. Today I'm thinking about it.
Mum says home is wherever the song carries.
I had a big feeling. I let it float past.
The light looks like it's breathing.
I like it when nobody needs me to hurry.
I wonder if the moon gets tired of pulling.
My fins are too long for me. I'll grow into them.`,
 visit:`Maybe {f} would like to drift together.
I'll sing {f} the slow bit.`,
 look:`You look like you've had a day. Come and float.
I'm coming closer. It takes me a minute.`},
{key:'seahorse', name:'Juno', kind:'seahorse', speed:.2, size:.5, z:[-.6,1.4],
 think:`My posture is excellent and I'd like that noted.
I have no stomach. I do have opinions.
Each of my eyes can look a different way. I'm keeping one on you.
I'm not slow. I'm deliberate.
Holding on to something is a perfectly good plan.
My dad carried four hundred of us. He still looks tired.
I changed colour slightly. Nobody said anything.
If in doubt, hold a bit of grass.
I flap thirty five times a second to look this calm.
Small doesn't mean delicate. It means precise.
The current has been very pushy today.
I said good morning to the coral. It's thinking about it.`,
 visit:`I suppose I'll check on {f}.
{f} looks like they need supervision.`,
 look:`Let me see your face. Yes. You'll do nicely.
Chin up. Like this.`},
{key:'starfish', name:'Tuck', kind:'sea star', speed:.05, size:.4, z:[.9,1.2],
 think:`I don't have a brain. It's very peaceful.
I've moved nearly a whole hand today.
If I lose an arm I grow another. Takes about a year. Worth the wait.
Somebody has to stay down here and hold the sand.
I hug everything I meet. It's how I walk.
I've been looking at this rock since Tuesday. Good rock.
Five arms and still no pockets.
Going nowhere is also going somewhere, slowly.
I can taste with my feet. Regrettably.
Everybody's rushing. The floor is right here.
I think I'm pointing at something important.
I got stuck upside down once. I worked it out.`,
 visit:`Heading over to {f}. See you in March.
{f} waved. I've got five waves ready.`,
 look:`Oh, hello up there.
Are you resting too? Good.`},
{key:'turtle', name:'Olive', kind:'baby green turtle', speed:.42, size:.46, z:[-1.6,1.2],
 think:`I hatched on a beach and ran for it. Best decision I ever made.
I'll find my way back to that beach one day. I just know how.
My house is attached to me. No rent.
I might live to eighty. No need to do it all by lunch.
Jellyfish or plastic bag? Always check.
The first bit is the hardest. Then there's water under you.
Left, right, left. That's really all there is to it.
I saw the sun through the water and forgot what I was doing.
I have been carrying this shell all day and I think it suits me.
Long journeys are only short ones that kept going.
I don't know where I'm going, but my flippers seem sure.
Sand in the shell again.`,
 visit:`Popping over to see {f}.
{f} knows a good current. I'll ask.`,
 look:`You came all this way too?
I like your face. It looks like it's going somewhere.`},
{key:'octopus', name:'Glim', kind:'dumbo octopus', speed:.27, size:.5, z:[-1.2,1.3],
 think:`These aren't ears. They're fins. I can still tell when you're listening.
I have three hearts and I'm using all of them.
I usually live very deep. I came up for the company.
I don't squirt ink. There's nobody down there to be cross with.
Blushing is just my whole colour.
Dark places aren't empty. I'm from one.
I got tangled in myself. It happens to everyone.
Eight arms and I still can't carry everything. So I don't.
Floating is doing something.
I thought a secret thought just now. It was nice.
It's quiet where I live. You can hear yourself glow.
Sometimes I'm a parachute. Sometimes I'm an umbrella.`,
 visit:`I'll go and hover near {f}.
Do you think {f} wants a hug? I have several.`,
 look:`I'm shy but I'm coming over anyway.
You have very kind eyes. Only two, but very kind.`}
];

function makeLife(THREE, E) {
const V=(x,y,z)=>new THREE.Vector3(x,y,z), C=h=>new THREE.Color(h).convertSRGBToLinear(), rnd=(a,b)=>a+Math.random()*(b-a), clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const {sin,cos,PI,abs,sqrt,pow,hypot}=Math, ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const mixc=(a,b,k)=>a.clone().lerp(b,clamp(k,0,1)), frac=x=>x-Math.floor(x), h1=n=>frac(sin(n*127.1)*43758.5);
const r=new THREE.WebGLRenderer({canvas:E.canvas,alpha:true,antialias:true,powerPreference:'low-power'});
r.outputEncoding=THREE.sRGBEncoding;r.setClearColor(0,0);
const scene=new THREE.Scene(), cam=new THREE.PerspectiveCamera(40,1,.1,60), root=new THREE.Group();cam.position.z=10;scene.add(root);scene.fog=new THREE.Fog(0x1a6a88,8.6,27);
const hemi=new THREE.HemisphereLight(0xffffff,0x224455,.8), sun=new THREE.DirectionalLight(0xfff4de,1.25), front=new THREE.DirectionalLight(0xffe9d6,.28);sun.position.set(2,6,3.4);front.position.set(-1,.4,6);scene.add(hemi,sun,front);
const shared={uT:{value:0},uQ:{value:1},uRim:{value:new THREE.Color(.3,.6,.65)}};

/* ---- skin: real lighting, plus speckle, water rim and moving sunlight on the backs ---- */
const NOISE=`float hh(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float nn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}
float cst(vec2 p){float t=uT*.35+23.;p-=250.;vec2 i=p;float c=1.;for(int k=0;k<3;k++){float a=t*(1.-3.5/float(k+1));i=p+vec2(cos(a-i.x)+sin(a+i.y),sin(a-i.y)+cos(a+i.x));c+=1./length(vec2(p.x/(sin(i.x+a)/.005),p.y/(cos(i.y+a)/.005)));}c/=3.;c=1.17-pow(c,1.4);return min(pow(abs(c),8.),1.);}`;
function skin(o={}){const m=new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:o.rough??.42,metalness:0,transparent:!!o.op,opacity:o.op||1,depthWrite:!o.op});
 m.userData.u={uP:{value:o.phase||0},uR:{value:1}};
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,shared,m.userData.u);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float aK;uniform float uT,uP,uR;varying vec3 vO,vW;')
   .replace('#include <begin_vertex>',`#include <begin_vertex>\nfloat t=uP;vO=position;${o.swim||''}`)
   .replace('#include <project_vertex>','#include <project_vertex>\nvec4 wp=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nwp=instanceMatrix*wp;\n#endif\nvW=(modelMatrix*wp).xyz;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float uT,uQ;uniform vec3 uRim;varying vec3 vO,vW;\n'+NOISE)
   .replace('#include <color_fragment>',`#include <color_fragment>\nfloat sp=nn(vO*${(o.sc||9).toFixed(1)})*.6+nn(vO*${((o.sc||9)*2.7).toFixed(1)})*.4;diffuseColor.rgb*=1.+(sp-.5)*${(o.sp??.2).toFixed(2)};${o.frag||''}`)
   .replace('#include <fog_fragment>',`float up=max(normal.y,0.);float fr=pow(1.-abs(normal.z),2.6);float lu=dot(gl_FragColor.rgb,vec3(.3,.59,.11));gl_FragColor.rgb=mix(vec3(lu),gl_FragColor.rgb,1.22);gl_FragColor.rgb+=uRim*fr*${(o.rim??.26).toFixed(2)};gl_FragColor.rgb+=cst(vW.xz*3.+vW.y*1.3)*up*uQ*vec3(.42,.46,.38);${o.op?`gl_FragColor.a=clamp(${o.op}+fr*.6,0.,1.);`:''}\n#include <fog_fragment>`)};
 return m}

/* ---- sculpting tools ---- */
function B(){return {p:[],c:[],k:[],i:[]}}
function done(b,mat){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));g.setAttribute('color',new THREE.Float32BufferAttribute(b.c,3));g.setAttribute('aK',new THREE.Float32BufferAttribute(b.k,1));g.setIndex(b.i);g.computeVertexNormals();
 if(b.seam)for(const [a,z,n] of b.seam){const N=g.attributes.normal;for(let j=0;j<n;j++){const x=N.getX(a+j*z)+N.getX(a+j*z+z-1),y=N.getY(a+j*z)+N.getY(a+j*z+z-1),w=N.getZ(a+j*z)+N.getZ(a+j*z+z-1),l=hypot(x,y,w)||1;for(const q of[a+j*z,a+j*z+z-1])N.setXYZ(q,x/l,y/l,w/l)}}
 return mat?new THREE.Mesh(g,mat):g}
function grid(b,rows,cols,f){const o=b.p.length/3;for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const [x,y,z,c,k]=f(j/(rows-1),i/(cols-1),j,i);b.p.push(x,y,z);b.c.push(c.r,c.g,c.b);b.k.push(k||0)}
 for(let j=0;j<rows-1;j++)for(let i=0;i<cols-1;i++){const a=o+j*cols+i;b.i.push(a,a+cols,a+1,a+1,a+cols,a+cols+1)}return o}
function cat(st,u){const n=st.length-1,x=clamp(u*n,0,n-1e-6),i=Math.floor(x),f=x-i,g=k=>st[clamp(k,0,n)],a=g(i-1),q=g(i),c=g(i+1),d=g(i+2);return q.map((_,k)=>.5*(2*q[k]+(c[k]-a[k])*f+(2*a[k]-5*q[k]+4*c[k]-d[k])*f*f+(3*q[k]-a[k]-3*c[k]+d[k])*f*f*f))}
// body along x: stations are [x, centre y, radius up, radius down, radius sideways]
const ring=(s,a)=>[s[0],s[1]+sin(a)*Math.max(.002,sin(a)>0?s[2]:s[3]),cos(a)*Math.max(.002,s[4])];
function loft(b,st,col,seg=36,rows=60){const o=grid(b,rows,seg+1,(u,v)=>{const s=cat(st,u),a=v*PI*2,p=ring(s,a);return [...p,col(p[0],a,p),0]});(b.seam=b.seam||[]).push([o,seg+1,rows])}
function at(st,x,a){let lo=0,hi=1;for(let i=0;i<30;i++){const m=(lo+hi)/2;cat(st,m)[0]>x?lo=m:hi=m}return ring(cat(st,lo),a)}
// fins: stations are [leading x, y, z, chord, thickness], n is the thickness direction
function wing(b,st,n,col,k=0){grid(b,14,19,(u,v)=>{const s=cat(st,u),q=v<.5?v*2:2-v*2,sg=v<.5?1:-1,t=s[4]*2.6*(sqrt(q+1e-6)*.55-.2*q-.35*q*q*q+.0)*sg;return [s[0]-s[3]*q+n[0]*t,s[1]+n[1]*t,s[2]+n[2]*t,col(u,q,sg),k]})}
function ball(b,c,rad,col,n=14,k=0){grid(b,n,n*2,(u,v)=>{const a=u*PI,f=v*PI*2,x=sin(a)*cos(f),y=cos(a),z=sin(a)*sin(f),q=Array.isArray(rad)?rad:[rad,rad,rad];return [c[0]+x*q[0],c[1]+y*q[1],c[2]+z*q[2],typeof col==='function'?col(x,y,z):col,k]})}
function tube(b,pts,rad,col,n=40,seg=12,k=0){const cv=new THREE.CatmullRomCurve3(pts.map(p=>V(...p))),fr=cv.computeFrenetFrames(n,false);grid(b,n+1,seg+1,(u,v,j)=>{const p=cv.getPoint(u),a=v*PI*2,R=typeof rad==='function'?rad(u,a):rad,N=fr.normals[j],M=fr.binormals[j];return [p.x+(N.x*cos(a)+M.x*sin(a))*R,p.y+(N.y*cos(a)+M.y*sin(a))*R,p.z+(N.z*cos(a)+M.z*sin(a))*R,typeof col==='function'?col(u,a,p):col,k]})}
const eyeM=new THREE.MeshStandardMaterial({color:0x080406,roughness:.05}), glint=new THREE.MeshBasicMaterial({color:0xffffff,fog:false}), soft=new THREE.MeshBasicMaterial({color:0xbfe6ff,transparent:true,opacity:.5,fog:false}), sg=new THREE.SphereGeometry(1,28,20);
function eye(G,p,out,rad,lid,iris='#6b3a1c'){const g=new THREE.Group(),o=V(...out).normalize();g.position.set(...p);const add=(m,v,s)=>{const e=new THREE.Mesh(sg,m);e.position.copy(v);e.scale.setScalar(s);g.add(e);return e};
 const L=new THREE.Mesh(new THREE.TorusGeometry(rad*1.0,rad*.17,12,32),new THREE.MeshStandardMaterial({color:lid,roughness:.5}));L.quaternion.setFromUnitVectors(V(0,0,1),o);L.position.copy(o).multiplyScalar(rad*.1);g.add(L);
 add(new THREE.MeshStandardMaterial({color:iris,roughness:.12,emissive:iris,emissiveIntensity:.18}),V(0,0,0),rad);add(eyeM,o.clone().multiplyScalar(rad*.17),rad*.9);
 const side=V(0,1,0).cross(o).normalize(),up=o.clone().cross(side);const put=(m,f,u,s,z)=>add(m,o.clone().multiplyScalar(rad*f).addScaledVector(up,rad*u).addScaledVector(side,rad*s),rad*z);
 put(glint,.86,.44,.3,.27);put(glint,.99,-.18,-.34,.12);put(soft,.84,-.5,.14,.2);G.add(g);return g}
// baby proportions: every part of an animal is bent by the same rule, then given pink cheeks
function baby(G,f,cheeks=[],rad=.1,pink='#f0607a'){const P=C(pink);G.children.forEach(m=>{if(!m.isMesh){const q=f(m.position.x,m.position.y,m.position.z);m.position.set(...q);return}const p=m.geometry.attributes.position,c=m.geometry.attributes.color;for(let i=0;i<p.count;i++){const q=f(p.getX(i),p.getY(i),p.getZ(i));p.setXYZ(i,...q);for(const k of cheeks){const d=hypot(q[0]-k[0],q[1]-k[1],abs(q[2])-k[2])/rad;if(d<2){const w=.62*Math.exp(-d*d*1.4);c.setXYZ(i,c.getX(i)+(P.r-c.getX(i))*w,c.getY(i)+(P.g-c.getY(i))*w,c.getZ(i)+(P.b-c.getZ(i))*w)}}}p.needsUpdate=true;
  const old=m.geometry.attributes.normal,n0=old.clone();m.geometry.computeVertexNormals();const n=m.geometry.attributes.normal;/* keep the closed seams smooth */const key=new Map();for(let i=0;i<p.count;i++){const k=`${p.getX(i).toFixed(4)},${p.getY(i).toFixed(4)},${p.getZ(i).toFixed(4)}`;const a=key.get(k);a?a.push(i):key.set(k,[i])}for(const a of key.values())if(a.length>1){let x=0,y=0,z=0;for(const i of a){x+=n.getX(i);y+=n.getY(i);z+=n.getZ(i)}const l=hypot(x,y,z);if(l>.3)for(const i of a)n.setXYZ(i,x/l,y/l,z/l)}})}
const smile=(G,pts,w,c)=>{for(const s of[1,-1]){const b=B();tube(b,pts.map(p=>[p[0],p[1],p[2]*s]),u=>w*sin(PI*clamp(u*.9+.1,0,1))+w*.15,C(c),30,7);G.add(done(b,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.7,side:2})))}};

/* ---- the animals ---- */
const CET=`float q=smoothstep(.75,-1.45,position.x);transformed.y+=sin(t+position.x*1.5)*q*q*.34;transformed.y-=sin(t+.3)*.02;transformed.y+=aK*abs(position.z)*sin(t*.5)*.16;`;
const build={
dolphin(){const G=new THREE.Group(),b=B(),back=C('#1f4160'),side=C('#5c8fb0'),belly=C('#f7ece4');
 const st=[[1.4,-.05,.012,.012,.012],[1.37,-.05,.05,.045,.06],[1.26,-.045,.07,.062,.085],[1.13,-.035,.085,.08,.105],[1.04,-.01,.15,.115,.165],[.9,.02,.235,.19,.235],[.68,.03,.29,.27,.29],[.38,.03,.33,.33,.325],[.05,.02,.34,.34,.33],[-.3,.01,.3,.29,.275],[-.65,0,.22,.2,.18],[-.98,0,.14,.12,.085],[-1.22,0,.085,.07,.045],[-1.38,0,.03,.03,.02]];
 const col=(x,a)=>{const h=sin(a)+.10*sin(x*3.2+.6);return h>.15?mixc(side,back,ss(.15,.62,h)):mixc(belly,side,ss(-.5,.02,h))};loft(b,st,col);
 const fc=()=>back;wing(b,[[.08,.3,0,.46,.07],[-.07,.45,0,.34,.05],[-.24,.56,0,.18,.03],[-.36,.6,0,.05,.01]],[0,0,1],fc);
 for(const s of[1,-1]){wing(b,[[.56,-.13,s*.22,.25,.06],[.47,-.24,s*.38,.24,.045],[.33,-.33,s*.53,.16,.03],[.18,-.38,s*.61,.04,.01]],[0,.85,s*.5],()=>mixc(back,side,.25),1);
  wing(b,[[-1.18,0,0,.24,.05],[-1.24,0,s*.16,.25,.036],[-1.36,0,s*.34,.2,.022],[-1.54,0,s*.5,.04,.008]],[0,1,0],fc)}
 const m=skin({swim:CET,sp:.07,sc:5,rough:.3});G.add(done(b,m));
 const e=[1,-1].map(s=>{const p=at(st,.8,0);return eye(G,[p[0],p[1],p[2]*s*.93],[.3,.08,s],.105,'#3c6280','#3d5f86')});
 smile(G,[[1.37,-.3],[1.25,-.2],[1.12,-.22],[1,-.34],[.92,-.2]].map(([x,a])=>{const p=at(st,x,a);return [p[0],p[1],p[2]*1.01]}),.0105,'#12283c');baby(G,(x,y,z)=>{const h=ss(.05,.75,x),q=1.12+.2*h*(1-.45*ss(.98,1.15,x));return [x>.98?.98+(x-.98)*.55:x<0?x*.8:x,y*q+.02*h,z*q]},[[.72,-.13,.3]],.1);return {G,m,e,R:.62,rate:5.2}},
whale(){const G=new THREE.Group(),b=B(),back=C('#122c4a'),side=C('#2c5682'),belly=C('#dfe6ea');
 const st=[[1.42,-.06,.02,.02,.02],[1.37,-.07,.1,.11,.17],[1.2,-.06,.17,.21,.3],[.92,-.04,.27,.33,.38],[.55,-.02,.36,.44,.44],[.12,0,.39,.44,.44],[-.32,.01,.33,.33,.35],[-.7,.01,.23,.21,.21],[-1.02,.01,.14,.12,.1],[-1.28,.01,.08,.065,.05],[-1.42,.01,.02,.02,.02]];
 const col=(x,a)=>{const h=sin(a);let c=h>-.12?mixc(side,back,ss(-.12,.45,h)):mixc(belly,side,ss(-.55,-.12,h));if(h<-.16&&x>-.25&&x<1.34){const g=pow(abs(sin(a*15)),7);c=mixc(c,C('#2c4d6e'),g*.85*ss(-.25,.15,x))}return c};loft(b,st,col,120,64);
 wing(b,[[-.28,.3,0,.36,.07],[-.4,.42,0,.24,.05],[-.58,.47,0,.06,.02]],[0,0,1],()=>back);
 for(const s of[1,-1]){wing(b,[[.66,-.2,s*.33,.3,.09],[.5,-.32,s*.56,.31,.07],[.24,-.44,s*.8,.25,.05],[-.04,-.5,s*.97,.16,.035],[-.22,-.52,s*1.03,.03,.01]],[0,.9,s*.4],(u,q,sg)=>sg>0?mixc(side,back,.5):mixc(belly,side,q*.3),1);
  wing(b,[[-1.2,.01,0,.27,.06],[-1.25,.01,s*.2,.32,.045],[-1.37,.01,s*.44,.25,.03],[-1.58,.01,s*.66,.04,.01]],[0,1,0],(u,q,sg)=>sg>0?back:mixc(belly,side,.4))}
 for(let i=0;i<15;i++){const x=.95+h1(i)*.36,a=PI*(.2+.6*h1(i+30)),p=at(st,x,a);ball(b,p,.02+.011*h1(i+9),mixc(back,side,.5),7)}
 const m=skin({swim:CET,sp:.34,sc:6,rough:.48});G.add(done(b,m));
 const e=[1,-1].map(s=>{const p=at(st,.86,.03);return eye(G,[p[0],p[1],p[2]*s*.95],[.3,.05,s],.105,'#244566','#35608f')});
 smile(G,[[1.38,-.1],[1.27,-.27],[1.15,-.42],[1.05,-.42],[.98,-.27]].map(([x,a])=>at(st,x,a).map((v,i)=>i===2?v*1.008:v)),.013,'#0c1c2c');baby(G,(x,y,z)=>{const h=ss(-.1,.8,x);return [x<0?x*.74:x*.94,y*(1.1+.12*h),z*(1.08+.14*h)]},[[.7,-.14,.44]],.13);return {G,m,e,R:.66,rate:2}},
turtle(){const G=new THREE.Group(),b=B(),dk=C('#4d2710'),md=C('#b06a20'),lt=C('#f0c56a'),sk=C('#2f6b43'),cr=C('#eee0a8');
 const cells=[[.52,0],[.2,0],[-.14,0],[-.46,0],[.42,.3],[.1,.36],[-.24,.34],[.42,-.3],[.1,-.36],[-.24,-.34]];for(let i=0;i<20;i++){const a=i/20*PI*2;cells.push([cos(a)*.74-.02,sin(a)*.6])}
 grid(b,34,61,(u,v)=>{const a=v*PI*2,q=u*PI/2,rr=sin(q),x=cos(a)*rr*(.74-.07*cos(a)*-1)*(cos(a)<0?1.06:1),z=sin(a)*rr*.58,y=.03+cos(q)*.33;let d1=9,d2=9;for(const c of cells){const d=hypot(x-c[0],z-c[1]);if(d<d1){d2=d1;d1=d}else if(d<d2)d2=d}const edge=ss(.0,.05,d2-d1),ray=.5+.5*sin(Math.atan2(z,x)*19+d1*20);return [x,y-(1-edge)*.014,z,mixc(lt,mixc(dk,md,ray*.75*ss(.0,.2,d1)+.1),edge*.93)]});
 grid(b,12,41,(u,v)=>{const a=v*PI*2,q=u*PI/2;return [cos(a)*sin(q)*.77*(cos(a)<0?1.04:1),.03-cos(q)*.17,sin(a)*sin(q)*.57,cr]});
 const st=[[1.24,.04,.012,.012,.012],[1.2,.04,.07,.07,.08],[1.1,.06,.13,.12,.15],[.96,.07,.165,.14,.185],[.82,.05,.14,.13,.16],[.68,.02,.11,.11,.13],[.5,.02,.1,.1,.12]];
 const spots=(x,a)=>{const k=ss(.28,.5,frac(x*8.5+.5*Math.floor(a*3.2))-.0)*ss(.2,.45,abs(frac(a*3.2)-.5)*2+.1);return sin(a)<-.35?cr:mixc(cr,mixc(sk,dk,.35),.35+k*.65)};loft(b,st,spots,40,40);
 const fl=(u,q)=>{const k=ss(.15,.5,abs(frac(u*6+.5*Math.floor(q*4))-.5)*2)*ss(.1,.4,abs(frac(q*4)-.5)*2);return q<.1?cr:mixc(mixc(sk,dk,.45),cr,(1-k)*.55)};
 for(const s of[1,-1]){wing(b,[[.58,0,s*.34,.25,.09],[.62,-.01,s*.56,.28,.07],[.5,-.02,s*.84,.25,.045],[.24,-.02,s*1.08,.17,.03],[.04,-.02,s*1.18,.03,.01]],[0,1,0],fl,1);wing(b,[[-.5,0,s*.28,.22,.07],[-.62,-.01,s*.42,.24,.05],[-.78,-.02,s*.54,.14,.03],[-.88,-.02,s*.58,.03,.01]],[0,1,0],fl,.35)}
 const m=skin({swim:'float f=aK*max(abs(position.z)-.32,0.);transformed.y+=f*sin(t)*.85;transformed.x-=f*cos(t)*.35;',sp:.3,sc:11,rough:.5,rim:.28});G.add(done(b,m));
 const e=[1,-1].map(s=>{const p=at(st,1.04,.22);return eye(G,[p[0],p[1],p[2]*s*.9],[.45,.15,s],.088,'#a5a358','#7a4a12')});
 smile(G,[[1.215,-.3],[1.15,-.3],[1.06,-.42],[1,-.28]].map(([x,a])=>at(st,x,a).map((v,i)=>i===2?v*1.02:v)),.0095,'#33260c');baby(G,(x,y,z)=>{const k=ss(.66,.84,x),s=1+.5*k,cx=.78;return k?[cx+(x-cx)*(1+.28*k)-.02,.05+(y-.05)*s+.03*k,z*s]:[x*.93,y*1.12,z*.97]},[[1.06,.0,.17]],.065);return {G,m,e,R:.52,rate:2.6}},
seahorse(){const G=new THREE.Group(),b=B(),g1=C('#dd6f14'),g2=C('#fbc14a'),g3=C('#8c2f10');
 const P=[[.02,1.02,0],[-.15,.93,0],[-.22,.7,0],[-.12,.44,0],[.03,.16,0],[.03,-.14,0],[-.06,-.42,0],[-.12,-.7,0],[-.08,-.95,0],[.07,-1.1,0],[.25,-1.07,0],[.32,-.92,0],[.24,-.79,0],[.12,-.82,0],[.11,-.92,0]],R=[.14,.14,.155,.21,.265,.235,.155,.11,.085,.068,.056,.046,.037,.03,.02];
 const rad=u=>{const x=u*(R.length-1),i=Math.min(Math.floor(x),R.length-2),f=x-i,k=f*f*(3-2*f);return R[i]+(R[i+1]-R[i])*k},rings=27;
 tube(b,P,(u,a)=>{const w=pow(.5+.5*cos(u*rings*PI*2),3);return rad(u)*(.93+.085*w+.055*pow(abs(cos(a*3.5)),6)*(.4+.6*w))},(u,a,p)=>{const w=pow(.5+.5*cos(u*rings*PI*2),2);return mixc(mixc(g3,g1,.45+.55*w),g2,(.5+.5*cos(a+2.6))*.35+w*.28)},270,42);
 ball(b,[.1,1.04,0],[.215,.175,.15],(x,y)=>mixc(g1,g2,.3-y*.3),20);
 tube(b,[[.2,1.0,0],[.38,.95,0],[.56,.91,0],[.64,.895,0]],u=>.075-.03*sin(u*PI*.8)+(u>.9?.012:0),(u)=>mixc(g1,g2,.25+.3*pow(.5+.5*cos(u*30),3)),24,16);
 for(const [x,y,l,tx] of [[.02,1.2,.15,-.05],[-.05,1.17,.13,-.1],[.09,1.19,.1,.02],[-.13,1.06,.08,-.1]])tube(b,[[x,y-.05,0],[x+tx*.5,y+l*.5,0],[x+tx,y+l,0]],u=>.035*(1-u)+.006,g2,10,8);
 for(let i=0;i<9;i++){const u=.1+i*.055,k=u*(P.length-1),j=Math.floor(k),p=P[j].map((v,q)=>v+(P[j+1][q]-v)*(k-j)),n=i<4?-1:-1;tube(b,[[p[0]+n*rad(u)*.9,p[1],0],[p[0]+n*(rad(u)+.055),p[1]+.02,0]],q=>.022*(1-q)+.004,g2,5,7)}
 const m=skin({swim:'transformed.x+=sin(t*.5+position.y*1.6)*.035*(1.-position.y);',sp:.42,sc:13,rough:.55,rim:.3});G.add(done(b,m));
 const f=B();grid(f,10,16,(u,v)=>{const y=.42-v*.48,x=-.12-.13*ss(0,.25,v)*0-(.12-.06*v);return [x-.02-u*.25*sin(PI*clamp(v*.94+.04,0,1)),y+.02+u*.07,0,mixc(g2,C('#fff3d0'),u*(.4+.6*pow(abs(cos(v*24)),2))),u]});for(const s of[1,-1])grid(f,6,9,(u,v)=>[-.05-u*.12,.99-v*.13+u*.02,s*(.135+u*.035),mixc(g2,C('#fff3d0'),u),u*.5]);
 const fm=skin({swim:'transformed.z+=aK*sin(t*9.+position.y*26.)*.045;',op:.6,sp:.1,rough:.4});G.add(done(f,fm));
 const e=[1,-1].map(s=>eye(G,[.13,1.075,s*.118],[.3,.08,s],.1,'#fbd27a','#8a3a0a'));baby(G,(x,y,z)=>{const k=ss(.86,1,y)*ss(-.3,-.05,x);x=x>.27?.27+(x-.27)*.62:x;return [x*(1+.3*k),1+(y-1)*(y>1?1+.3*k:1+.1*k),z*(1+.34*k)]},[[.16,.965,.17]],.06);return {G,m,fm,e,R:.9,rate:2.4,upright:1}},
starfish(){const G=new THREE.Group(),b=B(),c1=C('#a3141f'),c2=C('#f0602a'),c3=C('#ffd9a0');
 const arm=a=>{const k=pow(.5+.5*cos(a*5),1.25);return .44+.5*pow(k,1.05)};const hgt=(u,a)=>{const k=pow(.5+.5*cos(a*5),2);return (.3*pow(1-u*u,.7))*(1-.45*u*(1-k*.35))};
 grid(b,40,201,(u,v)=>{const a=v*PI*2+PI/2,R=arm(a-PI/2)*u;return [cos(a)*R,sin(a)*R,hgt(u,a-PI/2)+.012*sin(a*47+u*9)*sin(u*50)*(1-u),mixc(c1,c2,u*.75+.15*pow(.5+.5*cos((a-PI/2)*5),8))]});
 grid(b,8,101,(u,v)=>{const a=v*PI*2+PI/2,R=arm(a-PI/2)*u;return [cos(a)*R,sin(a)*R,-.05*(1-u*u),c3]});
 for(let k=0;k<5;k++)for(let i=0;i<11;i++)for(const s of i%2?[0]:[-1,1]){const a=k/5*PI*2+PI/2,d=.17+i*.066;if(k===0&&d<.01)continue;const wd=(1-d)*.1*s,x=cos(a)*d-sin(a)*wd,y=sin(a)*d+cos(a)*wd;if(hypot(x,y-.02)<.24&&y>-.1)continue;const ang=Math.atan2(y,x)-PI/2;ball(b,[x,y,hgt(d/arm(ang),ang)],.021-.008*d,c3,6)}
 const m=skin({swim:'float rr=length(position.xy);transformed.z+=(sin(t+atan(position.y,position.x)*2.)*.5+.2)*rr*rr*.13;',sp:.35,sc:16,rough:.75,rim:.2});G.add(done(b,m));
 const e=[1,-1].map(s=>eye(G,[s*.135,.06,.235],[s*.12,.05,1],.115,'#d8451f','#7a1c10'));
 const t=B();tube(t,[[-.045,-.045,.305],[0,-.08,.303],[.045,-.045,.305]],u=>.011,C('#4a1710'),16,6);G.add(done(t,new THREE.MeshStandardMaterial({vertexColors:true,side:2})));baby(G,(x,y,z)=>[x,y,z],[[.215,-.03,.25],[-.215,-.03,.25]],.05,'#ff3f6a');return {G,m,e,R:.72,rate:.9,floor:1}},
octopus(){const G=new THREE.Group(),b=B(),c1=C('#e0506c'),c2=C('#fb9f8c'),c3=C('#8a1d52');
 const pr=[[.8,.004],[.78,.16],[.68,.31],[.5,.42],[.28,.455],[.08,.43],[-.08,.41],[-.24,.47],[-.4,.58],[-.54,.69],[-.66,.77]];
 grid(b,64,97,(u,v)=>{const a=v*PI*2,s=cat(pr,u),k=pow(.5+.5*cos(a*8),1.6),d=ss(.62,1,u);const R=s[1]*(1+d*(k-.55)*.3)+d*k*.03;return [cos(a)*R,s[0]-d*k*.17+d*(1-k)*.05,sin(a)*R,mixc(mixc(c2,c1,ss(0,.5,u)),c3,d*(.25+.5*k))]});
 for(const s of[1,-1])grid(b,14,19,(u,v)=>{const q=v<.5?v*2:2-v*2,sg=v<.5?1:-1,w=.34*sqrt(1-pow(u*1.0,3)+.001)*(.7+.5*sin(u*PI));return [s*(.33+u*.44),.5+u*.13+(q-.5)*w,sg*.035*sin(PI*q)*(1-u*.7)-.03,mixc(c1,c2,u*.8),u]});
 const m=skin({swim:'float s=smoothstep(.05,-.66,position.y)*(1.-step(.001,aK));float pu=sin(t);transformed.xz*=1.+s*pu*.17;transformed.y+=s*pu*.1+sin(t*.5+atan(position.z,position.x)*3.)*s*.035;transformed.y+=aK*aK*sin(t*1.5)*.3;transformed.z+=aK*aK*cos(t*1.5)*.16;',sp:.26,sc:7,rough:.34,rim:.6});G.add(done(b,m));
 const e=[1,-1].map(s=>eye(G,[s*.22,.2,.345],[s*.42,.04,1],.135,'#e0647a','#7a1f4a'));
 const t=B();tube(t,[[-.045,.1,.428],[0,.068,.437],[.045,.1,.428]],u=>.011,C('#6b2b32'),14,6);G.add(done(t,new THREE.MeshStandardMaterial({vertexColors:true,side:2})));baby(G,(x,y,z)=>[x*1.06,y>.0?y*.94:y*.86,z*1.06],[[.345,.06,.31],[-.345,.06,.31]],.075,'#ff3f6a');return {G,m,e,R:.68,rate:2.1,upright:1,front:1}}
};
const cast=CAST.map((d,i)=>{const a=build[d.key]();root.add(a.G);return {...d,...a,i,pos:V(rnd(-1.5,1.5),rnd(-.5,2),rnd(...d.z)),phi:Math.random()<.5?.1:PI-.1,pit:0,tgt:V(0,0,0),left:0,v:d.speed,ph:Math.random()*9,trick:0,blink:0,nb:rnd(1,4),grow:1,hold:null,lines:[]}});

/* ---- reef, plants and the small crowd ---- */
const SWAY='float sw=max(position.y,0.);transformed.x+=sin(uT*.8+position.y*.9+uP)*sw*sw*.05;transformed.z+=cos(uT*.6+position.y)*sw*sw*.02;';
const reefM=skin({sp:.55,sc:10,rough:.85,rim:.14}), plantM=skin({swim:SWAY,sp:.3,sc:6,rough:.6,rim:.2});
const TONES=['#e06a12','#c01d4c','#5f2a9e','#d9a012','#b4186f','#c42a1c','#0f8a86'];
function coral(kind,seed){const b=B(),c=C(TONES[seed%7]),tip=mixc(c,C('#ffe2b8'),.42);
 if(kind===0){const br=(p,d,l,w,n)=>{const e=[p[0]+d[0]*l,p[1]+d[1]*l,p[2]+d[2]*l],mid=p.map((v,i)=>(v+e[i])/2+(h1(seed+n*7+i+p[0]*9)-.5)*l*.18);tube(b,[p,mid,e],u=>w*(1-u*.3)*(1+.1*sin(u*40)),u=>n===0?mixc(c,tip,u*u):c,8,9);if(n===0){ball(b,e,w*.72,tip,6);return}const m=n>1?3:2;for(let i=0;i<m;i++){const a=h1(seed*3+n*5+i+p[1]*11)*6.3,s=.55+.3*h1(seed+i+n),nd=V(d[0]+cos(a)*s,d[1]+.25,d[2]+sin(a)*s).normalize();br(e,[nd.x,nd.y,nd.z],l*.76,w*.74,n-1)}};br([0,-.05,0],[0,1,0],.32,.085,3)}
 else if(kind===1)grid(b,30,61,(u,v)=>{const a=v*PI*2,q=u*PI*.56,m=sin(a*6+sin(q*9)*2.2)*sin(q*17+sin(a*3)*2);const R=.42*(1+m*.035);return [cos(a)*sin(q)*R*1.15,cos(q)*R*.82,sin(a)*sin(q)*R,mixc(mixc(c,C('#2f2a20'),.5),tip,.5+m*.5)]});
 else if(kind===2)for(let i=0;i<7;i++){const a=i*2.4,d=i?.14+.06*h1(i+seed):0,h=.3+.42*h1(seed+i*3),x=cos(a)*d,z=sin(a)*d;tube(b,[[x,-.05,z],[x*1.3,h*.5,z*1.3],[x*1.7,h,z*1.7]],u=>.06+.022*u+.006*sin(u*30),u=>mixc(c,tip,u*.5),14,14);ball(b,[x*1.7,h-.005,z*1.7],[.066,.018,.066],C('#1c1414'),8)}
 else grid(b,24,31,(u,v)=>{const a=(v-.5)*2.5,R=.1+u*.72;return [sin(a)*R*(1+.05*sin(a*30)),cos(a)*R-.1,.05*sin(a*7+u*5),mixc(c,tip,pow(abs(sin(a*22+u*3)),.6)*.45)]});
 return done(b,kind===3?plantM:reefM)}
function rock(seed){const b=B();grid(b,22,33,(u,v)=>{const a=v*PI*2,q=u*PI,x=sin(q)*cos(a),y=cos(q),z=sin(q)*sin(a),n=1+.2*sin(x*3+seed)+.14*sin(y*5+z*4+seed*2)+.07*sin(x*11+z*9+seed);return [x*n*.72,y*n*.42,z*n*.6,mixc(C('#3a3340'),y>.2?C('#6a3f56'):C('#23262f'),abs(y))]});return done(b,reefM)}
const FL=(x,z)=>.09*sin(x*.9+z*.6)+.07*sin(x*.37-z*.8+2)+.22*ss(-7,-20,z)*(1+sin(x*.5+z*.3));
const sand=(()=>{const b=B(),c=C('#a98f63'),d=C('#80683f');grid(b,110,120,(u,v)=>{const z=6-pow(u,1.6)*40,x=(v-.5)*(26+(6-z)*1.6);return [x,FL(x,z),z,mixc(c,d,.5+.5*sin(x*1.3+z*.7)*sin(z*.5)),0]});
 const m=skin({sp:.22,sc:5,rough:.95,rim:0,frag:'float fd=smoothstep(-13.,2.,vO.z);float rp=sin(vO.z*15.+nn(vO*1.4)*9.+vO.x*1.2);diffuseColor.rgb*=1.+rp*.13*fd;diffuseColor.rgb*=.86+.28*nn(vO*46.)*fd;'});const g=done(b,m);root.add(g);return g})();
let XS=1;const world=[];const keep=(m,x,z,s,dy=0)=>{m.userData={x,z,s,dy};world.push(m);root.add(m);return m};
const KINDS=[0,1,2,3,0,2,1];
// near corals: six to start with, then one for each day written
const reef=[];const SPOTS=[[-1.72,-.3,1.5],[1.7,-.5,1.5],[-1.28,.4,.85],[1.36,.5,.9],[-1.55,1.1,.6],[1.66,1,.62],[-.95,-.9,1],[1,-1.1,1],[-.62,-1.8,.9],[.68,-2,.95],[.05,-2.8,1],[-.35,-3.3,.9],[.4,-3.4,.85],[-1.3,-2,1.25],[1.35,-2.3,1.2]];
for(let i=0;i<34;i++){const s=SPOTS[i%15],m=coral(KINDS[i%7],i*3+1),o=i>14;m.rotation.y=i%7===3?h1(i)-.5:h1(i)*6;keep(m,s[0]+(o?(h1(i)-.5)*.6:0),s[1]+(o?(h1(i+50)-.5)*.9:0),s[2]*(o?.66:1)*.62);m.userData.g=i<6?1:0;reef.push(m)}
[[-2.1,-1.3,1],[2.15,-1.5,1.1],[-.9,-3.4,.9],[1.1,-3.9,1],[0,-5,1.2]].forEach((p,i)=>keep(rock(i*2+1),p[0],p[1],p[2]*.85,-.05));
// the wider reef: hundreds of corals and boulders on rising mounds, drawn in a few batches
const far=(()=>{const A=[],mounds=[[-5.2,-3,1.5],[5,-3.6,1.6],[-3.2,-8,2],[3.4,-9,2.2],[-8,-7.5,2.4],[8.4,-8,2.4],[0,-13,2.6],[-6.6,-14,3.2],[7,-15,3.4],[-9.5,-1.5,1.7],[9.6,-2,1.7]];
 mounds.forEach(([x,z,s],i)=>{for(let k=0;k<3;k++){const m=rock(i*3+k+20);keep(m,x+(h1(i*7+k)-.5)*s*1.7,z+(h1(i+k*5)-.5)*s,s*(.75+.5*h1(i+k)),s*.12)}});
 const d=new THREE.Object3D();for(let t=0;t<14;t++){const p=coral(KINDS[t%7],t*5+2),n=15,M=new THREE.InstancedMesh(p.geometry,p.material,n);for(let j=0;j<n;j++){const q=mounds[(t*5+j*3)%mounds.length],a=h1(t*31+j)*6.3,r0=sqrt(h1(t+j*17))*q[2]*1.35,x=q[0]+cos(a)*r0,z=q[1]+sin(a)*r0*.75+.5,up=q[2]*.42*(1-pow(r0/(q[2]*1.4),2));d.position.set(x,FL(x,z)+Math.max(0,up)*.8,z);d.rotation.set(0,KINDS[t%7]===3?h1(j)-.5:a,0);d.scale.setScalar((.55+.75*h1(j+t*3))*(1+q[2]*.16));d.updateMatrix();M.setMatrixAt(j,d.matrix)}M.frustumCulled=false;root.add(M);A.push(M)}return A})();
const kelp=(()=>{const b=B(),c1=C('#4f5a12'),c2=C('#a8a02c');tube(b,[[0,0,0],[.05,1.2,0],[-.04,2.5,0],[.03,3.8,0]],.022,c1,40,7);for(let i=0;i<30;i++){const y=.25+i*.118,a=i*2.4,l=.55+.25*h1(i);ball(b,[cos(a)*.04,y,sin(a)*.04],[.03,.045,.03],c2,6);grid(b,12,5,(u,v)=>{const w=.075*sin(PI*pow(u*.94+.05,.7))*(1+.12*sin(u*40));return [cos(a)*(.04+u*l*.75)-sin(a)*(v-.5)*2*w,y+u*l*.45-u*u*l*.35+.02*sin(u*22),sin(a)*(.04+u*l*.75)+cos(a)*(v-.5)*2*w,mixc(c1,c2,u*.6+.2*sin(u*30))]})}
 const g=done(b);return [[-1.8,-.7],[1.85,-.6],[-1.5,-2.2],[1.6,-2.6],[-2.6,-3.4],[2.7,-3.8],[-.7,-6],[.9,-6.5],[-4.4,-2],[4.5,-2.4],[-5.6,-5],[5.8,-5.5],[-3.4,-7.5],[3.6,-8],[-7.4,-3.4],[7.5,-4],[-.2,-9.5],[-6,-10],[6.2,-10.5]].map(([x,z],i)=>{const m=new THREE.Mesh(g,plantM);m.rotation.y=i*1.3;return keep(m,x,z,1.05+.5*h1(i)+(z<-4?.4:0))})})();
const grass=(()=>{const b=B();for(let i=0;i<90;i++){const x=(h1(i)-.5)*5,z=-2.6*h1(i+200)+.4,h=.35+.5*h1(i+90),t=h1(i+7)*3;grid(b,9,3,(u,v)=>[x+(v-.5)*.05*(1-u*.8)*cos(t)+u*u*.1*(h1(i+4)-.5),u*h,z+(v-.5)*.05*sin(t),mixc(C('#14502f'),C('#6fb040'),u)])}const m=done(b,skin({swim:SWAY.replaceAll('.05;','.32;'),sp:.2,rim:.15,rough:.6}));return [[0,0],[-4.6,-1],[4.6,-1.2],[-1,-4],[2,-6]].map(([x,z],i)=>keep(i?new THREE.Mesh(m.geometry,m.material):m,x,z,1+i*.12))})();
const wreck=(()=>{const g=new THREE.Group(),b=B(),w=C('#4b3b2c'),w2=C('#2a2420');grid(b,44,30,(u,v)=>{const x=1.9-u*3.8,t=1-pow(abs(x)/2.05,3.2),a=-PI*v,br=x>.6&&x<1.15&&v>.1&&v<.3?.82:1;return [x+ (x>1?(1-v)*.1:0),sin(a)*.72*sqrt(Math.max(t,.02))+(x*x*.09),cos(a)*.62*Math.max(t,.03)*br,mixc(w,w2,pow(abs(sin(v*26)),10)*.9+.35*(frac(u*17)<.06?1:0)+.2*h1(Math.floor(u*17)))]});grid(b,20,6,(u,v)=>{const x=1.75-u*3.5,t=1-pow(abs(x)/2.05,3.2);return [x,x*x*.09-.12,(v-.5)*1.15*t,w2]});
 for(const [x,h,t] of [[.5,1.7,.1],[-.7,1.25,-.12]]){tube(b,[[x,-.4,0],[x+t,h*.5,0],[x+t*2.4,h,0]],u=>.05-.02*u,w,12,8);tube(b,[[x+t*1.5,h*.72,-.6],[x+t*1.5,h*.72+.06,.6]],.025,w,6,6)}g.add(done(b,skin({sp:.7,sc:7,rough:.95,rim:.1})));g.rotation.set(.28,-.5,-.2);return [keep(g,1.3,-5.2,1.7,.5)]})();
const jelly=[0,1,2,3].map(i=>{const g=new THREE.Group(),b=B(),c=C('#dcecf6'),c2=C(['#d9b6d6','#b9d3ee','#e9c8bd','#bfe3e0'][i]);grid(b,26,49,(u,v)=>{const a=v*PI*2,q=u*PI*.56,s=1+.03*cos(a*16)*ss(.8,1,u);return [cos(a)*sin(q)*.5*s,cos(q)*.34,sin(a)*sin(q)*.5*s,mixc(c,c2,ss(.2,.9,u)*.8)]});for(let k=0;k<4;k++){const a=k*PI/2+.4;tube(b,[...Array(13)].map((_,n)=>{const f=n/12*PI*2;return [cos(a)*.19+cos(f)*.085,.17,sin(a)*.19+sin(f)*.085]}),.02,C('#e79bb6'),24,6);grid(b,16,4,(u,v)=>[cos(a)*.08+(v-.5)*.12*(1-u*.6),.05-u*.85,sin(a)*.08+.04*sin(u*12+v*4),mixc(c,c2,u)])}
 for(let k=0;k<30;k++){const a=k/30*PI*2;tube(b,[[cos(a)*.48,-.04,sin(a)*.48],[cos(a)*.47,-.25,sin(a)*.47],[cos(a)*.42,-.5,sin(a)*.42]],.004,c,6,3)}
 const m=skin({op:.3,swim:'float s=smoothstep(.3,-.1,position.y);float pu=sin(uT*1.5+uP);transformed.xz*=1.+s*pu*.1;transformed.y+=s*pu*.05;transformed.x+=sin(uT*1.1+position.y*5.+uP)*max(-position.y,0.)*.12;',sp:.05,rim:.9,phase:i*1.7});g.add(done(b,m));root.add(g);g.userData={x:[-1.5,1.6,2.6,-3.4][i],y:[3,3.4,2.1,2.3][i],z:[-1.4,-2.2,-4.5,-5.5][i],s:[.75,.95,1,1.1][i]};return g});
const school=(()=>{const b=B(),t=C('#3d6f92'),y=C('#d9bb56'),s=C('#dfe8ea');const st=[[.5,0,.01,.01,.01],[.44,0,.06,.06,.04],[.25,0,.13,.13,.07],[0,0,.15,.15,.075],[-.25,0,.09,.09,.04],[-.42,0,.035,.035,.015]];loft(b,st,(x,a)=>{const h=sin(a);return abs(h-.28)<.13?y:h>.2?t:mixc(s,t,ss(-.2,.25,h)*.4)},16,18);wing(b,[[-.38,0,0,.1,.02],[-.44,.1,0,.1,.015],[-.56,.2,0,.03,.006]],[0,0,1],()=>y);wing(b,[[-.38,0,0,.1,.02],[-.44,-.1,0,.1,.015],[-.56,-.2,0,.03,.006]],[0,0,1],()=>y);wing(b,[[.15,.12,0,.35,.015],[.02,.2,0,.2,.01]],[0,0,1],()=>t);for(const z of[1,-1])ball(b,[.38,.02,.045*z],.022,C('#050505'),6);
 const g=done(b),m=skin({swim:'float q=smoothstep(.3,-.5,position.x);float ph=uT*9.;\n#ifdef USE_INSTANCING\nph+=instanceMatrix[3].x*5.;\n#endif\ntransformed.z+=sin(ph+position.x*5.)*q*.09;',sp:.05,rough:.28,rim:.25}),M=new THREE.InstancedMesh(g,m,26);M.frustumCulled=false;root.add(M);return M})(), dum=new THREE.Object3D();

/* ---- screen to sea and back ---- */
const vh=z=>.72794*(10-z), vw=z=>vh(z)*E.W/E.H, v3=V(0,0,0);
// screen pixel and depth to a place in the sea. The floor is y = 0 and hz is where the horizon sits.
const wor=(sx,sy,z)=>V(cam.position.x+(sx/E.W-.5)*vw(z),cam.position.y+(1-sy/E.H-E.hz)*vh(z),z);
const scr=p=>{v3.copy(p).project(cam);return {x:(v3.x+1)/2*E.W,y:(1-v3.y)/2*E.H}};
let U=1,PR=1.75;
function aim(){cam.position.set(E.pan.x,(E.hz-E.fS+E.cam+E.pan.y)*vh(0),10);cam.updateProjectionMatrix();cam.projectionMatrix.elements[9]=1-2*E.hz;cam.updateMatrixWorld()}
function place(){U=clamp(vw(0)/4.5,.72,1.5);XS=clamp(vw(0)/3.74,1,3);for(const m of world){const d=m.userData,x=d.x*(abs(d.x)<3?XS:1)+(abs(d.x)<3?0:Math.sign(d.x)*(XS-1)*2.4);m.position.set(x,FL(x,d.z)+d.dy,d.z);if(!reef.includes(m))m.scale.setScalar(d.s)}}
function size(){r.setPixelRatio(Math.min(devicePixelRatio||1,PR));r.setSize(E.W,E.H,false);cam.aspect=E.W/E.H;place();aim()}
const roomX=z=>E.watching?Math.max(7.5,vw(z)*.62):vw(z)*.74, roomTop=z=>E.watching?Math.min((E.line-.1)*vh(0)-.7,9.2):Math.max(1.4,wor(0,92,z).y);
const deepest=()=>E.watching?-10:-7;
const somewhere=c=>{const z=clamp(rnd(c.z[0]-(c.z[1]-deepest())*Math.random(),c.z[1]),deepest(),c.z[1]),x=rnd(-1,1)*roomX(z);return V(x,rnd(.8+FL(x,z),roomTop(z)),z)};
/* ---- minds ---- */
const pick=a=>a[Math.floor(Math.random()*a.length)], others=c=>cast.filter(o=>o!==c);
const line=(c,set)=>{if(set==='think'){if(!c.lines.length)c.lines=c.think.split('\n').sort(()=>Math.random()-.5);return c.lines.pop()}return pick(c[set].split('\n'))};
function decide(c){const b=E.box,q=Math.random();c.v=c.speed*rnd(.75,1.2);c.left=rnd(5,11);c.mood='think';c.friend=null;
 if(c.floor){c.tgt=V(rnd(-1,1)*(E.watching?3:vw(1)*.36),0,c.pos.z);c.left=rnd(14,30);if(q<.3){c.friend=pick(others(c));c.mood='visit'}else if(q<.5)c.mood='look';return}
 if(q<.2){c.friend=pick(others(c).filter(o=>!o.floor||c.key!=='whale'));c.mood='visit';return}
 if(q<.34&&c.key!=='whale'||q<.27){c.mood='look';c.tgt=wor(rnd(.3,.7)*E.W,rnd(.35,.7)*(E.box.y1-E.box.y0)+E.box.y0,c.z[1]);return}
 if(q<.44)c.v*=.35;else if(E.watching)c.v*=1.35;
 c.left*=E.watching?1.7:1.2;c.tgt=somewhere(c)}
function update(dt){const T=E.T,host=cast[E.host];shared.uT.value=T;shared.uQ.value=E.q*(1-E.night*.6);
 const a=E.cur.a,b=E.cur.b,fk=ss(0,1.05,E.hz)*.96;aim();scene.fog.color.setRGB(...a.map((v,i)=>v*fk+b[i]*(1-fk)));shared.uRim.value.setRGB(...a.map(v=>v*.55+.06));
 hemi.color.setRGB(...a.map(v=>.45+v*.55));hemi.groundColor.setRGB(...b.map(v=>v*.8+.06));const dim=(.42+.58*E.q)*(1-E.night*.3);hemi.intensity=.5+.42*dim;sun.intensity=1.35*dim;front.intensity=.3+.4*(1-dim);
 for(const c of cast){const isH=c===host;c.left-=dt;let tgt=c.tgt,v=c.v,arrive=0;
  if(isH&&E.hostAt&&!c.floor){tgt=wor(E.hostAt.x+sin(T*.5)*E.hostAt.w,E.hostAt.y+sin(T*.8)*6,E.hostAt.z??.9);arrive=1;v=Math.max(.5,c.speed)}
  else{if(c.friend)tgt=c.friend.pos.clone().add(V(cos(c.i*2)*.9*U,c.floor?0:.45*U,.3));if(c.left<0||(!c.friend&&!c.floor&&c.pos.distanceTo(tgt)<.35))decide(c)}
  const d=tgt.clone().sub(c.pos),L=d.length()||1;
  if(c.floor){const g=FL(c.pos.x,c.pos.z);c.pos.x+=clamp(d.x,-1,1)*v*dt;c.pos.y+=(g+.62*c.size*U-c.pos.y)*Math.min(1,dt*3)}
  else if(c.upright){const s=Math.min(1,L*1.2)*v*(arrive?1.6:1);c.vx=(c.vx||0)+(d.x/L*s-(c.vx||0))*dt*1.4;c.vy=(c.vy||0)+(d.y/L*s-(c.vy||0))*dt*1.4;c.pos.x+=c.vx*dt;c.pos.y+=c.vy*dt+sin(T*.9+c.i)*.0011;c.pos.z+=d.z/L*s*dt}
  else{const want=arrive&&L<.5?c.phi>PI/2?PI-.55:.55:clamp(Math.atan2(d.z*.55+(abs(d.x)<.5?.25:0),d.x),-.45,PI+.45)+(Math.atan2(d.z,d.x)<-PI/2?0:0);
   let w=want;if(d.z<0&&d.x<0)w=PI+clamp(-d.z/abs(d.x)*.5,0,.45);c.phi+=clamp(w-c.phi,-1,1)*dt*(1.1+c.speed*.9);const wp=clamp(Math.atan2(d.y,hypot(d.x,d.z)+.25),-.55,.55)*(arrive?Math.min(1,L):1);c.pit+=(wp-c.pit)*dt*1.5;
   const s=v*(arrive?clamp(L*1.1,0,2.4):1);c.pos.x+=cos(c.phi)*cos(c.pit)*s*dt;c.pos.y+=(sin(c.pit)*s+sin(T*.7+c.i*2)*.035)*dt;c.pos.z+=sin(c.phi)*s*dt*.55;if(arrive){c.pos.lerp(tgt,Math.min(1,dt*1.1))}}
  if(!c.floor&&!(isH&&E.hostAt))for(const o of cast){if(o===c||o.floor)continue;const dx=c.pos.x-o.pos.x,dy=c.pos.y-o.pos.y,q=hypot(dx,dy)||.01,need=(c.size+o.size)*U*.95;if(q<need){const f=(need-q)*dt*.55/q;c.pos.x+=(dx||.01)*f;c.pos.y+=dy*f*1.3}}
  c.pos.z+=(clamp(c.pos.z,deepest(),c.z[1]+.2)-c.pos.z)*Math.min(1,dt*1.2);
  if(!arrive&&!c.floor){const hi=roomTop(c.pos.z),lo=FL(c.pos.x,c.pos.z)+c.size*U*(c.upright?.95:.6);c.pos.y+=(clamp(c.pos.y,lo,Math.max(lo,hi))-c.pos.y)*Math.min(1,dt*1.3);const rx=roomX(c.pos.z)*1.1;c.pos.x+=(clamp(c.pos.x,-rx,rx)-c.pos.x)*Math.min(1,dt*.7)}
  c.trick=Math.max(0,c.trick-dt*(c.key==='whale'?.35:.75));const k=1-c.trick,ea=c.trick?k*k*(3-2*k)*PI*2:0;
  const G=c.G,S=c.size*U*(isH?(E.hostAt?.s??1):1);c.grow+=(S-c.grow)*Math.min(1,dt*3);G.scale.setScalar(c.grow*(c.key==='octopus'&&c.trick?1+.22*sin(k*PI):1));G.position.copy(c.pos);G.rotation.set(0,0,0);
  if(c.floor)G.rotation.set(-.42+sin(T*.4)*.05,0,sin(T*.13)*.22+ea*.2*(c.trick?1:0)+(c.trick?ea*.8:0));
  else if(c.front){G.rotation.order='YXZ';G.rotation.set(.06,clamp((c.vx||0)*1.5,-.55,.55)+sin(T*.3)*.2,-(c.vx||0)*.7+sin(T*.6)*.05)}
  else if(c.upright){c.yaw=(c.yaw??.5);const wy=(c.vx||0)>=-.015?-.45:PI+.45;if(abs(c.vx||0)>.03)c.want=wy;c.yaw+=((c.want??-.45)-c.yaw)*dt*1.3;G.rotation.order='YXZ';G.rotation.set(0,c.yaw,-.06+sin(T*.7)*.05+(c.trick?sin(k*PI*3)*.3*c.trick:0))}
  else{G.rotation.order='YZX';const turn=c.phi-(c.lp??c.phi);c.lp=c.phi;c.bank=(c.bank||0)+(clamp(turn/Math.max(dt,.001)*.35,-.5,.5)-(c.bank||0))*Math.min(1,dt*3);G.rotation.set(c.bank*(1)+(c.key==='dolphin'||c.key==='turtle'?ea:ea?sin(k*PI)*.7:0),-c.phi,c.pit)}
  c.ph+=dt*c.rate*(.55+.55*v/c.speed+(c.trick?.8:0));c.m.userData.u.uP.value=c.ph;if(c.fm)c.fm.userData.u.uP.value=c.ph;
  c.nb-=dt;if(c.nb<0){c.blink=1;c.nb=rnd(2,6)}c.blink=Math.max(0,c.blink-dt*5);const ey=E.calm&&isH?.14:c.blink>0?Math.max(.1,abs(1-c.blink*2)):1;c.e.forEach(e=>e.scale.y=ey);
  const p=scr(c.pos);c.sx=p.x;c.sy=p.y;c.sr=c.R*c.grow/vh(c.pos.z)*E.H}
 E.pal.x=host.sx;E.pal.y=host.sy;E.pal.r=host.sr;
 reef.forEach((m,i)=>{const on=i<6||i-6<E.count;m.userData.g+=((on?1:0)-m.userData.g)*Math.min(1,dt*.9);m.visible=m.userData.g>.02;m.scale.setScalar(m.userData.s*m.userData.g)});
 const s=E.scene,see=(l,k)=>l.forEach(m=>m.visible=s.includes(k));see(kelp,'kelp');see(grass,'grass');see(wreck,'wreck');see(jelly,'jelly');school.visible=s.includes('fish');
 if(s.includes('jelly'))jelly.forEach((g,i)=>{const d=g.userData;g.position.set(d.x*XS+sin(T*.07+i*2)*.7,d.y+sin(T*.16+i)*.5,d.z);g.scale.setScalar(d.s);g.rotation.z=sin(T*.3+i)*.15});
 if(school.visible){const sw=Math.max(20,vw(-5)+5),dir=Math.floor((T*.5+20)/sw)%2?-1:1,bx=(((T*.5+20)%sw)-sw/2)*dir,by=2.5+.8*sin(T*.11);for(let i=0;i<26;i++){const a=h1(i)*6.3,d=sqrt(h1(i+40))*1.25;dum.position.set(bx+cos(a)*d*1.3+sin(T*.5+i)*.1,by+sin(a)*d*.5+sin(T*.9+i*1.7)*.06,-5+h1(i+9)*1.8);dum.rotation.set(0,dir>0?sin(T+i)*.12:PI+sin(T+i)*.12,0);dum.scale.setScalar(.5+.16*h1(i+3));dum.updateMatrix();school.setMatrixAt(i,dum.matrix)}school.instanceMatrix.needsUpdate=true}}
size();cast.forEach(decide);
return {lite(){PR=1;size()},cast,size,place,update,render:()=>r.render(scene,cam),line,
 hit(x,y){let b=null,bd=1e9;for(const c of cast){const d=hypot(c.sx-x,c.sy-y)/Math.max(36,c.sr*1.15);if(d<1&&d<bd){b=c;bd=d}}return b},
 wander(){for(const c of cast){c.friend=null;c.mood='think';c.left=rnd(6,16);if(!c.floor)c.tgt=somewhere(c)}},
 trick(c){c.trick=1;c.left=Math.min(c.left,2.5)},
 settle(){for(const c of cast)if(c.floor)c.pos.x=-vw(1)*.16},
 enter(){const s=[-1,1,1,0,-1,1];cast.forEach((c,i)=>{if(c.floor)return;const z=[.2,-4,-.5,0,-2.4,-1.5][i];c.pos.set(s[i]*vw(z)*.6,1.2+.45*i,z);c.phi=s[i]<0?.1:PI-.1;decide(c)})}}
}

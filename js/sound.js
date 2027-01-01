// The sea, synthesised live: no recordings. Low rumble, swell, rising bubbles, reef crackle and distant calls.
// tick(until) schedules events ahead of time, so the same code can also be rendered offline.
function makeOcean(ac, out) {
const R=(a,b)=>a+Math.random()*(b-a), sr=ac.sampleRate;
const master=ac.createGain(), comp=ac.createDynamicsCompressor();master.gain.value=0;comp.threshold.value=-16;comp.ratio.value=3;const trim=ac.createGain(),cut=ac.createBiquadFilter();cut.type='highpass';cut.frequency.value=38;trim.gain.value=.78;master.connect(cut).connect(comp).connect(trim).connect(out);
// looping noise whose end is crossfaded into its start, so there is no seam to hear
function noise(sec,kind){const n=Math.floor(sr*sec),x=Math.floor(sr*1.5),b=ac.createBuffer(2,n,sr);for(let c=0;c<2;c++){const t=new Float32Array(n+x);let l=0,p0=0,p1=0,p2=0;for(let i=0;i<n+x;i++){const w=Math.random()*2-1;if(kind==='brown'){l=l*.9975+w*.055;t[i]=l}else{p0=.99765*p0+w*.099046;p1=.963*p1+w*.2965164;p2=.57*p2+w*1.0526913;t[i]=(p0+p1+p2+w*.1848)*.16}}
 const d=b.getChannelData(c);for(let i=0;i<n;i++){if(i<x){const k=i/x;d[i]=t[i]*Math.sqrt(k)+t[n+i]*Math.sqrt(1-k)}else d[i]=t[i]}}return b}
const loop=(b,rate=1)=>{const s=ac.createBufferSource();s.buffer=b;s.loop=true;s.playbackRate.value=rate;s.start(0,R(0,b.duration-2));return s};
const filt=(type,f,q=.7)=>{const n=ac.createBiquadFilter();n.type=type;n.frequency.value=f;n.Q.value=q;return n}, gain=v=>{const g=ac.createGain();g.gain.value=v;return g};
const lfo=(param,f,amt)=>{const o=ac.createOscillator(),g=gain(amt);o.frequency.value=f;o.connect(g).connect(param);o.start()};
const pan=v=>{if(!ac.createStereoPanner)return gain(1);const p=ac.createStereoPanner();p.pan.value=v;return p};
// a long, dark, wide echo: what makes it sound like a big body of water
const ir=ac.createBuffer(2,sr*4.5,sr);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let l=0;for(let i=0;i<d.length;i++){const t=i/d.length,k=.05+.5*(1-t)**3;l+=((Math.random()*2-1)-l)*k;d[i]=l*(1-t)**2.6*Math.min(1,i/900)}}
const verb=ac.createConvolver();verb.buffer=ir;const wet=gain(.9);verb.connect(wet).connect(master);
const brown=noise(13,'brown'), pink=noise(11,'pink');
// 1. pressure: the deep body of the sea
const deep=gain(.24),dl=filt('lowpass',170,.4);loop(brown).connect(dl).connect(deep).connect(master);lfo(deep.gain,.061,.07);lfo(dl.frequency,.037,55);
// 2. moving water around your ears
const mid=gain(.3),ml=filt('bandpass',430,.55);loop(brown,1.7).connect(ml).connect(mid).connect(master);lfo(mid.gain,.113,.11);lfo(ml.frequency,.083,170);
// 3. swell overhead, heard through water
const swell=gain(1);swell.connect(master);const sv=gain(.35);swell.connect(sv).connect(verb);
function wave(t){const L=R(7,11),pk=R(.36,.5),v=R(.3,.5)*depth.surf,s=ac.createBufferSource(),lp=filt('lowpass',300,.3),hp=filt('highpass',90),g=gain(0),p=pan(R(-.5,.1));s.buffer=pink;s.loop=true;
 lp.frequency.setValueAtTime(260,t);lp.frequency.exponentialRampToValueAtTime(R(1500,2600)*depth.open,t+L*pk);lp.frequency.exponentialRampToValueAtTime(700*depth.open,t+L*.72);lp.frequency.exponentialRampToValueAtTime(220,t+L);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v*.3,t+L*pk*.6);g.gain.exponentialRampToValueAtTime(v,t+L*pk);g.gain.exponentialRampToValueAtTime(v*.38,t+L*(pk+.18));g.gain.exponentialRampToValueAtTime(.0004,t+L);
 if(p.pan){p.pan.setValueAtTime(R(-.6,0),t);p.pan.linearRampToValueAtTime(R(0,.6),t+L)}
 s.connect(hp).connect(lp).connect(g).connect(p).connect(swell);s.start(t,R(0,8));s.stop(t+L+.1);return L*R(.62,.85)}
// 4. a bubble rings like a tiny bell whose pitch lifts as it rises
function bub(t,v=.05,base=R(380,1500),x=R(-.8,.8)){const o=ac.createOscillator(),g=gain(0),p=pan(x),d=R(.035,.11)*(900/base)**.5;o.frequency.setValueAtTime(base,t);o.frequency.exponentialRampToValueAtTime(base*R(1.25,1.9),t+d*1.6);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+d*2);o.connect(g).connect(p);p.connect(master);const s=gain(.5);p.connect(s).connect(verb);o.start(t);o.stop(t+d*2+.02)}
function gurgle(t,n=R(5,16),v=.04){const x=R(-.8,.8),b=R(420,900);let u=t;for(let i=0;i<n;i++){bub(u,v*R(.4,1),b*R(.7,2.1),Math.max(-1,Math.min(1,x+R(-.15,.15))));u+=R(.025,.15)*(1+i*.07)}}
// 5. snapping shrimp: the fine crackle every living reef makes
const snap=ac.createBuffer(1,Math.floor(sr*.006),sr);{const d=snap.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.exp(-i/(sr*.0007))}
const reefHP=filt('bandpass',4200,.5),reefG=gain(1);reefHP.connect(reefG).connect(master);
function click(t){const s=ac.createBufferSource(),g=gain(R(.008,.045)*depth.reef*(Math.random()<.08?2:1)),p=pan(R(-1,1));s.buffer=snap;s.playbackRate.value=R(.6,1.6);s.connect(g).connect(p).connect(reefHP);s.start(t)}
// 6. voices
function glide(t,pts,{v=.1,type='sine',harm=[1],vib=0,vr=5,x=0,dry=.25,send=1,a=.15}={}){const end=pts[pts.length-1][0],g=gain(0),p=pan(x);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,t+Math.max(a,end*.65));g.gain.linearRampToValueAtTime(0,t+end);
 harm.forEach((h,i)=>{if(!h)return;const o=ac.createOscillator(),q=gain(h);o.type=type;o.frequency.setValueAtTime(pts[0][1]*(i+1),t);for(const [s,f] of pts.slice(1))o.frequency.exponentialRampToValueAtTime(f*(i+1),t+s);if(vib){const l=ac.createOscillator(),m=gain(vib*(i+1));l.frequency.value=vr;l.connect(m).connect(o.frequency);l.start(t);l.stop(t+end)}o.connect(q).connect(g);o.start(t);o.stop(t+end+.05)});
 const d=gain(dry),s=gain(send);g.connect(p);p.connect(d).connect(master);p.connect(s).connect(verb);return end}
const calls={
 whale(t,v=.06,far=1){const x=R(-.7,.7),k=R(.8,1.2),o={v,harm:[1,.38,.16,.07],vib:3,vr:R(3,5),x,dry:far?.05:.35,send:far?1.3:.8,a:.5};const f=[[[0,150*k],[1.1,235*k],[2.6,190*k],[3.5,120*k]],[[0,300*k],[.7,260*k],[2.2,410*k],[2.9,370*k]],[[0,105*k],[1.6,92*k],[3,160*k],[3.6,210*k]]];let u=t;const n=far?2+Math.floor(R(0,2)):1;for(let i=0;i<n;i++)u+=glide(u,f[Math.floor(R(0,3))],o)+R(.3,1.4)},
 dolphin(t,v=.03){const x=R(-.7,.7),k=R(.85,1.15);glide(t,[[0,5200*k],[.16,7600*k],[.33,6100*k],[.52,9000*k],[.66,8300*k]],{v,x,a:.05,dry:.3,send:.6});let u=t+.8;for(let i=0;i<14;i++){const s=ac.createBufferSource(),g=gain(v*.9);s.buffer=snap;s.playbackRate.value=1.5;s.connect(g).connect(verb);g.connect(reefHP);s.start(u);u+=.07-.0035*i}},
 seahorse(t){for(let i=0;i<4;i++){click(t+i*.09);click(t+i*.09+.01)}gurgle(t+.1,4,.03)},
 starfish(t){gurgle(t,3,.05)},
 turtle(t){const s=ac.createBufferSource(),f=filt('bandpass',500,.8),g=gain(0);s.buffer=pink;f.frequency.setValueAtTime(300,t);f.frequency.linearRampToValueAtTime(1100,t+.35);f.frequency.linearRampToValueAtTime(260,t+.9);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.3,t+.3);g.gain.linearRampToValueAtTime(0,t+.95);s.connect(f).connect(g).connect(master);s.start(t,R(0,8));s.stop(t+1);gurgle(t+.35,7,.045)},
 octopus(t){glide(t,[[0,190],[.12,330],[.3,210]],{v:.1,a:.03,dry:.6,send:.5});gurgle(t+.16,8,.04)}};
const depth={surf:1,open:1,reef:1};
const nx={w:0,w2:5,b:1,s:0,c:9,d:22};
return {master,calls,gurgle,
 setDepth(q){depth.surf=.25+.75*q;depth.open=.35+.65*q;depth.reef=.25+.75*q},
 tick(now,until){for(const k in nx)nx[k]=Math.max(nx[k],now);while(nx.w<until)nx.w+=wave(nx.w);while(nx.w2<until)nx.w2+=wave(nx.w2)*R(1.4,2);while(nx.b<until){Math.random()<.4?gurgle(nx.b):bub(nx.b,R(.012,.04));nx.b+=R(.5,4.5)}while(nx.s<until){click(nx.s);nx.s+=Math.random()<.3?R(.005,.05):R(.05,.28)/depth.reef}while(nx.c<until){calls.whale(nx.c,R(.03,.06));nx.c+=R(24,50)}while(nx.d<until){calls.dolphin(nx.d,R(.006,.014));nx.d+=R(28,70)}}}
}

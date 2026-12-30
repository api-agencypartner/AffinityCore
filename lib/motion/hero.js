import { WebGLRenderer, Scene, Camera, Points, BufferGeometry, BufferAttribute, ShaderMaterial, Vector2 } from 'three';
import { $, gsap, loadMap, rnd, still } from './core';

/* hero: records gather into a corridor, then pass the viewer */
const VS=`attribute vec2 home;attribute float v;attribute vec4 r;uniform vec2 R,G,SH,M;uniform float P,S,Z,T,D;varying vec4 c;
void main(){float s=max(R.x/G.x,R.y/G.y);vec2 C=R*.5;vec2 b=C+(home-.5)*G*s+SH*(1.-S);float o=1.-home.x;float a=smoothstep(o-.1,o+.35,P*1.8-.35+r.z*.15);float k=pow(1.-a,1.5);
vec2 dr=vec2(sin(T*.4+r.x*40.),cos(T*.35+r.y*40.))*6.;vec2 q=b+((r.xy-.5)*vec2(R.x*.75,R.y*.95)+dr)*k;float z=mix(s*.92*pow(v,.75),2.+r.w*4.5,min(1.,k*1.6))*step(.04,v+k*.35);float ed=mix(step(r.w*.92+.04,smoothstep(0.,.24,home.x)),1.,max(S,1.-a));z*=ed;
vec2 m=q-M;float f=exp(-dot(m,m)/9000.);q+=normalize(m+.01)*f*18.*(1.-Z);vec2 VP=C+vec2(-.035,-.15)*G*s+SH*(1.-S);vec2 d=q-VP;float rad=length(d)/(R.y*.62);float e=exp(Z*(.7+rad*1.5+r.w*.6)*2.7);q=VP+d*e;z*=min(e,13.)*step(length(d)*e,max(R.x,R.y)*1.5);
c=vec4(mix(vec3(.039,.078,1.),vec3(.910,.118,.745),step(r.z,.03)*step(a,.7)),(1.-smoothstep(.35,.86,Z))*smoothstep(0.,.25,ed));gl_Position=vec4(q.x/R.x*2.-1.,1.-q.y/R.y*2.,0.,1.);gl_PointSize=max(z,0.)*D;}`;
export const H={P:0,S:0,Z:0};let PM=0;
export async function field(){const cv=$('#field'),m=await loadMap('corridor');let gl;try{gl=new WebGLRenderer({canvas:cv,alpha:true,antialias:false,powerPreference:'high-performance'})}catch(e){return}
 const n=m.w*m.h,h=new Float32Array(n*2),v=new Float32Array(n),r=new Float32Array(n*4);for(let i=0;i<n;i++){h[i*2]=(i%m.w+.5)/m.w;h[i*2+1]=((i/m.w|0)+.5)/m.h;v[i]=m.d[i];for(let j=0;j<4;j++)r[i*4+j]=rnd()}
 const g=new BufferGeometry;g.setAttribute('position',new BufferAttribute(new Float32Array(n*3),3));g.setAttribute('home',new BufferAttribute(h,2));g.setAttribute('v',new BufferAttribute(v,1));g.setAttribute('r',new BufferAttribute(r,4));
 const U={R:{value:new Vector2(1,1)},G:{value:new Vector2(m.w,m.h)},SH:{value:new Vector2},M:{value:new Vector2(-999,-999)},P:{value:0},S:{value:0},Z:{value:0},T:{value:0},D:{value:1}},p=new Points(g,new ShaderMaterial({vertexShader:VS,fragmentShader:'precision mediump float;varying vec4 c;void main(){if(c.a<.01)discard;gl_FragColor=c;}',uniforms:U,transparent:true,depthTest:false,depthWrite:false}));p.frustumCulled=false;const sc=new Scene;sc.add(p);const cam=new Camera,draw=()=>{for(const a of'PSZ')U[a].value=H[a];PM=U.P.value=Math.max(PM,H.P);gl.render(sc,cam)};
 const size=()=>{const w=cv.clientWidth,q=cv.clientHeight,d=Math.min(devicePixelRatio||1,w<800?2:1.75);gl.setPixelRatio(d);gl.setSize(w,q,false);U.D.value=d;U.R.value.set(w,q);w<900?U.SH.value.set(0,q*.2):U.SH.value.set(w*.2,q*.05);draw()};new ResizeObserver(size).observe(cv);
 if(still){H.P=1;size();return}size();let on=true;new IntersectionObserver(e=>on=e[0].isIntersecting).observe(cv);const mt=new Vector2(-999,-999);
 if(matchMedia('(hover:hover)').matches)$('.stage').addEventListener('pointermove',e=>{const c=cv.getBoundingClientRect();mt.set(e.clientX-c.left,e.clientY-c.top);if(U.M.value.x<-900)U.M.value.copy(mt)});
 gsap.ticker.add(t=>{PM=Math.max(PM,H.P);const gone=H.Z>=.95;if(gone!==cv._g){cv._g=gone;cv.style.visibility=gone?'hidden':'visible'}if(!on||gone)return;U.T.value=t;U.M.value.lerp(mt,.08);draw()});gsap.to(H,{P:.8,duration:1.5,ease:'power2.out'})}

/* hero: the photo completes itself, then the line lands */
export function opening(){gsap.set('.beat',{yPercent:0});const tl=gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'.scene',start:'top top',end:'bottom bottom',scrub:.35}});
 tl.to(H,{P:1,duration:.8,immediateRender:false},0).to(H,{S:1,duration:1,ease:'power1.inOut'},0).to('.hc',{yPercent:-103,duration:.75,ease:'power1.in'},.05).to('.stat',{yPercent:102,duration:.55,ease:'power1.in'},.1).fromTo('.beat',{y:'101%'},{y:'0%',duration:.4,ease:'power2.out'},.95).to({},{duration:.35})}

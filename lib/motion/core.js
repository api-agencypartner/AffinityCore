/* Shared by every page: animation setup, small helpers and the picture-in-squares drawing. */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { asset } from '@/lib/site';

gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.defaults({ ease: 'power3.out', duration: 0.8 });

export { gsap, ScrollTrigger, SplitText };
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const root = document.documentElement;
/* true when the visitor prefers reduced motion or switched animations off in the footer */
export const still = root.dataset.motion === 'off';
export const BLUE = '#0a14ff';
export const RAW = '#e81ebe';
let seed = 7;
export const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/* Reads a greyscale picture into brightness values, 0 to 1. Each picture loads once. */
const cache = new Map();
export function loadMap(name) {
  if (!cache.has(name)) cache.set(name, read(name));
  return cache.get(name);
}
async function read(name) {
  const img = new Image();
  img.src = asset(`/maps/${name}.png`);
  await img.decode();
  const w = img.naturalWidth, h = img.naturalHeight;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(img, 0, 0);
  const px = x.getImageData(0, 0, w, h).data;
  const d = new Float32Array(w * h);
  for (let i = 0; i < d.length; i++) d[i] = px[i * 4] / 255;
  return { w, h, d };
}

/* Draws a picture as squares of one shared size. It forms once and reacts to the pointer only. */
export class Dots{constructor(el){this.el=el;this.p=0;this.fg=el.dataset.fg||'#fff';this.m=[-999,-999];this.cv=document.createElement('canvas');el.append(this.cv);this.x=this.cv.getContext('2d')}
 async init(){const k=this.el.dataset.dots;this.map=await loadMap(k);if(this.el.dataset.raw)this.raw=await loadMap(this.el.dataset.raw);const n=this.map.d.length;this.r=new Float32Array(n*3);for(let i=0;i<n*3;i++)this.r[i]=rnd();new ResizeObserver(()=>this.size()).observe(this.el);this.size();
  if(!still&&matchMedia('(hover:hover)').matches){this.el.addEventListener('pointermove',e=>{const b=this.cv.getBoundingClientRect();this.m=[e.clientX-b.left,e.clientY-b.top];this.draw()});this.el.addEventListener('pointerleave',()=>{this.m=[-999,-999];this.draw()})}return this}
 size(){const b=this.el.getBoundingClientRect();if(!b.width||!b.height)return;const d=Math.min(devicePixelRatio||1,2);this.W=b.width;this.H=b.height;this.src||=this.map;const m=this.fit(this.src);if(m.w!==this.map.w||m.h!==this.map.h||this.map===this.src){this.map=m;this.zz=null;if(this.sw){gsap.killTweensOf(this.sw);this.sw=null}}this.s=this.cell(m);this.cv.width=b.width*d;this.cv.height=b.height*d;this.x.setTransform(d,0,0,d,0,0);this.draw()}
 cell(m){return('cover' in this.el.dataset?Math.max:Math.min)(this.W/m.w,this.H/m.h)}
 /* resample the picture so its squares come out at the shared size */
 fit(m){const T=Math.max(3.4,innerWidth*.003),s=this.cell(m),k=this.el.dataset.dots==='name'?Math.max(s/T,43/m.h):s/T,w=Math.max(8,Math.round(m.w*k)),h=Math.max(8,Math.round(m.h*k));if(w===m.w&&h===m.h)return m;if(m.c&&m.c.w===w&&m.c.h===h)return m.c;const ax=(n,o)=>Array.from({length:n},(_,i)=>{const a=i*o/n,b=(i+1)*o/n,l=[];for(let j=a|0;j<b&&j<o;j++)l.push([j,(Math.min(b,j+1)-Math.max(a,j))/(b-a)]);return l}),X=ax(w,m.w),Y=ax(h,m.h),t=new Float32Array(w*m.h),o=new Float32Array(w*h);for(let y=0;y<m.h;y++)for(let x=0;x<w;x++){let v=0;for(const[j,q]of X[x])v+=m.d[y*m.w+j]*q;t[y*w+x]=v}for(let y=0;y<h;y++)for(let x=0;x<w;x++){let v=0;for(const[j,q]of Y[y])v+=t[j*w+x]*q;o[y*w+x]=v}const n=w*h*3;if(this.r&&this.r.length<n){const r=new Float32Array(n);r.set(this.r);for(let i=this.r.length;i<n;i++)r[i]=rnd();this.r=r}return m.c={w,h,d:o}}
 /* data-raw names a second picture that marks unmatched data, drawn in pink */
 prep(){const{w,h,d}=this.map,r=this.r,id=[],hot=this.raw&&this.fit(this.raw);for(let i=0;i<d.length;i++)if(d[i]>=.05)id.push(i);const n=id.length;this.n=n;this.cx=new Float32Array(n);this.cy=new Float32Array(n);this.zz=new Float32Array(n);this.dl=new Float32Array(n);this.ra=new Float32Array(n);this.rb=new Float32Array(n);this.bd=new Uint8Array(n);id.forEach((i,k)=>{const c=i%w,l=i/w|0;this.cx[k]=c+.5;this.cy[k]=l+.5;this.zz[k]=.9*Math.pow(d[i],.7);this.dl[k]=c/w*.35+(1-l/h)*.25+r[i*3+2]*.35;this.ra[k]=r[i*3]-.5;this.rb[k]=r[i*3+1]-.5;this.bd[k]=r[i*3+2]<.05?1:0;if(hot&&hot.d[i]>.4)this.bd[k]=2})}
 draw(){if(!this.s)return;if(this.sw)return this.morph();if(!this.zz)this.prep();const{x,s,W,H,map:{w,h},p,n,cx,cy,zz,dl,ra,rb,bd}=this,ox=(W-w*s)/2,oy=('bottom' in this.el.dataset)?H-h*s:(H-h*s)*(this.fy??.5),[mx,my]=this.m,near=mx>-900,bad=[];x.clearRect(0,0,W,H);x.fillStyle=this.fg;
  for(let i=0;i<n;i++){let q=(p*1.45-dl[i])/.45;q=q<0?0:q>1?1:q;if(p<=0&&ra[i]>-.1)continue;let X=ox+cx[i]*s,Y=oy+cy[i]*s,z=zz[i]*s;if(q<1){const a=1-q*q*(3-2*q),k=a*Math.sqrt(a);X+=ra[i]*W*.7*k;Y+=rb[i]*H*.7*k;z=(z<.8?.8:z)*(1-.45*k);if(bd[i]===1&&a>.25){bad.push(X-z/2,Y-z/2,z);continue}}else if(z<.8)z=.8;
   if(near){const dx=X-mx,dy=Y-my,f=dx*dx+dy*dy;if(f<4200){const g=(1-f/4200)*16/Math.sqrt(f+1);X+=dx*g;Y+=dy*g}}if(bd[i]===2)bad.push(X-z/2,Y-z/2,z);else x.fillRect(X-z/2,Y-z/2,z,z)}
  x.fillStyle=this.el.dataset.rawFg||RAW;for(let i=0;i<bad.length;i+=3)x.fillRect(bad[i],bad[i+1],bad[i+2],bad[i+2])}
 to(p,dur=1.1){gsap.to(this,{p,duration:still?0:dur,ease:'power2.out',overwrite:true,onUpdate:()=>this.draw()})}
 reset(){gsap.killTweensOf(this);this.p=0;this.draw()}
 /* squares morph from one photo into another on the same grid */
 swap(map,dir=0,fy=.5){this.src=map;map=this.W?this.fit(map):map;const f0=this.fy??.5;if(!this.s||this.p<1||still){this.fy=fy;this.map=map;this.zz=null;this.sw=null;this.s&&this.draw();return}const n=map.d.length,{w,h}=map,a=new Float32Array(n),b=new Float32Array(n),e=new Float32Array(n),o=this.sw;for(let i=0;i<n;i++){const v=map.d[i],c=this.map.d[i];b[i]=v<.05?0:.9*Math.pow(v,.7);a[i]=o?o.now[i]:c<.05?0:.9*Math.pow(c,.7);const x=i%w/w,y=(i/w|0)/h;e[i]=(1-x)*.3+Math.abs(y-dir)*.25+this.r[i*3+2]*.25}this.map=map;this.sw={a,b,e,now:a.slice(),t:0};this.zz=null;const S=this.sw;gsap.killTweensOf(this);gsap.to(S,{t:1,duration:.8,ease:'power1.out',onUpdate:()=>{if(this.sw===S){this.fy=f0+(fy-f0)*S.t;this.draw()}},onComplete:()=>{if(this.sw===S){this.sw=null;this.draw()}}})}
 morph(){const{x,s,W,H,sw:{a,b,e,now,t},r,map:{w,h}}=this,ox=(W-w*s)/2,oy=(H-h*s)*(this.fy??.5),[mx,my]=this.m,near=mx>-900;x.clearRect(0,0,W,H);x.fillStyle=this.fg;for(let i=0;i<a.length;i++){let q=(t*1.8-e[i])/1;q=q<0?0:q>1?1:q;q=q*q*(3-2*q);const v=a[i]+(b[i]-a[i])*q;now[i]=v;if(v<.05)continue;let z=v*s,X=ox+(i%w+.5)*s,Y=oy+((i/w|0)+.5)*s;const k=4*q*(1-q);if(k>.01){X+=(r[i*3]-.5)*s*9*k;Y+=(r[i*3+1]-.5)*s*9*k;z*=1-.35*k}if(z<.8)z=.8;if(near){const dx=X-mx,dy=Y-my,f=dx*dx+dy*dy;if(f<4200){const g=(1-f/4200)*16/Math.sqrt(f+1);X+=dx*g;Y+=dy*g}}x.fillRect(X-z/2,Y-z/2,z,z)}}
 /* forms once, the first time the picture is properly in view, then stays */
 watch(dur=.95){if(this.done)return()=>{};const io=new IntersectionObserver(l=>{const e=l[l.length-1];if(e.isIntersecting&&e.intersectionRect.height>=.12*Math.min(e.boundingClientRect.height,innerHeight)){io.disconnect();this.done=true;this.to(1,dur)}},{threshold:[0,.05,.1,.13,.16,.2,.3,.4,.46,.5,.6,.8]});io.observe(this.el);return()=>io.disconnect()}}

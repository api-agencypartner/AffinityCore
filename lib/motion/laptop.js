import { $, $$, clamp, gsap } from './core';

/* laptop case study */
export function laptop(){const st=$('.ls'),mac=$('.mac'),pn=$$('.pane',mac),say=$$('.say'),ch=$$('.chips li'),pg=$$('.pg li'),cn=$('#cn'),ld=$('.ld i'),m=$$('.p2 .m i'),one=$('.p2 .one'),bar=$('.p3 .bar i'),sq=$$('.p3 .sts .on');let g={};
 const geo=()=>{const W=st.clientWidth,h=st.clientHeight,w=Math.min((W*.665)/.79,h*1.42),x=W-w*.905-W*.012;g={W,h,w,x,y:(h-w*2/3)/2-h*.015,k:Math.min((h*.985)/(w*.62),1.34)};gsap.set(mac,{width:w})};geo();
 const SX=()=>g.x+w0(.5),w0=f=>g.w*f,SY=()=>g.y+g.w*2/3*.43,from=[[.08,.04],[.72,.03],[.05,.76],[.70,.70]];
 gsap.set(say,{yPercent:-50,y:30});gsap.set(one,{opacity:0});gsap.set(bar,{'--q':0});gsap.set(sq,{background:'#d5d9e0'});
 const c={v:0};const tl=gsap.timeline({defaults:{ease:'power2.inOut'},scrollTrigger:{id:'lap',trigger:'.lap',start:'top top',end:'bottom bottom',scrub:.35,invalidateOnRefresh:true,onRefreshInit:geo}});
 const talk=(i,at)=>{if(i)tl.to(say[i-1],{autoAlpha:0,y:-30,duration:.35,ease:'power2.in'},at-.32);tl.fromTo(say[i],{autoAlpha:0,y:30},{autoAlpha:1,y:0,duration:.5,ease:'power2.out'},at)},show=(i,at)=>tl.set(pn[i],{opacity:1},at).fromTo(pn[i],{clipPath:'inset(100% 0% 0% 0%)'},{clipPath:'inset(0% 0% 0% 0%)',duration:.45,ease:'power3.inOut'},at);
 gsap.set(mac,{x:g.x,y:g.y});gsap.set(say[0],{autoAlpha:1,y:0});
 tl.fromTo(mac,{x:()=>g.x,y:()=>g.y},{x:()=>g.x,y:()=>g.y,duration:.01},0);
 // connect: four sources fly into the screen
 tl.to(say[0],{autoAlpha:0,y:-30,duration:.35,ease:'power2.in'},.75);tl.fromTo(say[1],{autoAlpha:0,y:30},{autoAlpha:1,y:0,duration:.5,ease:'power2.out'},1.07);show(1,.95);
 ch.forEach((e,i)=>{tl.fromTo(e,{opacity:0,x:()=>g.x+g.w*from[i][0],y:()=>g.y+g.w*.667*from[i][1]+40,scale:1},{opacity:1,y:()=>g.y+g.w*.667*from[i][1],duration:.35,ease:'power2.out'},.95+i*.09).to(e,{x:()=>g.x+g.w*.46,y:()=>SY()-20,scale:.35,duration:.6,ease:'power2.in'},1.6+i*.1).to(e,{opacity:0,duration:.12,ease:'none'},2.08+i*.1)});
 tl.to(c,{v:16,duration:1,ease:'power1.inOut',onUpdate(){cn.textContent=c.v>=15.9?'16M+':c.v<.05?'0':c.v.toFixed(1)+'M'}},1.7).fromTo(ld,{'--p':0},{'--p':1,duration:1,ease:'power1.inOut'},1.7);
 // match
 talk(2,3.1);show(2,2.98);tl.to(m,{y:i=>(1-i)*(m[1].offsetTop-m[0].offsetTop),duration:.6},3.6).to(one,{opacity:1,duration:.2,ease:'none'},4.05).to(m,{opacity:0,duration:.1},4.25);
 // build
 talk(3,4.9);show(3,4.75);tl.from('.p3 .k p',{opacity:0,y:14,stagger:.1,duration:.35,ease:'power2.out'},4.95).to(bar,{'--q':1,duration:.6,ease:'power2.out'},5.25).to(sq,{background:'#0a14ff',stagger:.05,duration:.12,ease:'none'},5.45);
 talk(4,6.6);tl.to({},{duration:.9});
 const D=tl.duration(),B=[0,1,3,4.8,6.5,D];tl.eventCallback('onUpdate',()=>{const t=tl.time();pg.forEach((e,i)=>e.style.setProperty('--p',clamp((t-B[i])/(B[i+1]-B[i]))))});
 return()=>{tl.scrollTrigger?.kill();tl.kill();gsap.set([mac,...pn,...say,...ch,ld,...m,one,bar,...sq,...$$('.p3 .k p')],{clearProps:'all'});bar.style.setProperty('--v','61%');cn.textContent='16M+'}}

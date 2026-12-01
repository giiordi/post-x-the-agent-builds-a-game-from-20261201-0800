/* Star Catcher — shared deterministic browser/Node simulation. */
(function(root){
'use strict';
const W=540,H=960,Y=830;
function create(seed=34436350){return {time:0,x:270,score:0,lives:3,objects:[],particles:[],spawn:0.25,seed,over:false,caught:0,hits:0,flash:0};}
function random(s){s.seed=(Math.imul(s.seed,1664525)+1013904223)>>>0;return s.seed/4294967296;}
function autopilot(s){
 const candidates=[s.x];for(let x=40;x<=500;x+=20)candidates.push(x);
 let best=s.x,value=-Infinity;
 for(const x of candidates){let v=-Math.abs(x-s.x)*.035;
  for(const o of s.objects){const t=(Y-o.y)/o.v;if(t<0||t>2)continue;
   const reach=Math.abs(x-s.x)<=640*Math.max(t,.1);
   if(o.kind==='rock'&&Math.abs(x-o.x)<o.r+37)v-=300/(t+.15);
   if(o.kind==='star'&&Math.abs(x-o.x)<o.r+29&&reach)v+=60/(t+.4);
  }if(v>value){value=v;best=x;}
 }return best;
}
function step(s,dt,input={}){
 if(s.over)return s;s.time+=dt;s.flash=Math.max(0,s.flash-dt);
 const target=input.auto?autopilot(s):(input.target===undefined?s.x:input.target);
 s.x=Math.max(36,Math.min(504,s.x+Math.max(-640*dt,Math.min(640*dt,target-s.x))));
 const speed=1+s.score/500;
 s.spawn-=dt;
 if(s.spawn<=0){const kind=random(s)<.30?'rock':'star';s.objects.push({id:s.seed,kind,x:40+random(s)*460,y:-30,r:kind==='rock'?23:17,v:(160+random(s)*65)*speed,rot:random(s)*6.28});s.spawn=.54/speed;}
 const keep=[];
 for(const o of s.objects){o.y+=o.v*dt;o.rot+=dt*.8;
  if(Math.abs(o.y-Y)<o.r+14&&Math.abs(o.x-s.x)<o.r+30){
   if(o.kind==='star'){s.score+=10;s.caught++;}else{s.lives--;s.hits++;s.flash=.3;if(s.lives<=0)s.over=true;}
   for(let n=0;n<10;n++)s.particles.push({x:o.x,y:Y,vx:(random(s)-.5)*220,vy:-random(s)*180,life:.65,kind:o.kind});
  }else if(o.y<H+40)keep.push(o);
 }s.objects=keep;
 s.particles=s.particles.filter(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=250*dt;p.life-=dt;return p.life>0;});return s;
}
const api={create,step,autopilot,W,H,Y};if(typeof module!=='undefined')module.exports=api;else root.StarCatcher=api;
})(typeof globalThis!=='undefined'?globalThis:this);

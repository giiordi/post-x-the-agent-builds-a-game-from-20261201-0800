// Uses the exact module loaded by game.html. No browser or dependencies.
const G=require('./game.js');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const s=G.create();const frames=[];
for(let tick=0;tick<2400;tick++){
 G.step(s,1/60,{auto:true});
 if(tick%2===1)frames.push(JSON.parse(JSON.stringify(s)));
}
assert(s.time>=39.99 && !s.over,'autopilot must survive 40 seconds');
assert(s.score>0,'autopilot must catch stars');
const collision=G.create();
for(let hit=1;hit<=3;hit++){
 collision.objects=[{kind:'rock',x:collision.x,y:G.Y-1,r:23,v:60,rot:0}];
 G.step(collision,1/60,{target:collision.x});
 assert.equal(collision.lives,3-hit);
}
assert(collision.over,'three hits must end the game');
const catchTest=G.create();catchTest.objects=[{kind:'star',x:270,y:G.Y-1,r:17,v:60,rot:0}];G.step(catchTest,1/60);
assert.equal(catchTest.score,10);assert.equal(catchTest.lives,3);
const fast=G.create(),slow=G.create();fast.score=500;fast.spawn=slow.spawn=0;G.step(fast,1/60);G.step(slow,1/60);assert(fast.objects[0].v>slow.objects[0].v);
const dest=process.argv[2]||path.join(__dirname,'..','frames.json');
fs.writeFileSync(dest,JSON.stringify({fps:30,seed:34436350,frames,summary:{seconds:s.time,score:s.score,lives:s.lives,caught:s.caught,hits:s.hits}}));
console.log(`PASS autopilot: ${s.time.toFixed(2)}s, score ${s.score}, lives ${s.lives}`);
console.log('PASS rock hits: lives 3 > 2 > 1 > 0; game over');
console.log('PASS star catch: +10; speed rises with score');
console.log(`SAVED ${frames.length} real simulation frames`);

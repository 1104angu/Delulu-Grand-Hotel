// Run with node tests/vera.mjs. The game ships its Three engine inside the bundle.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createVera,veraFlight,canSeeVera} from '../assets/angu/vera.js';

const built=readFileSync(new URL('../assets/index-Cu0rZrRB.js',import.meta.url),'utf8');
function section(start,end){
 const a=built.indexOf(start),b=built.indexOf(end,a+start.length);
 assert.ok(a>=0&&b>a,start);return built.slice(a,b)
}
function check(name,test){test();console.log('ok',name)}
const lobby={x:0,y:1.62,z:1.45};
check('stable flight and readable hover at 24, 30, 60 and 120 Hz',()=>{
 let expected;
 for(const fps of [24,30,60,120]){
   let f=veraFlight(),p,dwell=0,best=0,glide=0,roll=0;
   for(let i=0;i<fps*8;i++){
     p=f(1/fps,Math.min(1,i/fps/.64),lobby);
     const d=Math.hypot(p.x,p.y-lobby.y,p.z-lobby.z);
     dwell=(lobby.z-p.z)/d>.975&&p.z>-.9?dwell+1/fps:0;
     best=Math.max(dwell,best);glide=Math.max(glide,p.glide);roll=Math.max(roll,Math.abs(p.roll))
   }
   assert.ok(best>.68&&glide>.5&&roll>.23);
   expected??={...p};for(const k of Object.keys(p))assert.ok(Math.abs(p[k]-expected[k])<.001,k)
 }
});
check('door, doorjamb and passenger line of sight',()=>{
 const bat={x:0,z:-1};
 assert.ok(!canSeeVera(lobby,bat,0));
 assert.ok(!canSeeVera({...lobby,x:1.4},bat,.25));
 assert.ok(!canSeeVera({x:1.57,z:.12},bat,1));
 assert.ok(canSeeVera(lobby,bat,.5));
 assert.ok(canSeeVera({...lobby,z:-1.3},bat,0))
});
check('walk and sprint past her at different phases, without a head-on intersection',()=>{
 for(const speed of [2.15,3.3])for(const x of [-.45,0,.45])for(let start=0;start<6.8;start+=.28){
   const f=veraFlight();
   for(let i=0;i/30<start+5.3/speed;i++){
     const eye={x,y:1.62,z:2.95-speed*Math.max(0,i/30-start)},p=f(1/30,1,eye);
     assert.ok(Math.hypot(eye.z-p.z,x-p.x,eye.y-p.y)>.42)
   }
 }
});
check('new sighting and old preserves use the same save key and 0.68 s focus',()=>{
 const rec=section('ip(`preserve`',',ip(`wall`');
 assert.match(rec,/東側電梯.*飛不出電梯的蝙蝠.*`vera`.*level:0/);
 assert.match(built,/preserve:\{title:`薇拉`,cover:`preserve-/);
 assert.doesNotMatch(built,/手寫的舊日期|Apricot|過期了。|`jar`/);
 assert.ok(built.includes('if(n(ye,l,c,k)&&E)ce(e,t.position,e.cone)'));
 const Register=new Function('Ep',section('var Op=new Set(Ep.map',',Pp=[')+';return Np')([{id:'preserve'}]);
 let saved;
 const storage={getItem(){return saved},setItem(_,value){saved=value}};
 const book=new Register(storage);
 assert.equal(book.focus('preserve',.65),false);
 book.focus(null,.04);
 assert.equal(book.focus('preserve',.65),false);
 assert.equal(book.focus('preserve',.04),true);
 const restored=new Register(storage);
 assert.equal(restored.recorded.size,1);
 assert.equal(restored.focus('preserve',1),false)
});
// Exercise the same constructor, aliases and geometry used by hx in the shipped game.
const engine=section('var e=`attached`','t.unpackColorSpace=Rt._getUnpackColorSpace()}};')+'t.unpackColorSpace=Rt._getUnpackColorSpace()}};';
const hook=section('function hx(e,t){','if(K8[t.kind])')+'}';
const spawn=new Function('__createVera',engine+hook+';let root=new On;return {root,tick:hx(root,{kind:"vera"}),v:new K}')(createVera);
check('both floors, closed lobby, cabin in transit and offstage culling',()=>{
 const {root,tick,v}=spawn,world={level:1,carOpen:0,floorAt:()=>world.level===3?4:-3.2};
 const camera={position:v.set(-22.55,-1.58,10)};
 assert.ok(!tick(0,world,camera,'liftlobby1')&&!root.visible);
 world.carOpen=1;assert.ok(tick(.02,world,camera,'liftlobby1')&&root.visible);
 const y=root.position.y;
 world.level=3;camera.position.y+=7.2;
 assert.ok(tick(.02,world,camera,'liftlobby3'));
 assert.ok(Math.abs(root.position.y-y-7.2)<1e-8);
 world.carOpen=0;camera.position.x=-25.23;
 assert.ok(tick(.04,world,camera,'lift3')&&root.visible);
 assert.ok(!tick(.06,world,camera,'lounge')&&!root.visible);
 world.level=2;assert.ok(!tick(.08,world,camera,'liftlobby2')&&!root.visible)
});
check('every posed vertex stays in the 2.66 by 2.90 m car through the turn and dodge',()=>{
 const {root,tick,v}=spawn,world={level:1,carOpen:1,floorAt:()=>0};
 const camera={position:v.clone()};
 for(let i=0;i<360;i++){
   const z=i<208?.55:Math.max(-2.12,.55-(i-208)*.11);
   camera.position.set(-24+z,1.62,10);tick(1+i/30,world,camera,z>0?'liftlobby1':'lift1');
   root.updateMatrixWorld(true);assert.ok(root.visible);
   root.traverse(m=>{
     if(!m.isMesh)return;
     const a=m.geometry.attributes.position;
     for(let j=0;j<a.count;j++){
       v.fromBufferAttribute(a,j).applyMatrix4(m.matrixWorld);
       if(!(v.x< -24&&v.x> -26.9&&Math.abs(v.z-10)<1.33&&v.y>0&&v.y<2.75))
          assert.fail(m.name+' frame '+i+' '+JSON.stringify(v))
     }
   })
 }
});

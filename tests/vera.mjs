import { t as __t } from '../assets/locales/i18n.js';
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
check('high flight, 2.4 seconds upside down and a new circuit at 24, 30, 60 and 120 Hz',()=>{
 let expected;
 for(const fps of [24,30,60,120]){
   let f=veraFlight(),p,dwell=0,best=0,glide=0,roll=0;
   for(let i=0;i<fps*10;i++){
     p=f(1/fps);
     assert.ok(p.y>2.09&&p.y<2.61&&p.z<-.66&&Math.abs(p.turn)<5.2);
     dwell=p.grip===1&&p.folded===1&&p.roll===Math.PI?dwell+1/fps:0;
     best=Math.max(dwell,best);glide=Math.max(glide,p.glide);roll=Math.max(roll,Math.abs(p.roll))
   }
   assert.ok(best>2.32&&best<2.5&&glide>.5&&roll===Math.PI);
   assert.ok(!p.grip&&!p.folded&&p.y<2.4);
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

check('both lift stops show one shared stamp, never the closed 2F stop',()=>{
 const stamp=new Function('ip','__t','return '+section('ip(`preserve`',',ip(`wall`'))(
   (id,place,name,room,at,kind,range,options)=>({id,place,room,...options}),__t);
 const floors={};
 for(const floor of [1,2,3])floors[floor+'F']={rooms:[{id:'lift'+floor},{id:'other'}]};
 const map=new Function('ym','Ep','Gx','__t',section('function Jx(','function Yx(')+';return Jx')(
   {floors},[stamp,{id:'other',level:1,room:'other'}],room=>room.id,__t);
 const book={recorded:new Set()};
 for(const done of [0,1]){
   if(done)book.recorded.add('preserve');
   for(const floor of [1,2,3]){
     const [lift,other]=map(floor,book);
     assert.equal(lift.total,floor===2?0:1);
     assert.equal(lift.count,floor===2?0:done);
     assert.equal(lift.sharedPlace,floor===2?undefined:__t('stamp.preserve_place'));
     assert.equal(other.total,floor===1?1:0);
     assert.equal(other.count,0);
   }
 }
});
const Register=new Function('Ep',section('var Op=new Set(Ep.map',',Pp=[')+';return Np')([{id:'preserve'}]);
check('new sighting and old preserves use the same save key and 0.68 s focus',()=>{
 const rec=section('ip(`preserve`',',ip(`wall`');
 assert.match(rec,/stamp\.preserve_place.*stamp\.preserve_name.*`vera`.*level:0/);
 assert.match(__t("stamp.preserve_place"),/東側電梯/);
 assert.equal(__t("stamp.preserve_name"),"手寫的舊日期");
 assert.match(built,/preserve:\{get title.*?cards\.preserve_title.*?cover:`preserve-/);
 assert.equal(__t("cards.preserve_title"),"薇拉");
 assert.doesNotMatch(built,/Apricot|過期了。|`jar`/);
 assert.ok(built.includes('n(ye,l,c,k,E&&!document.hidden);if(r)ce(e,r,0)'));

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
// Run actual game geometry and centre-screen rays, without a renderer.
const engine=section('var e=`attached`','t.unpackColorSpace=Rt._getUnpackColorSpace()}};')+'t.unpackColorSpace=Rt._getUnpackColorSpace()}};';
const hook=section('function hx(e,t){','if(K8[t.kind])')+'}';
const build=new Function('__createVera',engine+hook+';return ()=>{let root=new On;return {root,tick:hx(root,{kind:"vera"}),v:new K,camera:new ws(74,16/9,.065,140)}}')(createVera);
function spawn(){
 const s=build();
 s.world={level:1,carOpen:1,floorAt:()=>s.world.level===3?7.2:0};
 s.camera.position.set(-23.33,1.62,10);
 s.camera.rotation.set(0,Math.PI/2,0,'YXZ');
 return s
}
check('no camera movement or automatic stamp when standing in the doorway',()=>{
 const {root,tick,camera,world}=spawn();
 const original=camera.quaternion.clone(),position=camera.position.clone();
 let longest=0,streak=0;
 for(let i=0;i<=540;i++){
   const hit=tick(i/30,world,camera,'liftlobby1');
   assert.ok(root.visible);
   assert.ok(camera.position.equals(position)&&camera.quaternion.equals(original));
   streak=hit?streak+1:0;longest=Math.max(streak,longest)
 }
 assert.ok(longest/30<.68)
});
check('manual aim, near miss inside the old cone, then 0.68 seconds on the actual model',()=>{
 const {root,tick,camera,world}=spawn();
 const book=new Register();
 for(let i=0;i<360;i++)tick(i/60,world,camera,'liftlobby1');
 const yaw=Math.PI/2-.084,hit=()=>tick(6,world,camera,'liftlobby1');
 camera.rotation.set(.59,yaw,0,'YXZ');
 assert.ok(hit());
 camera.rotation.x=.72;
 assert.ok(!hit());
 camera.rotation.x=.59;
 assert.ok(!tick(6,world,camera,'liftlobby1',false));
 const before=camera.quaternion.clone();
 for(let i=360;i<401;i++){
   const point=tick(i/60,world,camera,'liftlobby1');
   assert.ok(point,'held reticle missed on frame '+i);
   assert.ok(camera.quaternion.equals(before));
   assert.equal(book.focus('preserve',1/60),i===400)
 }
 assert.equal(book.recorded.size,1);
 assert.ok(root.visible)
});
check('only the bat is added and both claws touch the original light as she swings',()=>{
 const {root,tick,camera,world,v}=spawn();
 const feet=root.getObjectByName('Vera • feet'),bat=root.getObjectByName('Vera');
 assert.deepEqual(root.children.map(o=>o.name),['Vera']);
 const claws=root.getObjectByName('Vera • claws'),claw=v.clone(),grip=v.clone();
 for(let i=0;i<=240;i++){
   const time=i/30;
   tick(time,world,camera,'liftlobby1');
   if(i<172)continue;
   for(const side of [-1,1]){
     claw.set(side*4.56,0,0).applyMatrix4(feet.matrixWorld);
     grip.set(.12-side*.0456,2.745-.0125,-.743).applyMatrix4(root.matrixWorld);
     assert.ok(claw.distanceTo(grip)<.0001)
   }
   const contact=[-Infinity,-Infinity],vertices=claws.geometry.attributes.position;
   for(let n=0;n<vertices.count;n++){
     const foot=vertices.getX(n)>0?0:1;
     v.fromBufferAttribute(vertices,n).applyMatrix4(claws.matrixWorld);
     if(v.x<=-24.735&&v.x>=-26.205&&Math.abs(v.z-10)<=.82)contact[foot]=Math.max(contact[foot],v.y)
   }
   for(const height of contact)assert.ok(Math.abs(height-2.745)<.001,'claw height '+height);
   assert.equal(bat.rotation.z,Math.PI);
   camera.lookAt(v.set(-24.743,2.745,9.66));
   assert.ok(!tick(time,world,camera,'liftlobby1'));
   camera.lookAt(v.set(-25.1,2.745,10.5));
   assert.ok(!tick(time,world,camera,'liftlobby1'))
 }
});
check('the same path plays for a passenger and for an observer in the lobby',()=>{
 const a=spawn(),b=spawn();
 for(let i=0;i<300;i++){
   const t=i/30;
   b.camera.position.set(-25.4+.83*Math.sin(t*3),1.62,10+.51*Math.cos(t*2));
   b.camera.rotation.set(.3,t,0,'YXZ');b.world.carOpen=0;
   a.tick(t,a.world,a.camera,'liftlobby1');
   b.tick(t,b.world,b.camera,'lift1');
   const left=a.root.getObjectByName('Vera'),right=b.root.getObjectByName('Vera');
   assert.ok(left.position.equals(right.position)&&left.quaternion.equals(right.quaternion))
 }
});
check('same ray on 1F and 3F, closed gates, walking away, and offstage culling',()=>{
 const {root,tick,camera,world}=spawn();
 world.carOpen=0;
 assert.ok(!tick(0,world,camera,'liftlobby1')&&!root.visible);
 world.carOpen=1;tick(0,world,camera,'liftlobby1');
 const target=root.getObjectByName('Vera').getWorldPosition(root.position.clone());
 camera.lookAt(target);
 assert.ok(tick(0,world,camera,'liftlobby1'));
 const y=root.position.y;
 world.level=3;camera.position.y+=7.2;
 assert.ok(tick(0,world,camera,'liftlobby3'));
 assert.ok(Math.abs(root.position.y-y-7.2)<1e-8);
 world.carOpen=0;camera.position.x=-25.23;target.y+=7.2;camera.lookAt(target);
 assert.ok(tick(.04,world,camera,'lift3')&&root.visible);
 assert.ok(!tick(.06,world,camera,'lounge')&&!root.visible);
 world.level=2;assert.ok(!tick(.08,world,camera,'liftlobby2')&&!root.visible)
});

check('every posed vertex stays in the 2.66 by 2.90 m car across an entire circuit',()=>{
 const {root,tick,v,camera,world}=spawn();
 for(let i=0;i<360;i++){
   const z=i<208?.55:Math.max(-2.12,.55-(i-208)*.11);
   camera.position.set(-24+z,1.62,10);tick(1+i/30,world,camera,z>0?'liftlobby1':'lift1');
   root.updateMatrixWorld(true);assert.ok(root.visible);
   root.getObjectByName('Vera').traverse(m=>{
     if(!m.isMesh)return;
     const a=m.geometry.attributes.position;
     for(let j=0;j<a.count;j++){
       v.fromBufferAttribute(a,j).applyMatrix4(m.matrixWorld);
       if(!(v.x< -24&&v.x> -26.9&&Math.abs(v.z-10)<1.33&&v.y>1.6&&v.y<(m.name==='Vera • claws'?2.746:2.745)))
          assert.fail(m.name+' frame '+i+' '+JSON.stringify(v))
     }
   })
 }
});

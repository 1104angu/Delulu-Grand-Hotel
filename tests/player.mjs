// Run with node tests/player.mjs. Use the same vectors and perspective camera as the hotel.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {PlayerController,bindHeadBob} from '../assets/player.js';

const source=readFileSync(new URL('../assets/index-Cu0rZrRB.js',import.meta.url),'utf8');
const end='t.unpackColorSpace=Rt._getUnpackColorSpace()}};';
const engine=source.slice(source.indexOf('var e=`attached`'),source.indexOf(end)+end.length);
const {Vector2,Vector3,Camera}=new Function(engine+';return {Vector2:W,Vector3:K,Camera:ws}')();
const events={addEventListener(){}};
globalThis.window=globalThis.document=events;
function player(touch=false) {
  const world={ride:0,floorAt:()=>0,ceilingAt:()=>4,collidersNear:()=>[]};
  const p=new PlayerController(new Camera(74,16/9,.065,140),events,world,null,touch,{Vector2,Vector3,radius:.25});
  p.locked=true;
  return p;
}
function near(a,b,tolerance=1e-10) {
  assert.ok(Math.abs(a-b)<=tolerance,a+' vs '+b);
}
function centered(p) {
  assert.deepEqual(p.camera.position.toArray(),p.position.toArray());
  assert.equal(p.camera.rotation.z,0);
  assert.equal(p.dip,0);
}
for(const brisk of [false,true]) for(const hz of [24,60,120]) {
  const p=player(),dt=1/hz;
  p.keys.add('KeyW');
  p.brisk=brisk;
  const speed=brisk?3.3:2.15,step=brisk?1.04:.86;
  let steps=0;
  p.onFootfall=(fast,landing)=>{
    assert.equal(fast,brisk);
    assert.equal(landing,false);
    assert.equal(p.foot,++steps%2?-1:1);
    assert.ok(p.stride>=0&&p.stride<speed*dt/step+1e-10);
  };
  for(let frame=1;frame<=hz*4;frame++) {
    const roll=p.roll;
    p.update(dt);
    const phase=.68+frame*speed*dt/step;
    near(steps+p.stride,phase);
    near(p.bobAmp,1-Math.exp(-12*frame*dt));
    near(p.camera.position.y-p.position.y,-.02*Math.cos(2*Math.PI*phase)*p.bobAmp);
    const sway=.012*Math.sin(Math.PI*phase)*p.bobAmp;
    near(p.camera.position.x-p.position.x,sway);
    near(p.camera.rotation.z,roll+(.25*sway-roll)*(1-Math.exp(-8*dt)));
    near(p.position.z,-frame*speed*dt);
    assert.equal(p.camera.fov,74);
  }
  p.keys.clear();
  const offset=p.camera.position.clone().sub(p.position);
  for(let i=0;i<Math.ceil(.3*hz);i++){
    p.update(dt);
    const expected=offset.clone().multiplyScalar(Math.exp(-12*(i+1)*dt));
    near(p.camera.position.clone().sub(p.position).distanceTo(expected),0);
  }
  assert.equal(p.stride,.68);
  assert.ok(p.camera.position.distanceTo(p.position)<.001);
  assert.ok(Math.abs(p.roll)<.0008);
}
console.log('ok cadence, alternating feet, view offsets, unchanged FOV and stopping at 24/60/120 Hz');

{
  const p=player(true);
  p.stick.set(0,.2);
  p.yaw=Math.PI/2;
  for(let i=0;i<120;i++)p.update(1/60);
  near(p.bobAmp,.2);
  near(p.camera.position.x,p.position.x);
  near(p.camera.position.z-p.position.z,-.012*Math.sin(Math.PI*p.stride)*p.foot*p.bobAmp);
  const pose=p.position.clone();
  p.syncCamera(0);
  assert.ok(p.position.equals(pose));
  const watch=p.watchCamera;
  assert.ok(watch.position.equals(pose));
  assert.equal(watch.rotation.z,0);
  assert.equal(watch.rotation.y,p.yaw);
  assert.ok(watch.projectionMatrix.equals(p.camera.projectionMatrix));
  p.sitDown(new Vector3(0,1,0));
  p.update(.05);centered(p);
  p.standUp();
  for(const flag of ['ride','napping','pause']) {
    p.update(.05);
    assert.ok(p.bobAmp>0);
    p.world.ride=flag==='ride'?1:0;
    p.napping=flag==='napping';
    p.locked=flag!=='pause';
    p.update(.05);centered(p);
    p.world.ride=0;p.napping=false;p.locked=true;
  }
}
console.log('ok analog input, yaw, unshifted watch camera, seat, ride, nap and pause');

{
  const p=player();
  p.world.collidersNear=()=>[{minX:-2,maxX:2,minZ:-3,maxZ:-1}];
  p.keys.add('KeyW');
  for(let i=0;i<90;i++)p.update(1/60);
  near(p.position.z,-.75);
  assert.ok(p.bobAmp<.00001);
  p.keys.clear();
  for(const speed of [-1,-5]) {
    p.position.y=1.621;
    p.grounded=false;p.verticalSpeed=speed;
    let landing=false;
    p.onFootfall=(_,hit)=>landing=hit;
    const foot=p.foot;
    p.update(.01);
    assert.ok(landing&&p.grounded);
    near(p.dip,Math.min(.08,Math.abs(speed-.108)*.024)*Math.exp(-.08));
    near(p.position.y,1.62);
    near(p.camera.position.y,1.62-p.dip,1e-6);
    assert.equal(p.foot,foot);
    p.setHeadBob(false);centered(p);
    p.setHeadBob(true);
  }
  p.setHeadBob(false);
  p.jumpOrStand();
  p.keys.add('KeyS');
  for(let i=0;i<120;i++){p.update(1/60);centered(p)}
  assert.ok(p.grounded);
}
console.log('ok blocked movement, landing velocity, capped dip and disabled motion');

{
  const p=player(),data=new Map();
  globalThis.localStorage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)};
  const box={addEventListener(key,callback){this[key]=callback}};
  globalThis.matchMedia=()=>({matches:false});
  bindHeadBob(p,box);assert.ok(box.checked);
  globalThis.matchMedia=()=>({matches:true});
  bindHeadBob(p,box);assert.equal(box.checked,false);
  box.checked=true;box.change();assert.equal(data.get('hotel-head-bob'),'on');
  bindHeadBob(p,box);assert.ok(box.checked);
  box.checked=false;box.change();assert.equal(data.get('hotel-head-bob'),'off');
  globalThis.matchMedia=()=>({matches:false});
  bindHeadBob(p,box);assert.equal(box.checked,false);
}
console.log('ok reduced motion and saved overrides');

{
  const travel=(filming,shift)=>{
    const p=player();p.filming=filming;
    if(shift)p.keys.add('ShiftLeft');
    p.keys.add('KeyW');
    const {x,z}=p.position;
    for(let i=0;i<30;i++)p.update(1/60);
    return Math.hypot(p.position.x-x,p.position.z-z)/.5;
  };
  near(travel(false,false),2.15,1e-3);
  near(travel(false,true),3.3,1e-3);
  near(travel(true,false),1.4,1e-3);
  near(travel(true,true),1.4,1e-3);
}
console.log('ok raised V8 slows walking and blocks the brisk pace');

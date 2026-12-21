import assert from 'node:assert/strict';
import {hotelRules as rules} from '../assets/angu/room.js';
const mkStore=()=>({getItem(){return this.state},setItem(key,val){this.state=val}});
let n=0;
function test(name,fn){fn();console.log('ok',++n,name)}
const log=[], store=mkStore();
let a=rules(store,([id])=>log.push(id));
let now=0;
const vid={duration:40,currentTime:27,readyState:4,paused:false,seeking:false,playbackRate:1};
const run=(t,focus=true,v=vid)=>{for(let i=0;i<t*10;i++){now+=100;v.currentTime=(v.currentTime+.1)%v.duration;a.tv(now,v,focus)}};
test('partial loop crossing zero never counts',()=>{run(25);assert(!a.earned.tv)});
test('look away resets',()=>{run(1,false);run(20);assert(!a.earned.tv)});
test('pause resets',()=>{vid.paused=true;run(1);vid.paused=false;run(21);assert(!a.earned.tv)});
test('hidden or stale tab resets',()=>{now+=5000;run(25);assert(!a.earned.tv);a.reset();run(20);assert(!a.earned.tv)});
test('seek resets',()=>{vid.currentTime+=7;run(21);assert(!a.earned.tv)});
test('stalled frames cannot add time',()=>{for(let i=0;i<500;i++)a.tv(now+=100,vid,true);assert(!a.earned.tv)});
test('a continuous cycle from mid-show, exactly once',()=>{run(20);assert(a.earned.tv);run(41);assert.deepEqual(log,['tv'])});
let staff={slots:Array.from({length:5},(_,i)=>({id:'staff.'+i,level:1,following:true,frozen:false,flee:0}))};
const last=staff.slots[3];
staff.slots[4].level=2;
for(const [name,changes] of [['frozen',{frozen:true}],['fleeing',{flee:1}],['idle',{following:false}],['other floor',{level:2}],['duplicate',{id:'staff.0'}]]){
test('ignore '+name,()=>{let orig={...last};Object.assign(last,changes);a.chase(staff,1);assert(!a.earned.parade);Object.assign(last,orig)})}
test('shelter and pinned staff ignored',()=>{a.chase({...staff,sheltered:true},1);a.chase({...staff,pinned:last},1);assert(!a.earned.parade)});
test('four active followers together',()=>{a.chase(staff,1);a.chase(staff,1);assert(a.earned.parade);assert.equal(log.length,2)});
const c=new Set(['laundry','brick','night','roof','unknown']),book={recorded:{size:30}};
test('no unrelated item in place of fifth',()=>{a.survey(book,c);assert(!a.visit(c));assert.equal(a.count,4);assert(!a.earned.hotel)});
test('door restricted to actual prompt',()=>{assert(a.atDoor(3,'screening',{x:0,z:27}));assert(!a.atDoor(1,'screening',{x:0,z:27}));assert(!a.atDoor(3,'screening',{x:1.2,z:27}));assert(!a.atDoor(3,'office',{x:0,z:27}))});
test('existing tapes unlock door, not visit',()=>{c.add('sea');a.survey(book,c);assert(a.earned.sideB);assert(!a.earned.room);assert(a.canEnter(c))});
test('visit and 32 records',()=>{assert(a.visit(c));book.recorded.size=32;a.survey(book,c);assert(a.earned.hotel);assert(a.earned.room);assert.equal(log.length,5)});
test('reload no extra notification or bypass of missing tapes',()=>{const next=rules(store,()=>assert.fail());next.survey(book,c);next.chase(staff,1);next.visit(c);c.delete('laundry');assert(!next.visit(c));assert.equal(Object.keys(next.earned).length,5)});
test('disabled storage still allows earned stamps',()=>{const temp=rules(null,()=>{});temp.chase(staff,1);assert(temp.earned.parade&&!temp.saved)});
test('invalid storage is ignored',()=>{const temp=rules({getItem:()=>'{no'},()=>{});assert.equal(Object.keys(temp.earned).length,0)});

test('office puzzle only awards upon gold seal',()=>{const r=rules(mkStore(),()=>{});const b={recorded:new Set()};r.special(b);assert(!r.earned.safe);b.gold=true;r.special(b);assert(r.earned.safe)});
test('216 fall triggers while airborne, not at the entrance',()=>{const r=rules(mkStore(),()=>{});const b={recorded:new Set()};r.special(b,false);assert(!r.earned.pit);r.special(b,true);assert(r.earned.pit)});
test('previous 216 fall recognised on reload',()=>{const r=rules(mkStore(),()=>{});r.special({recorded:new Set(['pit'])});assert(r.earned.pit)});
test('sleep and dreams are distinct and both dreams required',()=>{const r=rules(mkStore(),()=>{});const b={recorded:new Set(),tapes:{awake:true},smokeDream:1};r.special(b);assert(r.earned.nap&&!r.earned.dream);b.smokeDream=3;r.special(b);assert(r.earned.dream)});
test('clean run uses count when stamp 30 was recorded',()=>{const r=rules(mkStore(),()=>{});const b={recorded:{size:30},finishStings:null};r.special(b);assert(!r.earned.clean);b.finishStings=1;r.special(b);assert(!r.earned.clean);b.finishStings=0;r.special(b);assert(r.earned.clean)});
test('six photos and a real visit before petting the cat',()=>{const r=rules(mkStore(),()=>{});const b={recorded:new Set()};r.special(b,false,5);assert(!r.earned.film);r.special(b,false,6);assert(r.earned.film);r.pet();assert(!r.earned.cat);r.visit(new Set(['laundry','brick','sea','night','roof']));r.pet();assert(r.earned.cat)});

test('last tape clicks once, no replay from a full save',()=>{let calls=0;const tapes=new Set(['night','roof','brick','laundry']);const check=a.gateWatcher(tapes,()=>calls++);check();assert.equal(calls,0);tapes.add('sea');check();check();a.gateWatcher(tapes,()=>calls++)();assert.equal(calls,1)});
function pursuit(){
 const a=rules(mkStore(),()=>{}),staff={slots:[1,1,1,2,2,3].map((level,id)=>({id,level}))};
 function tick(time,level,ids,transit=false,sheltered=false){
   Object.assign(staff,{time,sheltered});staff.slots.forEach(x=>x.following=ids.includes(x.id));a.chase(staff,level,transit)
 }
 return {a,tick,staff}
}
test('same-floor encounters cannot be banked',()=>{const {tick,a}=pursuit();tick(1,1,[0,1]);tick(1.5,1,[2]);assert.equal(a.progress.parade[0],2)});
test('3 + 1 via stairs even when local following is reset',()=>{const {tick,a}=pursuit();tick(1,1,[0,1,2]);tick(2,1,[],true,true);tick(10,2,[],true,true);tick(10.1,2,[]);tick(20,2,[3]);assert(a.earned.parade)});
test('2 + 2 cross-floor',()=>{const {tick,a}=pursuit();tick(1,1,[0,1]);tick(2,2,[3,4]);assert(a.earned.parade)});
test('2 + 1 + 1 across three floors',()=>{const {tick,a}=pursuit();tick(1,1,[0,1]);tick(2,2,[3]);tick(3,3,[5]);assert(a.earned.parade)});
test('elevator does not spend the 12s handoff budget',()=>{const {tick,a}=pursuit();tick(1,1,[0,1,2]);tick(16,3,[],true,true);tick(16.1,3,[]);tick(28.1,3,[5]);assert(a.earned.parade)});
test('empty landing longer than 12s expires',()=>{const {tick,a}=pursuit();tick(1,1,[0,1,2]);tick(2,2,[]);tick(14.2,2,[3]);assert(!a.earned.parade)});
test('safe room, reset or a broken pursuit clears chain',()=>{for(let i=0;i<3;i++){const {tick,a}=pursuit();tick(1,1,[0,1,2]);if(!i)tick(1.5,1,[],false,true);if(i===1)a.endChase();if(i===2)tick(5,1,[]);tick(5.1,2,[4]);assert(!a.earned.parade)}});
test('no duplicate when returning to previous floor',()=>{const {tick,a}=pursuit();tick(1,1,[0,1]);tick(2,2,[3]);tick(3,1,[0,1]);assert(!a.earned.parade)});



import {publicRows} from '../assets/angu/room.js';
const headers='時間戳記,名字,留言,隱藏\r\n';
test('show public posts in reverse order and omit timestamps',()=>{
 assert.deepEqual(publicRows('\uFEFF'+headers+'t,A,first,\r\nx,,second,FALSE\r\nx,B,third,否'),[{by:'B',body:'third'},{by:'匿名住客',body:'second'},{by:'A',body:'first'}])
});
test('never show checked, hidden or unknown flags',()=>{
 for(const val of ['TRUE','真','是','x','1','隱藏','未知',' ☑ '])assert.deepEqual(publicRows(headers+'t,A,private,'+val),[])
});
test('newlines, commas and quote escapes stay in the same message',()=>{
 assert.deepEqual(publicRows(headers+'t,"A,B","hi,\r\n""there""",\r\nt,C,"secret,\nline",TRUE'),[{by:'A,B',body:'hi,\r\n"there"'}])
});
test('empty sheet and dropped flag cells show no messages',()=>{
 assert.deepEqual(publicRows(headers+',,,\r\nt,test,missing flag\r\n'),[])
});
test('reject missing or duplicate moderation columns, login pages and broken CSV',()=>{
 for(const v of ['名字,留言\nA,B','名字,留言,隱藏,隱藏\nA,B,,TRUE','<html>sign in</html>',headers+'t,A,"bad,'])assert.throws(()=>publicRows(v))
});
test('read by exact labels even after reordering, never project other fields',()=>{
 assert.deepEqual(publicRows('留言,其他,隱藏,名字\n文字,私人內容,0,某某'),[{by:'某某',body:'文字'}])
});


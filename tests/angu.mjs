import { t as __t } from '../assets/locales/i18n.js';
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

import {encodeNote,decodeNote,submitNote} from '../assets/angu/room.js';
import {readFileSync} from 'node:fs';
const paths=[{ink:1,points:[0,0,100,80,250,150]},{ink:7,points:[40,20]},{ink:6,points:[1,1]}];
test('pen, eraser, dot and paper round trip from published CSV',()=>{
  const packed=encodeNote('嘿，"哈瓦那"\n你好！',2,paths);
  const row=publicRows(headers+'t,安谷,"'+packed.replaceAll('"','""')+'",FALSE')[0];
  assert.deepEqual(decodeNote(row),{by:'安谷',body:'嘿，"哈瓦那"\n你好！',paper:2,paths})
});
test('sketch alone is visible, moderation still wins',()=>{
  const msg=encodeNote('',0,paths);
  const rows=publicRows(headers+'t,一,'+msg+',FALSE\nt,二,'+msg+',TRUE\nt,三,'+msg+',?');
  assert.equal(rows.length,1);assert.deepEqual(decodeNote(rows[0]),{by:'一',paper:0,body:'',paths})
});
test('legacy text, including markup, is still plain text',()=>{
  const row={by:'小黑',body:'<img src=x>。'};
  assert.deepEqual(decodeNote(row),{...row,paths:[]})
});
test('invalid, oversized and truncated drawings do not become images or raw payloads',()=>{
  for(const bytes of [[0,0,0],[0,0,255],[4],[0,8,2,2,255],[0,1,251,1,255],[1,0,0,151,255],new Array(6100).fill(0)]){
    const body='hello\n[DGH1:'+btoa(String.fromCharCode(...bytes))+']';
    assert.deepEqual(decodeNote({body}),{body:'hello',paths:[]})
  }
  assert.throws(()=>encodeNote('',0,[{ink:0,points:Array(6000).fill(9)}]))
});
// Run both sides in memory. No real guestbook submission or credentials.
const appSource=readFileSync(new URL('../assets/angu/guestbook.gs',import.meta.url),'utf8');
const cache=new Map(),answers=[],settings=new Map();
let accepts=true,tabId=1566598279,moderation=false;
const tab={getSheetId:()=>tabId,getFormUrl:()=> 'form-url'};
const sheet={getSheets:()=>[tab],getId:()=> 'sheet'};
const form={
  getId:()=> 'form',getDestinationId:()=> 'sheet',isAcceptingResponses:()=>accepts,
  hasLimitOneResponsePerUser:()=>false,collectsEmail:()=>false,
  getItems:()=>['名字','留言'].concat(moderation?['抽獎']:[]).map((name,k)=>({
    getTitle:()=>name,getType:()=> 'p',getId:()=>k,
    asParagraphTextItem:()=>({getId:()=>k,createResponse:value=>[name,value]})
  })),
  createResponse(){const row=[];return {withItemResponse(v){row.push(v);return this},submit(){answers.push(row);return {getId:()=> 'ok'}}}}
};
const services={
  SpreadsheetApp:{getActiveSpreadsheet:()=>sheet},
  FormApp:{openByUrl:url=>{assert.equal(url,'form-url');return form},openById:id=>{assert.equal(id,'form');return form},ItemType:{PARAGRAPH_TEXT:'p'}},
  PropertiesService:{getScriptProperties:()=>({setProperties:o=>Object.entries(o).forEach(([k,v])=>settings.set(k,v)),getProperty:k=>settings.get(k)})},
  LockService:{getScriptLock:()=>({tryLock:()=>true,hasLock:()=>true,releaseLock(){}})},
  CacheService:{getScriptCache:()=>({get:k=>cache.get(k),put:(k,v)=>cache.set(k,v)})},
  Utilities:{base64Decode:v=>Array.from(Buffer.from(v,'base64'))},
  ContentService:{MimeType:{JSON:1},createTextOutput:s=>({setMimeType:()=>JSON.parse(s)})}
};
const gas=new Function(...Object.keys(services),appSource+'\nreturn {setupGuestbook,doPost}')( ...Object.values(services));
test('connect only the linked guestbook and fail closed for other forms',()=>{
  tabId=0;assert.throws(()=>gas.setupGuestbook());tabId=1566598279;
  moderation=true;assert.throws(()=>gas.setupGuestbook());moderation=false;gas.setupGuestbook()
});
const realFetch=globalThis.fetch;
try{
  const row={by:'安谷',body:encodeNote('哈囉',3,paths)},token='a'.repeat(32);
  globalThis.fetch=async(_,{method,body,credentials})=>{
    assert.equal(method,'POST');assert.equal(credentials,'omit');
    const data=gas.doPost({parameter:Object.fromEntries(body)});
    return {ok:true,json:async()=>data}
  };
  await submitNote('mock',row,token);await submitNote('mock',row,token);
  test('retry with same token submits only one response, no extra fields',()=>{
    assert.deepEqual(answers,[[['名字',row.by],['留言',row.body]]])
  });
  accepts=false;
  await assert.rejects(()=>submitNote('mock',row,'b'.repeat(32)));
  accepts=true;
  for(const invalid of [{by:'=unsafe'}, {body:'=formula\n'+row.body}, {body:'[DGH1:!!!]'}, {body:'[DGH1:AA==]'}]){
    await assert.rejects(()=>submitNote('mock',{...row,...invalid},'b'.repeat(32)))
  }
  test('no write when closed, invalid, blank or a formula',()=>assert.equal(answers.length,1));
  globalThis.fetch=async()=>({ok:true,json:async()=>({ok:true,token:'other'})});
  await assert.rejects(()=>submitNote('mock',row,token));
  globalThis.fetch=async()=>{throw Error('Network offline')};
  await assert.rejects(()=>submitNote('mock',row,token));
  test('lost or mismatched acknowledgement never counts as success',()=>assert.equal(answers.length,1));
}finally{globalThis.fetch=realFetch}

import {guestbookEndpoint} from '../assets/angu/room.js';
const publicFormId='1FAIpQLSdko7TLhheXSXn7ls2yyMIiGhikjKWFN0rigiTHwbconxQSPw';
const sent=[];
try {
  globalThis.fetch=async(url,options)=>{
    sent.push({url,options});
    return {type:'opaque',status:0,ok:false}
  };
  const caption='Good night! 🍀\n雨過天青\\n 你好, "安谷"';
  const row={by:'房客甲',body:encodeNote(caption,3,paths)};
  const queued=await submitNote(guestbookEndpoint,row,'7'.repeat(32));
  test('direct delivery uses only the two verified guestbook fields',()=>{
    assert.equal(sent.length,1);
    const {url,options}=sent[0];
    assert.equal(url,'https://docs.google.com/forms/d/e/'+publicFormId+'/formResponse');
    assert.equal(options.method,'POST');assert.equal(options.mode,'no-cors');
    assert.equal(options.credentials,'omit');assert.equal(options.referrerPolicy,'no-referrer');
    assert(options.body instanceof URLSearchParams);
    assert.deepEqual([...options.body.keys()],['entry.1198508299','entry.1752631561']);
    const received=new URLSearchParams(String(options.body));
    assert.equal(received.get('entry.1198508299'),row.by);
    assert.equal(received.get('entry.1752631561'),queued.body);
    assert(!/[\r\n]/.test(queued.body));assert(!queued.ok)
  });
  test('public CSV restores the note and multiline caption with no visible reference code',()=>{
    const csv='1,'+row.by+',"'+queued.body.replaceAll('"','""')+'",';
    assert.deepEqual(publicRows(headers+csv+'TRUE'),[]);
    const restored=publicRows(headers+csv+'FALSE');
    assert.deepEqual(restored,[queued]);
    assert.deepEqual(decodeNote(restored[0]),{by:row.by,body:caption,paper:3,paths})
  });
  const other=await submitNote(guestbookEndpoint,row,'8'.repeat(32));
  test('identical public notes with different references remain distinguishable',()=>{
    assert.notEqual(queued.body,other.body);
    assert.deepEqual(decodeNote(queued),decodeNote(other))
  });
  const anonymous={by:'匿名住客',body:encodeNote('',1,paths)};
  const imageOnly=await submitNote(guestbookEndpoint,anonymous,'b'.repeat(32));
  test('drawing without a caption decodes with the original paper and strokes',()=>{
    assert.deepEqual(decodeNote(imageOnly),{by:'匿名住客',body:'',paper:1,paths})
  });
  await assert.rejects(()=>submitNote(guestbookEndpoint,row,'invalid'));
  await assert.rejects(()=>submitNote(guestbookEndpoint,{by:'A',body:'missing drawing'},'c'.repeat(32)));
  test('bad note identifiers or broken payloads never make a request',()=>assert.equal(sent.length,3));
  globalThis.fetch=async()=>{throw Error('Disconnected')};
  await assert.rejects(()=>submitNote(guestbookEndpoint,row,'a'.repeat(32)));
  globalThis.fetch=async()=>({ok:false,status:403,type:'basic'});
  await assert.rejects(()=>submitNote(guestbookEndpoint,row,'a'.repeat(32)));
  test('connection failures and readable errors do not produce a pending receipt',()=>assert.equal(sent.length,3));
}finally{globalThis.fetch=realFetch}

import * as angu from '../assets/angu/room.js';
const bundle=readFileSync(new URL('../assets/index-Cu0rZrRB.js',import.meta.url),'utf8');
// Run the shipped register against a fake clock and in-memory storage.
const aStart=bundle.indexOf('var Op=new Set(Ep'),aEnd=bundle.indexOf('}},Pp=[{min:30')+2;
assert(aStart>0&&aEnd>aStart);
const fStart=bundle.indexOf('var __fusedNow=null;'),fEnd=bundle.indexOf('var __art=new Map;');
assert(fStart>0&&fEnd>fStart);
const Register=new Function('__angu','Ep',bundle.slice(fStart,fEnd)+bundle.slice(aStart,aEnd)+';return Np')(angu,Array.from({length:32},(_,id)=>({id})));
const savedStay=mkStore();let tick=0;
const guest=()=>new Register(savedStay,()=>tick);
const joe=guest();joe.sign('房客乙');joe.ticking(true);
tick=84758;joe.sting();
test('the hidden sting scene waits for the last heart and plays once',()=>{
  const eve=new Register(mkStore(),()=>0),before=Array.from({length:12},()=>eve.sting(false));
  assert(before.every(v=>v===false));assert.equal(eve.sting(true),true);assert.equal(eve.sting(true),false)
});
joe.gold=true;joe.smokeDream=3;
for(let i=0;i<30;i++)joe.note(i);
test('30 stamps alone, ticket view and skipped credits do not unlock the restart',()=>{
 assert(joe.eligible);assert.equal(joe.restart(),false);assert.equal(joe.duration,84758);
 for(const [mode,finished] of [['ticket',true],['choice',true],['roll',undefined],['roll',{}],['roll',false]]){
   angu.finishCredits(joe,mode,finished);assert(!joe.creditsSeen)
 }
 assert(!guest().creditsSeen);assert.equal(guest().recorded.size,30)
});
test('audio and silent end unlock the button, skip never reports completion',()=>{
 assert(bundle.includes('m>=201.2?T(!0)')&&bundle.includes('o.onended=()=>{u==='+'\x60roll\x60'+'&&T(!0)}'));
 // The first press only shows the reminder; the second calls T() without the finished flag.
 assert(bundle.includes('if(!e.creditsSeen&&e.eligible&&!skipAsked){skipAsked=!0;skipNote();return}T()}'));
 angu.finishCredits(joe,'roll',true);assert(guest().creditsSeen)
});
test('cancel leaves all run data intact',()=>{
 const before=savedStay.state;globalThis.confirm=()=>false;
 try{angu.askRestart(joe);assert.equal(savedStay.state,before);assert.equal(joe.recorded.size,30)}
 finally{delete globalThis.confirm}
});
test('failed save leaves the old register intact',()=>{
 const run=guest();run.store={setItem(){throw Error('quota')}};
 assert.equal(run.restart(),false);assert.equal(run.duration,84758);assert.equal(run.recorded.size,30)
});
test('restart persists zero time and stamps and keeps previous best and unlocks',()=>{
 const run=guest(),bestProof=run.bestProof;assert(run.restart());
 const fresh=guest();assert.equal(fresh.duration,0);assert.equal(fresh.baseline,0);assert.equal(fresh.recorded.size,0);
 assert.equal(fresh.guest,'房客乙');assert.equal(fresh.best,84758);assert.equal(fresh.bestProof,bestProof);
 assert(fresh.gold&&fresh.creditsSeen&&fresh.timed);assert.equal(fresh.smokeDream,3);
 assert.equal(fresh.since,null);assert.equal(fresh.completed,null);assert.equal(fresh.finishStings,null);
 assert.equal(fresh.stings,1);assert.equal(fresh.stingBase,1)
});
test('a second run starts timing afresh and can earn no-sting completion',()=>{
 const run=guest();tick+=50000;assert.equal(run.duration,0);
 run.ticking(true);tick+=73000;for(let i=0;i<30;i++)run.note(i);
 assert.equal(run.duration,73000);assert.equal(run.best,73000);assert.equal(run.finishStings,0);
 assert(run.restart());const again=guest();again.note(3);assert(again.restart());assert.equal(guest().recorded.size,0)
});

const recordings=['laundry','brick','sea','night','roof'];
const seconds=[31.798,84.116,127.841,105.841,38.140];
test('all five voice tracks and caption keys follow the ROJO deck order',()=>{
 assert.deepEqual(Object.keys(angu.tracks),recordings);
 assert.deepEqual(Object.keys(angu.tapeCaptions),recordings);
 for(const id of recordings){
   const path=angu.tracks[id];
   assert.equal(path,'./assets/angu/tapes/'+id+'.mp3');
   const audio=readFileSync(new URL('../'+path,import.meta.url));
   assert(audio.length>100000&&(audio.toString('ascii',0,3)==='ID3'||(audio[0]===255&&(audio[1]&224)===224)))
 }
});
test('captions are ordered, align to the audio clock and clear in each gap',()=>{
 let count=0;
 for(const [i,id] of recordings.entries()){
   let last=0;
   for(const [start,end,phrase] of angu.tapeCaptions[id]){
     assert(start>=last&&start<end&&end<=seconds[i]&&phrase.trim(),id);
     if(start>last)assert.equal(angu.captionAt(id,last),'');
     assert.equal(angu.captionAt(id,start),phrase);
     assert.equal(angu.captionAt(id,(start+end)/2),phrase);
     last=end;count++
   }
   assert.equal(angu.captionAt(id,last),'');
   assert.equal(angu.captionAt(id,seconds[i]),'')
 }
 assert.equal(count,139)
});
test('replay, pause, seek and track changes use the requested position only',()=>{
 const at=angu.captionAt;
 assert.equal(at('laundry',2.8),'你好啊，玩家。');
 assert.equal(at('laundry',13.4),'（咳嗽兩聲）');
 assert.equal(at('laundry',13.4),'（咳嗽兩聲）');
 assert.equal(at('laundry',2.8),'你好啊，玩家。');
 assert.equal(at('brick',2.8),'其實我在錄這段話的時候啊，');
 assert.equal(at('roof',34),'我們明年見！');
 for(const t of [-1,0,NaN,Infinity,999])assert.equal(at('roof',t),'');
 assert.equal(at('missing',3),'')
});
test('the PC uses a WebP asset rather than a placeholder',()=>{
 const data=readFileSync(new URL('../assets/angu/desk.webp',import.meta.url));
 assert.equal(data.toString('ascii',0,4),'RIFF');
 assert.equal(data.toString('ascii',8,12),'WEBP');
 assert.equal(data.readUInt32LE(4),data.length-8)
});

test('ROJO reuses all five collectible illustrations and their vertical crops',()=>{
 const catalog=angu.rojoCatalog;
 assert.deepEqual(catalog.map(t=>t.id),recordings);
 assert.deepEqual(catalog.map(t=>t.name),['紅太陽','空桌','潮汐','晚安','謝幕']);
 const crops=[.31,.54,.37,.47,.27];
 for(const [i,id] of recordings.entries()){
   const {art}=angu.tapeSources({},id);
   assert.equal(art,'./assets/tapes/'+id+'.jpg');
   const jpeg=readFileSync(new URL('../'+art,import.meta.url));
   assert.equal(jpeg.readUInt16BE(0),0xffd8);
   const calls=[],labels=[];
   const ctx=new Proxy({drawImage(...args){calls.push(args)},fillText(str){labels.push(str)}},
    {get:(obj,key)=>obj[key]??(()=>{})});
   const photo={naturalWidth:504,naturalHeight:504};
   angu.paintRojoFace(ctx,i,photo);
   const h=504*204/448;
   assert.deepEqual(calls,[[photo,0,(504-h)*crops[i],504,h,32,29,448,204]]);
   assert.deepEqual(labels,['ROJO  0'+(i+1)])
 }
});
test('each original has a distinct playable cassette mix',()=>{
 for(const id of recordings){
   const {voice,mix}=angu.tapeSources({audio:angu.tracks},id);
   assert.equal(voice,angu.tracks[id]);assert.equal(mix,voice.slice(0,-4)+'-rojo.mp3');
   const data=readFileSync(new URL('../'+mix,import.meta.url));
   assert(data.length>100000&&(data.toString('ascii',0,3)==='ID3'||(data[0]===255&&(data[1]&224)===224)));
   assert(!data.equals(readFileSync(new URL('../'+voice,import.meta.url))))
 }
});
test('embedded preview can switch mixes, local replacements never play a stock track',()=>{
 const preview={audio:{sea:'dry'},tapeMix:{sea:'wet'},tapeArt:{sea:'art'}};
 assert.deepEqual(angu.tapeSources(preview,'sea'),{voice:'dry',mix:'wet',art:'art'});
 assert.equal(angu.tapeSources({audio:{sea:'blob:own'}},'sea').mix,'');
 assert.equal(angu.tapeSources({audio:{sea:'blob:own'},tapeMix:{sea:''}},'sea').mix,'')
});

test('one continuous exchange from ejection to the new latch, even in reduced motion',()=>{
 const keys=plan=>plan.map(([,k])=>k);
 assert.deepEqual(keys(angu.deckCues(false)),['open','lift','slide','seat','lock']);
 const swap=angu.deckCues(true);
 assert.deepEqual(keys(swap),['eject','pull','rack','lift','slide','seat','lock']);
 assert.equal(swap.at(-2)[0],2150+3720*.886);
 assert.equal(swap.at(-1)[0],2150+3720*.948);
 assert.deepEqual(keys(angu.deckCues(true,true)),['eject','seat','lock']);
 assert.deepEqual(keys(angu.deckCues(false,true)),['seat','lock'])
});
test('Web Audio queues distinct contacts on the deck clock and cancels them on exit',()=>{
 const sources=[];
 const ctx={currentTime:7,destination:{},
   createBuffer(ch,n,hz){assert.equal(ch,1);assert.equal(hz,32000);const data=new Float32Array(n);return {data,getChannelData:()=>data}},
   createBufferSource(){
     const src={connect(){},disconnect(){this.off=true},start(t){this.t=t},stop(){this.stopped=true}};
     sources.push(src);return src
   }};
 const fx=angu.deckTransport(ctx);fx.play(true,false);
 const cues=angu.deckCues(true);
 assert.equal(sources.length,cues.length);
 for(const [i,source] of sources.entries()){
   assert(Math.abs(source.t-7.006-cues[i][0]/1000)<1e-6);
   const pcm=source.buffer.data;
   assert(pcm.every(x=>Number.isFinite(x)&&Math.abs(x)<.9));
   assert(pcm.some(x=>Math.abs(x)>.1))
 }
 const [eject,lock]=[sources[0].buffer.data,sources.at(-1).buffer.data];
 for(const sound of [eject,lock])assert(sound.some(x=>Math.abs(x)>.5));
 assert.notDeepEqual(eject,lock);
 sources[0].onended();fx.cancel();
 assert(sources[0].off&&!sources[0].stopped);
 assert(sources.slice(1).every(src=>src.stopped&&src.off))
});
test('the forest bird is quieter at the door and changes sides with the camera',()=>{
 const song=readFileSync(new URL('../'+angu.birdFile,import.meta.url));
 assert(song.length>1000&&song.toString('ascii',0,3)==='ID3');
 const enter=angu.windowMix(-.15,2.038,0,false);
 assert(enter.level<angu.windowMix(-1.15,-1.14,0,false).level);
 assert(enter.pan<0&&angu.windowMix(-.15,2.038,Math.PI,false).pan>0);
 assert(angu.windowMix(-.15,2.038,0,true).pan<enter.pan)
});

// Exercise the shipped collection and the real hotel hook, including laundry's separate save.
const first=bundle.indexOf('var wh=`delulu.rohe.1`'),end=bundle.indexOf(',Eh=new Aa',first);
assert(first>=0&&end>first);
const tapeIds=Object.keys(angu.tracks);
const Collection=new Function('ef',bundle.slice(first,end)+';return Th')(tapeIds.slice(1).map(id=>({id})));
function hotelFixture(tapes){
 let arrivals=0,chimes=0,arrived,leave,enter,paused=0;
 const area={id:'screening'},r=rules(mkStore(),()=>{});
 const game={book:{recorded:new Set()},watch:{},fall:{},dream:{},anguPause(){paused++},anguResume(){paused--}};
 const album={rules:r,share:{bind(){}},$:()=>({}),button(el,label,click){enter=click;return{}},unlock(fn){fn()}};
 const doc={hidden:false,hasFocus:()=>true};
 const connect=new Function('__t','__change','document','window','return '+angu.connectHotel.toString())(__t,()=>{},doc,{addEventListener(){}});
 const hotel=connect({album,game,tapes,world:{level:3,roomAt:()=>area},player:{locked:true,position:{x:0,z:27},canvas:{addEventListener(){}}},
   ray:()=>({}),photos:()=>0,video:()=>null,latch:()=>chimes++,mute(){},projector(){},clock(){},
   room:{open(exit,ready){leave=exit;arrived=ready;arrivals++},close(){}}});
 return {r,frame:()=>hotel.frame(0,area),enter,arrive:()=>arrived(),exit:()=>leave(),
   state:()=>[chimes,arrivals,paused,hotel.inside,!!r.earned.room]}
}
function collect(last){
 const entry={storage:mkStore(),taken:false,take(){return this.taken=true}};
 const tapes=new Collection(entry);tapes.wake();
 const hotel=hotelFixture(tapes);
 for(const id of tapeIds)if(id!==last)assert(tapes.take(id));
 hotel.enter();assert.deepEqual(hotel.state(),[0,0,0,false,false]);
 assert(tapes.take(last));assert.deepEqual(hotel.state(),[1,0,0,false,false]);
 assert(!tapes.take(last));hotel.frame();hotel.frame();
 assert.deepEqual(hotel.state(),[1,0,0,false,false]);
 const saved=hotelFixture(new Collection(entry));saved.frame();assert.deepEqual(saved.state(),[0,0,0,false,false]);
 return hotel
}
test('each of the five possible last pickups clicks immediately, never again on reload',()=>{
 for(const id of tapeIds)collect(id)
});
test('enter pauses the hotel until exit, credits the visit on arrival and ignores repeated use',()=>{
 const h=collect('roof');h.enter();h.enter();assert.deepEqual(h.state(),[1,1,1,true,false]);
 h.exit();assert.deepEqual(h.state(),[1,1,0,false,false]);
 h.enter();h.arrive();assert.deepEqual(h.state(),[1,2,1,true,true]);
 h.exit();assert.deepEqual(h.state(),[1,2,0,false,true])
});
test('the fifth pickup text is visible before audio, even when Web Audio fails',()=>{
 const code=angu.installAlbum.toString();
 const sound={replaceChildren(){this.words=[]},hidden:true};
 const unlock=new Function('__t','sound','text','setTimeout','clearTimeout',
   code.slice(code.indexOf('let fade;'),code.indexOf('const stack=[];'))+';return unlock')(__t,
     sound,(node,tag,msg)=>node.words.push(msg),()=>1,()=>{});
 let visible=false;
 unlock(()=>{visible=!sound.hidden;throw new Error('No audio available')});
 assert(visible&&!sound.hidden);
 assert.deepEqual(sound.words,['喀擦。','（某處傳來開鎖的聲音）'])
});
test('unlock and handle use separate clips and the supplied audio bus',()=>{
 const out={},played=[];
 const ctx={state:'running',createBuffer(ch,n,hz){
    assert.equal(ch,1);assert.equal(hz,32000);const pcm=new Float32Array(n);
    return {getChannelData:()=>pcm}
   },createBufferSource(){return {connect(dest){assert.equal(dest,out)},start(){played.push(this.buffer.getChannelData(0))},disconnect(){}}}};
 angu.playGateSound(ctx,out);angu.playGateSound(ctx,out,true);
 assert.equal(played.length,2);assert.notDeepEqual(played[0],played[1]);
 for(const pcm of played)assert(pcm.every(Number.isFinite)&&pcm.some(x=>Math.abs(x)>.25));
 assert(bundle.includes('latch:()=>__angu.playGateSound(c5.context,c5.output)'))
});

// Coordinates in assets/floor1/ground.glb before the hotel's Y rotation.
test('the PROJECTION plate and both panels turn with the door, while the jamb stays still',()=>{
 function part(finish,pts){
   const attr={count:pts.length,getX:i=>pts[i][0],getY:i=>pts[i][1],getZ:i=>pts[i][2]};
   const groups=angu.splitProjection({attributes:{position:attr}},finish);
   return Object.keys(groups).filter(k=>groups[k].length).join(',')
 }
 assert.equal(part('signs',[[27.57736,8.98246,-31.782915],[27.57736,8.75782,-31.782915],[28.42264,8.98246,-31.782915]]),'door');
 assert.equal(part('signs',[[27.5,8.1,-20],[28,8.1,-20],[27.5,8.6,-20]]),'');
 for(const h of [7.49,8.282])assert.equal(part('solid',[[27.598,h,-31.799],[28.402,h,-31.799],[28.402,h+.46,-31.799]]),'door');
 assert.equal(part('solid',[[27.60,8.24,-31.74],[27.56,8.31,-31.72],[27.61,8.33,-31.68]]),'knob');
 assert.equal(part('solid',[[28.597,7.2,-31.76],[28.74,7.2,-31.76],[28.597,9.635,-31.76]]),'frame');
 assert.equal(part('solid',[[27.411,7.2,-31.831],[27.423,7.2,-31.831],[27.411,9.6,-31.831]]),'seam')
});
test('seen from the cinema, the left knob moves inward and finishes on the right',()=>{
 const {hinge:[x,,z],handle:[kx,,kz],swing}=angu.projectionDoor;
 assert(x>0&&kx<0&&swing<0);
 const position=t=>[x+(kx-x)*Math.cos(t*swing)+(kz-z)*Math.sin(t*swing),
   z-(kx-x)*Math.sin(t*swing)+(kz-z)*Math.cos(t*swing)];
 assert(position(.35)[1]<kz);assert(position(1)[0]>.55);assert(position(1)[1]<-.8)
});

test('the power switch plays one short quack, suppresses overlap and stops on exit',()=>{
 const sources=[],ctx={state:'running',destination:{},
   createBuffer(ch,n,hz){
     assert.equal(ch,1);assert.equal(hz,32000);
     const pcm=new Float32Array(n);return {pcm,getChannelData:()=>pcm}
   },
   createBufferSource(){
     const s={connect(out){assert.equal(out,ctx.destination)},start(){sources.push(this)},
       disconnect(){this.off=true},stop(){this.stopped=true}};
     return s
   }};
 const button=angu.powerButtonAudio(ctx);
 assert.equal(sources.length,0);
 assert(button.press());assert(!button.press());assert.equal(sources.length,1);
 const first=sources[0],data=first.buffer.pcm;
 assert.equal(first.loop,false);assert(data.length<16000);assert(data.every(Number.isFinite));
 assert(data.some(x=>Math.abs(x)>.25));assert(Math.abs(data.at(-1))<.001);
 first.onended();assert(first.off);assert(button.press());
 assert.equal(sources.length,2);assert.equal(sources[1].buffer,first.buffer);
 button.stop();assert(sources[1].stopped&&sources[1].off);
 ctx.state='closed';assert(!button.press())
});
test('premixed playback uses the recorded click once while the original keeps its own latch',()=>{
 for(const swap of [true,false]){
   assert.deepEqual(angu.deckCues(swap,false,true),angu.deckCues(swap,false).slice(0,-1));
   assert.deepEqual(angu.deckCues(swap,true,true),[]);
   assert.equal(angu.deckCues(swap,true,false).at(-1)[1],'lock')
 }
});
test('every subtitle fits the new tape masters, including the shorter fourth tape',()=>{
 const lengths=[31.42,83.82,127.12,103.72,38.42];
 for(const [i,id] of recordings.entries()){
   assert(angu.tapeCaptions[id].every(([,end])=>end<=lengths[i]));
   assert.equal(angu.captionAt(id,lengths[i]),'')
 }
});


// Use the real HUD clock, register and room hooks with one monotonic clock.
function timedRoom(){
 let now=0,enter,leave,arrive,status,hotel,canResume=true;
 const storage=mkStore(),book=new Register(storage,()=>now);
 const player={locked:true,position:{x:0,z:27},canvas:{addEventListener(){}}};
 const doc={hidden:false,hasFocus:()=>true},hud={previousElementSibling:{}};
 const game={book,watch:{},fall:{},dream:{},anguPause(){book.ticking(false);player.locked=false},
   anguResume(){player.locked=canResume}};
 const area={id:'screening'},r=rules(mkStore(),()=>{});
 const album={rules:r,share:{bind(){}},$:()=>({}),button(el,label,click){enter=click;return{}},unlock(){}};
 const entry={storage:mkStore(),taken:false,take(){return this.taken=true}};
 const tapes=new Collection(entry);tapes.wake();for(const id of tapeIds)tapes.take(id);
 const start=bundle.indexOf('function q5(){'),end=bundle.indexOf('document.addEventListener(`visibilitychange`,q5)',start);
 const ap=bundle.slice(bundle.indexOf('function Ap(e){let t=Math.max(0,Math.floor(e/10))'),bundle.indexOf('var jp=e=>Number.isSafeInteger'));
 assert(start>0&&end>start&&ap.startsWith('function Ap'));
 const makeClock=new Function('__t','C5','x5','document','performance','H5','getHotel',
   'let G5=-100,K5=null,U5=false,a5=false,__anguHotel;'+ap+bundle.slice(start,end)+
   ';return ()=>{__anguHotel=getHotel();return q5()}');
 const clock=makeClock(__t,game,player,doc,{now:()=>now},hud,()=>hotel);
 clock(); // The first frame runs before room setup.
 const connect=new Function('__t','__change','document','window','return '+angu.connectHotel.toString())(__t,()=>{},doc,{addEventListener(){}});
 hotel=connect({album,game,tapes,world:{level:3,roomAt:()=>area},player,
   ray:()=>({}),photos:()=>0,video:()=>null,latch(){},mute(){},projector(){},clock,
   room:{open(exit,ready,paused){leave=exit;arrive=ready;status=paused},
     close(){assert(hotel.inside);now+=410;clock()}}});
 return {book,player,doc,clock,hud,hotel,enter,leave:()=>leave(),arrive:()=>arrive(),paused:()=>status,
   advance(ms){now+=ms;clock()},resume(on){canResume=on},saved:()=>JSON.parse(storage.state)}
}
test('entry, ten minutes in the room, refocus and exit add zero to HUD, save and best time',()=>{
 const h=timedRoom();
 h.advance(12340);assert.equal(h.hud.textContent,'00:00:12.34');
 assert.match(h.hotel.gate(),/暫停計時/);h.enter();assert(h.paused());
 h.advance(2440);h.arrive();
 h.player.locked=true;h.doc.hidden=true;h.advance(60000);
 h.doc.hidden=false;h.advance(540000);h.book.save();
 assert.equal(h.book.since,null);assert.equal(h.saved().ms,12340);
 assert.equal(h.hud.textContent,'00:00:12.34');
 h.leave();h.advance(5660);
 assert.equal(h.hud.textContent,'00:00:18.00');
 for(let i=0;i<30;i++)h.book.note(i);
 assert.equal(h.book.best,18000);assert.equal(h.saved().best,18000);
 assert.equal(h.saved().ms,18000);assert.equal(h.book.bestProof.split('|').length,31);
 h.enter();assert.equal(h.paused(),false);h.advance(54000);h.leave();h.advance(900);
 assert.equal(h.book.duration,18000);assert.equal(h.book.best,18000)
});
test('cancelling entry and repeat visits wait for control before resuming the same run',()=>{
 const h=timedRoom();
 h.advance(5000);h.enter();h.advance(320);h.resume(false);h.leave();
 h.advance(30000);assert.equal(h.book.duration,5000);
 h.player.locked=true;h.clock();h.advance(2000);
 h.resume(true);h.enter();h.arrive();h.advance(90000);h.leave();h.advance(1500);
 assert.equal(h.book.duration,8500);assert.equal(h.book.recorded.size,0)
});


// Delulu Grand Hotel | Angu's room. Paths are relative to the hotel index.html.
// Set a value to an audio URL once a recording is ready. Leave an empty string for a silent tape.
export const tracks={
  laundry:'', // 紅太陽
  brick:'',   // 空桌
  sea:'',     // 潮汐
  night:'',   // 晚安
  roof:'',    // 謝幕
  thanks:''  // 安谷的錄音，首次進房自動播放，之後可在卡帶機重播
};
export {hotelRules,installAlbum,createStudio,connectHotel};
export const styles="\n#folio:not(.quick-map) #guest-map nav{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));width:100%;gap:3px;box-sizing:border-box}\n#folio:not(.quick-map) #guest-map nav button{min-width:0;width:auto;padding-inline:2px;letter-spacing:normal;white-space:nowrap}\n#folio.quick-map .ang-tab,#folio .ang-ledger[hidden],#folio.ang-reading article>ol,#folio.ang-reading article>footer,#folio.ang-reading .certificate,#folio.ang-reading .floor-counts,#folio.ang-reading #bonus-tape{display:none!important}\n#folio #guest-map .ang-ledger{color:#412a1b;text-align:left;font:14px/1.6 \"Microsoft JhengHei\",sans-serif;letter-spacing:.035em;padding:7px 0 0}\n.ang-ledger .ang-row,.ang-ledger .ang-title,.ang-ledger .ang-copy,.ang-note,.ang-note div{box-sizing:border-box}\n.ang-title{display:flex;align-items:center;justify-content:space-between;font:700 17px/1.4 \"Microsoft JhengHei\",sans-serif;letter-spacing:.16em;padding:9px 5px;border-bottom:3px double #97754b}\n.ang-title b{font:italic bold 18px Georgia,serif;color:#70452d}\n.ang-ledger .ang-row{display:grid;grid-template-columns:clamp(44px,11vw,70px) 1fr max-content;gap:clamp(7px,1.4vw,16px);align-items:center;border-bottom:1px dashed #96693280;padding:10px 2px;background:transparent}\n.ang-row.done{color:#233f33;background:linear-gradient(90deg,#eac17b24,transparent)}\n.ang-medal{display:block;position:static;max-width:100%;width:100%;height:auto;aspect-ratio:1}\n.ang-copy{font-size:clamp(12px,2vw,14px);color:#684b34;line-height:1.55}\n.ang-copy strong{display:flex;align-items:center;gap:9px;margin:0 0 2px;color:#442b1f;font:700 clamp(15px,2.7vw,18px)/1.4 \"Microsoft JhengHei\",sans-serif;letter-spacing:.07em}\n.ang-copy small{font:600 11px/1.3 \"Microsoft JhengHei\";border:1px solid currentColor;border-radius:3px;padding:1px 4px;color:#805938}\n.ang-state{min-width:55px;text-align:right;color:#755636;display:grid;justify-items:end;font:600 14px/1.4 Georgia,\"Microsoft JhengHei\",serif}\n.ang-state b{color:inherit;font-size:14px}\n.ang-state time{font:11px/1.5 Georgia;letter-spacing:.04em}\n.ang-state progress{width:53px;height:5px;accent-color:#926537;margin-top:4px}\n.done .ang-state{color:#265342}\n.ang-foot{font:12px/1.6 \"Microsoft JhengHei\";color:#785831;text-align:center;padding:12px 0}\n.ang-note{position:fixed;top:max(16px,env(safe-area-inset-top));left:50%;width:max-content;max-width:94vw;z-index:2147483646;display:flex;gap:13px;align-items:center;padding:9px 27px 9px 12px;color:#ffe4a0;background:linear-gradient(112deg,#0b302c,#1c423b 54%,#142c26);border:1px solid #c99451;box-shadow:0 7px 22px #160c063b,inset 0 0 0 4px #13261e,inset 0 0 0 5px #cda5649c;pointer-events:none;opacity:0;transform:translate(-50%,-14px);transition:opacity .28s,transform .35s;font:14px/1.5 \"Microsoft JhengHei\",sans-serif}\n.ang-note.show{opacity:1;transform:translate(-50%,0)}\n.ang-note .ang-medal{width:54px}\n.ang-note small{display:block;font-size:11px;letter-spacing:.18em}\n.ang-note strong{color:#fff3d7;font-size:18px;letter-spacing:.1em}\n@media(max-height:520px){.ang-note{top:6px;padding:6px 16px 6px 10px}.ang-note .ang-medal{width:39px}.ang-note strong{font-size:15px}.ang-ledger .ang-row{grid-template-columns:42px 1fr max-content;padding:5px 0}}\n@media(prefers-reduced-motion:reduce){.ang-note{transition:none}}\n\r\n\n#folio.quick-map #guest-map nav button:nth-child(5){display:none!important}\n\n.ang-room,.ang-detail{position:fixed;inset:0;z-index:2147483600;color:#fae8bf;background:#311e17;font:16px/1.5 \"Microsoft JhengHei\",sans-serif;isolation:isolate;user-select:none}\n.ang-room [hidden],.ang-room[hidden],#game button.ang-door[hidden]{display:none!important}\n.ang-room *{box-sizing:border-box}\n.ang-stage,.ang-stage canvas{position:absolute!important;display:block;inset:0;width:100%!important;height:100%!important;touch-action:none}\n.ang-stage{cursor:grab}\n.ang-stage canvas:active{cursor:grabbing}\n.ang-stage:after{content:\"\";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 45% 48%,#ffc5700a 20%,#2a0f1233 80%,#13071588)}\n.ang-stage.demo{background:radial-gradient(ellipse at 35% 40%,#e8b371,#5a3021 60%,#291a14)}\n.ang-room button,#game button.ang-door{all:unset;display:inline-flex;box-sizing:border-box;align-items:center;justify-content:center;min-height:40px;color:#ffe9bc;background:#211812e6;border:1px solid #d5aa66a6;border-radius:4px;cursor:pointer;padding:7px 17px;font:600 14px/1.4 \"Microsoft JhengHei\";letter-spacing:.1em;touch-action:manipulation;pointer-events:auto}\n#game button.ang-door{position:absolute;left:50%;bottom:21%;transform:translateX(-50%);z-index:110}\n.ang-room button:hover,.ang-room button:focus-visible,#game button.ang-door:hover{background:#573b26;border-color:#ffe2a4;outline:1px solid #f4dca2}\n.ang-ledge,.ang-actions{display:flex;position:absolute;align-items:center;justify-content:space-between;gap:12px;z-index:4;top:0;left:0;width:100%;padding:18px max(18px,env(safe-area-inset-left));pointer-events:none}\n.ang-ledge span{font-size:17px;letter-spacing:.16em;font-weight:700;text-shadow:0 1px 7px #260f02}\n.ang-actions{top:auto;bottom:2%;justify-content:center}\n.ang-detail{display:grid;place-items:center;padding:12px;background:#190e09b8;backdrop-filter:blur(5px)}\n.ang-deck{width:min(700px,96vw);background:radial-gradient(circle at top left,#724936,#39251e);border:1px solid #c9965e;border-radius:12px;box-shadow:inset 0 0 0 4px #372014,0 28px 80px #180d0b99;padding:18px 22px 22px;max-height:95dvh;overflow:auto}\n.ang-deck .ang-ledge{position:relative;padding:0 0 15px;border-bottom:1px solid #f0cb873d;margin-bottom:16px}\n.ang-screen{color:#b69767;text-align:center;overflow:auto;padding:12px;background:#141914;border:9px solid #271813;border-radius:9px;box-shadow:inset 0 0 22px #0e0a07}\n.ang-screen img{display:block;max-width:100%;margin:auto}\n.ang-screen strong{font-size:26px;display:block;margin:10vh 0 0}\n.ang-screen p{margin:1em 0 10vh;color:#f0d7af}\n.ang-player{display:grid;grid-template-columns:1.23fr 1fr;gap:20px}\n.ang-tray,.ang-tape-list{display:flex;flex-direction:column;gap:5px;min-width:0}\n.ang-tray{border:1px solid #26150c;background:#281b16;padding:16px;border-radius:5px;text-align:center;justify-content:center}\n.ang-tray p{color:#edd9ae;margin:9px auto;font-size:14px}\n.ang-tray audio{display:block;width:100%;height:36px;min-width:0}\n.ang-tray small{color:#eac286}\n.ang-tape{background:var(--tape,#925239);border:7px solid #161410;box-shadow:inset 0 0 0 2px #efdfb657,0 4px 0 #130c07;aspect-ratio:1.68;display:flex;align-items:center;flex-direction:column;justify-content:center;gap:14px;border-radius:7px;padding:5px 8px 15px}\n.ang-tape strong{display:block;background:repeating-linear-gradient(#f4e5c7 0px,#f4e5c7 14px,#ba926a 15px);color:#372c20;width:90%;font:700 17px/2 \"Microsoft JhengHei\";letter-spacing:.12em;transform:rotate(-1deg)}\n.ang-reels{display:flex;align-items:center;justify-content:space-between;width:75%;background:#161510;padding:4px;border-radius:100px}\n.ang-reels i{display:block;width:22%;aspect-ratio:1;border-radius:50%;background:repeating-conic-gradient(#f4e1b6 0 14deg,#625440 14deg 60deg);border:4px solid #f4e1b6;box-shadow:inset 0 0 0 4px #2b231b80}\n.spin .ang-reels i{animation:angu-spin 2.6s linear infinite}\n@keyframes angu-spin{to{transform:rotate(360deg)}}\n.ang-tape-list button{display:grid;grid-template-columns:39px 1fr auto;gap:11px;padding:6px 10px;font-size:14px;border-color:#c989583b;color:#f2dcb8;letter-spacing:.06em}\n.ang-tape-list button[aria-pressed=true]{background:#e8c387;color:#332014}\n.ang-art{display:grid;place-items:center;height:37px;width:37px;border-radius:2px;font:italic 17px Georgia;color:#ffe3b3;background:var(--cover);position:relative;overflow:hidden}\n.ang-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n@media(max-height:490px){.ang-deck{padding:10px 16px 14px}.ang-deck .ang-ledge{padding-bottom:6px;margin-bottom:7px}.ang-tray{padding:5px 10px}.ang-tray p{margin:2px}.ang-tape{width:200px;max-width:100%;margin:auto;gap:6px}.ang-tape-list button{padding:2px 6px;min-height:33px}.ang-art{height:28px;width:28px}.ang-room .ang-ledge{padding-top:4px}.ang-actions{padding-bottom:5px}}\n@media(max-width:510px){.ang-player{grid-template-columns:1fr}.ang-tape{max-width:230px;width:100%;margin:auto}.ang-tape-list button{min-height:34px;padding:4px 8px}.ang-art{height:27px;width:27px}.ang-deck{padding:14px}.ang-room .ang-ledge span{font-size:14px}}\n@media(prefers-reduced-motion:reduce){.spin .ang-reels i{animation:none}}\n\r\n\n.ang-screen canvas{display:block;width:100%;height:auto}\n.ang-deck:has(.ang-screen:not([hidden])){width:min(1150px,96vw)}\n.ang-purr{position:absolute;bottom:17%;left:50%;transform:translateX(-50%);color:#fff2c4;background:#1c291df2;border:1px solid #c3a273;z-index:24;padding:10px 22px;border-radius:30px;font-size:16px;white-space:nowrap;letter-spacing:.08em;pointer-events:none}\n@media(max-width:530px){.ang-actions{gap:6px}.ang-actions button{font-size:13px;padding:7px 10px}}\n\n.ang-walk{display:none;position:absolute;left:max(14px,env(safe-area-inset-left));bottom:26%;z-index:4;gap:7px;flex-direction:column}\n.ang-walk button{font-size:19px;width:45px;height:45px;touch-action:none;user-select:none}\n@media(pointer:coarse){.ang-walk{display:flex}}\n\n.ang-note{left:auto;top:auto;bottom:max(18px,env(safe-area-inset-bottom));right:max(18px,env(safe-area-inset-right));transform:translateY(calc(100% + 30px));transition:opacity .26s ease-out,transform .4s cubic-bezier(.2,.8,.2,1);min-width:254px;min-height:82px;padding:10px 22px 10px 14px;gap:14px;border-radius:5px;box-shadow:0 6px 26px #0613118a,inset 0 0 0 3px #122a24,inset 0 0 0 4px #a980464c}\n.ang-note.show{transform:translateY(0)}\n.ang-note small{color:#e3c18b}\n.ang-note strong{color:#fcf3df}\n.ang-note .ang-medal{width:55px;flex:none}\n.touch .ang-note{bottom:calc(143px + env(safe-area-inset-bottom));right:max(9px,env(safe-area-inset-right))}\n@media(max-height:480px){.ang-note{min-height:52px;min-width:184px;gap:8px;padding:7px 15px 7px 9px}.ang-note .ang-medal{width:38px}.ang-note strong{font-size:14px}.ang-note small{font-size:10px}}\n@media(prefers-reduced-motion:reduce){.ang-note{transition:opacity .2s}}\n#folio .ang-copy strong{font-size:clamp(14px,2.4vw,17px)}\n#folio .ang-state time{display:block;font:11px/1.5 Georgia;margin:0}\n.ang-awards{border-top:1px dashed #86623e85;margin:10px 0 0;padding:9px 0;color:#493424;font:14px/1.5 \"Microsoft JhengHei\",sans-serif;text-align:left}\n.ang-summary{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}\n.ang-badges{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px;margin:6px 0}\n.ang-awards>small{display:block;font-size:12px;line-height:1.5;color:#705336}\n#ending .ang-awards button,.ang-awards button,#guest-map .ang-album-export,.ang-export button,.ang-export a{background:#1d4339;color:#fff0cf;letter-spacing:.035em;display:inline-flex;cursor:pointer;min-height:36px;align-items:center;justify-content:center;text-decoration:none;border:1px solid #8a633b;font:600 13px/1.4 \"Microsoft JhengHei\",sans-serif;padding:7px 12px;border-radius:3px}\n#ending .paper .ang-badges button,.ang-badges button{flex-direction:column;color:#55371d;min-width:0;padding:2px 1px;background:none;border:0;gap:4px;font-size:11px;line-height:1.35}\n#ending .paper .ang-badges button:hover,.ang-badges button:hover{background:#9e7d4320;filter:none}\n.ang-badges .ang-medal{width:clamp(34px,6.5vh,60px)}\n#folio #guest-map .ang-album-export{display:flex;margin:2px auto 7px}\n.ang-export[open]{display:grid;grid-template-rows:auto minmax(0,1fr) auto auto;gap:10px;width:min(96vw,640px);height:min(94dvh,940px);max-height:98vh;max-width:98vw;margin:auto;box-sizing:border-box;overflow:auto;border:1px solid #bd975b;background:#112b28;color:#f5e5be;box-shadow:0 20px 70px #0008;padding:13px 16px 10px;font:15px/1.4 \"Microsoft JhengHei\",sans-serif;pointer-events:auto}\n.ang-export::backdrop{background:#060e0ed6;backdrop-filter:blur(5px)}\n.ang-ctrl,.ang-sharebar{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}\n.ang-image{width:100%;height:100%;object-fit:contain;min-height:0}\n.ang-export a{background:#f4d291;color:#1b342a;border-color:#ffe8be}\n.ang-export a:not([href]){opacity:.52;pointer-events:none}\n.ang-export button[hidden],.ang-export label[hidden]{display:none!important}\n.ang-sharebar label{display:flex;align-items:center;gap:6px;font-size:13px;margin-right:auto}\n.ang-sharebar input{accent-color:#b28242;width:17px;height:17px}\n.ang-sharemsg{color:#f1ce86;font-size:13px}\n@media(max-height:480px){.ang-export[open]{padding:5px 10px;gap:4px;height:98dvh;width:min(96vw,660px);grid-template-rows:auto 1fr auto;grid-template-columns:1fr minmax(160px,34%)}.ang-image{grid-row:1/4;grid-column:1}.ang-ctrl,.ang-sharebar{flex-direction:column;align-items:stretch;justify-content:center;text-align:center}.ang-ctrl b{padding:7px}.ang-sharebar label{margin:0 auto}}\n\r\n\n.ang-badges{grid-template-columns:repeat(6,minmax(0,1fr))}#ending .paper .ang-badges button span{display:none}#ending .ang-awards .ang-medal{width:clamp(30px,5vh,45px)}\n\n.ang-click:not([hidden]){position:fixed;z-index:2147483644;pointer-events:none;top:24%;left:50%;transform:translateX(-50%);display:grid;gap:4px;justify-items:center;white-space:nowrap;font:16px/1.55 \"Microsoft JhengHei\";color:#fff0d0;background:linear-gradient(90deg,transparent,#0f1614dc 14%,#0f1614dc 86%,transparent);padding:9px 42px 13px;animation:angu-click 4.3s ease both}\n.ang-click b{font-size:22px;letter-spacing:.24em}.ang-click span{font-size:14px;letter-spacing:.1em}\n@keyframes angu-click{0%{opacity:0}6%,80%{opacity:1}100%{opacity:0}}\n@media(max-height:450px){.ang-click:not([hidden]){top:15%;padding:4px 28px;font-size:13px}.ang-click b{font-size:17px}.ang-click span{font-size:12px}}\n\n@media(max-width:900px){body:has(.ang-room:not([hidden])) .ang-note{bottom:calc(88px + env(safe-area-inset-bottom));right:max(12px,env(safe-area-inset-right))}}\n@media(max-width:670px){body:has(.ang-room:not([hidden])) .ang-purr{bottom:40%}}\n#folio.ang-reading article>:is(.floor-counts,.certificate){display:none!important}\n.ang-export,.ang-room{font-family:\"Microsoft JhengHei\",sans-serif}\n";
function hotelRules(storage,announce,localKey='delulu.angu.achievements.1'){
  const tapes=['laundry','brick','sea','night','roof'];
  const cards=[
    ['tv','銅','電視兒童','看著交誼廳的電視，連續看完一輪節目。'],
    ['parade','銀','母雞帶小雞','讓四名不同員工追著你。換樓後 12 秒內接上追逐也算。'],
    ['sideB','銀','翻到 B 面','找齊羅赫留下的五卷卡帶。'],
    ['hotel','金','一處都沒放過','記錄全館 32 處異相。'],
    ['pit','銅','我先下去了','在 216 號房失足墜落。'],
    ['nap','銅','再睡五分鐘','在 207 號房的床上睡一覺。'],
    ['safe','金','哈瓦那的金印','解開辦公室的謎，打開保險櫃取得金印。'],
    ['film','銀','最佳攝影','用 V8 拍滿六張留影。'],
    ['dream','銀','兩場水煙夢','在交誼廳和辦公室各完成一次水煙夢境。'],
    ['clean','金','毫髮無螫','沒有被螫過就取得第 30 枚印章。'],
    ['cat','銅','艾倫波的認可','摸摸安谷房間裡的黑貓。'],
    ['room','金','散場以後','走進螢幕後，找到安谷的房間。']
  ];
  let earned=Object.create(null), saved=true;
  try{
    const data=JSON.parse(storage.getItem(localKey)||'{}');
    for (const [key] of cards) if(Number.isFinite(data?.[key]) && data[key]>0) earned[key]=data[key];
  }catch{saved=false}
  let previous=null, elapsed=0, best=0, tvBest=0, taken=0, stamps=0;
  function win(key){
    if(earned[key]) return;
    earned[key]=Date.now();
    try{storage.setItem(localKey,JSON.stringify(earned));saved=true}catch{saved=false}
    announce(cards.find(c=>c[0]===key));
  }
  function reset(){previous=null;elapsed=0}
  function tv(now,video,aimed){
    if(!aimed || !video || !Number.isFinite(video.duration) || video.duration<=0 ||
       video.paused || video.ended || video.readyState<2 || !Number.isFinite(video.currentTime)) {
      reset();return;
    }
    const time=video.currentTime, length=video.duration;
    if(previous && previous.video===video && previous.length===length){
      const wall=(now-previous.now)/1000;
      let d=time-previous.time;
      const wrapped=d<0 && previous.time>length*.8 && time<length*.2;
      if(wrapped) d+=length;
      if(wall<0 || wall>1 || d<0 || d>wall*Math.max(1,video.playbackRate||1)+.35 || (video.seeking&&!wrapped)){
        elapsed=0;
      }else{
        elapsed+=d;
        tvBest=Math.max(tvBest,Math.min(100,Math.floor(100*elapsed/length)));
        if(elapsed+1e-5>=length) win('tv');
      }
    }else elapsed=0;
    previous={time,length,video,now};
  }
  let photos=0,smoke=0;
  function special(book,falling=false,pictures=0){
    if(falling||book.recorded?.has?.('pit')) win('pit');
    if(book.gold) win('safe');
    if(book.tapes?.awake) win('nap');
    photos=Math.max(photos,pictures);if(photos>=6)win('film');
    smoke=Number(!!(book.smokeDream&1))+Number(!!(book.smokeDream&2));if(smoke===2)win('dream');
    if(book.recorded.size>=30&&book.finishStings===0)win('clean');
  }
  function gateWatcher(tapesSource,latch){
    let complete=tapes.every(id=>tapesSource.has(id));
    function check(){const next=tapes.every(id=>tapesSource.has(id));if(next&&!complete){complete=true;latch()}else complete=next}
    return check
  }
  function survey(book,collection){
    taken=tapes.filter(id=>collection.has(id)).length;
    stamps=book.recorded.size;
    if(taken===5) win('sideB');
    if(stamps>=32) win('hotel');
  }
  // Staff stay on their own floor. Remember the group at departure without changing AI.
  let train=null;
  function endChase(){train=null}
  function chase(watch,level,transit=false){
    const now=Number.isFinite(watch.time)?watch.time:0;
    if(watch.over||watch.sheltered&&!transit||!level){endChase();return}
    if(!train||train.slots!==watch.slots||now<train.time){
      train={level,slots:watch.slots,time:now,last:-Infinity,active:new Set(),departed:new Map(),waiting:false,transfer:0};
    }
    const t=train,delta=Math.max(0,now-t.time);
    t.time=now;
    if(transit){
      t.transfer+=delta;
      if(t.transfer>35){endChase();return}
      if(now-t.last<=2+delta)t.last+=delta;
      return
    }
    t.transfer=0;
    if(level!==t.level){
      if(t.active.size&&now-t.last<=2){
        t.departed.set(t.level,new Set(t.active));t.waiting=true;t.last=now;
      }else if(!t.waiting){t.departed.clear()}
      t.level=level;t.active.clear();t.departed.delete(level);
    }
    if(now-t.last>(t.waiting?12:2)){t.departed.clear();t.active.clear();t.waiting=false}
    const live=new Set(watch.slots.filter(s=>s.level===level&&s.following&&!s.frozen&&!s.flee&&s!==watch.pinned).map(s=>s.id));
    if(!live.size)return;
    t.waiting=false;t.last=now;t.active=live;
    const group=new Set(live);
    for(const branch of t.departed.values())for(const id of branch)group.add(id);
    best=Math.max(best,group.size);
    if(group.size>=4)win('parade');
  }


  return {endChase,gateWatcher,cards,earned,tv,chase,survey,special,reset,pet(){if(earned.room)win("cat")},resetPreview(){for(const key in earned)delete earned[key];reset();best=tvBest=photos=smoke=0},
    get count(){return taken},
    canEnter(collection){return tapes.every(id=>collection.has(id))},
    atDoor(level,room,pos){return level===3&&room==='screening'&&pos.z>26.4&&Math.abs(pos.x)<1.1},
    visit(collection){if(!this.canEnter(collection))return false;win('room');return true},
    get saved(){return saved},
    get progress(){return {tv:[tvBest,100],parade:[best,4],sideB:[taken,5],hotel:[stamps,32],pit:[0,1],nap:[0,1],safe:[0,1],film:[photos,6],dream:[smoke,2],clean:[0,1],cat:[0,1],room:[0,1]}}
  }
}


function createShare(ui,medal,preview){
 const {rules,make,text,button,$}=ui;
 const doc=document;
 let book=null,painted='',file=null,href='',lastFocus=null,version=0;
 const target=preview?$('#checkout-demo'):$('#ending .paper .registration');
 const strip=doc.createElement('section');strip.className='ang-awards';strip.setAttribute('aria-label','房客成就');
 if(target)target.before(strip);
 const row=make('div','ang-summary',strip);
 const tally=text(row,'b','房客成就');
 const mini=make('div','ang-badges',strip);
 const viewButton=button(row,'查看成就圖',()=>open());viewButton.className='ang-show';
 const hint=text(strip,'small','成就圖可自由分享。登記抽獎請用原本的住宿圖卡。');
 const overlay=make('dialog','ang-export',doc.body);
 const header=make('div','ang-ctrl',overlay);text(header,'b','成就紀念圖');
 const x=button(header,'關閉　×',()=>overlay.close());
 const art=make('img','ang-image',overlay);art.alt='Delulu 大飯店成就紀念圖';
 const bar=make('div','ang-sharebar',overlay);
 const opt=make('label','',bar);const check=make('input','',opt);check.type='checkbox';opt.append(' 顯示住客簽名');
 const download=text(bar,'a','下載成就 PNG');download.download='Delulu-Achievements.png';
 const share=button(bar,'分享圖片',async()=>{
   if(!file)return;
   try{await navigator.share({files:[file],title:'Delulu 大飯店　房客成就'})}
   catch(e){if(e.name!=='AbortError')msg.textContent='這個瀏覽器無法分享圖片，請先下載 PNG。'}
 });share.hidden=true;
 const msg=make('div','ang-sharemsg',overlay);msg.setAttribute('role','status');
 function count(){return Object.keys(rules.earned).length}
 function refresh(){
   const stamp=JSON.stringify(rules.earned);if(painted===stamp)return;
   painted=stamp;tally.textContent='房客成就　'+count()+' / '+rules.cards.length;mini.replaceChildren();
   for(const [id,tier,title] of rules.cards){
     const won=!!rules.earned[id],name=!won&&['room','cat'].includes(id)?'隱藏':title;
     const b=button(mini,'',()=>open());b.setAttribute('aria-label',name+'，'+(won?'已解鎖':'未解鎖'));
     b.title=name;b.append(medal(id,tier,!won));text(b,'span',name)
   }
 }
 function open(){
   lastFocus=doc.activeElement;check.checked=false;opt.hidden=!book?.guest;
   overlay.showModal();draw();x.focus({preventScroll:true})
 }
 function clear(){
   version++;file=null;share.hidden=true;download.removeAttribute('href');
   if(href)URL.revokeObjectURL(href);href='';art.removeAttribute('src');msg.textContent='';
 }
 function draw(){
   clear();const gen=version;
   const c=doc.createElement('canvas');c.width=1080;c.height=1350;
   const ctx=c.getContext('2d');
   const gold='#e7c487',cream='#fff0ce',ink='#173b34';
   function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h)}
   function stroke(x,y,w,h,color,width=2){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.strokeRect(x,y,w,h)}
   function type(str,x,y,size,color,align='left',style='600',font='"Microsoft JhengHei","Noto Sans TC",sans-serif',max=900){
     ctx.fillStyle=color;ctx.textAlign=align;ctx.font=style+' '+size+'px '+font;ctx.fillText(str,x,y,max)
   }
   function diamond(x,y,r){ctx.save();ctx.translate(x,y);ctx.rotate(Math.PI/4);rect(-r,-r,2*r,2*r,gold);ctx.restore()}
   const grad=ctx.createLinearGradient(0,0,880,1340);grad.addColorStop(0,'#123b36');grad.addColorStop(.45,'#254c3a');grad.addColorStop(1,'#0b2625');
   rect(0,0,1080,1350,grad);
   ctx.strokeStyle='#cba86f16';ctx.lineWidth=1.4;
   for(let j=-1;j<19;j++)for(let i=-1;i<14;i++){
     ctx.beginPath();for(let k=0;k<=6;k++){const a=k*Math.PI/3;ctx.lineTo(87*i+58*Math.cos(a),100.46*j+50.23*(i%2)+58*Math.sin(a))}ctx.stroke()
   }
   stroke(28,28,1024,1294,gold,3);stroke(40,40,1000,1270,'#bea471',1.4);
   for(const x of [40,1040])for(const y of [40,1310])diamond(x,y,10);
   type('D E L U L U    G R A N D    H O T E L',540,113,31,gold,'center','normal','Georgia,serif');
   type('房  客  紀  念  章',540,216,73,cream,'center');
   rect(100,269,273,2,gold);rect(707,269,273,2,gold);diamond(387,270,5);diamond(693,270,5);
   type('已解鎖　'+count()+' / '+rules.cards.length,540,282,34,gold,'center');
   const paper=ctx.createLinearGradient(82,0,994,0);paper.addColorStop(0,'#e6cea5');paper.addColorStop(.42,'#fff1d1');paper.addColorStop(1,'#eedab5');
   rect(78,343,924,790,paper);stroke(87,352,906,772,'#996e40',2);
   rules.cards.forEach(([id,tier,name,desc],i)=>{
     const y=375+Math.floor(i/2)*121,x=110+(i%2)*445,done=!!rules.earned[id],hidden=!done&&['room','cat'].includes(id);
     if(i>=2){ctx.save();ctx.setLineDash([5,7]);ctx.strokeStyle='#92714b77';ctx.beginPath();ctx.moveTo(x,y-1);ctx.lineTo(x+407,y-1);ctx.stroke();ctx.restore()}
     ctx.drawImage(medal(id,tier,!done),x,y+11,96,96);
     type(hidden?'？？？':name,x+114,y+52,33,done?ink:'#715e47','left','bold',undefined,288);
     type(done?tier+'成就　·　已獲得':hidden?'隱藏成就':'未解鎖',x+115,y+90,23,done?'#89421f':'#80684c');
   });
   const signature=check.checked&&book?.guest?String(book.guest):'Delulu 大飯店';
   type(signature,540,1222,41,cream,'center','600',undefined,824);
   type('✦    1 9 2 8    ✦',540,1271,23,gold,'center','normal','Georgia,serif');
   c.toBlob(blob=>{
     if(version!==gen||!overlay.open)return;
     if(!blob){msg.textContent='產生成就圖失敗，請重試。';return}
     href=URL.createObjectURL(blob);art.src=href;download.href=href;
     if(typeof File==='function'&&navigator.canShare){file=new File([blob],download.download,{type:'image/png'});share.hidden=!navigator.canShare({files:[file]})}
   },'image/png')
 }
 overlay.addEventListener('close',()=>{clear();lastFocus?.focus({preventScroll:true})});
 overlay.addEventListener('click',e=>{if(e.target===overlay&&e.offsetX<0)overlay.close()});
 window.addEventListener('keydown',e=>{if(overlay.open){e.stopImmediatePropagation();if(e.code==='Escape'){e.preventDefault();overlay.close()}}},true);
 check.onchange=draw;
 if(target&&!preview)new MutationObserver(()=>{if(book)rules.survey(book,book.tapes);refresh()}).observe(target,{subtree:true,childList:true,characterData:true});
 refresh();return {open,refresh,bind(value){book=value;refresh()}}
}

function installAlbum(showcase,css){
 const doc=document, style=doc.createElement('style');style.textContent=css;doc.head.append(style);
 const $=s=>doc.querySelector(s);
 const make=(tag,cls,root)=>{const e=doc.createElement(tag);e.className=cls;root.append(e);return e};
 const text=(parent,tag,value)=>{const e=make(tag,'',parent);e.textContent=value;return e};
 const button=(parent,title,action)=>{const e=text(parent,'button',title);e.type='button';e.onclick=action;return e};
 function medal(id,tier,locked){
   const c=doc.createElement('canvas');c.width=c.height=168;c.className='ang-medal';c.setAttribute('aria-hidden','true');
   const ctx=c.getContext('2d');ctx.scale(2,2);ctx.translate(42,42);
   const [lo,mid,hi,ink]=locked?['#b9a784','#e0d3b5','#f7edcf','#948265']:({
     '金':['#996320','#ebbd5c','#fff4bc','#855016'],'銀':['#55706d','#b5c9bc','#ffffe8','#385552'],'銅':['#97512d','#d38a56','#ffdb9b','#69351e']})[tier];
   const grad=ctx.createLinearGradient(-20,-33,20,33);[lo,hi,mid,hi,mid,lo].forEach((x,i)=>grad.addColorStop(i/5,x));
   ctx.lineJoin=ctx.lineCap='round';ctx.lineWidth=1.8;ctx.strokeStyle=ink;ctx.fillStyle=ink;
   const line=(...pts)=>{ctx.beginPath();for(let n=0;n<pts.length;n+=2)ctx.lineTo(pts[n],pts[n+1]);ctx.stroke()};
   const circle=(x,y,r,fill)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill()}else ctx.stroke()};
   const box=(x,y,w,h,r=1)=>{ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.stroke()};
   circle(0,1,39,lo);circle(0,-1,39,grad);circle(0,-1,38);circle(0,-1,34);circle(0,-1,31,locked?'#eadcbe':hi);
   ctx.lineWidth=1.2;circle(0,-1,31);
   for(let j=0;j<40;j++){ctx.rotate(Math.PI/20);circle(0,35.5,.75,ink)}
   ctx.lineWidth=2.3;
   if(id==='tv'){
     box(-20,-12,40,26,4);box(-16,-8,24,18,4);line(-10,-21,-1,-12,9,-21);
     circle(14,-5,2,ink);line(13,3,15,3);line(13,7,15,7);line(-12,14,-15,18);line(12,14,15,18);line(-11,2,-7,-2,-3,2,2,-3);
   }else if(id==='parade'){
     ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-16,-7);ctx.bezierCurveTo(-18,-17,-4,-18,-3,-9);ctx.lineTo(-1,-5);ctx.lineTo(13,-10);ctx.bezierCurveTo(13,9,-12,10,-15,0);ctx.closePath();ctx.stroke();
     line(-16,-8,-21,-5,-16,-4);line(-12,-15,-11,-20,-8,-16,-5,-19,-6,-14);circle(-12,-9,1.2,ink);line(-8,-2,-4,1,4,-3);
     for(let i=-15;i<=15;i+=10){circle(i,13,3.6,ink);circle(i-2,9,2.35,ink);line(i-4,10,i-5,10)}
   }else if(id==='sideB'){
     box(-21,-14,42,27,3);box(-17,-10,34,14,3);circle(-10,-3,4);circle(10,-3,4);line(-4,-3,4,-3);line(-13,12,-10,7,10,7,13,12);
   }else if(id==='hotel'){
     line(-21,15,21,15);box(-13,-16,26,31);box(-19,-5,6,20);box(13,-5,6,20);box(-4,5,8,10);
     for(let x=-7;x<10;x+=7){line(x,-10,x,-8);line(x,-3,x,-1)}line(-8,-20,8,-20);
   }else if(id==='pit'){
     line(-22,-15,-8,-15);line(8,-15,22,-15);circle(-2,-7,3);line(-2,-3,2,7,-5,13);line(2,7,10,11);line(-12,-6,-1,1,10,-7);line(13,-2,13,4);line(-15,1,-15,8);
   }else if(id==='safe'){
     box(-18,-17,36,34,3);box(-14,-13,28,26,1);circle(-2,0,8);circle(-2,0,2);line(-2,-7,-2,-2);line(-8,4,-4,1);line(4,4,0,1);line(10,-3,10,3);
   }else if(id==='cat'){
     ctx.beginPath();ctx.moveTo(-17,-16);ctx.lineTo(-6,-9);ctx.lineTo(5,-9);ctx.lineTo(17,-16);ctx.lineTo(16,6);ctx.quadraticCurveTo(1,21,-16,6);ctx.closePath();ctx.stroke();circle(-7,0,2,ink);circle(7,0,2,ink);line(-2,5,0,7,2,5);line(-10,5,-21,3);line(10,5,21,3);
   }else if(id==='film'){
     box(-18,-9,24,20,3);line(6,-3,18,-10,18,11,6,4);line(-12,-14,2,-14);circle(-7,1,4);
   }else if(id==='nap'){
     line(-20,-2,-20,14);line(-20,9,19,9,19,14);box(-14,-1,9,5);box(-4,-3,22,7);line(-6,-16,2,-16,-6,-8,2,-8);line(9,-20,15,-20,9,-14,15,-14);
   }else if(id==='dream'){
     for(const x of [-9,0,9]){ctx.beginPath();ctx.moveTo(x,8);ctx.bezierCurveTo(x-12,-3,x+12,-6,x,-17);ctx.stroke()}line(-14,13,14,13);line(-6,17,6,17);
   }else if(id==='clean'){
     line(0,-19,16,-13,14,6,0,19,-14,6,-16,-13,0,-19);line(-7,-1,-2,5,8,-7);
   }else{
     ctx.rotate(.64);circle(0,-11,10);circle(0,-13,3);line(-2,-1,-2,20,8,20,8,15,3,15,3,12,9,12,9,8,2,8,2,-1);
   }
   return c;
 }
 const pop=make('div','ang-note',doc.body);pop.setAttribute('role','status');pop.setAttribute('aria-live','polite');
 const sound=make('div','ang-click',doc.body);sound.setAttribute('role','status');sound.hidden=true;
 let fade;
 function unlock(latch){
   clearTimeout(fade);
   latch();sound.replaceChildren();text(sound,'b','喀噠。');text(sound,'span','（某處傳來開鎖的聲音）');
   sound.hidden=false;fade=setTimeout(()=>{sound.hidden=true},4300)
 }
 const stack=[];let timer;
 function notify(card){
   if(card){share?.refresh();stack.push(card);}
   if(timer||!stack.length||doc.hidden)return;
   const [id,rank,name]=stack.shift();
   pop.replaceChildren(medal(id,rank,false));const box=make('div','',pop);
   text(box,'small',rank+'成就　／　已獲得');text(box,'strong',name);
   pop.classList.add('show');
   timer=setTimeout(()=>{pop.classList.remove('show');timer=setTimeout(()=>{timer=null;notify()},320)},3450);
 }
 let share;let store;try{store=showcase?new Map():localStorage}catch{}
 if(showcase)store={getItem:()=>null,setItem(){}};
 const rules=hotelRules(store,notify);
 const folio=$('#folio'), nav=$('#guest-map nav');
 const tab=button(nav,'成就',open);tab.className='ang-tab';tab.setAttribute('aria-pressed','false');
 const panel=make('section','ang-ledger',nav.parentElement);panel.hidden=true;panel.setAttribute('aria-label','住宿成就');
 function draw(){
   panel.replaceChildren();
   const count=Object.keys(rules.earned).length;
   const heading=make('div','ang-title',panel);text(heading,'span','房客紀念章');text(heading,'b',count+' / '+rules.cards.length);
   for(const [key,tier,name,condition] of rules.cards){
     const done=rules.earned[key],secret=!done&&['room','cat'].includes(key),row=make('div','ang-row'+(done?' done':''),panel);
     row.append(medal(key,tier,!done));
     const mid=make('div','ang-copy',row);
     const nameBox=text(mid,'strong',secret?'？？？':name);text(nameBox,'small',tier);
     text(mid,'div',secret?(key==='room'?'有些門，要等散場後才看得見。':'有誰在等你伸出手。'):condition);
     const [n,max]=rules.progress[key];
     const end=make('div','ang-state',row);
     if(done){text(end,'b','已獲得');text(end,'time',new Date(done).toLocaleDateString('zh-TW'))}
     else if(secret||max===1)text(end,'small',secret?'隱藏':'未獲得');
     else{
       text(end,'b',key==='tv'?n+'%':Math.min(n,max)+' / '+max);
       const bar=make('progress','',end);bar.max=max;bar.value=n;bar.setAttribute('aria-label',name);
     }
   }
   button(panel,'查看與下載成就圖',()=>share.open()).className='ang-album-export';share.refresh();
   text(panel,'div',rules.saved?'電視與追逐顯示本次入住的最佳進度。':'無法儲存成就，關閉分頁後可能遺失。').className='ang-foot';
 }
 function open(){
   if(folio.classList.contains('quick-map'))return;
   nav.querySelector('button').click();
   nav.querySelector('button').setAttribute('aria-pressed','false');
   tab.setAttribute('aria-pressed','true');folio.classList.add('ang-reading');panel.hidden=false;draw();
 }
 function close(){
   panel.hidden=true;folio.classList.remove('ang-reading');tab.setAttribute('aria-pressed','false');
 }
 nav.addEventListener('click',e=>{if(e.target.closest('button')!==tab)close()},true);
 new MutationObserver(()=>{if(!panel.hidden&&(folio.hidden||folio.classList.contains('quick-map')))close()}).observe(folio,{attributes:true,attributeFilter:['hidden','class']});
 doc.addEventListener('visibilitychange',()=>{rules.reset();if(!doc.hidden)notify()});
 window.addEventListener('blur',rules.reset);
 share=createShare({rules,make,text,button,$},medal,showcase);
 return {unlock,share,rules,open,draw,button,make,text,$,close,resetDemo(){if(!showcase)return;clearTimeout(fade);sound.hidden=true;clearTimeout(timer);timer=null;pop.classList.remove('show');stack.length=0;rules.resetPreview()}};
}



function displayDesk(ctx,pic,w,h,config){
 ctx.drawImage(pic,0,0,w,h);
 if(!config.stock)return;
 ctx.save();ctx.scale(w/1672,h/941);
 const titles=['貓大人，請上班','相馬大輔','南街殷賑：1930偽人','哈瓦那','梅花江湖易數算命師——狛胡','絲絨囚籠EX','學諾依的小工具工坊','席多瑪EX','凱文・許','牧神的地窖'];
 ctx.fillStyle='#171918';ctx.fillRect(0,433,1672,93);ctx.fillRect(0,873,1672,68);
 ctx.textAlign='left';ctx.font='bold 19px "Microsoft JhengHei",sans-serif';ctx.fillStyle='#f0f0ed';
 titles.forEach((t,i)=>ctx.fillText(t,69+(i%5)*318,i<5?473:906,289));
 ctx.restore()
}

function createStudio(ui,config,engine){
 const {make,text,button,$}=ui;
 const room=make('section','ang-room',document.body);room.hidden=true;room.setAttribute('aria-label','安谷的房間');
 const stage=make('div','ang-stage',room);
 const ledge=make('header','ang-ledge',room);
 text(ledge,'span','安谷的房間');
 const exit=button(ledge,'返回放映廳　×',()=>done());
 const actions=make('div','ang-actions',room);
 const desk=button(actions,'看電腦',()=>show('pc'));
 const deck=button(actions,'卡帶機',()=>show('tape'));
 const cat=button(actions,'摸摸艾倫波',()=>show('cat'));
 const bubble=make('div','ang-purr',room);bubble.hidden=true;bubble.setAttribute('role','status');let purr;
 const arrows=make('div','ang-walk',room);
 for(const [label,code,name] of [['↑','KeyW','往前走'],['↓','KeyS','往後走']]){
   const b=button(arrows,label,()=>{});b.setAttribute('aria-label',name);
   b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);view?.move(code,true)};
   b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>view?.move(code,false);
 }
 const modal=make('div','ang-detail',room);modal.hidden=true;modal.setAttribute('role','dialog');
 const card=make('section','ang-deck',modal), bar=make('div','ang-ledge',card), title=text(bar,'span','');
 const back=button(bar,'收起　×',hide);
 const pc=make('div','ang-screen',card);
 if(config.pc){
   const art=make('canvas','',pc);art.width=1672;art.height=941;art.setAttribute('aria-label','安谷的鴨答作品頁');
   const image=new Image();image.onload=()=>displayDesk(art.getContext('2d'),image,art.width,art.height,config);image.src=config.pc
 }
 else{text(pc,'strong','鴨答');text(pc,'p','安谷　／　Delulu 大飯店')}
 const player=make('div','ang-player',card);
 const tray=make('div','ang-tray',player);
 const tape=make('div','ang-tape',tray);
 const label=text(tape,'strong','');const reels=make('div','ang-reels',tape);
 text(reels,'i','');text(reels,'i','');
 const note=text(tray,'p','');
 const panel=make('div','ang-tape-list',player);
 const names=['紅太陽','空桌','潮汐','晚安','謝幕'],ids=['laundry','brick','sea','night','roof'];
 const tracks=ids.map((id,i)=>({id,name:names[i],src:config.audio[id]||'',line:config.lines[i]}));
 if(config.audio.thanks) tracks.push({id:'thanks',name:'給找到這裡的你',line:'安谷留給住客的話。',src:config.audio.thanks});
 const audio=make('audio','',tray);audio.controls=true;audio.preload='none';audio.volume=.65;
 const status=text(tray,'small','');status.setAttribute('role','status');
 const btns=tracks.map((t,i)=>{
   const b=button(panel,'',()=>select(i,true));
   const art=make('span','ang-art',b);art.style.setProperty('--cover', ['#b24e36','#995533','#457784','#4a556e','#6a794e','#995166'][i]);
   art.textContent=t.id==='thanks'?'✧':String(i+1).padStart(2,'0');
   if(engine&&!config.demo&&i<5){const img=make('img','',art);img.src='./assets/tapes/'+t.id+'.jpg';img.alt='';img.onerror=()=>img.remove()}
   text(b,'span',t.name);text(b,'small',t.src?'▶':'—');return b
 });
 let index=0,epoch=0,done=null,view=null,resumeAudio=false,autoTried=false;
 function select(i,start=false){
   const t=tracks[i],token=++epoch;
   index=i;audio.pause();audio.removeAttribute('src');audio.load();
   btns.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
   label.textContent=t.name;note.textContent=t.line;status.textContent='';audio.hidden=!t.src;
   tape.style.setProperty('--tape', ['#ad4d33','#975331','#3a6c76','#424865','#576742','#86405a'][i]);
   if(!t.src){status.textContent='這卷卡帶還沒錄音。';return}
   audio.src=t.src;
   if(start)audio.play().catch(()=>{if(token===epoch) status.textContent='請按播放鍵試聽。'})
 }
 audio.onplaying=()=>{status.textContent='';tape.classList.add('spin')};
 audio.onpause=audio.onended=()=>tape.classList.remove('spin');
 audio.onerror=()=>{if(audio.hasAttribute('src'))status.textContent='讀不到這卷卡帶，請換一卷試試。'};
 function show(key){
   clearTimeout(purr);bubble.hidden=true;
   if(key==='cat'){view?.pet();ui.rules.pet();bubble.hidden=false;bubble.textContent='艾倫波　「呼嚕……」';purr=setTimeout(()=>bubble.hidden=true,2450);return}
   view?.release();modal.hidden=false;pc.hidden=key!=='pc';player.hidden=key==='pc';
   title.textContent=key==='pc'?'桌上的電腦':'羅赫的卡帶';
   arrows.hidden=true;actions.hidden=true;ledge.hidden=true;back.focus({preventScroll:true});
 }
 function hide(){modal.hidden=true;arrows.hidden=false;actions.hidden=false;ledge.hidden=false;exit.focus({preventScroll:true})}
 modal.addEventListener('click',e=>{if(e.target===modal)hide()});
 function keys(e){
   if(room.hidden)return;
   if(e.target===audio&&e.code!=='Escape'&&!['KeyE','KeyJ','KeyM','KeyP','KeyR','KeyV'].includes(e.code))return;
   e.stopImmediatePropagation();
   if(e.code==='Tab'||e.code==='Enter'||e.code==='Space'&&e.target.tagName==='BUTTON')return;
   e.preventDefault();if(e.type==='keyup'){view?.move(e.code,false);return}
   if(e.repeat)return;
   if(e.code==='Escape'){modal.hidden?done():hide();return}
   if(!modal.hidden)return;
   if(e.code==='KeyC')show('cat');else if(e.code==='KeyE')show('tape');else if(e.code==='KeyF')show('pc');else view?.move(e.code,true);
 }
 window.addEventListener('keydown',keys,true);window.addEventListener('keyup',keys,true);
 const blur=()=>view?.release();window.addEventListener('blur',blur);
 const vis=()=>{
   if(room.hidden)return;
   if(document.hidden){resumeAudio=!audio.paused;audio.pause();view?.release()}
   else if(resumeAudio){resumeAudio=false;audio.play().catch(()=>{})}
 };document.addEventListener('visibilitychange',vis);
 let opened=false;
 return {
   destroy(){this.close();room.remove();window.removeEventListener('blur',blur);document.removeEventListener('visibilitychange',vis);window.removeEventListener('keydown',keys,true);window.removeEventListener('keyup',keys,true)}, open(exitFn){
     done=exitFn;room.hidden=false;opened=true;
     if(engine){view=studioView(stage,engine,config,show)}
     else{stage.classList.add('demo');stage.onclick=()=>show('tape')}
     $('#game').inert=true;
     hide();
     if(config.audio.thanks&&!autoTried){autoTried=true;select(5,true);show('tape')}
     else select(index);
   },
   draw(time){view?.render(time)},
   close(){
     if(!opened)return;opened=false;clearTimeout(purr);bubble.hidden=true;epoch++;audio.pause();audio.removeAttribute('src');audio.load();room.hidden=true;resumeAudio=false;
     view?.dispose();view=null;$('#game').inert=false;
   }
 }
}


function studioView(stage,T,config,show){
 const {Scene,Camera,Box,Plane,Mesh,Material,Texture,Space,renderer,Ray}=T;
 const scene=new Scene(),cam=new Camera(61,1,.025,22),canvas=renderer.domElement;
 const old=canvas.parentNode,next=canvas.nextSibling,prev=renderer.autoClear;
 let alive=true;
 if(T.Hemi){
   scene.add(new T.Hemi(0xfff4d9,0xdcc0a0,1.85));
   const sunshine=new T.Sun(0xffedcb,1.8);sunshine.position.set(-3,4,2);scene.add(sunshine)
 }
 const geometry=new Box(1,1,1),flat=new Plane(1,1),materials=new Map(),textures=[],interact=[];
 const mat=val=>{
    if(materials.has(val))return materials.get(val);
    const ctor=T.Standard&&typeof val==='string'?T.Standard:Material;const m=new ctor({...(typeof val==='string'?{color:val}:{map:val}),toneMapped:false,side:2});
    materials.set(val,m);return m
 };
 function paint(w,h,draw){
   let c=document.createElement('canvas');c.width=w;c.height=h;
   const map=new Texture(c);map.colorSpace=Space;textures.push(map);draw(c.getContext('2d'),w,h,map);return map
 }
 function object(geo,x,y,z,w,h,d,value){
    const m=new Mesh(geo,Array.isArray(value)?value.map(mat):mat(value));m.scale.set(w,h,d);m.position.set(x,y,z);scene.add(m);return m
 }
 const box=(x,y,z,w,h,d,col)=>object(geometry,x,y,z,w,h,d,col);
 const sheet=(x,y,z,w,h,col)=>object(flat,x,y,z,w,h,1,col);
 const wood=['#72452d','#553324','#bc8759','#49291f','#976043','#865237'];
 const shade=['#615243','#46382f','#a68b65','#2b2520','#473a33','#4a3727'];
 const light=['#b99764','#dfad66','#fff0b9','#d79853','#ffd78d','#f8d594'];
 const walnut=['#472b24','#37221e','#89583b','#2f1917','#5f372a','#532f23'];
 function lacquer(x,y,z,w,h,d){return box(x,y,z,w,h,d,wood)}
 function glow(ctx,x,y,r,from,to){
   const g=ctx.createRadialGradient(x,y,1,x,y,r);g.addColorStop(0,from);g.addColorStop(1,to);
   ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2)
 }
 const floor=paint(1024,1024,(c,w,h)=>{
   c.fillStyle='#80543c';c.fillRect(0,0,w,h);
   for(let r=0;r<24;r++){
     const y=r*h/24;c.fillStyle=['#9b6945','#986142','#ab7349','#8f5a39','#a06949'][r%5];c.fillRect(0,y,w,h/24-1);
     c.fillStyle='#633f30';for(let j=0;j<6;j++)c.fillRect((r%3)*78+j*260,y,2,h/24);
     for(let j=0;j<60;j++){c.fillStyle='rgba(62,30,20,.08)';c.fillRect(Math.random()*w,y+Math.random()*42,30+Math.random()*120,1)}
   }
   glow(c,338,165,270,'#ffca734a','#ffcd8900');
   c.fillStyle='#d9c599';c.fillRect(238,286,560,490);
   for(let d of [5,14,38,45,69,74]){c.lineWidth=3;c.strokeStyle=d%2?'#d19c62':'#58613e';c.strokeRect(238+d,286+d,560-d*2,490-d*2)}
   for(let x=326;x<740;x+=52)for(let y=381;y<710;y+=52){
     c.save();c.translate(x,y);c.rotate(Math.PI/4);c.fillStyle='#a4a277';c.fillRect(-11,-11,22,22);c.fillStyle='#696437';c.fillRect(-7,-7,14,14);c.restore()
   }
   glow(c,480,360,680,'#42221200','#201319b5');
 });
 const wall=paint(1024,512,(c,w,h)=>{
   c.fillStyle='#899065';c.fillRect(0,0,w,h);c.fillStyle='#91966d';
   for(let i=0;i<w;i+=16)c.fillRect(i,0,6,h);
   glow(c,343,291,315,'#fff5b4','#e38d3100');
   glow(c,505,270,640,'#6b382000','#291420c9');
   c.fillStyle='#67402d';c.fillRect(0,405,w,107);c.fillStyle='#926344';c.fillRect(0,407,w,7);
   for(let i=0;i<w;i+=46)c.fillRect(i,414,2,98);
 });
 sheet(0,0,0,6,5,floor).rotation.x=-Math.PI/2;
 sheet(0,2.95,0,6,5,'#6c4839').rotation.x=Math.PI/2;
 sheet(0,1.47,-2.5,6,2.96,wall);
 for(let s of [-1,1])sheet(s*3,1.47,0,5,2.96,s<0?'#66744d':'#777852').rotation.y=-s*Math.PI/2;
 sheet(0,1.47,2.5,6,2.96,'#8f6148').rotation.y=Math.PI;
 box(0,1.03,2.46,1.2,2.06,.09,walnut);box(-.43,.96,2.35,.12,.07,.1,light);
 const screen=paint(960,540,(c,w,h,map)=>{
   c.fillStyle='#eee3cd';c.fillRect(0,0,w,h);
   c.fillStyle='#293b39';c.fillRect(0,0,w,69);c.fillStyle='#e4b350';c.font='bold 34px sans-serif';c.fillText('鴨答',35,46);
   c.fillStyle='#6b4534';c.font='bold 28px sans-serif';c.fillText('安谷',84,150);
   c.fillStyle='#384c42';c.fillRect(80,193,800,255);
   c.fillStyle='#f2d392';c.textAlign='center';c.font='bold 44px Georgia';c.fillText('Delulu Grand Hotel',480,332);
   if(config.pc){const image=new Image();image.onload=()=>{if(alive){displayDesk(c,image,w,h,config);map.needsUpdate=true}};image.src=config.pc}
 });
 lacquer(.063,.79,-1.94,4.13,.092,1.04);lacquer(-2.455,.821,-1.91,.81,.098,1.04);
 for(const x of [-1.55,1.81]){box(x,.37,-1.94,.45,.74,.87,walnut);for(let k=0;k<3;k++){lacquer(x,.14+.226*k,-1.49,.416,.206,.038);box(x,.17+.226*k,-1.456,.14,.027,.026,light)}}
 box(0,.86,-2,.52,.045,.32,shade);box(0,1.02,-2.01,.085,.38,.1,shade);
 box(0,1.37,-2.02,1.27,.77,.078,shade);
 const monitor=sheet(0,1.38,-1.974,1.21,.68,screen);monitor.userData.action='pc';interact.push(monitor);
 box(0,.854,-1.616,.8,.038,.246,shade);
 for(let i=0;i<13;i++)for(let j=0;j<4;j++)box((i-6)*.059,.881,-1.69+.05*j,.052,.018,.044,j%2?'#e9ca98':'#c2ae86');
 box(.56,.86,-1.612,.105,.051,.15,'#ead8ba');
 box(-1.23,.865,-2.05,.25,.05,.21,walnut);box(-1.23,1.15,-2.05,.032,.62,.032,'#956531');
 for(let i=0;i<9;i++)box(-1.23,1.355+i*.034,-2.05,.45-i*.023,.035,.4-i*.021,light);
 for(let i=0;i<3;i++){const book=box(-.91,.871+i*.058,-1.76,.381,.047,.26,['#456151','#a34a32','#e2bd86'][i]);book.rotation.y=(i-1)*.12}
 const face=paint(500,264,(c,w,h)=>{
   c.fillStyle='#452e27';c.fillRect(0,0,w,h);c.fillStyle='#dbac75';c.fillRect(5,5,490,254);c.fillStyle='#432d26';
   for(let x=319;x<477;x+=10)c.fillRect(x,39,4,156);c.fillRect(20,34,271,171);c.fillStyle='#ad5139';c.fillRect(39,51,234,135);
   c.fillStyle='#ffe6ab';c.fillRect(51,62,210,60);c.fillStyle='#462e23';c.font='bold 24px Georgia';c.fillText('R O H E',103,100);
   for(let x of [92,218]){c.beginPath();c.arc(x,142,26,0,Math.PI*2);c.fill()}
   for(let i=0;i<5;i++)c.fillRect(24+53*i,222,43,21);c.fillStyle='#bd471e';c.fillRect(326,220,42,21)
 });
 const body=box(1.044,1.025,-1.83,.696,.37,.337,walnut);body.userData.action='tape';
 const fascia=sheet(1.044,1.025,-1.656,.69,.36,face);fascia.userData.action='tape';interact.push(body,fascia);
 for(let i=0;i<2;i++){box(1.64,1.81+i*.48,-2.32,1.83,.049,.3,walnut);
   for(let j=0;j<9;j++){const h=.18+((j*13+i*7)%6)*.022;box(.83+j*.075+i*.73,1.835+i*.48+h/2,-2.3,.068,h,.194,['#4b6256','#b67950','#73392e','#af9159','#d7b780'][j%5])}}
 box(2.52,1.03,.12,.68,2.06,1.97,walnut);for(let j=0;j<5;j++){
   lacquer(2.18,.15+j*.42,.12,.12,.045,1.92);
   for(let k=0;k<13;k++)box(2.15,.32+j*.42,-.702+k*.134,.28,.27+(k%4)*.026,.116,['#43574f','#af7550','#885742','#825138','#d7b780'][(k+j)%5])
 }
 const globe=new T.Sphere(.5,18,12),cone=new T.Cone(.5,1,14),potGeo=new T.Cylinder(.5,.39,1,20);
 const round=(x,y,z,w,h,d,c)=>object(globe,x,y,z,w,h,d,c);
 const pot=(x,y,z,w,h,c)=>object(potGeo,x,y,z,w,h,w,c);
 const greens=['#375938','#677f3a','#445f32','#85984f','#6c873d'];
 let seed=2513;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 function plant(x,y,z,s){
   pot(x,y+.11*s,z,.275*s,.22*s,'#dcb88b');pot(x,y+.213*s,z,.25*s,.018*s,'#4f3926');
   for(let i=0;i<13;i++){
     const a=i*2.4,spread=(i<8?.133:.066)*s;
     const leaf=round(x+spread*Math.cos(a),y+(.293+rand()*.135)*s,z+spread*Math.sin(a),.126*s,(.29+rand()*.171)*s,.042*s,greens[i%5]);
     leaf.rotation.set(.15,-a,-(i<8?.85:.34),'YXZ');
   }
 }
 const forest=paint(1536,1024,(c,w,h,map)=>{
    c.fillStyle='#8b9e5f';c.fillRect(0,0,w,h);
    const pic=new Image();pic.onload=()=>{if(alive){c.drawImage(pic,0,0,w,h);map.needsUpdate=true}};pic.src=config.forest
 });
 const gingham=paint(512,512,(c,w,h)=>{
    c.fillStyle='#fff2cd';c.fillRect(0,0,w,h);c.fillStyle='rgba(54,96,40,.49)';
    for(let n=0;n<w;n+=52){c.fillRect(n,0,26,h);c.fillRect(0,n,w,26)}
    for(let n=0;n<w;n+=4){c.fillStyle='#514d2a1a';c.fillRect(n,0,1,h);c.fillRect(0,n,w,1)}
 });
 sheet(-1.065,1.733,-2.473,3.43,1.99,forest);
 sheet(-2.977,1.77,-.27,3.84,1.92,forest).rotation.y=Math.PI/2;
 for(const x of [-2.784,-1.087,.655])box(x,1.737,-2.436,.066,2.076,.071,walnut);
 for(const y of [.719,2.74])box(-1.065,y,-2.43,3.514,.085,.121,wood);
 for(const z of [-2.18,-.26,1.65])box(-2.937,1.77,z,.06,1.99,.065,walnut);
 for(const y of [.8,2.73])box(-2.927,y,-.26,.14,.079,3.9,wood);
 for(const s of [-1,1]){
   for(let j=0;j<8;j++){
     const x=(s===-1?-2.75:.635)-s*j*.038;
     round(x,1.761,-2.344+Math.cos(j*3.14)*.018,.079,2.239,.076,j%2?'#ffedc7':'#edd2a8');
   }
 }
 box(-1.04,2.809,-2.35,3.9,.038,.045,'#aa743f');
 for(const x of [-2.82,.72])round(x,2.81,-2.35,.081,.081,.081,'#bc8646');
 for(let n=0;n<4;n++){
   const x=n<2?-2.6+n*.14:2.27+(n-2)*.132;
   for(let j=0;j<(n%2===0?12:8);j++){
     const l=round(x+Math.sin(j*1.5+n)*.051,2.75-j*.073,-2.135,.091,.142,.04,greens[(j+n)%5]);
     l.rotation.z=j%2===0?.59:-.64
   }
 }
 plant(-2.6,.87,-1.89,1.62);plant(-1.67,.837,-2.06,.81);plant(2.1,1.842,-2.2,.78);plant(1.06,2.317,-2.215,.7);
 plant(-2.45,0,1.74,1.81);plant(2.42,0,1.78,1.85);
 // Compact desktop tower with grille, ports and a glowing power ring.
 box(1.735,1.22,-1.889,.408,.768,.62,shade);
 box(1.735,1.219,-1.572,.394,.752,.024,'#343831');
 for(let i=0;i<15;i++)box(1.576+i*.0228,1.161,-1.554,.007,.542,.009,'#77725c');
 round(1.742,1.513,-1.556,.051,.051,.011,'#f5d993');round(1.742,1.513,-1.549,.035,.035,.008,'#35352c');
 for(let x of [1.59,1.881])box(x,1.511,-1.552,.056,.011,.014,'#131c1b');
 const cup=pot(-.628,.94,-1.643,.154,.205,'#f9eacc');
 pot(-.628,1.043,-1.643,.131,.004,'#5d381e');round(-.717,.946,-1.644,.089,.104,.035,'#ebd2a0');
 // A small oak chair tucked in at an angle to the desk.
 for(let x of [-.884,-.341])for(let z of [-1.1,-.58])box(x,.238,z,.045,.495,.042,wood);
 box(-.61,.475,-.83,.628,.071,.62,wood);
 round(-.61,.53,-.83,.652,.114,.622,'#77814f');
 for(let x of [-.884,-.341])box(x,.791,-.546,.048,.663,.047,wood);
 for(let n=0;n<6;n++)box(-.817+n*.083,.86,-.551,.027,.45,.039,wood);
 box(-.611,1.094,-.546,.669,.131,.056,wood);
 // Linen, pillows and a checkered duvet.
 box(-2.16,.364,.043,1.36,.31,2.652,wood);
 box(-2.16,.623,.043,1.4,.255,2.682,'#f5e5bd');
 box(-2.16,.798,.47,1.431,.133,1.955,gingham);
 round(-2.18,.837,-.83,1.09,.235,.625,'#fff0ce');
 round(-2.41,.987,-1.03,.76,.47,.318,gingham).rotation.x=-.231;
 box(-2.159,.755,-1.31,1.473,.77,.066,wood);
 // Black cat, seated at the edge of the bed, facing the guest.
 const cat=[],eyes=[],tail=[];
 const fur='#17181e',coat='#23262b',cx=-1.703,cz=-.57,base=.866;
 function feline(m){m.userData.action='cat';interact.push(m);cat.push(m);return m}
 const bodyCat=feline(round(cx-.09,base+.178,cz-.075,.395,.377,.41,fur));
 feline(round(cx,base+.231,cz,.26,.387,.268,coat));
 const head=feline(round(cx,base+.463,cz+.04,.355,.307,.294,fur));
 for(const sign of [-1,1]){
    const ear=feline(object(cone,cx+sign*.116,base+.604,cz+.032,.16,.206,.13,fur));ear.rotation.z=-sign*.231;
    const inner=feline(object(cone,cx+sign*.121,base+.611,cz+.074,.097,.113,.057,'#714948'));inner.rotation.z=ear.rotation.z;
    const xx=cx+sign*.069;
    eyes.push(feline(round(xx,base+.471,cz+.174,.068,.061,.039,'#d8b04c')));
    eyes.push(feline(round(xx+.005,base+.471,cz+.192,.024,.057,.017,'#090b10')));
    eyes.push(feline(round(xx+.015,base+.484,cz+.204,.011,.012,.007,'#fff4c5')));
    feline(round(cx+.027*sign,base+.417,cz+.171,.068,.049,.032,'#303039'));
    feline(round(cx+sign*.072,base+.116,cz+.082,.083,.22,.088,coat));
    feline(round(cx+sign*.072,base+.036,cz+.118,.105,.079,.14,fur));
 }
 feline(round(cx,base+.432,cz+.19,.032,.023,.021,'#946160'));
 for(let i=0;i<18;i++){
   const a=i/17,tx=cx-.18-.265*Math.sin(a*Math.PI*.94),tz=cz-.1+a*.405;
   const seg=feline(round(tx,base+.042,tz,.085,.083,.08,fur));tail.push([seg,tz,a]);
 }
 const pendant=feline(round(cx,base+.317,cz+.122,.055,.055,.03,'#e5ac59'));
 for(const part of cat){
   const dx=part.position.x-cx,dz=part.position.z-cz;
   part.position.x=cx+dx*.866+dz*.5;part.position.z=cz-dx*.5+dz*.866;part.rotation.y=.524;
 }
 for(const record of tail)record[1]=record[0].position.z;
 const eyesOpen=eyes.map(o=>o.scale.y);
 let petUntil=0;
 const pet=()=>{petUntil=performance.now()+2450};

 let yaw=0,pitch=-.135,last=0,drag=null;
 const keys=new Set(),ray=new Ray();
 cam.position.set(-.24,1.49,1.94);cam.rotation.order='YXZ';
 const down=e=>{if(e.button!==0)return;canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY}};
 const motion=e=>{if(!drag)return;yaw-=(e.clientX-drag.x)*.005;pitch=Math.max(-1.24,Math.min(1.13,pitch-(e.clientY-drag.y)*.005));drag.x=e.clientX;drag.y=e.clientY};
 const up=e=>{
   if(!drag)return;const d=drag;drag=null;if(Math.hypot(e.clientX-d.sx,e.clientY-d.sy)>8)return;
   const r=canvas.getBoundingClientRect();
   ray.setFromCamera({x:(e.clientX-r.left)*2/r.width-1,y:1-(e.clientY-r.top)*2/r.height},cam);
   const hit=ray.intersectObjects(interact,false)[0];if(hit)show(hit.object.userData.action)
 };
 const cancel=()=>{drag=null;keys.clear()};
 const handlers={pointerdown:down,pointermove:motion,pointerup:up,pointercancel:cancel};
 for(const [event,fn] of Object.entries(handlers))canvas.addEventListener(event,fn);
 stage.append(canvas);renderer.autoClear=true;
 return {
   release:cancel,pet,move(key,active){if(active)keys.add(key);else keys.delete(key)},
   render(now){
     const dt=Math.min(.07,(now-last)/1000);last=now;
     const ratio=stage.clientWidth/Math.max(1,stage.clientHeight);
     if(cam.aspect!==ratio){cam.aspect=ratio;cam.fov=Math.min(105,Math.max(61,360/Math.PI*Math.atan(1.13/ratio)));cam.updateProjectionMatrix()}
     yaw+=(keys.has('ArrowLeft')-keys.has('ArrowRight'))*dt*1.7;
     pitch=Math.max(-1.24,Math.min(1.13,pitch+(keys.has('ArrowUp')-keys.has('ArrowDown'))*dt));
     const forward=(keys.has('KeyW')-keys.has('KeyS'))*1.6*dt;
     const right=(keys.has('KeyD')-keys.has('KeyA'))*1.6*dt;
     cam.position.x=Math.max(-1.15,Math.min(1.78,cam.position.x+right*Math.cos(yaw)-forward*Math.sin(yaw)));
     cam.position.z=Math.max(-1.14,Math.min(2.08,cam.position.z-forward*Math.cos(yaw)-right*Math.sin(yaw)));
     if(cam.position.z<-.255&&cam.position.x> -1.105&&cam.position.x<-.12){
       if(cam.position.z>-.4)cam.position.z=-.255;else cam.position.x=cam.position.x<-.61?-1.105:-.12
     }
     const happy=now<petUntil,blink=happy||now%5300<130;
     eyes.forEach((o,i)=>{o.scale.y=eyesOpen[i]*(blink?.075:1)});
     tail.forEach(([m,z,f])=>{m.position.z=z+Math.sin(now*(happy?.008:.0027)+f*2)*.06*f});
     bodyCat.scale.y=.378+.006*Math.sin(now*.003);
     cam.rotation.set(pitch,yaw,0,'YXZ');renderer.render(scene,cam)
   },
   dispose(){
     alive=false;renderer.autoClear=prev;
     for(const [event,fn] of Object.entries(handlers))canvas.removeEventListener(event,fn);
     old.insertBefore(canvas,next);for(const m of materials.values())m.dispose();textures.forEach(t=>t.dispose());geometry.dispose();flat.dispose();globe.dispose();cone.dispose();potGeo.dispose()
   }
 }
}

function connectHotel({player,world,game,tapes,screen,video,ray,clock,projector,mute,room,touch,album,latch,photos}){
 const {rules,make,button,$}=album;
 album.share.bind(game.book);
 const checkGate=rules.gateWatcher(tapes,()=>album.unlock(latch));
 const door=button($('#game'),'進入機房',enter);door.className='ang-door';door.hidden=true;
 const gameCanvas=player.canvas;
 const aim=ray();
 let television=null,enabled=false,inside=false;
 function playing(){return player.locked&&!game.opened&&!game.busy&&!game.watch.over&&!game.ending&&!game.fall.active&&!document.hidden&&document.hasFocus()}
 function near(){return rules.atDoor(world.level,world.roomAt(player.position.x,player.position.z).id,player.position)}
 function looking(){
   if(!television)television=screen();
   if(!television||!television.visible||player.camera.position.distanceTo(television.position)>13)return false;
   aim.setFromCamera({x:0,y:0},player.camera);
   return aim.intersectObject(television,false).length>0;
 }
 function gate(){
   if(!rules.canEnter(tapes))return '放映機房　·　已上鎖　／　羅赫卡帶 '+rules.count+' / 5';
   return touch?'門縫裡透出暖光。':'門鎖鬆開了。　E　推門';
 }
 function enter(){
   if(inside||!playing()||!near()||!rules.canEnter(tapes))return;
   door.hidden=true;enabled=false;rules.reset();
   inside=true;game.anguPause();mute();projector(false);clock();
   try{room.open(leave);rules.visit(tapes)}catch(err){console.error('Room unavailable',err);leave()}
 }
 function leave(){
   if(!inside)return;
   inside=false;room.close();game.anguResume();clock();
 }
 function key(e){
   if(inside)return;
   if(e.code==='KeyE'&&!e.repeat&&!e.isComposing&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&enabled&&playing()&&near()){
     e.preventDefault();e.stopImmediatePropagation();enter();
   }
 }
 window.addEventListener('keydown',key,true);
 gameCanvas.addEventListener('pointerdown',e=>{
   if(e.button!==0||!enabled||!playing()||!near()||touch)return;
   if(document.pointerLockElement!==gameCanvas)return;
   e.stopImmediatePropagation();e.preventDefault();enter()
 },true);
 function frame(time,area){
   checkGate();const active=playing();
   if(player.locked||game.ending){rules.special(game.book,game.fall.active,photos());rules.survey(game.book,tapes)}
   if(game.watch.over||game.fall.active||game.sleeping||game.dream.active||area.id==='screening'||area.id==='r207')rules.endChase();
   else if(active&&!rules.earned.parade){
     const moving=!!(world.ride||world.stairAt(player.position.x,player.position.z)||area.id==='lift1'||area.id==='lift3');
     rules.chase(game.watch,world.level,moving);
   }
   if(!rules.earned.tv)rules.tv(time,video(),active&&world.level===1&&area.id==='lounge'&&looking());
   enabled=active&&rules.atDoor(world.level,area.id,player.position)&&rules.canEnter(tapes);
   if(door.hidden!==!(touch&&enabled))door.hidden=!(touch&&enabled);
 }
 return {frame,gate,get inside(){return inside},draw(time){room.draw(time)}};
}

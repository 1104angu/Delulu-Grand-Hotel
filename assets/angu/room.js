import {ui as __ui} from "../locales/i18n.js";
import {t as __t, html as __html, escapeText as __esc, localized as __loc, onLanguage as __change, language as __lang} from "../locales/i18n.js";
// Delulu Grand Hotel | Angu's room. Paths are relative to the hotel index.html.
// Web copies of the five recordings. The cue sheet below uses the same IDs.
export const tracks={
  laundry:'./assets/angu/tapes/laundry.mp3', // 紅太陽
  brick:'./assets/angu/tapes/brick.mp3',   // 空桌
  sea:'./assets/angu/tapes/sea.mp3',     // 潮汐
  night:'./assets/angu/tapes/night.mp3',   // 晚安
  roof:'./assets/angu/tapes/roof.mp3'     // 謝幕
};
export {powerButtonAudio,projectionDoor,splitProjection,playGateSound,birdFile,windowMix,windowBird,deckCues,makeDeckClips,deckTransport,rojoCatalog,tapeSources,paintRojoFace,captionAt,tapeCaptions,finishCredits,restartStay,askRestart,publicRows,encodeNote,decodeNote,submitNote,guestbookEndpoint,hotelRules,installAlbum,createStudio,connectHotel};
export const styles="\n#folio:not(.quick-map) #guest-map nav{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));width:100%;gap:3px;box-sizing:border-box}\n#folio:not(.quick-map) #guest-map nav button{min-width:0;width:auto;padding-inline:2px;letter-spacing:normal;white-space:nowrap}\n#folio.quick-map .ang-tab,#folio .ang-ledger[hidden],#folio.ang-reading article>ol,#folio.ang-reading article>footer,#folio.ang-reading .certificate,#folio.ang-reading .floor-counts,#folio.ang-reading #bonus-tape{display:none!important}\n#folio #guest-map .ang-ledger{color:#412a1b;text-align:left;font:14px/1.6 \"Microsoft JhengHei\",sans-serif;letter-spacing:.035em;padding:7px 0 0}\n.ang-ledger .ang-row,.ang-ledger .ang-title,.ang-ledger .ang-copy,.ang-note,.ang-note div{box-sizing:border-box}\n.ang-title{display:flex;align-items:center;justify-content:space-between;font:700 17px/1.4 \"Microsoft JhengHei\",sans-serif;letter-spacing:.16em;padding:9px 5px;border-bottom:3px double #97754b}\n.ang-title b{font:italic bold 18px Georgia,serif;color:#70452d}\n.ang-ledger .ang-row{display:grid;grid-template-columns:clamp(44px,11vw,70px) 1fr max-content;gap:clamp(7px,1.4vw,16px);align-items:center;border-bottom:1px dashed #96693280;padding:10px 2px;background:transparent}\n.ang-row.done{color:#233f33;background:linear-gradient(90deg,#eac17b24,transparent)}\n.ang-medal{display:block;position:static;max-width:100%;width:100%;height:auto;aspect-ratio:1}\n.ang-copy{font-size:clamp(12px,2vw,14px);color:#684b34;line-height:1.55}\n.ang-copy strong{display:flex;align-items:center;gap:9px;margin:0 0 2px;color:#442b1f;font:700 clamp(15px,2.7vw,18px)/1.4 \"Microsoft JhengHei\",sans-serif;letter-spacing:.07em}\n.ang-copy small{font:600 11px/1.3 \"Microsoft JhengHei\";border:1px solid currentColor;border-radius:3px;padding:1px 4px;color:#805938}\n.ang-state{min-width:55px;text-align:right;color:#755636;display:grid;justify-items:end;font:600 14px/1.4 Georgia,\"Microsoft JhengHei\",serif}\n.ang-state b{color:inherit;font-size:14px}\n.ang-state time{font:11px/1.5 Georgia;letter-spacing:.04em}\n.ang-state progress{width:53px;height:5px;accent-color:#926537;margin-top:4px}\n.done .ang-state{color:#265342}\n.ang-foot{font:12px/1.6 \"Microsoft JhengHei\";color:#785831;text-align:center;padding:12px 0}\n.ang-note{position:fixed;top:max(16px,env(safe-area-inset-top));left:50%;width:max-content;max-width:94vw;z-index:2147483646;display:flex;gap:13px;align-items:center;padding:9px 27px 9px 12px;color:#ffe4a0;background:linear-gradient(112deg,#0b302c,#1c423b 54%,#142c26);border:1px solid #c99451;box-shadow:0 7px 22px #160c063b,inset 0 0 0 4px #13261e,inset 0 0 0 5px #cda5649c;pointer-events:none;opacity:0;transform:translate(-50%,-14px);transition:opacity .28s,transform .35s;font:14px/1.5 \"Microsoft JhengHei\",sans-serif}\n.ang-note.show{opacity:1;transform:translate(-50%,0)}\n.ang-note .ang-medal{width:54px}\n.ang-note small{display:block;font-size:11px;letter-spacing:.18em}\n.ang-note strong{color:#fff3d7;font-size:18px;letter-spacing:.1em}\n@media(max-height:520px){.ang-note{top:6px;padding:6px 16px 6px 10px}.ang-note .ang-medal{width:39px}.ang-note strong{font-size:15px}.ang-ledger .ang-row{grid-template-columns:42px 1fr max-content;padding:5px 0}}\n@media(prefers-reduced-motion:reduce){.ang-note{transition:none}}\n\r\n\n#folio.quick-map #guest-map nav button:nth-child(5){display:none!important}\n\n.ang-room,.ang-detail{position:fixed;inset:0;z-index:2147483600;color:#fae8bf;background:#311e17;font:16px/1.5 \"Microsoft JhengHei\",sans-serif;isolation:isolate;user-select:none}\n.ang-room [hidden],.ang-room[hidden],#game button.ang-door[hidden]{display:none!important}\n.ang-room *{box-sizing:border-box}\n.ang-stage,.ang-stage canvas{position:absolute!important;display:block;inset:0;width:100%!important;height:100%!important;touch-action:none}\n.ang-stage{cursor:grab}\n.ang-stage canvas:active{cursor:grabbing}\n.ang-stage:after{content:\"\";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 45% 48%,#ffc5700a 20%,#2a0f1233 80%,#13071588)}\n.ang-stage.demo{background:radial-gradient(ellipse at 35% 40%,#e8b371,#5a3021 60%,#291a14)}\n.ang-room button,#game button.ang-door{all:unset;display:inline-flex;box-sizing:border-box;align-items:center;justify-content:center;min-height:40px;color:#ffe9bc;background:#211812e6;border:1px solid #d5aa66a6;border-radius:4px;cursor:pointer;padding:7px 17px;font:600 14px/1.4 \"Microsoft JhengHei\";letter-spacing:.1em;touch-action:manipulation;pointer-events:auto}\n#game button.ang-door{position:absolute;left:50%;bottom:21%;transform:translateX(-50%);z-index:110}\n.ang-room button:hover,.ang-room button:focus-visible,#game button.ang-door:hover{background:#573b26;border-color:#ffe2a4;outline:1px solid #f4dca2}\n.ang-ledge,.ang-actions{display:flex;position:absolute;align-items:center;justify-content:space-between;gap:12px;z-index:4;top:0;left:0;width:100%;padding:18px max(18px,env(safe-area-inset-left));pointer-events:none}\n.ang-ledge span{font-size:17px;letter-spacing:.16em;font-weight:700;text-shadow:0 1px 7px #260f02}\n.ang-actions{top:auto;bottom:2%;justify-content:center}\n.ang-detail{display:grid;place-items:center;padding:12px;background:#190e09b8;backdrop-filter:blur(5px)}\n.ang-deck{width:min(700px,96vw);background:radial-gradient(circle at top left,#724936,#39251e);border:1px solid #c9965e;border-radius:12px;box-shadow:inset 0 0 0 4px #372014,0 28px 80px #180d0b99;padding:18px 22px 22px;max-height:95dvh;overflow:auto}\n.ang-deck .ang-ledge{position:relative;padding:0 0 15px;border-bottom:1px solid #f0cb873d;margin-bottom:16px}\n.ang-screen{color:#b69767;text-align:center;overflow:auto;padding:12px;background:#141914;border:9px solid #271813;border-radius:9px;box-shadow:inset 0 0 22px #0e0a07}\n.ang-screen img{display:block;max-width:100%;margin:auto}\n.ang-screen strong{font-size:26px;display:block;margin:10vh 0 0}\n.ang-screen p{margin:1em 0 10vh;color:#f0d7af}\n.ang-player{display:grid;grid-template-columns:1.23fr 1fr;gap:20px}\n.ang-tray,.ang-tape-list{display:flex;flex-direction:column;gap:5px;min-width:0}\n.ang-tray{border:1px solid #26150c;background:#281b16;padding:16px;border-radius:5px;text-align:center;justify-content:center}\n.ang-tray p{color:#edd9ae;margin:9px auto;font-size:14px}\n.ang-tray audio{display:block;width:100%;height:36px;min-width:0}\n.ang-tray small{color:#eac286}\n.ang-tape{background:var(--tape,#925239);border:7px solid #161410;box-shadow:inset 0 0 0 2px #efdfb657,0 4px 0 #130c07;aspect-ratio:1.68;display:flex;align-items:center;flex-direction:column;justify-content:center;gap:14px;border-radius:7px;padding:5px 8px 15px}\n.ang-tape strong{display:block;background:repeating-linear-gradient(#f4e5c7 0px,#f4e5c7 14px,#ba926a 15px);color:#372c20;width:90%;font:700 17px/2 \"Microsoft JhengHei\";letter-spacing:.12em;transform:rotate(-1deg)}\n.ang-reels{display:flex;align-items:center;justify-content:space-between;width:75%;background:#161510;padding:4px;border-radius:100px}\n.ang-reels i{display:block;width:22%;aspect-ratio:1;border-radius:50%;background:repeating-conic-gradient(#f4e1b6 0 14deg,#625440 14deg 60deg);border:4px solid #f4e1b6;box-shadow:inset 0 0 0 4px #2b231b80}\n.spin .ang-reels i{animation:angu-spin 2.6s linear infinite}\n@keyframes angu-spin{to{transform:rotate(360deg)}}\n.ang-tape-list button{display:grid;grid-template-columns:39px 1fr auto;gap:11px;padding:6px 10px;font-size:14px;border-color:#c989583b;color:#f2dcb8;letter-spacing:.06em}\n.ang-tape-list button[aria-pressed=true]{background:#e8c387;color:#332014}\n.ang-art{display:grid;place-items:center;height:37px;width:37px;border-radius:2px;font:italic 17px Georgia;color:#ffe3b3;background:var(--cover);position:relative;overflow:hidden}\n.ang-art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n@media(max-height:490px){.ang-deck{padding:10px 16px 14px}.ang-deck .ang-ledge{padding-bottom:6px;margin-bottom:7px}.ang-tray{padding:5px 10px}.ang-tray p{margin:2px}.ang-tape{width:200px;max-width:100%;margin:auto;gap:6px}.ang-tape-list button{padding:2px 6px;min-height:33px}.ang-art{height:28px;width:28px}.ang-room .ang-ledge{padding-top:4px}.ang-actions{padding-bottom:5px}}\n@media(max-width:510px){.ang-player{grid-template-columns:1fr}.ang-tape{max-width:230px;width:100%;margin:auto}.ang-tape-list button{min-height:34px;padding:4px 8px}.ang-art{height:27px;width:27px}.ang-deck{padding:14px}.ang-room .ang-ledge span{font-size:14px}}\n@media(prefers-reduced-motion:reduce){.spin .ang-reels i{animation:none}}\n\r\n\n.ang-screen canvas{display:block;width:100%;height:auto}\n.ang-deck:has(.ang-screen:not([hidden])){width:min(1150px,96vw)}\n.ang-purr{position:absolute;bottom:17%;left:50%;transform:translateX(-50%);color:#fff2c4;background:#1c291df2;border:1px solid #c3a273;z-index:24;padding:10px 22px;border-radius:30px;font-size:16px;white-space:nowrap;letter-spacing:.08em;pointer-events:none}\n@media(max-width:530px){.ang-actions{gap:6px}.ang-actions button{font-size:13px;padding:7px 10px}}\n\n.ang-walk{display:none;position:absolute;left:max(14px,env(safe-area-inset-left));bottom:26%;z-index:4;gap:7px;flex-direction:column}\n.ang-walk button{font-size:19px;width:45px;height:45px;touch-action:none;user-select:none}\n@media(pointer:coarse){.ang-walk{display:flex}}\n\n.ang-note{left:auto;top:auto;bottom:max(18px,env(safe-area-inset-bottom));right:max(18px,env(safe-area-inset-right));transform:translateY(calc(100% + 30px));transition:opacity .26s ease-out,transform .4s cubic-bezier(.2,.8,.2,1);min-width:254px;min-height:82px;padding:10px 22px 10px 14px;gap:14px;border-radius:5px;box-shadow:0 6px 26px #0613118a,inset 0 0 0 3px #122a24,inset 0 0 0 4px #a980464c}\n.ang-note.show{transform:translateY(0)}\n.ang-note small{color:#e3c18b}\n.ang-note strong{color:#fcf3df}\n.ang-note .ang-medal{width:55px;flex:none}\n.touch .ang-note{bottom:calc(143px + env(safe-area-inset-bottom));right:max(9px,env(safe-area-inset-right))}\n@media(max-height:480px){.ang-note{min-height:52px;min-width:184px;gap:8px;padding:7px 15px 7px 9px}.ang-note .ang-medal{width:38px}.ang-note strong{font-size:14px}.ang-note small{font-size:10px}}\n@media(prefers-reduced-motion:reduce){.ang-note{transition:opacity .2s}}\n#folio .ang-copy strong{font-size:clamp(14px,2.4vw,17px)}\n#folio .ang-state time{display:block;font:11px/1.5 Georgia;margin:0}\n.ang-awards{border-top:1px dashed #86623e85;margin:10px 0 0;padding:9px 0;color:#493424;font:14px/1.5 \"Microsoft JhengHei\",sans-serif;text-align:left}\n.ang-summary{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}\n.ang-badges{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:2px;margin:6px 0}\n.ang-awards>small{display:block;font-size:12px;line-height:1.5;color:#705336}\n#ending .ang-awards button,.ang-awards button,#guest-map .ang-album-export,.ang-export button,.ang-export a{background:#1d4339;color:#fff0cf;letter-spacing:.035em;display:inline-flex;cursor:pointer;min-height:36px;align-items:center;justify-content:center;text-decoration:none;border:1px solid #8a633b;font:600 13px/1.4 \"Microsoft JhengHei\",sans-serif;padding:7px 12px;border-radius:3px}\n#ending .paper .ang-badges button,.ang-badges button{flex-direction:column;color:#55371d;min-width:0;padding:2px 1px;background:none;border:0;gap:4px;font-size:11px;line-height:1.35}\n#ending .paper .ang-badges button:hover,.ang-badges button:hover{background:#9e7d4320;filter:none}\n.ang-badges .ang-medal{width:clamp(34px,6.5vh,60px)}\n#folio #guest-map .ang-album-export{display:flex;margin:2px auto 7px}\n.ang-export[open]{display:grid;grid-template-rows:auto minmax(0,1fr) auto auto;gap:10px;width:min(96vw,640px);height:min(94dvh,940px);max-height:98vh;max-width:98vw;margin:auto;box-sizing:border-box;overflow:auto;border:1px solid #bd975b;background:#112b28;color:#f5e5be;box-shadow:0 20px 70px #0008;padding:13px 16px 10px;font:15px/1.4 \"Microsoft JhengHei\",sans-serif;pointer-events:auto}\n.ang-export::backdrop{background:#060e0ed6;backdrop-filter:blur(5px)}\n.ang-ctrl,.ang-sharebar{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}\n.ang-image{width:100%;height:100%;object-fit:contain;min-height:0}\n.ang-export a{background:#f4d291;color:#1b342a;border-color:#ffe8be}\n.ang-export a:not([href]){opacity:.52;pointer-events:none}\n.ang-export button[hidden],.ang-export label[hidden]{display:none!important}\n.ang-sharebar label{display:flex;align-items:center;gap:6px;font-size:13px;margin-right:auto}\n.ang-sharebar input{accent-color:#b28242;width:17px;height:17px}\n.ang-sharemsg{color:#f1ce86;font-size:13px}\n@media(max-height:480px){.ang-export[open]{padding:5px 10px;gap:4px;height:98dvh;width:min(96vw,660px);grid-template-rows:auto 1fr auto;grid-template-columns:1fr minmax(160px,34%)}.ang-image{grid-row:1/4;grid-column:1}.ang-ctrl,.ang-sharebar{flex-direction:column;align-items:stretch;justify-content:center;text-align:center}.ang-ctrl b{padding:7px}.ang-sharebar label{margin:0 auto}}\n\r\n\n.ang-badges{grid-template-columns:repeat(6,minmax(0,1fr))}#ending .paper .ang-badges button span{display:none}#ending .ang-awards .ang-medal{width:clamp(30px,5vh,45px)}\n\n.ang-click:not([hidden]){position:fixed;z-index:2147483644;pointer-events:none;top:24%;left:50%;transform:translateX(-50%);display:grid;gap:4px;justify-items:center;white-space:nowrap;font:16px/1.55 \"Microsoft JhengHei\";color:#fff0d0;background:linear-gradient(90deg,transparent,#0f1614dc 14%,#0f1614dc 86%,transparent);padding:9px 42px 13px;animation:angu-click 4.3s ease both}\n.ang-click b{font-size:22px;letter-spacing:.24em}.ang-click span{font-size:14px;letter-spacing:.1em}\n@keyframes angu-click{0%{opacity:0}6%,80%{opacity:1}100%{opacity:0}}\n@media(max-height:450px){.ang-click:not([hidden]){top:15%;padding:4px 28px;font-size:13px}.ang-click b{font-size:17px}.ang-click span{font-size:12px}}\n\n@media(max-width:900px){body:has(.ang-room:not([hidden])) .ang-note{bottom:calc(88px + env(safe-area-inset-bottom));right:max(12px,env(safe-area-inset-right))}}\n@media(max-width:670px){body:has(.ang-room:not([hidden])) .ang-purr{bottom:40%}}\n#folio.ang-reading article>:is(.floor-counts,.certificate){display:none!important}\n.ang-export,.ang-room{font-family:\"Microsoft JhengHei\",sans-serif}\n\n.ang-room>.ang-ledge span{margin-right:auto}\n\n.ang-room.ang-portrait .ang-purr{bottom:auto!important;width:max-content;height:fit-content;top:3%;font-size:clamp(12px,2.2vw,16px);max-width:96%;white-space:normal;text-align:center;padding:8px 15px}\n.ang-portrait .ang-stage{cursor:pointer}\n.ang-portrait .ang-actions{padding-top:0}\n.ang-deck:has(.ang-messages:not([hidden])){background:#1d382e;border:1px solid #dfbb79;box-shadow:inset 0 0 0 5px #10281e,0 18px 44px #190b0688}\n.ang-messages{text-align:center}\n.ang-messages>p{margin:20px auto;color:#f7e4b5}\n.ang-messages>p:empty{display:none}\n.ang-pages{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px}\n.ang-pages button:disabled{opacity:.45;cursor:default}\n.ang-letters{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(235px,100%),1fr));gap:14px}\n.ang-letters article{background:#fff0cb;color:#443126;text-align:left;padding:26px 21px 16px;position:relative;box-shadow:0 4px 8px #0f17177a}\n.ang-letters article:nth-child(3n+2){background:#f9e2d2}\n.ang-letters article:nth-child(3n+3){background:#e9eed5}\n.ang-letters article:before{content:\"\";position:absolute;top:8px;left:48%;width:10px;height:10px;border-radius:50%;background:radial-gradient(circle at 32% 23%,#fde9b7,#b46e2f 40%,#6d3527);box-shadow:1px 2px 2px #42312969}\n.ang-letters p{font:16px/1.9 \"Microsoft JhengHei\",sans-serif;white-space:pre-wrap;overflow-wrap:anywhere;margin:0;background:repeating-linear-gradient(transparent 0 29.4px,#aa775738 29.4px 30.4px)}\n.ang-messages>button{margin:16px auto 0}\n@media(max-width:560px){.ang-room>.ang-ledge,.ang-room>.ang-actions{gap:4px;padding-left:5px;padding-right:5px}.ang-room>.ang-ledge button,.ang-actions button{letter-spacing:.02em;font-size:13px;padding:7px clamp(4px,2vw,9px)}}\n@media(max-width:350px){.ang-actions button{padding-inline:4px;font-size:12px}}\n@media(max-height:455px){.ang-portrait .ang-purr{top:1%;padding:4px 11px}.ang-room>.ang-actions{bottom:0;padding-bottom:3px}}\n.ang-letters footer{text-align:right;color:#765438;font-size:14px;margin-top:12px;overflow-wrap:anywhere}\n\n\n.ang-listening{position:absolute;inset:0;z-index:6;background:linear-gradient(transparent 70%,#1c130aa8);display:flex;align-items:center;justify-content:end;flex-direction:column;gap:6px;padding:0 6px max(12px,env(safe-area-inset-bottom))}\n.ang-listening>button{position:absolute;right:15px;top:14px}\n.ang-transport{display:flex;gap:6px;align-items:center}\n.ang-listening button{border-radius:30px;padding:7px clamp(8px,2vw,18px);letter-spacing:0;font-size:clamp(12px,3.4vw,15px)}\n.ang-listening button:disabled{opacity:.68;cursor:default}\n.ang-listening small{text-shadow:0 1px 4px #150700;color:#fff1cd}\n.ang-portrait .ang-stage{cursor:pointer}\n@media(max-height:430px){.ang-listening{padding-bottom:4px;gap:2px}.ang-listening button{min-height:32px;padding-block:4px}}\n\n.ang-deck:has(.ang-messages:not([hidden])){width:min(1020px,96vw);background:radial-gradient(ellipse at 48% 0,#38594b,#18352f 85%);border:10px ridge #9c6c42;border-radius:2px;box-shadow:inset 0 0 30px #10251e,0 10px 50px #170b09}\n.ang-messages .ang-letters{grid-template-columns:repeat(auto-fit,minmax(min(202px,100%),1fr));padding:18px 6px;gap:27px 17px}\n.ang-letters article{transform:rotate(-1.4deg);min-height:146px;user-select:text}\n.ang-letters article:nth-child(even){transform:rotate(1.3deg)}\n.ang-letters article:before{width:68px;height:21px;left:calc(50% - 34px);border-radius:0;top:-10px;background:#f9e9baad;transform:rotate(3deg);box-shadow:none}\n.ang-letters article:nth-child(2n):before{transform:rotate(-6deg)}\n.ang-letters p,.ang-letters footer{overflow-wrap:anywhere}\n.ang-listening small{padding:3px 14px;border-radius:20px;background:#1e170f99}\n.ang-listening .ang-transport button:disabled{opacity:.58}\n@media(max-width:575px){.ang-messages .ang-letters{grid-template-columns:1fr}}\n\n.ang-messages .ang-row{display:flex;align-items:center;justify-content:center;gap:9px;flex-wrap:wrap}\n.ang-messages button:disabled{opacity:.55;cursor:default}\n.ang-messages .ang-primary{color:#342415;background:#f6d790;border-color:#f9e0aa}\n.ang-messages .ang-primary:hover{background:#ffe7af}\n.ang-messages .ang-pages,.ang-messages .ang-letters{margin-top:14px}\n.ang-gallery>p:empty,.ang-letters:empty{display:none}\n.ang-gallery>small{display:block;margin-top:16px}\n.ang-messages .ang-remove{font-weight:400;font-size:12px;min-height:26px;border:none;letter-spacing:0;color:#77543b;background:none;text-decoration:underline;padding:4px}\n.ang-messages .ang-remove:focus-visible,.ang-messages .ang-remove:hover{color:#652211;outline:1px solid}\n.ang-messages .ang-ink,.ang-messages .ang-pad{display:block;position:relative;inset:auto;width:100%;height:auto;aspect-ratio:5/3;max-width:100%;margin:0 auto}\n.ang-messages .ang-pad{outline:1.5px dashed #84562c77;outline-offset:1px;cursor:crosshair;touch-action:none;pointer-events:auto}\n.ang-notepad{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(245px,1fr);gap:26px;align-items:center;max-width:850px;padding:12px 8px 5px;margin:auto}\n.ang-sheet{padding:14px 22px 16px;position:relative;color:#533421;box-shadow:2px 7px 13px #081f1c8f}\n.ang-sheet:before{content:\"\";position:absolute;top:-13px;left:calc(50% - 52px);height:27px;width:104px;transform:rotate(3deg);background:#fff3cea8}\n.ang-sheet>.ang-row{justify-content:flex-end;gap:6px;margin:3px auto 14px}\n.ang-sheet>.ang-row span{margin-right:auto;font-size:13px}\n.ang-messages .ang-dot{padding:0;min-width:32px;min-height:32px;width:32px;height:32px;border-radius:50%;border:2px solid #ffffffb8;background:var(--pigment);box-shadow:0 1px 2px #2018066b}\n.ang-messages .ang-dot:hover{background:var(--pigment);transform:translateY(-2px)}\n.ang-messages .ang-dot[aria-pressed=true],.ang-messages .ang-dot:focus-visible{outline:2px solid #fff5c6;outline-offset:2px}\n.ang-sheet .ang-dot[aria-pressed=true],.ang-sheet .ang-dot:focus-visible{outline-color:#614332}\n.ang-palette button[aria-pressed=true]:not(.ang-dot){background:#e3d7b4;color:#321}\n.ang-palette{display:flex;flex-direction:column;gap:16px}\n.ang-palette .ang-row button:not(.ang-dot){padding:7px 12px;letter-spacing:.01em}\n.ang-palette p,.ang-palette small{font-size:14px;line-height:1.8;margin:0}\n.ang-palette p:empty{display:none}\n.ang-palette .ang-privacy{color:#d9e7d2}\n.ang-sheet textarea,.ang-sheet input{display:block;box-sizing:border-box;margin:12px 0 0;padding:3px;width:100%;border:0;border-radius:0;resize:vertical;background:repeating-linear-gradient(transparent 0 29px,#95532e45 29px 30px);color:#402c1d;font:16px/30px \"Microsoft JhengHei\",sans-serif;user-select:text;touch-action:auto}\n.ang-sheet input{text-align:right;line-height:26px}\n.ang-sheet :is(input,textarea)::placeholder{color:#614334b3}\n.ang-sheet :is(input,textarea):focus{outline:1px dashed #714a2e}\n@media(max-width:740px){\n.ang-messages .ang-notepad{grid-template-columns:1fr;max-width:490px;padding:8px 0 0;gap:16px}\n.ang-deck:has(.ang-messages:not([hidden])){width:calc(100vw - 24px);border-width:6px;padding:12px}\n.ang-palette .ang-row{gap:6px}\n.ang-palette{gap:10px}\n.ang-sheet{padding:14px}\n.ang-sheet>.ang-row{gap:7px}\n.ang-messages .ang-dot{min-height:28px;min-width:28px;width:28px;height:28px}\n.ang-gallery .ang-row button{padding:7px 9px;letter-spacing:.02em}\n}\n\n#ending .ticket footer{flex-wrap:wrap}\n#folio #new-run,#ending .ticket footer .retry-stay{color:#ffdf9c;font:600 14px/1.6 \"Microsoft JhengHei\",sans-serif;letter-spacing:.15em;background:#244239;border:1px solid #b79452;padding:9px 18px;cursor:pointer}\n#folio #new-run{position:static;display:block;margin:12px auto}\n#folio #new-run:hover,#ending .ticket footer .retry-stay:hover{background:#385c4e}\n#folio #new-run[hidden],#folio.quick-map #new-run,#ending .ticket footer .retry-stay[hidden]{display:none!important}\n\n.ang-room .ang-listening{background:linear-gradient(transparent 60%,#1c13092b 73%,#0d0a07ac);gap:9px;padding-bottom:max(15px,env(safe-area-inset-bottom))}\n.ang-room .ang-listening .ang-cc{left:max(15px,env(safe-area-inset-left));right:auto;min-width:86px;font-size:13px;letter-spacing:.08em}\n.ang-listening .ang-cc[aria-pressed=\"true\"]{color:#fff2d0;border-color:#f1d6a1}\n.ang-caption{max-width:min(92%,40em);white-space:pre-line;line-break:strict;overflow-wrap:anywhere;text-wrap:balance;background:linear-gradient(100deg,#130f0ce3,#201713eb 64%,#130f0cda);border-radius:5px;border:1px solid #f5dca830;box-shadow:0 4px 20px #10080730;color:#fffaef;text-shadow:0 1px 3px #000;padding:.39em 1.05em;font:600 clamp(17px,2.6vmin,26px)/1.58 \"Microsoft JhengHei\",\"Noto Sans TC\",sans-serif;letter-spacing:.045em;text-align:center;pointer-events:none;margin-bottom:4px}\n.ang-timeline{width:min(380px,82vw);display:flex;align-items:center;gap:12px;color:#ffefcf;text-shadow:0 1px 4px #080504;font:13px/1.2 ui-monospace,monospace;font-variant-numeric:tabular-nums;pointer-events:none}\n.ang-rail{flex:1;height:3px;background:#ffffff4a;box-shadow:0 1px 4px #25140788;border-radius:2px}\n.ang-rail>div{height:100%;transform:scaleX(0);transform-origin:left;background:#ffd194}\n.ang-room .ang-listening small{font:13px/1.3 \"Microsoft JhengHei\",sans-serif;letter-spacing:.08em}\n@media(max-width:570px){\n.ang-caption{font-size:17px;padding:.4em .67em;max-width:95%;letter-spacing:.02em}\n.ang-room .ang-listening{gap:7px}\n}\n@media(max-height:490px){\n.ang-room .ang-listening{padding-bottom:max(4px,env(safe-area-inset-bottom));gap:4px}\n.ang-room .ang-listening>button{top:7px}\n.ang-caption{font-size:16px;line-height:1.35;padding:.27em .65em;margin-bottom:1px}\n.ang-room .ang-listening small{position:absolute;top:10px;max-width:48vw}\n.ang-timeline{font-size:11px;width:300px}\n}\n\n.ang-deck:has(.ang-screen:not([hidden])){width:min(1400px,96vw)}\n.ang-screen{background:#191c1b;overflow:auto;max-height:calc(95dvh - 126px);padding:0;border:6px solid #191b1b;box-shadow:0 0 0 1px #b39157;overscroll-behavior:contain;touch-action:pan-x pan-y;user-select:none}\n.ang-screen canvas{width:100%;max-width:none;cursor:zoom-in}\n.ang-screen.ang-native canvas{width:max(100%,1714px);cursor:zoom-out}\n.ang-deck .ang-ledge .ang-zoom{margin-left:auto;margin-right:7px;padding:4px 12px}\n@media(max-width:560px){.ang-deck:has(.ang-screen:not([hidden])){width:calc(100vw - 24px);padding:11px}\n.ang-deck .ang-ledge:has(.ang-zoom:not([hidden])){gap:3px}\n.ang-deck .ang-ledge:has(.ang-zoom:not([hidden])) button{padding:4px 7px;font-size:12px;letter-spacing:0}}\n\n.ang-room .ang-listening .ang-options{position:absolute;top:14px;left:max(15px,env(safe-area-inset-left));display:flex;gap:7px;align-items:center}\n.ang-room .ang-listening .ang-options button{position:static;min-width:0;font-size:13px;letter-spacing:.025em;padding-inline:14px}\n.ang-room .ang-listening .ang-tone[aria-pressed=true]{color:#fff1d0;background:#61301fed;border-color:#e8b678}\n.ang-room .ang-listening .ang-tone[hidden]{display:none!important}\n@media(max-height:490px){.ang-room .ang-listening .ang-options{top:7px}}\n@media(max-width:600px){.ang-room .ang-listening .ang-options{left:max(7px,env(safe-area-inset-left));gap:4px}\n.ang-room .ang-listening .ang-options button{padding-inline:9px;font-size:12px}\n.ang-room .ang-listening>button{right:max(7px,env(safe-area-inset-right))}}\n@media(max-width:690px) and (max-height:490px){.ang-room .ang-listening small{top:50px;white-space:nowrap;max-width:90vw}}\n\n\n.ang-click[hidden]{display:none!important}\n.ang-click:not([hidden]){animation-duration:4.8s;text-shadow:0 2px 5px #140a04;max-width:100vw;background:linear-gradient(90deg,transparent,#16130ff0 16%,#17130ff0 84%,transparent)}\n.ang-click b{padding-left:.24em;color:#ffdb94;display:flex;align-items:center;gap:14px}\n.ang-click b:before,.ang-click b:after{content:\"\";height:1px;width:clamp(20px,9vw,58px);background:linear-gradient(90deg,transparent,#e3ba74)}\n.ang-click b:after{transform:rotate(180deg)}\n.ang-click span{font-size:clamp(12px,3.6vw,15px);letter-spacing:.04em}\n#game.ang-crossing #start-panel{visibility:hidden!important}\n.ang-room.ang-entering>.ang-ledge,.ang-room.ang-entering>.ang-walk,.ang-room.ang-entering>.ang-actions{visibility:hidden}\n.ang-room.ang-entering .ang-stage,.ang-room.ang-entering .ang-stage canvas{pointer-events:none!important}\n@media(prefers-reduced-motion:reduce){.ang-click:not([hidden]){animation:none}}\n\n.ang-room.ang-entering .ang-stage:after{opacity:var(--entry-shade,1)}\n\n.ang-room>.ang-ledge .ang-clock-paused:not([hidden]){display:block;margin-top:3px;font:500 11px/1.45 system-ui,sans-serif;letter-spacing:.09em;color:#ffeac0;text-shadow:0 1px 4px #160a03,0 0 6px #160a03}\n\n.ang-room .ang-listening{pointer-events:none}\n.ang-shelf{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;width:min(620px,96vw)}\n.ang-room .ang-listening .ang-pick{flex-direction:column;justify-content:flex-start;gap:4px;min-width:0;min-height:0;padding:5px 4px 6px;border-radius:6px;font-size:12px;line-height:1.3;letter-spacing:.02em}\n.ang-pick img{display:block;width:100%;height:46px;object-fit:cover;border-radius:3px;pointer-events:none}\n.ang-pick span{display:block;text-align:center;overflow-wrap:anywhere}\n.ang-room .ang-listening .ang-pick[aria-pressed=\"true\"]{color:#fff1d0;background:#61301fed;border-color:#f1d6a1}\n@media(max-width:600px){.ang-shelf{gap:4px}.ang-room .ang-listening .ang-pick{font-size:11px;padding:4px 2px 5px}.ang-pick img{height:38px}}\n@media(max-height:490px){.ang-pick img{display:none}}\n";
function hotelRules(storage,announce,localKey='delulu.angu.achievements.1'){
  const tapes=['laundry','brick','sea','night','roof'];
  const cards=[
    __loc(['tv',null,null,null],{"1":"achievement.bronze","2":"achievement.tv_name","3":"achievement.tv_condition"}),
    __loc(['parade',null,null,null],{"1":"achievement.silver","2":"achievement.parade_name","3":"achievement.parade_condition"}),
    __loc(['sideB',null,null,null],{"1":"achievement.silver","2":"achievement.sideB_name","3":"achievement.sideB_condition"}),
    __loc(['hotel',null,null,null],{"1":"achievement.gold","2":"achievement.hotel_name","3":"achievement.hotel_condition"}),
    __loc(['pit',null,null,null],{"1":"achievement.bronze","2":"achievement.pit_name","3":"achievement.pit_condition"}),
    __loc(['nap',null,null,null],{"1":"achievement.bronze","2":"achievement.nap_name","3":"achievement.nap_condition"}),
    __loc(['safe',null,null,null],{"1":"achievement.gold","2":"achievement.safe_name","3":"achievement.safe_condition"}),
    __loc(['film',null,null,null],{"1":"achievement.silver","2":"achievement.film_name","3":"achievement.film_condition"}),
    __loc(['dream',null,null,null],{"1":"achievement.silver","2":"achievement.dream_name","3":"achievement.dream_condition"}),
    __loc(['clean',null,null,null],{"1":"achievement.gold","2":"achievement.clean_name","3":"achievement.clean_condition"}),
    __loc(['cat',null,null,null],{"1":"achievement.bronze","2":"achievement.cat_name","3":"achievement.cat_condition"}),
    __loc(['room',null,null,null],{"1":"achievement.gold","2":"achievement.room_name","3":"achievement.room_condition"})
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
  function tv(now,video,aimed,receiver=video){
    if(!aimed || !video || !Number.isFinite(video.duration) || video.duration<=0 ||
       video.paused || video.ended || !Number.isFinite(video.currentTime)) {
      reset();return;
    }
    const time=video.currentTime, length=video.duration;
    // A looping video may briefly lose its decoded frame while seeking to zero.
    // Preserve the last sample at that boundary, but grant no time for buffering.
    if(video.readyState<2){
      if(!video.loop || previous?.receiver!==receiver || previous?.video!==video ||
         previous.time<length*.8 || time>length*.2 || now-previous.now>1000)reset();
      return;
    }
    if(previous && previous.video===video && previous.receiver===receiver && previous.length===length){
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
    previous={time,length,video,now,receiver};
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


// Only the natural end of the roll (audio or silent clock) unlocks another stay.
function finishCredits(book,mode,finished){
 if(mode==='roll'&&finished===true&&book.eligible&&!book.creditsSeen){
   book.creditsSeen=true;book.save()
 }
}
function restartStay(book){
 if(!book.creditsSeen||!book.saved)return false;
 // Keep the previous register intact if the replacement cannot be persisted.
 const next=Object.assign(Object.create(Object.getPrototypeOf(book)),book,{
   recorded:new Set(),completed:null,baseline:0,preview:false,ms:0,since:null,
   current:null,elapsed:0,finishStings:null,stingBase:book.stings
 });
 next.updateTestStay();next.save();
 if(!next.saved)return false;
 Object.assign(book,next);return true
}
function askRestart(book){
 if(!book.creditsSeen)return;
 if(!confirm(__t("retry.line_001")))return;
 if(!book.restart()){alert(__t("retry.line_002"));return}
 if(location.hash)history.replaceState(null,'',location.pathname+location.search);
 location.reload()
}

function createShare(ui,medal,preview){
 const {rules,make,text,button,$}=ui;
 const doc=document;
 let book=null,painted='',file=null,href='',lastFocus=null,version=0;
 const target=preview?$('#checkout-demo'):$('#ending .paper .registration');
 const strip=doc.createElement('section');strip.className='ang-awards';strip.setAttribute('aria-label',__ui("album.line_001"));
 if(target)target.before(strip);
 const row=make('div','ang-summary',strip);
 const tally=text(row,'b',__ui("album.line_001"));
 const mini=make('div','ang-badges',strip);
 const viewButton=button(row,__ui("album.line_002"),()=>open());viewButton.className='ang-show';
 const hint=text(strip,'small',__ui("album.line_003"));
 const overlay=make('dialog','ang-export',doc.body);
 const header=make('div','ang-ctrl',overlay);text(header,'b',__ui("album.line_004"));
 const x=button(header,__ui("album.line_005"),()=>overlay.close());
 const art=make('img','ang-image',overlay);art.alt=__ui("album.line_006");
 const bar=make('div','ang-sharebar',overlay);
 const opt=make('label','',bar);const check=make('input','',opt);check.type='checkbox';const optText=text(opt,'span',__t("album.line_007"));__change(()=>{optText.textContent=__t("album.line_007")});
 const download=text(bar,'a',__ui("album.line_008"));download.download='Delulu-Achievements.png';
 const share=button(bar,__ui("album.line_009"),async()=>{
   if(!file)return;
   try{await navigator.share({files:[file],get title(){return __t("album.line_010")}})}
   catch(e){if(e.name!=='AbortError')msg.textContent=__t("album.line_011")}
 });share.hidden=true;
 const msg=make('div','ang-sharemsg',overlay);msg.setAttribute('role','status');
 function count(){return Object.keys(rules.earned).length}
 function refresh(){
   const stamp=JSON.stringify(rules.earned);if(painted===stamp)return;
   painted=stamp;tally.textContent=__t("album.line_021",{count:count(),total:rules.cards.length});mini.replaceChildren();
   for(const [id,tier,title] of rules.cards){
     const won=!!rules.earned[id],name=!won&&['room','cat'].includes(id)?__t("album.line_012"):title;
     const b=button(mini,'',()=>open());b.setAttribute('aria-label',name+'，'+(won?__t("album.line_013"):__t("album.line_014")));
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
   type(__t("album.hotel"),540,113,31,gold,'center','normal','Georgia,serif');
   type(__t("album.line_015"),540,216,73,cream,'center');
   rect(100,269,273,2,gold);rect(707,269,273,2,gold);diamond(387,270,5);diamond(693,270,5);
   type(__t("album.line_020",{count:count(),total:rules.cards.length}),540,282,34,gold,'center');
   const paper=ctx.createLinearGradient(82,0,994,0);paper.addColorStop(0,'#e6cea5');paper.addColorStop(.42,'#fff1d1');paper.addColorStop(1,'#eedab5');
   rect(78,343,924,790,paper);stroke(87,352,906,772,'#996e40',2);
   rules.cards.forEach(([id,tier,name,desc],i)=>{
     const y=375+Math.floor(i/2)*121,x=110+(i%2)*445,done=!!rules.earned[id],hidden=!done&&['room','cat'].includes(id);
     if(i>=2){ctx.save();ctx.setLineDash([5,7]);ctx.strokeStyle='#92714b77';ctx.beginPath();ctx.moveTo(x,y-1);ctx.lineTo(x+407,y-1);ctx.stroke();ctx.restore()}
     ctx.drawImage(medal(id,tier,!done),x,y+11,96,96);
     type(hidden?'？？？':name,x+114,y+52,33,done?ink:'#715e47','left','bold',undefined,288);
     type(done?__t("album.line_019",{tier:tier}):hidden?__t("album.line_016"):__t("album.line_014"),x+115,y+90,23,done?'#89421f':'#80684c');
   });
   const signature=check.checked&&book?.guest?String(book.guest):__t("album.line_017");
   type(signature,540,1222,41,cream,'center','600',undefined,824);
   type('✦    1 9 2 8    ✦',540,1271,23,gold,'center','normal','Georgia,serif');
   c.toBlob(blob=>{
     if(version!==gen||!overlay.open)return;
     if(!blob){msg.textContent=__t("album.line_018");return}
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
 const medalTier={"tv":"bronze","parade":"silver","sideB":"silver","hotel":"gold","pit":"bronze","nap":"bronze","safe":"gold","film":"silver","dream":"silver","clean":"gold","cat":"bronze","room":"gold"};
 function medal(id,tier,locked){
   const c=doc.createElement('canvas');c.width=c.height=168;c.className='ang-medal';c.setAttribute('aria-hidden','true');
   const ctx=c.getContext('2d');ctx.scale(2,2);ctx.translate(42,42);
   const [lo,mid,hi,ink]=locked?['#b9a784','#e0d3b5','#f7edcf','#948265']:({
     gold:['#996320','#ebbd5c','#fff4bc','#855016'],silver:['#55706d','#b5c9bc','#ffffe8','#385552'],bronze:['#97512d','#d38a56','#ffdb9b','#69351e']})[medalTier[id]];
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
     ctx.beginPath();ctx.moveTo(-17,-16);ctx.lineTo(-6,-9);ctx.lineTo(5,-9);ctx.lineTo(17,-16);ctx.lineTo(16,6);ctx.quadraticCurveTo(1,21,-16,6);ctx.closePath();ctx.stroke();circle(-7,0,3,locked?ink:"#208ade");circle(7,0,3,locked?ink:"#e89118");ctx.lineWidth=1.65;circle(-7,0,6);line(-13,1,-17,10,-20,9,-22,4);line(-7,12,-7,20,7,12,7,20,-7,12);line(-2,5,0,7,2,5);line(-10,5,-21,3);line(10,5,21,3);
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
   sound.hidden=true;sound.replaceChildren();
   text(sound,'b',__t("gate.click"));text(sound,'span',__t("gate.unlocked"));
   void sound.offsetWidth;sound.hidden=false;
   fade=setTimeout(()=>{sound.hidden=true},4800);
   try{latch?.()?.catch?.(()=>{})}catch{}
 }
 const stack=[];let timer;
 function notify(card){
   if(card){share?.refresh();stack.push(card);}
   if(timer||!stack.length||doc.hidden)return;
   const [id,rank,name]=stack.shift();
   pop.replaceChildren(medal(id,rank,false));const box=make('div','',pop);
   text(box,'small',__t("achievement.line_048",{tier:rank}));text(box,'strong',name);
   pop.classList.add('show');
   timer=setTimeout(()=>{pop.classList.remove('show');timer=setTimeout(()=>{timer=null;notify()},320)},3450);
 }
 let share;let store;try{store=showcase?new Map():localStorage}catch{}
 if(showcase)store={getItem:()=>null,setItem(){}};
 const rules=hotelRules(store,notify);
 const folio=$('#folio'), nav=$('#guest-map nav');
 const tab=button(nav,__ui("achievement.line_037"),open);tab.className='ang-tab';tab.setAttribute('aria-pressed','false');
 const panel=make('section','ang-ledger',nav.parentElement);panel.hidden=true;panel.setAttribute('aria-label',__t("achievement.line_038"));
 function draw(){
   panel.replaceChildren();
   const count=Object.keys(rules.earned).length;
   const heading=make('div','ang-title',panel);text(heading,'span',__ui("achievement.line_039"));text(heading,'b',count+' / '+rules.cards.length);
   for(const [key,tier,name,condition] of rules.cards){
     const done=rules.earned[key],secret=!done&&['room','cat'].includes(key),row=make('div','ang-row'+(done?' done':''),panel);
     row.append(medal(key,tier,!done));
     const mid=make('div','ang-copy',row);
     const nameBox=text(mid,'strong',secret?'？？？':name);text(nameBox,'small',tier);
     text(mid,'div',secret?(key==='room'?__t("achievement.line_040"):__t("achievement.line_041")):condition);
     const [n,max]=rules.progress[key];
     const end=make('div','ang-state',row);
     if(done){text(end,'b',__t("achievement.line_042"));text(end,'time',new Date(done).toLocaleDateString(__lang))}
     else if(secret||max===1)text(end,'small',secret?__t("achievement.line_043"):__t("achievement.line_044"));
     else{
       text(end,'b',key==='tv'?n+'%':Math.min(n,max)+' / '+max);
       const bar=make('progress','',end);bar.max=max;bar.value=n;bar.setAttribute('aria-label',name);
     }
   }
   button(panel,__ui("achievement.line_045"),()=>share.open()).className='ang-album-export';share.refresh();
   text(panel,'div',rules.saved?__ui("achievement.line_046"):__ui("achievement.line_047")).className='ang-foot';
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



function displayDesk(ctx,pic,w,h){
 const width=pic.naturalWidth||pic.width,height=pic.naturalHeight||pic.height;
 if(!width||!height)return;
 const k=Math.min(w/width,h/height);
 ctx.fillStyle='#191c1b';ctx.fillRect(0,0,w,h);
 ctx.drawImage(pic,(w-k*width)/2,(h-k*height)/2,k*width,k*height)
}

function publicRows(csv){
   const table=[],row=[];let field='',quoted=false;
   if(typeof csv!=='string'||csv.length>3000000)throw Error('Invalid guestbook response');
   csv=csv.replace(/^\uFEFF/,'');
   for(let i=0;i<csv.length;i++){
     const ch=csv[i];
     if(quoted){
       if(ch!=='"')field+=ch;
       else if(csv[i+1]==='"'){field+='"';i++}
       else quoted=false
     }else if(ch==='"'&&!field)quoted=true;
     else if(ch===','){row.push(field);field=''}
     else if(ch==='\r'||ch==='\n'){
       row.push(field);table.push(row.splice(0));field='';
       if(ch==='\r'&&csv[i+1]==='\n')i++
     }else field+=ch
   }
   if(quoted)throw Error('Truncated guestbook');
   if(field||row.length)table.push([...row,field]);
   const labels=table.shift()?.map(c=>c.trim())||[];
   const columns=['名字','留言','隱藏'].map(k=>labels.indexOf(k));
   if(columns.some(i=>i<0||labels.lastIndexOf(labels[i])!==i))throw Error('Unknown columns');
   const [name,msg,flag]=columns,visible=[];
   for(const cells of table){
     if(cells.length!==labels.length||!['','false','否','0','不隱藏'].includes(cells[flag].trim().toLowerCase()))continue;
     const body=cells[msg].trim();if(!body)continue;
     visible.push({by:cells[name].trim()||__t("board.line_001"),body})
   }
   return visible.reverse()
 }
// All cue times refer to the original recording, never to the loading animation.
const tapeCaptions={
 laundry:[
   __loc([2.5,3.75,null],{"2":"tapeVoice.laundry_001"}),
   __loc([4.3,6.85,null],{"2":"tapeVoice.laundry_002"}),
   __loc([7.3,9.55,null],{"2":"tapeVoice.laundry_003"}),
   __loc([10,11.3,null],{"2":"tapeVoice.laundry_004"}),
   __loc([11.3,13.3,null],{"2":"tapeVoice.laundry_005"}),
   __loc([13.3,15.7,null],{"2":"tapeVoice.laundry_006"}),
   __loc([15.7,17.55,null],{"2":"tapeVoice.laundry_007"}),
   __loc([17.8,19.45,null],{"2":"tapeVoice.laundry_008"}),
   __loc([20.3,21.65,null],{"2":"tapeVoice.laundry_009"}),
   __loc([22.2,23.34,null],{"2":"tapeVoice.laundry_010"}),
   __loc([23.34,25.55,null],{"2":"tapeVoice.laundry_011"}),
   __loc([27.3,28.45,null],{"2":"tapeVoice.laundry_012"}),
   __loc([29.1,30.15,null],{"2":"tapeVoice.laundry_013"})
 ],
 brick:[
   __loc([1.7,4.15,null],{"2":"tapeVoice.brick_001"}),
   __loc([4.15,5.83,null],{"2":"tapeVoice.brick_002"}),
   __loc([5.83,8.35,null],{"2":"tapeVoice.brick_003"}),
   __loc([9.1,10.1,null],{"2":"tapeVoice.brick_004"}),
   __loc([10.1,11.4,null],{"2":"tapeVoice.brick_005"}),
   __loc([11.4,13.95,null],{"2":"tapeVoice.brick_006"}),
   __loc([14.8,17.2,null],{"2":"tapeVoice.brick_007"}),
   __loc([17.2,19.45,null],{"2":"tapeVoice.brick_008"}),
   __loc([20.4,22.85,null],{"2":"tapeVoice.brick_009"}),
   __loc([22.85,25.15,null],{"2":"tapeVoice.brick_010"}),
   __loc([26.4,28.68,null],{"2":"tapeVoice.brick_011"}),
   __loc([28.68,30.03,null],{"2":"tapeVoice.brick_012"}),
   __loc([30.03,31.49,null],{"2":"tapeVoice.brick_013"}),
   __loc([31.49,34.25,null],{"2":"tapeVoice.brick_014"}),
   __loc([36.8,38.03,null],{"2":"tapeVoice.brick_015"}),
   __loc([38.03,40.85,null],{"2":"tapeVoice.brick_016"}),
   __loc([41.7,44.05,null],{"2":"tapeVoice.brick_017"}),
   __loc([45.4,47.4,null],{"2":"tapeVoice.brick_018"}),
   __loc([47.4,50.58,null],{"2":"tapeVoice.brick_019"}),
   __loc([50.58,52.75,null],{"2":"tapeVoice.brick_020"}),
   __loc([54.5,58.05,null],{"2":"tapeVoice.brick_021"}),
   __loc([58.9,61.9,null],{"2":"tapeVoice.brick_022"}),
   __loc([61.9,64.35,null],{"2":"tapeVoice.brick_023"}),
   __loc([64.9,68.05,null],{"2":"tapeVoice.brick_024"}),
   __loc([69.5,70.98,null],{"2":"tapeVoice.brick_025"}),
   __loc([70.98,72.35,null],{"2":"tapeVoice.brick_026"}),
   __loc([74,76.52,null],{"2":"tapeVoice.brick_027"}),
   __loc([76.52,78,null],{"2":"tapeVoice.brick_028"}),
   __loc([78,79.45,null],{"2":"tapeVoice.brick_029"}),
   __loc([80.2,82.45,null],{"2":"tapeVoice.brick_030"})
 ],
 sea:[
   __loc([1.5,4.25,null],{"2":"tapeVoice.sea_001"}),
   __loc([5.4,9.02,null],{"2":"tapeVoice.sea_002"}),
   __loc([9.02,10.91,null],{"2":"tapeVoice.sea_003"}),
   __loc([10.91,13.05,null],{"2":"tapeVoice.sea_004"}),
   __loc([13.8,17.35,null],{"2":"tapeVoice.sea_005"}),
   __loc([18.5,21.07,null],{"2":"tapeVoice.sea_006"}),
   __loc([21.07,23.03,null],{"2":"tapeVoice.sea_007"}),
   __loc([23.03,27.05,null],{"2":"tapeVoice.sea_008"}),
   __loc([28.8,30.89,null],{"2":"tapeVoice.sea_009"}),
   __loc([30.89,34.25,null],{"2":"tapeVoice.sea_010"}),
   __loc([36,38.55,null],{"2":"tapeVoice.sea_011"}),
   __loc([40.3,43.17,null],{"2":"tapeVoice.sea_012"}),
   __loc([43.17,44.65,null],{"2":"tapeVoice.sea_013"}),
   __loc([45.3,46.68,null],{"2":"tapeVoice.sea_014"}),
   __loc([46.68,49.25,null],{"2":"tapeVoice.sea_015"}),
   __loc([49.7,50.52,null],{"2":"tapeVoice.sea_016"}),
   __loc([50.52,53.95,null],{"2":"tapeVoice.sea_017"}),
   __loc([55.6,58.42,null],{"2":"tapeVoice.sea_018"}),
   __loc([58.42,60.16,null],{"2":"tapeVoice.sea_019"}),
   __loc([60.16,62.15,null],{"2":"tapeVoice.sea_020"}),
   __loc([62.15,64.35,null],{"2":"tapeVoice.sea_021"}),
   __loc([65.6,68.72,null],{"2":"tapeVoice.sea_022"}),
   __loc([68.72,71.59,null],{"2":"tapeVoice.sea_023"}),
   __loc([71.59,72.9,null],{"2":"tapeVoice.sea_024"}),
   __loc([72.9,75.95,null],{"2":"tapeVoice.sea_025"}),
   __loc([76.8,79.05,null],{"2":"tapeVoice.sea_026"}),
   __loc([79.1,80.95,null],{"2":"tapeVoice.sea_027"}),
   __loc([81.9,83.19,null],{"2":"tapeVoice.sea_028"}),
   __loc([83.19,86.29,null],{"2":"tapeVoice.sea_029"}),
   __loc([86.29,89.28,null],{"2":"tapeVoice.sea_030"}),
   __loc([89.28,90.52,null],{"2":"tapeVoice.sea_031"}),
   __loc([90.52,92.15,null],{"2":"tapeVoice.sea_032"}),
   __loc([92.7,95.71,null],{"2":"tapeVoice.sea_033"}),
   __loc([95.71,99.45,null],{"2":"tapeVoice.sea_034"}),
   __loc([100.5,102.35,null],{"2":"tapeVoice.sea_035"}),
   __loc([105.2,108.92,null],{"2":"tapeVoice.sea_036"}),
   __loc([108.92,112.42,null],{"2":"tapeVoice.sea_037"}),
   __loc([112.42,114.25,null],{"2":"tapeVoice.sea_038"}),
   __loc([115.8,120.21,null],{"2":"tapeVoice.sea_039"}),
   __loc([120.21,121.85,null],{"2":"tapeVoice.sea_040"}),
   __loc([122.5,124.65,null],{"2":"tapeVoice.sea_041"}),
   __loc([125.4,126.44,null],{"2":"tapeVoice.sea_042"})
 ],
 night:[
   __loc([1.2,3.05,null],{"2":"tapeVoice.night_001"}),
   __loc([3.05,5.15,null],{"2":"tapeVoice.night_002"}),
   __loc([6,8.75,null],{"2":"tapeVoice.night_003"}),
   __loc([9.3,11.65,null],{"2":"tapeVoice.night_004"}),
   __loc([12.1,13.15,null],{"2":"tapeVoice.night_005"}),
   __loc([13.4,14.95,null],{"2":"tapeVoice.night_006"}),
   __loc([14.95,16.75,null],{"2":"tapeVoice.night_007"}),
   __loc([18,21.11,null],{"2":"tapeVoice.night_008"}),
   __loc([21.11,22.88,null],{"2":"tapeVoice.night_009"}),
   __loc([22.88,25.55,null],{"2":"tapeVoice.night_010"}),
   __loc([26.5,28.05,null],{"2":"tapeVoice.night_011"}),
   __loc([28.05,29.89,null],{"2":"tapeVoice.night_012"}),
   __loc([29.89,31.85,null],{"2":"tapeVoice.night_013"}),
   __loc([31.85,33.91,null],{"2":"tapeVoice.night_014"}),
   __loc([33.91,35.75,null],{"2":"tapeVoice.night_015"}),
   __loc([36.8,39.38,null],{"2":"tapeVoice.night_016"}),
   __loc([39.38,40.95,null],{"2":"tapeVoice.night_017"}),
   __loc([42.5,43.54,null],{"2":"tapeVoice.night_018"}),
   __loc([43.6,45.35,null],{"2":"tapeVoice.night_019"}),
   __loc([45.6,49.13,null],{"2":"tapeVoice.night_020"}),
   __loc([49.13,53.05,null],{"2":"tapeVoice.night_021"}),
   __loc([53.4,55.35,null],{"2":"tapeVoice.night_022"}),
   __loc([55.35,57.09,null],{"2":"tapeVoice.night_023"}),
   __loc([57.09,59.25,null],{"2":"tapeVoice.night_024"}),
   __loc([61,63.45,null],{"2":"tapeVoice.night_025"}),
   __loc([64.2,66.85,null],{"2":"tapeVoice.night_026"}),
   __loc([67.5,69.48,null],{"2":"tapeVoice.night_027"}),
   __loc([69.48,71.35,null],{"2":"tapeVoice.night_028"}),
   __loc([72.2,75.37,null],{"2":"tapeVoice.night_029"}),
   __loc([75.37,77.45,null],{"2":"tapeVoice.night_030"}),
   __loc([79.1,80.54,null],{"2":"tapeVoice.night_031"}),
   __loc([80.54,82.52,null],{"2":"tapeVoice.night_032"}),
   __loc([82.52,85.15,null],{"2":"tapeVoice.night_033"}),
   __loc([86.6,90.15,null],{"2":"tapeVoice.night_034"}),
   __loc([90.6,92.15,null],{"2":"tapeVoice.night_035"}),
   __loc([92.3,93.75,null],{"2":"tapeVoice.night_036"}),
   __loc([94.5,95.54,null],{"2":"tapeVoice.night_037"}),
   __loc([95.7,98.96,null],{"2":"tapeVoice.night_038"}),
   __loc([98.96,102.15,null],{"2":"tapeVoice.night_039"})
 ],
 roof:[
   __loc([1.6,2.49,null],{"2":"tapeVoice.roof_001"}),
   __loc([2.49,4.8,null],{"2":"tapeVoice.roof_002"}),
   __loc([4.8,6.6,null],{"2":"tapeVoice.roof_003"}),
   __loc([6.6,8.55,null],{"2":"tapeVoice.roof_004"}),
   __loc([10.5,11.95,null],{"2":"tapeVoice.roof_005"}),
   __loc([11.95,14.65,null],{"2":"tapeVoice.roof_006"}),
   __loc([15.9,17.18,null],{"2":"tapeVoice.roof_007"}),
   __loc([17.18,20.15,null],{"2":"tapeVoice.roof_008"}),
   __loc([21.2,22.89,null],{"2":"tapeVoice.roof_009"}),
   __loc([22.89,24.5,null],{"2":"tapeVoice.roof_010"}),
   __loc([24.5,26.55,null],{"2":"tapeVoice.roof_011"}),
   __loc([28.1,29.95,null],{"2":"tapeVoice.roof_012"}),
   __loc([30.7,32.05,null],{"2":"tapeVoice.roof_013"}),
   __loc([32.2,33.43,null],{"2":"tapeVoice.roof_014"}),
   __loc([33.43,35.15,null],{"2":"tapeVoice.roof_015"})
 ]
};
function captionAt(id,time){
 const rows=tapeCaptions[id];
 if(!Array.isArray(rows)||!Number.isFinite(time))return '';
 let lo=0,hi=rows.length;
 while(lo<hi){
   const mid=(lo+hi)>>>1;
   if(rows[mid][0]<=time)lo=mid+1;else hi=mid
 }
 const cue=rows[lo-1];
 return cue&&time<cue[1]?cue[2]:''
}

// A note uses the existing 留言 field. Only byte-sized, bounded pen data, never HTML or URLs.
// Only the two visible questions on 安谷屋留言. No checkout or moderation fields.
const guestbookEndpoint='https://docs.google.com/forms/d/e/1FAIpQLSdko7TLhheXSXn7ls2yyMIiGhikjKWFN0rigiTHwbconxQSPw/formResponse';
const directForm=guestbookEndpoint.startsWith('https://docs.google.com/forms/d/e/');
const notePaper=['#ffebaa','#ffcfc2','#d2e6bf','#cfe4f2'];
const noteInk=['#342e32','#ad3032','#215b90','#22694e','#8b4788','#d07b23','#fffaf1'];
const inkLimit=6000;
function encodeNote(message,paper,paths){
 const body=message.trim();
 const bytes=[paper];
 for(const {ink,points} of paths)bytes.push(ink,...points,255);
 if(bytes.length>inkLimit)throw Error('Note too long');
 return (body?body+'\n':'')+'[DGH1:'+btoa(String.fromCharCode(...bytes))+']'
}
function decodeNote(row){
 const mark=row.body.lastIndexOf('[DGH1:');
 if(mark<0)return {...row,paths:[]};
 let body=row.body.slice(0,mark).trim();
 try{
   let encoded=row.body.slice(mark+6,-1);
   // One-line Google short answers carry a per-note reference and escaped line breaks.
   if(/^[a-f0-9]{32}:/.test(encoded)){
     encoded=encoded.slice(33);
     body=body.replace(/\\([\\n])/g,(_,ch)=>ch==='n'?'\n':ch)
   }
   if(!row.body.endsWith(']')||!encoded||encoded.length>inkLimit*4/3||!/^[a-zA-Z0-9+/]+={0,2}$/.test(encoded))throw Error();
   const bytes=Uint8Array.from(atob(encoded),c=>c.charCodeAt(0));
   const paper=bytes[0],paths=[];
   if(paper>=notePaper.length)throw Error();
   for(let k=1;k<bytes.length;){
     const ink=bytes[k++],points=[];
     if(ink>noteInk.length)throw Error();
     while(k<bytes.length&&bytes[k]!==255){
       if(bytes[k]>250||k+1>=bytes.length||bytes[k+1]>150)throw Error();
       points.push(bytes[k++],bytes[k++])
     }
     if(!points.length||bytes[k++]!==255)throw Error();
     paths.push({ink,points})
   }
   return {...row,body,paper,paths}
 }catch{return {...row,body:body||__t("drawing.line_001"),paths:[]}}
}
function drawNote(c,paths,paper,x,y,w){
 c.save();c.translate(x,y);c.scale(w/250,w/250);
 c.beginPath();c.rect(0,0,250,150);c.clip();c.fillStyle=notePaper[paper];c.fillRect(0,0,250,150);
 c.lineJoin=c.lineCap='round';
 for(const {ink,points:p} of paths){
   c.strokeStyle=noteInk[ink]||notePaper[paper];c.lineWidth=ink===noteInk.length?11:2.2;
   c.beginPath();c.moveTo(p[0],p[1]);
   if(p.length===2)c.lineTo(p[0]+.01,p[1]);
   for(let i=2;i<p.length-2;i+=2)c.quadraticCurveTo(p[i],p[i+1],(p[i]+p[i+2])/2,(p[i+1]+p[i+3])/2);
   c.lineTo(p.at(-2),p.at(-1));c.stroke()
 }
 c.restore()
}
async function submitNote(url,note,token){
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),18000);
 try{
   if(directForm&&url===guestbookEndpoint){
     if(!/^[a-f0-9]{32}$/.test(token))throw Error('Invalid note reference');
     const mark=note.body.lastIndexOf('[DGH1:');
     if(mark<0)throw Error('Missing drawing');
     const caption=note.body.slice(0,mark).trim().replaceAll('\\','\\\\').replace(/\r\n?|\n/g,'\\n');
     const body=(caption?caption+' ':'')+'[DGH1:'+token+':'+note.body.slice(mark+6);
     const fields=new URLSearchParams({'entry.1198508299':note.by,'entry.1752631561':body});
     const result=await fetch(url,{method:'POST',mode:'no-cors',body:fields,credentials:'omit',referrerPolicy:'no-referrer',signal:controller.signal});
     if(result.type!=='opaque'&&!result.ok)throw Error('Form unavailable');
     // A browser cannot read a cross-origin Forms receipt. Wait for this exact public row.
     return {by:note.by,body}
   }
   const response=await fetch(url,{method:'POST',body:new URLSearchParams({name:note.by,message:note.body,token}),signal:controller.signal,credentials:'omit',referrerPolicy:'no-referrer'});
   if(!response.ok)throw Error();
   const ack=await response.json();
   if(ack.ok!==true||ack.token!==token)throw Error()
 }finally{clearTimeout(timeout)}
}
function makeNotepad(ui,parent,onPost,online){
 const {make,text,button}=ui;
 const editor=make('section','ang-notepad',parent);editor.hidden=true;
 const paperBox=make('div','ang-sheet',editor);
 const paperTools=make('div','ang-row',paperBox);text(paperTools,'span',__ui("drawing.line_002"));
 const canvas=make('canvas','ang-pad',paperBox);canvas.width=750;canvas.height=450;
 canvas.setAttribute('aria-label',__ui("drawing.line_003"));
 const message=make('textarea','',paperBox);message.rows=2;message.maxLength=240;message.placeholder=__ui("drawing.line_004");message.setAttribute('aria-label',__ui("drawing.line_005"));
 const name=make('input','',paperBox);name.maxLength=24;name.placeholder=__ui("drawing.line_006");name.autocomplete='off';name.setAttribute('aria-label',__ui("drawing.line_007"));
 const palette=make('div','ang-palette',editor);
 const inkTools=make('div','ang-row',palette);
 const tools=make('div','ang-row',palette);
 let paper=0,ink=0,paths=[],active=null,used=1,busy=false,previous='',token='';
 const colors=(row,hex,names,fn)=>hex.map((color,i)=>{
   const b=button(row,'',()=>{if(!busy)fn(i)});b.className='ang-dot';b.style.setProperty('--pigment',color);
   b.title=names[i];b.setAttribute('aria-label',names[i]);return b
 });
 const papers=colors(paperTools,notePaper,[__ui("drawing.line_008"),__ui("drawing.line_009"),__ui("drawing.line_010"),__ui("drawing.line_011")],i=>{paper=i;redraw()});
 const pens=colors(inkTools,noteInk,[__ui("drawing.line_012"),__ui("drawing.line_013"),__ui("drawing.line_014"),__ui("drawing.line_015"),__ui("drawing.line_016"),__ui("drawing.line_017"),__ui("drawing.line_018")],i=>{ink=i;redraw()});
 const erase=button(tools,__ui("drawing.line_019"),()=>{ink=noteInk.length;redraw()});
 const undo=button(tools,__ui("drawing.line_020"),()=>{
   if(busy||active!==null||!paths.length)return;
   used-=paths.pop().points.length+2;redraw()
 });
 const wipe=button(tools,__ui("drawing.line_021"),()=>{if(!busy&&active===null){paths=[];used=1;redraw()}});
 const meter=text(palette,'small',''),notice=text(palette,'p',online?__ui("drawing.line_022"):__ui("drawing.line_023"));
 notice.className='ang-privacy';
 const commands=make('div','ang-row',palette);
 const post=button(commands,online?__ui("drawing.line_024"):__ui("drawing.line_025"),publish);post.className='ang-primary';
 const cancel=button(commands,__ui("drawing.line_026"),()=>toggle(false));
 const hint=text(palette,'p','');hint.setAttribute('role','status');
 function toggle(open){editor.hidden=!open;onPost.toggle(open);if(open)redraw()}
 function redraw(){
   paperBox.style.backgroundColor=notePaper[paper];
   papers.forEach((b,i)=>b.setAttribute('aria-pressed',String(paper===i)));
   [...pens,erase].forEach((b,i)=>b.setAttribute('aria-pressed',String(ink===i)));
   drawNote(canvas.getContext('2d'),paths,paper,0,0,canvas.width);
   undo.disabled=wipe.disabled=busy||!paths.length;
   meter.textContent=used>inkLimit-4?__t("drawing.line_027"):used>inkLimit*.75?__t("drawing.line_036",{percent:Math.floor(100*(inkLimit-used)/inkLimit)}):__t("drawing.line_028")
 }
 function point(e){
   const r=canvas.getBoundingClientRect();
   if(!r.width||!r.height)return;
   const x=Math.max(0,Math.min(250,Math.round(250*(e.clientX-r.left)/r.width)));
   const y=Math.max(0,Math.min(150,Math.round(150*(e.clientY-r.top)/r.height)));
   const p=paths.at(-1).points;
   if(used+2>inkLimit||p.length&&Math.hypot(x-p.at(-2),y-p.at(-1))<1.4)return;
   p.push(x,y);used+=2
 }
 canvas.onpointerdown=e=>{
   if(busy||active!==null||e.button!==0||used+4>inkLimit||ink===noteInk.length&&!paths.length)return;
   e.preventDefault();canvas.setPointerCapture(e.pointerId);active=e.pointerId;
   paths.push({ink,points:[]});used+=2;point(e);redraw()
 };
 canvas.onpointermove=e=>{
   if(e.pointerId!==active)return;
   const samples=e.getCoalescedEvents?.();
   if(samples?.length)for(const sample of samples)point(sample);else point(e);
   redraw()
 };
 canvas.onpointercancel=canvas.onlostpointercapture=canvas.onpointerup=e=>{
   if(e.pointerId!==active)return;
   if(e.type==='pointerup')point(e);
   active=null;redraw()
 };
 function hasDrawing(){
   if(!paths.length)return false;
   if(!paths.some(p=>p.ink===noteInk.length))return true;
   const data=canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data;
   const background=parseInt(notePaper[paper].slice(1),16);
   for(let i=0;i<data.length;i+=4){
     if((data[i]<<16|data[i+1]<<8|data[i+2])!==background)return true
   }
   return false
 }
 async function publish(){
   if(busy||active!==null)return;
   const body=message.value.trim(),by=name.value.trim()||__t("drawing.line_029");
   if(!body&&!hasDrawing()){hint.textContent=__t("drawing.line_030");return}
   if(/^[=+\-@]/.test(by)||/^[=+\-@]/.test(body)){hint.textContent=__t("drawing.line_031");return}
   if(body.includes('[DGH1:')){hint.textContent=__t("drawing.line_032");return}
   const row={by,body:encodeNote(body,paper,paths)};
   const now=JSON.stringify(row);
   if(online&&previous!==now){
     previous=now;token=Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('')
   }
   busy=true;post.disabled=message.disabled=name.disabled=cancel.disabled=erase.disabled=true;redraw();
   hint.textContent=online?__t("drawing.line_033"):'';
   try{
     const waiting=online?await submitNote(guestbookEndpoint,row,token):null;
     onPost.pin(row,waiting);
     previous='';paths=[];used=1;message.value=name.value=hint.textContent='';ink=0;toggle(false)
   }catch{hint.textContent=online?__t("drawing.line_034"):__t("drawing.line_035")}
   finally{busy=false;post.disabled=message.disabled=name.disabled=cancel.disabled=erase.disabled=false;redraw()}
 }
 return {toggle,editor}
}
// The hotel album and world collectibles use these same JPGs and vertical crops.
const rojoCatalog=[
 {id:'laundry',get name(){return __t("tapes.laundry_title")},focus:.31},
 {id:'brick',get name(){return __t("tapes.brick_title")},focus:.54},
 {id:'sea',get name(){return __t("tapes.sea_title")},focus:.37},
 {id:'night',get name(){return __t("tapes.night_title")},focus:.47},
 {id:'roof',get name(){return __t("tapes.roof_title")},focus:.27}
];
function tapeSources(config,id){
 const voice=config.audio?.[id]||'';
 const stock='./assets/angu/tapes/'+id;
 const mix=config.tapeMix?.[id]??(voice===stock+'.mp3'?stock+'-rojo.mp3':'');
 return {voice,mix,art:config.tapeArt?.[id]||'./assets/tapes/'+id+'.jpg'}
}
// Use the album's 512 x 328 layout. The reels are separate moving parts.
function paintRojoFace(c,i,image){
 const fill=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)};
 const circle=(x,y,r,color)=>{c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fillStyle=color;c.fill()};
 c.save();c.scale(2,2);
 fill(0,0,512,328,'#241f24');fill(5,5,502,318,'#554e43');fill(10,10,492,308,'#201d20');
 fill(27,24,458,214,'#f8ddac');
 if(image){
   const w=image.naturalWidth||image.width,h=image.naturalHeight||image.height;
   const slice=w*204/448;
   c.drawImage(image,0,(h-slice)*rojoCatalog[i].focus,w,slice,32,29,448,204)
 }else{
   fill(32,29,448,204,'#a6462a');
   c.fillStyle='#fff1c8';c.font='bold 27px serif';c.fillText(rojoCatalog[i].name,209,91)
 }
 fill(41,39,107,34,'#f5deb0');c.fillStyle='#6a271a';c.font='bold 21px Georgia,serif';
 c.fillText(__t("props.tape",{index:i+1}),49,63);
 c.beginPath();c.roundRect(55,117,402,100,41);c.fillStyle='#1c1a1c';c.fill();
 c.strokeStyle='#dcc398';c.lineWidth=4;c.stroke();
 fill(196,137,120,60,'#ac7747');fill(208,146,96,42,'#574234');fill(238,146,37,42,'#26191c');
 for(let j=0;j<5;j++)fill(220+j*18,138,2,8,'#e2ca99');
 for(const x of [15,497])for(const y of [14,314])circle(x,y,5,'#ae8c57');
 for(let j=0;j<5;j++)fill(88,259+j*11,336,4,'#483d36');
 for(const x of [45,467])circle(x,281,10,'#0e0e10');
 c.restore()
}

// The mechanism shares the animation's clock, never the voice track's clock.
const returnMS=2150,insertMS=3720,deckHz=32000;
function deckCues(swap,compact=false,recordedClick=false){
 // The new mixes already start with the recordist’s own play click.
 if(recordedClick&&compact)return [];
 if(compact)return swap?[[0,'eject'],[315,'seat'],[540,'lock']]:[[0,'seat'],[225,'lock']];
 const start=swap?returnMS:0;
 return [
   ...(swap?[[0,'eject'],[returnMS*.114,'pull'],[returnMS*.802,'rack']]:[[0,'open']]),
   [start+insertMS*.181,'lift'],
   [start+insertMS*.781,'slide'],
   [start+insertMS*.886,'seat'],
   ...(recordedClick?[]:[[start+insertMS*.948,'lock']])
 ]
}
// Offline PCM synthesis. Short impacts excite the shell, chassis and spring.
// Every cue is generated once, without requiring a network request or decoder.
function makeDeckClips(doorOnly=false){
 const rate=deckHz,frames=ms=>Math.round(ms*rate/1000);
 let seed=1928;
 function noise(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/2147483648-1}
 const clips={};
 const parts={
   key:[193,416,651,1078,1603,2571,4345,5615],
   case:[261,435,736,1256,2032,3412,5579,6930],
   body:[121,193,322,521,687,1021,1876,2803],
   spring:[787,1359,2136,3110,4121,5683,7309,9253]
 };
 let out;
 // Add a short resonant response to one mechanical contact.
 function knock(ms,part,power,scale=1){
   const start=frames(ms),metal=part==='spring',hollow=part==='body';
   const impulse=new Float32Array(frames(hollow?23:14));
   for(let i=0;i<impulse.length;i++)impulse[i]=noise()*Math.exp(-i/(rate*(hollow?.005:.0036)));
   impulse[0]+=2;
   for(const [j,f] of parts[part].entries()){
     const pitch=scale*f*(1+.035*noise());
     const decay=(metal?.010:hollow?.014:.0041)*(1-.069*j)*(1+.18*noise());
     const r=Math.exp(-1/(rate*decay)),angle=2*Math.PI*pitch/rate;
     const a=2*r*Math.cos(angle),b=r*r;
     const gain=power*(.85+.2*noise())*Math.sin(angle)*(j<3?.094:.058);
     const n=Math.min(out.length-start,Math.ceil(5.5*rate*decay));
     let x=0,y=0;
     for(let i=0;i<n;i++){
       const z=a*x-b*y+(i<impulse.length?impulse[i]:0);
       y=x;x=z;out[start+i]+=gain*z
     }
   }
   for(let i=0;i<impulse.length;i++)out[start+i]+=impulse[i]*power*(metal?.54:hollow?.10:.39)
 }
 // Uneven contact with the moulded guides: a scrape and a few individual ribs.
 function scrape(ms,len,level,rising){
   const start=frames(ms),n=frames(len);
   let smooth=0,base=0,burr=0;
   for(let i=0;i<n;i++){
     const t=i/n,f=rising?t:1-t;
     smooth+=(noise()-smooth)*(.11+.18*f);
     base+=(smooth-base)*.04;
     burr+=(noise()-burr)*.025;
     const ridges=.49+.25*Math.sin(22*f+45*f*f)+.21*Math.cos(80*f)+.26*Math.sin(145*f+34*f*f);
     out[start+i]+=(smooth-base)*level*Math.sin(t*Math.PI)**.77*ridges*(.57+Math.abs(burr)*5)
   }
 }
 function clip(key,ms,peak,build){
   out=new Float32Array(frames(ms));build();
   // Very short, damped reflections from the wooden desk.
   let max=0,last=0,low=0,mid=0;
   const room=new Float32Array(out.length);
   for(let j=0;j<26;j++){
     const d=frames(10+j*2.75+2*noise()),gain=.095*noise()*Math.exp(-j*.069);
     for(let i=d;i<out.length;i++)room[i]+=out[i-d]*gain
   }
   for(let i=0;i<out.length;i++){
     let x=out[i]+room[i]+.21*(out[i-129]||0)-.11*(out[i-247]||0)+.075*(out[i-453]||0);
     last+=.012*(x-last);
     low+=.21*(x-last-low);mid+=.62*(x-last-mid);
     out[i]=Math.tanh((.64*low+.51*mid+.31*(x-last))*.94)*Math.min(1,(out.length-i)/220);
     max=Math.max(max,Math.abs(out[i]))
   }
   for(let i=0;i<out.length;i++)out[i]*=peak/max;
   clips[key]=out
 }
 if(doorOnly){
   // The lock has two distinct beats, the pawl and the sliding bolt.
   clip('unlock',540,.68,()=>{
     knock(3,'key',.89,.83);knock(10,'spring',.52,.86);knock(17,'body',.68);
     scrape(52,132,1.12,true);knock(148,'case',.22);knock(174,'body',1.24,.83);
     knock(180,'key',1.21,.88);knock(189,'spring',.78,.74);
     knock(242,'body',.36,.73);knock(259,'spring',.18,.76)
   });
   clip('handle',720,.31,()=>{
     knock(2,'body',.38,.74);knock(15,'key',.56,.63);scrape(9,148,.6,false);
     knock(131,'key',.91,.68);knock(139,'body',1.16,.72);knock(149,'spring',.44,.57);
     scrape(181,393,.16,false);knock(407,'key',.26,.8);knock(415,'body',.46,.79)
   });
   return clips
 }
 function release(){
   knock(2,'key',1.03);knock(8,'body',.62);knock(19,'spring',.31);knock(28,'case',.22);
   scrape(11,107,1.01,true);knock(63,'case',.18);knock(73,'spring',.31);knock(81,'key',.38,.85)
 }
 clip('open',520,.45,()=>{
   release();knock(95,'body',.91);knock(100,'spring',.22);
   scrape(95,293,.17,false);knock(378,'case',.47);knock(392,'body',.59)
 });
 clip('eject',320,.60,()=>{
   release();knock(106,'body',1.11,.91);knock(111,'key',1.04,.9);
   knock(120,'case',.61);knock(127,'spring',.33);knock(152,'case',.27);
   scrape(108,69,.68,false);knock(181,'case',.2,1.09)
 });
 clip('pull',340,.20,()=>{
   knock(0,'case',.43);scrape(9,189,.41,false);knock(166,'case',.5,1.08);knock(190,'key',.27)
 });
 clip('rack',247,.25,()=>{
   knock(5,'case',.67);knock(21,'body',.86,1.06);knock(43,'case',.23,1.11);knock(62,'case',.12)
 });
 clip('lift',360,.135,()=>{
   knock(2,'case',.36,1.11);scrape(15,274,.51,true);knock(244,'case',.26,.85);knock(266,'case',.11)
 });
 clip('slide',400,.20,()=>{
   knock(4,'case',.37);knock(18,'key',.21);scrape(14,375,.33,true);
   for(let i=0;i<5;i++)knock(48+58*i+i*i*3,'case',.05+.018*i,1.1)
 });
 clip('seat',196,.43,()=>{
   knock(0,'case',1.04);knock(5,'body',.83,1.11);knock(23,'key',.49);knock(48,'case',.21,.91)
 });
 clip('lock',540,.63,()=>{
   scrape(0,187,.69,true);knock(83,'spring',.24);knock(73,'key',.74,1.1);
   knock(98,'case',.27);knock(133,'spring',.26);knock(155,'key',.35);knock(180,'body',1.29,.9);knock(188,'key',1.13,.84);
   knock(194,'case',.91);knock(200,'spring',.35,.89);knock(218,'case',.28);
   scrape(178,95,.73,false);knock(249,'key',.58,.9);knock(257,'body',.52);knock(275,'spring',.19)
 });
 return clips
}


// The Web Audio clock keeps even the short double strikes intact on slow frames.
function deckTransport(ctx){
 const bank=makeDeckClips(),buffers={},active=new Set();
 for(const [name,pcm] of Object.entries(bank)){
   const buffer=ctx.createBuffer(1,pcm.length,deckHz);
   buffer.getChannelData(0).set(pcm);
   buffers[name]=buffer
 }
 function cancel(){
   for(const voice of active){
     voice.onended=null;
     try{voice.stop()}catch{}
     voice.disconnect()
   }
   active.clear()
 }
 function play(swap,compact,recordedClick=false){
   cancel();
   const start=ctx.currentTime+.006;
   for(const [ms,key] of deckCues(swap,compact,recordedClick)){
     const voice=ctx.createBufferSource();
     voice.buffer=buffers[key];voice.connect(ctx.destination);
     active.add(voice);
     voice.onended=()=>{active.delete(voice);voice.disconnect()};
     voice.start(start+ms/1000)
   }
 }
 return {play,cancel}
}


// A bird can call from either of the two forest windows. Pan follows camera yaw.
function windowMix(x,z,yaw,side){
 const dx=(side?-3.04:-1.35)-x,dz=(side?-.57:-2.56)-z;
 const d=Math.max(.1,Math.hypot(dx,dz));
 const pan=.73*(dx*Math.cos(yaw)-dz*Math.sin(yaw))/d;
 return {pan,level:.089+.146*Math.max(0,Math.min(1,(5.75-d)/4.3))}
}
const birdFile='./assets/angu/animal-bird-chirp-rise.mp3';
function windowBird(ctx,url){
 const cancel=new AbortController();
 let clip,active,side=true,deadline=ctx.currentTime+1.35;
 // Only the room owns this request. An unavailable ambience never blocks the deck.
 fetch(url,{signal:cancel.signal,credentials:'omit'}).then(r=>{
   if(!r.ok||cancel.signal.aborted)return;
   return r.arrayBuffer()
 }).then(bytes=>bytes&&!cancel.signal.aborted?ctx.decodeAudioData(bytes):null)
 .then(data=>{if(!cancel.signal.aborted)clip=data}).catch(()=>{});
 function hush(){
   const t=ctx.currentTime;
   deadline=t+3;
   if(!active)return;
   const {voice,gain}=active;active=null;
   gain.gain.cancelScheduledValues(t);
   gain.gain.setTargetAtTime(0,t,.025);
   voice.stop(t+.14)
 }
 function tick(view){
   if(!clip||ctx.state!=='running'||cancel.signal.aborted)return;
   const now=ctx.currentTime;
   if(!active){
     if(now<deadline)return;
     const voice=ctx.createBufferSource(),gain=ctx.createGain(),pan=ctx.createStereoPanner?.();
     side=!side;
     voice.buffer=clip;gain.gain.value=0;voice.connect(gain);
     if(pan)gain.connect(pan).connect(ctx.destination);else gain.connect(ctx.destination);
     active={voice,gain,pan};
     voice.onended=()=>{
       if(active?.voice===voice)active=null;
       voice.disconnect();gain.disconnect();pan?.disconnect()
     };
     deadline=now+17+Math.random()*14;voice.start()
   }
   const {level,pan}=view.birdMix(side);
   active.gain.gain.setTargetAtTime(level,now,.065);
   active.pan?.pan.setTargetAtTime(pan,now,.06)
 }
 return {tick,hush,dispose(){cancel.abort();hush();clip=null}}
}

let gateClips;
function playGateSound(ctx,output,handle=false){
 if(!ctx||ctx.state==='closed')return;
 try{
   const samples=(gateClips??=makeDeckClips(true))[handle?'handle':'unlock'];
   const buf=ctx.createBuffer(1,samples.length,deckHz);
   buf.getChannelData(0).set(samples);
   const src=ctx.createBufferSource();src.buffer=buf;src.connect(output??ctx.destination);
   src.onended=()=>src.disconnect();src.start()
 }catch{}
}

// A single duck call. A short irregular reed pulse excites the changing
// resonances of an opening and closing bill. Render once per room visit.
function duckCall(rate=32000){
 const pcm=new Float32Array(Math.ceil(rate*.37));
 let phase=0,seed=1928,jitter=0,peak=0,prev=0,slow=0,air=0;
 const noise=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1};
 const clamp=x=>Math.max(0,Math.min(x,1));
 const rise=x=>{x=clamp(x);return x*x*(3-2*x)};
 const bands=[170,245,425,720].map(hz=>({r:Math.exp(-Math.PI*hz/rate),a:0,b:0}));
 function formant(i,f,x){
   const m=bands[i],w=2*Math.PI*f/rate;
   const v=x*(1-m.r)+2*m.r*Math.cos(w)*m.a-m.r*m.r*m.b;
   m.b=m.a;m.a=v;return v*Math.sin(w)
 }
 for(let i=0;i<pcm.length;i++){
   const t=i/rate,open=rise((t-.009)/.044)*(1-rise((t-.062)/.217));
   const env=rise(t/.014)*(1-rise((t-.08)/.207))*(.50+.50*open);
   const n=noise();air+=.39*(n-air);slow+=.026*(n-slow);
   const hz=(254+178*rise(t/.047)-196*rise((t-.08)/.235)+12*Math.sin(99*t))*(1+jitter);
   phase+=hz/rate;
   if(phase>=1){phase--;jitter=noise()*(.032+.052*(1-open))}
   const pulse=Math.sin(phase*2*Math.PI)*Math.exp(-phase*4.7);
   const reed=(pulse-prev)*7+.038*(n-air)+.026*air;
   prev=pulse;
   const source=reed*(1+slow*1.4);
   let y=formant(0,598+374*open,source)*1.3+
     formant(1,1120+416*open,source)*1.12+
     formant(2,1860+530*open,source)*.4+formant(3,3450-170*open,source)*.13;
   y=Math.tanh(y*4.7)*env+(pcm[i-Math.round(rate*.017)]||0)*.075+(pcm[i-Math.round(rate*.033)]||0)*.042;
   pcm[i]=y;peak=Math.max(peak,Math.abs(y))
 }
 for(let i=0;i<pcm.length;i++)pcm[i]*=.43/peak;
 return pcm
}
function powerButtonAudio(ctx){
 let buffer=null,current=null;
 function press(){
   if(current||!ctx||ctx.state==='closed')return false;
   if(!buffer){
     const pcm=duckCall(deckHz);
     buffer=ctx.createBuffer(1,pcm.length,deckHz);buffer.getChannelData(0).set(pcm)
   }
   const src=ctx.createBufferSource();
   src.buffer=buffer;src.loop=false;src.connect(ctx.destination);
   src.onended=()=>{src.disconnect();if(current===src)current=null};
   src.start();current=src;
   return true
 }
 function stop(){
   if(!current)return;
   const src=current;current=null;src.onended=null;
   try{src.stop()}catch{}
   src.disconnect()
 }
 return {press,stop}
}

function createStudio(ui,config,engine){
 const {make,text,button,$}=ui;
 const room=make('section','ang-room',document.body);room.hidden=true;room.setAttribute('aria-label',__ui("studio.line_001"));
 const stage=make('div','ang-stage',room);
 const ledge=make('header','ang-ledge',room);
 const roomName=text(ledge,'span',__ui("studio.line_001"));
 const paused=text(roomName,'small',__t("studio.line_002"));paused.className='ang-clock-paused';paused.hidden=true;__change(()=>{paused.textContent=__t("studio.line_002")});
 const exit=button(ledge,__t("studio.line_003"),()=>done());__change(()=>{exit.textContent=__t("studio.line_003")});
 const actions=make('div','ang-actions',room);
 const desk=button(actions,__ui("studio.line_004"),()=>show('pc'));
 const deck=button(actions,__ui("studio.line_005"),()=>show('tape'));
 const cat=button(actions,__ui("studio.line_006"),()=>show('cat'));
 let purr;
 const arrows=make('div','ang-walk',room);
 for(const [label,code,name] of [['↑','KeyW',__ui("studio.line_007")],['↓','KeyS',__ui("studio.line_008")]]){
   const b=button(arrows,label,()=>{});b.setAttribute('aria-label',name);
   b.onpointerdown=e=>{b.setPointerCapture(e.pointerId);view?.move(code,true)};
   b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>view?.move(code,false);
 }
 const modal=make('div','ang-detail',room);modal.hidden=true;modal.setAttribute('role','dialog');
 const card=make('section','ang-deck',modal), bar=make('div','ang-ledge',card), title=text(bar,'span','');
 const back=button(bar,__ui("studio.line_009"),hide);
 const pc=make('div','ang-screen',card);
 const zoom=button(bar,__t("studio.line_010"),zoomScreen);zoom.className='ang-zoom';zoom.hidden=true;bar.insertBefore(zoom,back);
 let fullSize=false;__change(()=>{zoom.textContent=fullSize?__t("studio.line_011"):__t("studio.line_010")});
 function zoomScreen(event){
   // Measure the tapped point before switching from fitted to native size.
   const art=event?.currentTarget;
   const bounds=!fullSize&&art?.tagName==='CANVAS'?art.getBoundingClientRect():null;
   const x=bounds?(event.clientX-bounds.left)/bounds.width:0;
   const y=bounds?(event.clientY-bounds.top)/bounds.height:0;
   fullSize=!fullSize;
   if(fullSize)pc.classList.add('ang-native');else pc.classList.remove('ang-native');
   zoom.textContent=fullSize?__t("studio.line_011"):__t("studio.line_010");zoom.setAttribute('aria-pressed',String(fullSize));
   pc.scrollLeft=bounds?Math.max(0,x*art.clientWidth-pc.clientWidth/2):0;
   pc.scrollTop=bounds?Math.max(0,y*art.clientHeight-pc.clientHeight/2):0
 }
 if(config.pc){
   const art=make('canvas','',pc);art.width=1714;art.height=964;art.onclick=zoomScreen;art.setAttribute('aria-label',__ui("studio.line_012"));
   const image=new Image();image.onload=()=>displayDesk(art.getContext('2d'),image,art.width,art.height);image.src=config.pc
 }
 else{text(pc,'strong',__ui("studio.line_013"));text(pc,'p',__ui("studio.line_014"))}
 const player=make('div','ang-listening',room);player.hidden=true;
 const stand=button(player,__ui("deck.line_001"),leaveSeat);
 const options=make('div','ang-options',player);
 const tone=button(options,__t("deck.line_002"),changeTone);tone.className='ang-tone';tone.hidden=true;
 const subtitles=button(options,__ui("deck.line_003"),()=>{showText=!showText;updateCC()});
 subtitles.className='ang-cc';subtitles.title=__ui("deck.line_004");
 const caption=text(player,'div','');caption.className='ang-caption';caption.lang=__lang;
 caption.setAttribute('aria-live','off');caption.hidden=true;
 const timebar=make('div','ang-timeline',player);
 const elapsed=text(timebar,'span','0:00'),rail=make('div','ang-rail',timebar);
 const fill=make('div','',rail),total=text(timebar,'span','–:––');
 timebar.hidden=true;
 const controls=make('div','ang-transport',player);
 const play=button(controls,__ui("deck.line_006"),toggle);
 const shelf=make('div','ang-shelf',player);
 const picks=rojoCatalog.map(({id},i)=>{
   const b=button(shelf,'',()=>choose(i));b.className='ang-pick';
   const art=make('img','',b);art.alt='';art.src=tapeSources(config,id).art;
   return {b,name:text(b,'span','')}
 });
 const status=text(player,'small','');status.setAttribute('role','status');
 const ids=rojoCatalog.map(t=>t.id);
 const audio=make('audio','',player);audio.volume=.78;audio.preload='metadata';
 let index=0,epoch=0,done=null,view=null,resumeAudio=false,chosen=false,ctx;
 let changing=false;
 let showText=true;
 __change(()=>{updateCC();buttons();tone.textContent=__t(usingTape?"deck.line_002":"deck.line_009");tone.title=__t(usingTape?"deck.line_010":"deck.line_011");if(!chosen&&!player.hidden)status.textContent=__t("deck.line_022")});
 function updateCC(){
   subtitles.textContent=showText?__t("deck.line_003"):__t("deck.line_008");
   subtitles.setAttribute('aria-pressed',String(showText));
   syncText()
 }
 function asClock(sec){return Math.floor(sec/60)+':'+String(Math.floor(sec%60)).padStart(2,'0')}
 function syncText(){
   const visible=!player.hidden&&!changing&&audio.hasAttribute('src')&&!audio.error;
   const now=Math.max(0,pendingTime??(audio.currentTime||0)),len=audio.duration;
   const phrase=visible&&showText&&!audio.ended?captionAt(ids[index],now):'';
   if(caption.textContent!==phrase){caption.textContent=phrase;caption.hidden=!phrase}
   const timed=visible&&Number.isFinite(len)&&len>0;
   if(timebar.hidden===timed)timebar.hidden=!timed;
   if(!timed)return;
   const a=asClock(now),b=asClock(len);
   if(elapsed.textContent!==a)elapsed.textContent=a;
   if(total.textContent!==b)total.textContent=b;
   fill.style.transform='scaleX('+Math.min(1,now/len).toFixed(4)+')'
 }
 let preferTape=true,usingTape=false,pendingTime=null,playWanted=false;
 const failedMix=new Set();
 function chooseSource(position=0){
   const id=ids[index],{voice,mix}=tapeSources(config,id);
   usingTape=Boolean(preferTape&&mix&&!failedMix.has(id));
   const src=usingTape?mix:voice;
   tone.hidden=!mix||failedMix.has(id);tone.disabled=changing;
   tone.textContent=usingTape?__t("deck.line_002"):__t("deck.line_009");
   tone.title=usingTape?__ui("deck.line_010"):__ui("deck.line_011");
   tone.setAttribute('aria-pressed',String(usingTape));
   pendingTime=position>0?position:null;
   playWanted=false;audio.pause();
   if(src)audio.src=usingTape&&src.startsWith('./assets/angu/tapes/')?src+'?mix=2':src;
   else audio.removeAttribute('src');
   audio.load();
   if(pendingTime!==null)try{audio.currentTime=pendingTime}catch{}
   buttons();syncText()
 }
 function changeTone(){
   if(changing||!chosen||player.hidden||tone.hidden)return;
   const running=!audio.paused&&!audio.ended;
   const position=audio.ended?0:pendingTime??audio.currentTime;
   ++epoch;preferTape=!usingTape;
   chooseSource(position);
   if(running)toggle()
 }
 audio.onloadedmetadata=()=>{
   if(pendingTime!==null&&Number.isFinite(audio.duration)){
     const target=Math.min(pendingTime,Math.max(0,audio.duration-.01));
     pendingTime=null;
     if(Math.abs(audio.currentTime-target)>.025)audio.currentTime=target
   }
   syncText()
 };

 audio.ontimeupdate=audio.onseeked=audio.ondurationchange=syncText;
 updateCC();
 function buttons(){
   play.hidden=!chosen;
   for(const [i,{b,name}] of picks.entries()){
     b.disabled=changing;b.setAttribute('aria-pressed',String(chosen&&i===index));
     name.textContent=(i+1)+'　'+rojoCatalog[i].name
   }
   play.disabled=tone.disabled=changing;
   play.textContent=changing?__t("deck.line_012"):!config.audio[ids[index]]?__t("deck.line_013"):__t("deck.action",{action:__t(audio.paused?"deck.line_014":"deck.line_015"),title:rojoCatalog[index].name})
 }
 function toggle(){
   if(changing||!chosen||player.hidden)return;
   if(!config.audio[ids[index]]){select(index);return}
   if(!audio.paused){playWanted=false;audio.pause();return}
   const token=epoch,mix=usingTape;
   playWanted=true;
   audio.play().catch(()=>{
     if(token===epoch&&mix===usingTape&&playWanted&&!player.hidden&&!audio.error){
       playWanted=false;status.textContent=__t("deck.line_016")
     }
   })
 }
 let mechanism=null,fallbackLoaded=false,birds=null,powerAudio=null;
 function wakeRoom(){
   if(ctx?.state==='suspended')ctx.resume().catch(()=>{})
 }
 room.addEventListener('pointerdown',wakeRoom,true);
 function playDeck(swap,compact){
   if(!ctx||document.hidden)return;
   try{
     mechanism??=deckTransport(ctx);
     mechanism.play(swap,compact,usingTape)
   }catch{
     // A browser without Web Audio can still play the voice element.
     mechanism?.cancel()
   }
 }
 function clickLamp(closed){
   if(!ctx||ctx.state!=='running')return;
   const t=ctx.currentTime;
   for(const [hz,delay] of [[closed?460:720,0],[closed?148:255,.023]]){
     const o=ctx.createOscillator(),v=ctx.createGain();o.type='triangle';
     o.frequency.setValueAtTime(hz,t+delay);o.frequency.exponentialRampToValueAtTime(hz*.35,t+delay+.058);
     v.gain.setValueAtTime(.085,t+delay);v.gain.exponentialRampToValueAtTime(.0001,t+delay+.074);
     o.connect(v).connect(ctx.destination);o.start(t+delay);o.stop(t+delay+.08)
   }
 }
 // Sitting down leaves every tape in the rack until the guest picks one.
 function sitDown(){
   chosen=false;changing=false;view?.sit?.();buttons();syncText();
   status.textContent=__t("deck.line_022")
 }
 function choose(i){
   if(changing||player.hidden)return;
   if(chosen&&i===index&&!audio.error&&audio.hasAttribute('src')){
     pendingTime=null;audio.currentTime=0;if(audio.paused)toggle();return
   }
   select(i)
 }
 function select(i){
   if(changing||!(i>=0&&i<=4)||player.hidden)return;
   try{ctx??=new AudioContext();ctx.resume().catch(()=>{})}catch{}
   index=i;chosen=true;const token=++epoch;resumeAudio=false;changing=true;
   const src=config.audio[ids[i]];
   chooseSource();status.textContent=__t("deck.now",{index:i+1,title:rojoCatalog[i].name});
   function ready(){
     if(token!==epoch||player.hidden)return;
     changing=false;buttons();syncText();
     status.textContent=src?__t("deck.line_021",{index:i+1}):__t("deck.line_020",{title:rojoCatalog[i].name});
     if(src)toggle()
   }
   if(view)view.listen(i,rojoCatalog[i].name,ready,playDeck);
   else{playDeck(fallbackLoaded,true);fallbackLoaded=true;ready()}
 }
 audio.onplaying=()=>{playWanted=true;buttons();syncText();status.textContent=__t("deck.line_021",{index:index+1})};
 audio.onpause=()=>{buttons();syncText()};
 audio.onended=()=>{
   if(changing||player.hidden||!audio.ended)return;
   playWanted=false;syncText();
   if(index<4)select(index+1);
   else{buttons();status.textContent=__t("deck.line_017")}
 };
 audio.onerror=()=>{
   if(player.hidden||!audio.error||!audio.hasAttribute('src'))return;
   if(usingTape){
     failedMix.add(ids[index]);
     const position=pendingTime??audio.currentTime;
     const resume=!changing&&playWanted&&!document.hidden;
     chooseSource(position);
     if(resume)toggle();
     status.textContent=__t("deck.line_018");return
   }
   syncText();status.textContent=__t("deck.line_019")
 };
 function leaveSeat(){
   mechanism?.cancel();fallbackLoaded=false;
   epoch++;changing=chosen=false;resumeAudio=false;audio.pause();audio.removeAttribute('src');tone.hidden=true;player.hidden=true;syncText();view?.listen(-1);hide();deck.focus({preventScroll:true})
 }
 function meow(){
   try{
     ctx??=new AudioContext();ctx.resume().catch(()=>{});
     const t=ctx.currentTime,v=ctx.createOscillator(),gain=ctx.createGain(),filter=ctx.createBiquadFilter();
     v.type='sawtooth';filter.type='lowpass';filter.Q.value=3;
     for(const [d,h,f,g] of [[0,520,700,.0001],[.055,705,1300,.064],[.15,820,2350,.085],[.26,765,1810,.07],[.44,510,950,.04],[.58,420,650,.0001]]){
       v.frequency.linearRampToValueAtTime(h,t+d);filter.frequency.linearRampToValueAtTime(f,t+d);gain.gain.linearRampToValueAtTime(g,t+d)
     }
     v.connect(filter).connect(gain).connect(ctx.destination);v.start(t);v.stop(t+.6)
   }catch{}
 }
 // Published, read-only CSV. Treat every nonempty, unknown hide flag as private.
 const published='https://docs.google.com/spreadsheets/d/e/2PACX-1vSIWbF3sJl35s14wk2nPFVPpjza9YzSJuBJ-pXJ2Ml2PTt8FL8yBsxkY1NFpXd35zxc2HXoLfjYUn5_/pub?gid=1566598279&single=true&output=csv';
 async function publicLetters(signal){
   const response=await fetch(published,{signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'});
   if(!response.ok)throw Error('Guestbook unavailable');
   return publicRows(await response.text())
 }
 const notices=make('section','ang-messages',card);notices.hidden=true;
 const live=!config.localOnly&&(directForm||/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(guestbookEndpoint));
 const gallery=make('div','ang-gallery',notices);
 const tools=make('div','ang-row',gallery);
 const compose=button(tools,__ui("board.line_002"),()=>pad.toggle(true));compose.className='ang-primary';
 const reread=button(tools,__ui("board.line_003"),loadBoard);
 const page=make('div','ang-pages',gallery);
 const prevPage=button(page,__ui("board.line_004"),()=>flip(-1)),counter=text(page,'small','');
 const nextPage=button(page,__ui("board.line_005"),()=>flip(1));
 const posted=text(gallery,'p','');posted.setAttribute('role','status');
 const outbox=make('div','ang-letters',gallery);outbox.hidden=true;
 const entries=make('div','ang-letters',gallery);
 const state=text(gallery,'small','');state.setAttribute('role','status');
 const localKey='delulu.angu.notes.local.1';
 let boardRequest=null,letters=[],local=[],pageNo=0;
 // A private copy in this tab is distinct from the public 3D board.
 const pendingKey='delulu.angu.outbox.1';
 let waiting=[],syncTimer=null,attempts=0;
 if(live&&directForm)try{
   const saved=JSON.parse(sessionStorage.getItem(pendingKey)||'[]');
   if(Array.isArray(saved))waiting=saved.filter(row=>typeof row?.by==='string'&&
     typeof row.body==='string'&&row.body.length<8600&&Date.now()-row.time<3600000).slice(0,8)
 }catch{}
 function saveWaiting(){
   try{
     if(waiting.length)sessionStorage.setItem(pendingKey,JSON.stringify(waiting));
     else sessionStorage.removeItem(pendingKey)
   }catch{}
 }
 function showWaiting(){
   outbox.replaceChildren();outbox.hidden=!waiting.length;
   if(!waiting.length)return;
   posted.textContent=__t("board.line_006");
   for(const row of waiting){
     const note=renderPaper(outbox,decodeNote(row));
     text(note,'small',__ui("board.line_007"));
     const discard=button(note,__ui("board.line_008"),()=>{
       waiting=waiting.filter(w=>w!==row);saveWaiting();posted.textContent='';showWaiting()
     });discard.className='ang-remove'
   }
 }
 function scheduleRead(){
   const delays=[10000,25000,60000,120000];
   if(!room.hidden&&waiting.length&&attempts<delays.length)
     syncTimer=setTimeout(()=>{attempts++;loadBoard(true)},delays[attempts])
 }
 if(!live)try{
   const rows=JSON.parse(localStorage.getItem(localKey)||'[]');
   if(Array.isArray(rows))local=rows.filter(r=>typeof r?.by==='string'&&typeof r.body==='string').slice(0,24)
 }catch{}
 const pad=makeNotepad(ui,notices,{
   toggle(writing){
     gallery.hidden=writing;title.textContent=writing?__t("board.line_009"):__t("board.line_010");
     card.scrollTop=0;if(!writing)compose.focus({preventScroll:true})
   },
   pin(row,pending){
     if(pending){
       waiting=[{...pending,time:Date.now()},...waiting].slice(0,8);
       attempts=0;saveWaiting();showWaiting();
       if(!room.hidden)loadBoard();
       return
     }
     if(live){
       posted.textContent=__t("board.line_011");
       loadBoard()
     }else{
       local=[row,...local].slice(0,24);pageNo=0;
       try{localStorage.setItem(localKey,JSON.stringify(local));posted.textContent=__t("board.line_012")}
       catch{posted.textContent=__t("board.line_013")}
       flip(0)
     }
   }
 },live);
 function renderPaper(container,line){
   const note=make('article','',container);
   if(line.paper!=null)note.style.backgroundColor=notePaper[line.paper];
   if(line.paths.length){
     const picture=make('canvas','ang-ink',note);picture.width=750;picture.height=450;
     picture.setAttribute('aria-label',__t("board.line_023",{name:line.by}));
     drawNote(picture.getContext('2d'),line.paths,line.paper,0,0,picture.width)
   }
   if(line.body)text(note,'p',line.body);
   text(note,'footer','— '+line.by);
   return note
 }
 function flip(step){
   const total=local.length+letters.length;
   const count=Math.max(1,Math.ceil(total/8));
   pageNo=Math.max(0,Math.min(count-1,pageNo+step));counter.textContent=(pageNo+1)+'  /  '+count;
   page.hidden=count<=1;prevPage.disabled=!pageNo;nextPage.disabled=pageNo>=count-1;entries.replaceChildren();
   const notes=[...local,...letters].slice(8*pageNo,8*pageNo+8).map(decodeNote);view?.postNotes?.(notes);
   for(const [i,line] of notes.entries()){
     const note=renderPaper(entries,line);
     if(pageNo*8+i<local.length){
       const remove=button(note,__ui("board.line_014"),()=>{
         local.splice(pageNo*8+i,1);try{localStorage.setItem(localKey,JSON.stringify(local))}catch{}
         posted.textContent='';flip(0)
       });remove.className='ang-remove'
     }
   }
   if(!gallery.hidden)card.scrollTop=0
 }
 function cancelRead(){clearTimeout(syncTimer);boardRequest?.abort();boardRequest=null}
 async function loadBoard(background=false){
   cancelRead();const req=boardRequest=new AbortController();
   const timeout=setTimeout(()=>req.abort(),8500);
   if(background!==true){pageNo=0;flip(0);showWaiting();state.textContent=__t("board.line_015")}
   reread.hidden=true;
   try{
     const list=await publicLetters(req.signal);
     if(boardRequest!==req)return;
     if(waiting.length){
       const previousCount=waiting.length;
       waiting=waiting.filter(row=>!list.some(item=>item.by===row.by&&item.body===row.body));
       if(previousCount!==waiting.length){
         saveWaiting();showWaiting();
         if(!waiting.length)posted.textContent=__t("board.line_016")
       }
     }
     const scroll=card.scrollTop;
     letters=list;flip(0);state.textContent=letters.length?'':__t("board.line_017");
     if(background===true)card.scrollTop=scroll
   }catch(e){
     if(boardRequest===req)state.textContent=__t("board.line_018")
   }finally{
     clearTimeout(timeout);
     if(boardRequest===req){reread.hidden=false;boardRequest=null;scheduleRead()}
   }
 }
 const lamps={deskLamp:false,pendant:false,christmas:true};
 function switchLamp(id){
   const on=lamps[id]=!lamps[id];
   view?.illuminate(id,on,true);
   try{ctx??=new AudioContext();ctx.resume().then(()=>clickLamp(on)).catch(()=>{})}catch{}
 }
 button(actions,__ui("board.line_019"),()=>show('board'));
 let petting=false;
 function retreat(){
   clearTimeout(purr);petting=false;view?.retreat();room.classList.remove('ang-portrait');hide();cat.focus({preventScroll:true})
 }
 function show(key,tape){
   if(!player.hidden){if(key==='tape'&&tape>=0)choose(tape);return}
   if(petting&&key!=='cat')return;
   if(key==='power'){
     if(document.hidden||!modal.hidden||entering)return;
     try{
       ctx??=new AudioContext();wakeRoom();
       powerAudio??=powerButtonAudio(ctx);
       if(!powerAudio.press())return
     }catch{}
     view?.pressPower();return
   }
   if(Object.hasOwn(lamps,key)){switchLamp(key);return}
   arrows.hidden=actions.hidden=ledge.hidden=true;
   if(key==='cat'){
     birds?.hush();clearTimeout(purr);petting=true;view?.pet();meow();ui.rules.pet();room.classList.add('ang-portrait');
     purr=setTimeout(retreat,2100);return
   }
   view?.release();
   if(key==='tape'){birds?.hush();player.hidden=false;sitDown();stand.focus({preventScroll:true});return}
   modal.hidden=false;pc.hidden=key!=='pc';notices.hidden=key!=='board';
   zoom.hidden=pc.hidden||!config.pc;
   if(!pc.hidden){if(fullSize)zoomScreen();card.scrollTop=pc.scrollTop=pc.scrollLeft=0}
   title.textContent=key==='pc'?__t("studio.line_015"):gallery.hidden?__t("studio.line_016"):__t("studio.line_017");
   if(key==='board'&&!boardRequest&&!letters.length)loadBoard();
   arrows.hidden=true;actions.hidden=true;ledge.hidden=true;back.focus({preventScroll:true});
 }

 function hide(){if(config.boardOnly&&!modal.hidden){modal.hidden=true;done();return}modal.hidden=true;arrows.hidden=false;actions.hidden=false;ledge.hidden=false;exit.focus({preventScroll:true})}
 modal.addEventListener('click',e=>{if(e.target===modal)hide()});
 function keys(e){
   if(room.hidden)return;
   if(entering){
     e.stopImmediatePropagation();e.preventDefault();
     if(e.type==='keydown'&&e.code==='Escape'&&!e.repeat)done();
     return
   }
   if(e.type==='keydown')wakeRoom();
   if((e.target.tagName==='INPUT'||e.target.tagName==='TEXTAREA')&&(e.code!=='Escape'||e.isComposing)){e.stopImmediatePropagation();return}
   if(e.target===audio&&e.code!=='Escape'&&!['KeyE','KeyJ','KeyM','KeyP','KeyR','KeyV'].includes(e.code))return;
   e.stopImmediatePropagation();
   if(e.code==='Tab'||e.code==='Enter'||e.code==='Space'&&e.target.tagName==='BUTTON')return;
   e.preventDefault();if(e.type==='keyup'){view?.move(e.code,false);return}
   if(e.repeat)return;
   if(!player.hidden){if(e.code==='Escape')leaveSeat();return}
   if(e.code==='Escape'){if(!modal.hidden&&!notices.hidden&&!pad.editor.hidden){pad.toggle(false);return}if(petting)retreat();else if(modal.hidden)done();else hide();return}
   if(!modal.hidden)return;
   if(petting){if(e.code==='KeyC')show('cat');return}
   if(e.code==='KeyC')show('cat');else if(e.code==='KeyE')show('tape');else if(e.code==='KeyF')show('pc');else view?.move(e.code,true);
 }
 window.addEventListener('keydown',keys,true);window.addEventListener('keyup',keys,true);
 const blur=()=>view?.release();window.addEventListener('blur',blur);
 const vis=()=>{
   if(room.hidden)return;
   if(document.hidden){powerAudio?.stop();birds?.hush();mechanism?.cancel();resumeAudio=!audio.paused;audio.pause();view?.release()}
   else if(resumeAudio){resumeAudio=false;audio.play().catch(()=>{})}
 };document.addEventListener('visibilitychange',vis);
 let entering=null;
 function clearEntrance(){
   entering=null;
   room.classList.remove('ang-entering');$('#game').classList?.remove('ang-crossing');
   room.style.backgroundColor='';stage.style.opacity='';stage.style.removeProperty?.('--entry-shade')
 }
 function beginEntrance(arrived){
   entering={arrived,elapsed:0,last:null,mounted:false,sounded:false,short:!!config.startSeated||!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches};
   room.classList.add('ang-entering');$('#game').classList?.add('ang-crossing');
   room.style.backgroundColor='rgba(21,13,8,0)';stage.style.opacity='0'
 }
 function advanceEntrance(time){
   const a=entering;
   if(document.hidden){a.last=null;return}
   if(a.last!=null)a.elapsed+=Math.min(85,Math.max(0,time-a.last));
   a.last=time;
   // Walk from the actual viewpoint to the booth, then render the same door
   // against the room. The hotel camera and its collision state stay untouched.
   const fromCinema=view.fromCinema&&!a.short;
   const cover=fromCinema?540:a.short?150:225;
   if(fromCinema){
     if(!a.mounted){
       a.mounted=true;
       if(!view.mountEntry(true)){a.short=true;return}
       stage.style.opacity='1';stage.style.setProperty('--entry-shade','0')
     }
     if(a.elapsed<cover){view.approachDoor(a.elapsed/cover);return}
   }else{
     room.style.backgroundColor='rgba(21,13,8,'+Math.min(1,a.elapsed/cover)+')';
     if(a.elapsed<cover)return;
     if(!a.mounted){
       a.mounted=true;
       if(view.mountEntry(!a.short)===false)a.short=true;
       if(config.startSeated)show('tape')
     }
   }
   const elapsed=a.elapsed-cover,progress=Math.min(1,elapsed/(a.short?260:1900));
   if(!a.short&&!a.sounded&&progress>=.117){
     a.sounded=true;playGateSound(ctx,ctx?.destination,true)
   }
   if(fromCinema)stage.style.setProperty('--entry-shade',String(Math.min(1,progress*1.5)));
   else stage.style.opacity=String(Math.min(1,elapsed/260));
   view.render(time,false,a.short?1:progress);
   if(progress>=1){
     clearEntrance();
     (player.hidden?exit:stand).focus({preventScroll:true});a.arrived?.()
   }
 }
 let opened=false;
 return {
   destroy(){this.close();room.remove();window.removeEventListener('blur',blur);document.removeEventListener('visibilitychange',vis);window.removeEventListener('keydown',keys,true);window.removeEventListener('keyup',keys,true)}, open(exitFn,arrived,pauseClock=false){
     paused.hidden=!pauseClock;
     done=exitFn;room.hidden=false;opened=true;
     if(engine&&!config.boardOnly){
       try{
         ctx??=new AudioContext();wakeRoom();
         birds=windowBird(ctx,config.bird||birdFile)
       }catch{}
     }
     if(engine){view=studioView(stage,engine,{...config,passage:!config.boardOnly},show)}
     else{stage.classList.add('demo');stage.onclick=()=>show('tape')}
     $('#game').inert=true;
     for(const [id,on] of Object.entries(lamps))view?.illuminate(id,on);
     hide();loadBoard();
     player.hidden=true;
     if(!config.boardOnly&&view?.mountEntry)beginEntrance(arrived);
     else{
       if(config.boardOnly){show('board');pad.toggle(true)}else if(config.startSeated)show('tape');
       arrived?.()
     }
   },
   draw(time){
     if(entering){advanceEntrance(time);return}
     if(!player.hidden)syncText();
     view?.render(time,!audio.paused&&!audio.ended&&!changing);
     if(view&&player.hidden&&!petting&&!document.hidden)birds?.tick(view)
   },
   close(){
     if(!opened)return;opened=false;if(entering)clearEntrance();powerAudio?.stop();powerAudio=null;birds?.dispose();birds=null;mechanism?.cancel();mechanism=null;fallbackLoaded=false;cancelRead();room.classList.remove('ang-portrait');petting=false;player.hidden=true;changing=false;clearTimeout(purr);ctx?.close().catch(()=>{});ctx=null;epoch++;audio.pause();audio.removeAttribute('src');audio.load();room.hidden=true;resumeAudio=false;
     view?.dispose();view=null;$('#game').inert=false;
   }
 }
}


const projectionDoor={hinge:[.595,0,.0449],handle:[-.3927,1.09,.279],swing:-1.93};
function cinemaSources(scene){
 const sources={};
 scene.traverse(mesh=>{
   if(!mesh.isMesh)return;
   const {area,finish}=mesh.userData;
   if(area==='thirdCinema'&&['solid','wall','paper2','carpet'].includes(finish)||area==='signs'&&finish==='signs')sources[finish]=mesh
 });
 return sources
}
// Raw positions are in the Blender export, before the hotel's 180 degree turn.
// Classify entire triangles, not vertices, so the hinge never tears the jamb.
function splitProjection(geometry,finish){
 const p=geometry.attributes.position,index=geometry.index;
 const out={frame:[],door:[],knob:[],seam:[]};
 const count=index?index.count:p.count;
 const at=i=>index?index.getX(i):i;
 for(let j=0;j<count;j+=3){
   const a=at(j),b=at(j+1),c=at(j+2);
   if(finish==='carpet'){out.frame.push(a,b,c);continue}
   if(p.getZ(a)>-31.3||p.getZ(b)>-31.3||p.getZ(c)>-31.3)continue;
   const left=Math.min(p.getX(a),p.getX(b),p.getX(c))-28;
   const right=Math.max(p.getX(a),p.getX(b),p.getX(c))-28;
   if(left>3.6||right< -3.6)continue;
   let kind='frame';
   if(finish==='signs'){
     if(left<-.424||right>.424||Math.abs(p.getZ(a)+31.783)>.002)continue;
     kind='door'
   }else if(finish==='solid'&&left>=-.596&&right<=.596&&Math.max(p.getY(a),p.getY(b),p.getY(c))<=9.636){
     const z=Math.min(p.getZ(a),p.getZ(b),p.getZ(c)),front=Math.max(p.getZ(a),p.getZ(b),p.getZ(c));
     const top=Math.max(p.getY(a),p.getY(b),p.getY(c)),bottom=Math.min(p.getY(a),p.getY(b),p.getY(c));
     const sidelight=(left>.576&&right<.590)||(right<-.576&&left>-.590);
     if(z>=-31.861&&front<=-31.830&&(sidelight||top<7.251))kind='seam';
     else if(right<-.33&&left>-.45&&z>-31.779&&bottom>8.23&&top<8.35)kind='knob';
     else if(z>-31.956&&front< -31.773&&left<.575&&right>-.575)kind='door';
     else if(z>-31.956&&front< -31.838&&Math.max(Math.abs(left),Math.abs(right))>.594)kind='door'
   }
   out[kind].push(a,b,c)
 }
 return out
}

function studioView(stage,T,config,show){
 const {Scene,Camera,Box,Plane,Mesh,Material,Texture,Space,renderer,Ray}=T;
 const scene=new Scene(),cam=new Camera(61,1,.025,22),canvas=renderer.domElement;
 const old=canvas.parentNode,next=canvas.nextSibling,prev=renderer.autoClear;
 let alive=true;

 const customLamp=[],skylight=new T.Hemi(0xfff4d9,0xdcc0a0,1.36);
 const sunshine=new T.Sun(0xffedcb,1.42);sunshine.position.set(-3,4,2);scene.add(sunshine,skylight);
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
 const backWall=[sheet(0,1.47,2.5,6,2.96,'#8f6148'),box(0,1.03,2.46,1.2,2.06,.09,walnut),box(-.43,.96,2.35,.12,.07,.1,light)];
 backWall[0].rotation.y=Math.PI;
 const screen=paint(1714,964,(c,w,h,map)=>{
   c.fillStyle='#191c1b';c.fillRect(0,0,w,h);
   if(config.pc){
     const image=new Image();
     image.onload=()=>{if(alive){displayDesk(c,image,w,h);map.needsUpdate=true}};
     image.src=config.pc
   }
 });
 lacquer(.063,.79,-1.94,4.13,.092,1.04);lacquer(-2.455,.821,-1.91,.81,.098,1.04);
 for(const x of [-1.55,1.81]){box(x,.37,-1.94,.45,.74,.87,walnut);for(let k=0;k<3;k++){lacquer(x,.14+.226*k,-1.49,.416,.206,.038);box(x,.17+.226*k,-1.456,.14,.027,.026,light)}}
 for(let i=0;i<3;i++){const book=box(-.91,.871+i*.058,-1.76,.381,.047,.26,['#456151','#a34a32','#e2bd86'][i]);book.rotation.y=(i-1)*.12}
 for(let i=0;i<2;i++){box(1.64,1.81+i*.48,-2.32,1.83,.049,.3,walnut);
   for(let j=0;j<9;j++){const h=.18+((j*13+i*7)%6)*.022;box(.83+j*.075+i*.73,1.835+i*.48+h/2,-2.3,.068,h,.194,['#4b6256','#b67950','#73392e','#af9159','#d7b780'][j%5])}}
 const globe=new T.Sphere(.5,18,12),cone=new T.Cone(.5,1,14),potGeo=new T.Cylinder(.5,.39,1,20);
 const round=(x,y,z,w,h,d,c)=>object(globe,x,y,z,w,h,d,c);
 const pot=(x,y,z,w,h,c)=>object(potGeo,x,y,z,w,h,w,c);
 // The desk light and pendant have independent shades, lights and pull cords.
 const shadeGeo=new T.Cylinder(.58,1,1,48);customLamp.push(shadeGeo);
 const brass='#b27b3d';
 const silk=paint(384,128,(c,w,h)=>{
   const g=c.createLinearGradient(0,0,0,h);
   g.addColorStop(0,'#eaaf65');g.addColorStop(.49,'#ffffdf');g.addColorStop(1,'#ffd484');
   c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='#8a411826';
   for(let i=0;i<w;i+=8)c.fillRect(i,0,2,h);
   c.fillStyle='#935427';c.fillRect(0,0,w,4);c.fillRect(0,h-5,w,5)
 });
 const halo=paint(256,256,(c,w,h)=>glow(c,128,128,128,'#ffc55cae','#ff8e2300'));
 mat(halo).transparent=true;mat(halo).depthWrite=false;
 const circuits=new Map();
 function target(m,action){m.userData.action=action;interact.push(m);return m}
 function fixture(id,x,y,z,r){
   const desk=id==='deskLamp',part=m=>target(m,id);
   const shade=part(object(shadeGeo,x,y,z,r,r*1.21,r,silk));
   const bulb=part(round(x,y-r*.55,z,r*1.8,r*.39,r*1.8,'#ffdeb6'));
   for(const m of [shade,bulb]){
     m.material=m.material.clone();materials.set(m.uuid,m.material)
   }
   part(pot(x,y+r*.63,z,r*.26,r*.14,brass));
   shade.name=id+'-shade';bulb.name=id+'-bulb';
   if(desk){
     part(pot(x,.868,z,.254,.06,brass));part(pot(x,1.14,z,.028,.54,brass));
     part(round(x,.93,z,.114,.11,.114,brass))
   }else{
     part(pot(x,2.925,z,.214,.042,brass));part(pot(x,2.75,z,.018,.39,'#52311c'))
   }
   const h=desk?.21:.33,bottom=y-.54*r-h;
   const cord=part(pot(x+r*.61,bottom+h*.5,z+r*.48,.008,h,'#ab7335'));
   const weight=part(round(x+r*.61,bottom,z+r*.48,.036,.062,.036,'#b02c25'));
   const haloMesh=sheet(x,y,z+r*.75,r*4,r*4,halo);
   const pool=desk?sheet(x,.838,-1.964,1.34,.888,halo):sheet(x,.005,-.24,3.92,3.7,halo);
   pool.rotation.x=-Math.PI/2;
   const emitter=new T.Point(0xffc47a,0,desk?1.75:4.6,2);
   emitter.position.set(x,y-r*.57,z);emitter.name=id;scene.add(emitter);
   const data={pull:0,animate(now){
     const d=.047*Math.max(0,Math.sin(Math.min(1,Math.max(0,(now-data.pull)/245))*Math.PI));
     weight.position.y=bottom-d;cord.position.y=bottom+(h-d)*.5;cord.scale.y=h+d
   },set(on,click){
     emitter.intensity=on?(desk?.98:4.6):0;
     pool.visible=haloMesh.visible=on;
     shade.material.color.set(on?'#ffffff':'#968772');
     bulb.material.emissive.set(on?'#ffce82':'#000000');
     bulb.material.color.set(on?'#ffdeb6':'#88745a');
     if(click)data.pull=performance.now()
   }};
   circuits.set(id,data);data.set(false,false)
 }
 fixture('deskLamp',-1.23,1.466,-2.05,.236);
 fixture('pendant',-.44,2.432,-.58,.271);
 function illuminate(id,on,click=false){circuits.get(id)?.set(on,click)}
 // The right wall holds the same public notes as the accessible reading view.
 const slate=paint(1800,1080,(c,w,h)=>{
   c.fillStyle='#193730';c.fillRect(0,0,w,h);glow(c,750,380,1050,'#91b7a135','#08211b44');
   for(let i=0;i<6800;i++){
     c.fillStyle=i%3?'#edecd508':'#0c211913';c.fillRect(Math.random()*w,Math.random()*h,Math.random()*95,Math.random()*5)
   }
   c.strokeStyle='#ece4ba7a';c.lineWidth=3;c.strokeRect(24,24,w-48,h-48);
   c.textAlign='center';c.fillStyle='#f6e9be';c.font='bold 62px "Noto Serif CJK TC","Noto Serif CJK JP",serif';c.fillText(__t("board.line_020"),900,112);
   c.font='italic 35px Georgia,serif';c.fillText(__t("props.line_017"),900,163);
   c.strokeStyle='#d6d8b9';c.lineWidth=4;
   for(const side of [-1,1]){
     c.save();c.translate(900,0);c.scale(side,1);c.beginPath();c.moveTo(328,100);c.quadraticCurveTo(545,253,875,57);c.stroke();
     for(let i=0;i<10;i++){
       let x=358+i*50,y=99+.62*(x-328)-.00126*(x-328)**2;
       c.fillStyle=['#ebcd7c','#d28169','#bed3a7'][i%3];c.beginPath();c.moveTo(x-14,y-8);c.lineTo(x+14,y+3);c.lineTo(x+4,y+41);c.fill()
     }c.restore()
   }
   c.save();c.translate(900,1003);c.fillStyle='#e8d7ab';
   c.beginPath();c.arc(0,0,24,.36,1.68*Math.PI);c.arc(12,-10,21,1.52*Math.PI,.35*Math.PI,true);c.fill();
   for(const x of [-136,-72,72,136]){
     const d=Math.abs(x)>80?17:11;
     c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?d*.32:d;c.lineTo(x+Math.cos(a)*r,Math.sin(a)*r*1.35)}c.fill()
   }
   c.restore();
   // Little chalk portrait in the corner.
   c.save();c.translate(156,951);c.strokeStyle='#dedeca';c.lineWidth=5;c.beginPath();c.moveTo(-62,-15);c.lineTo(-62,-78);c.lineTo(-29,-47);c.lineTo(30,-47);c.lineTo(62,-78);c.lineTo(62,2);c.bezierCurveTo(60,70,-62,70,-62,-15);c.stroke();
   for(const s of [-1,1]){c.fillStyle=s<0?'#73cceb':'#f1bd59';c.beginPath();c.arc(s*27,-7,9,0,7);c.fill();for(let j=0;j<3;j++){c.beginPath();c.moveTo(s*40,9+j*5);c.lineTo(s*90,5+15*j);c.stroke()}}
   c.beginPath();c.arc(-27,-7,21,0,7);c.stroke();c.restore()
 });
 const bulletin=paint(1800,1080,()=>{});
 const papers=['#ffebaa','#f2bda8','#c7dbbc','#d0dee6','#f0d7aa','#f0c8c0','#cbdcca','#fae9bf'];
 function postNotes(lines){
   const c=bulletin.image.getContext('2d');c.drawImage(slate.image,0,0);
   for(let i=0;i<8;i++){
     const entry=lines[i];if(!entry)continue;
     c.save();c.translate(282+409*(i%4),375+366*Math.floor(i/4));c.rotate([-.05,.04,-.032,.061,.04,-.05,.052,-.025][i]);
     c.fillStyle='#09141077';c.fillRect(-168,-138,350,294);c.fillStyle=notePaper[entry.paper]||papers[i];c.fillRect(-175,-147,350,294);
     c.fillStyle='#fff7cd90';c.fillRect(-54,-163,108,38);
     c.fillStyle='#513b2b';c.font='32px "Noto Serif CJK TC","Noto Serif CJK JP",serif';c.textAlign='left';
     if(entry.paths?.length){
       drawNote(c,entry.paths,entry.paper,-146,-115,292);
       if(entry.body)c.fillText(entry.body.slice(0,9)+(entry.body.length>9?'…':''),-147,79,296)
     }else{
     const rows=[''];for(const ch of entry.body.slice(0,130)){
       if(ch==='\n'||c.measureText(rows.at(-1)+ch).width>296)rows.push('');
       if(ch!=='\n'&&ch!=='\r')rows[rows.length-1]+=ch
     }
     for(let j=0;j<Math.min(4,rows.length);j++)c.fillText(j===3&&rows.length>4?rows[j].slice(0,7)+'…':rows[j],-147,-68+43*j,296);
     }
     c.font='bold 27px "Noto Serif CJK TC","Noto Serif CJK JP",serif';c.textAlign='right';c.fillText('— '+entry.by.slice(0,25),147,115,291);c.restore()
   }
   if(!lines.length){
     c.save();c.translate(900,529);c.rotate(-.035);c.fillStyle='#102721';c.fillRect(-281,-114,590,278);c.fillStyle='#f8e4b5';c.fillRect(-295,-131,590,278);
     c.fillStyle='#f5c58fbb';c.fillRect(-90,-150,180,56);c.textAlign='center';c.font='italic 40px "Noto Serif CJK TC","Noto Serif CJK JP",serif';c.fillStyle='#674432';c.fillText(__t("board.line_021"),0,-3);c.font='32px "Noto Serif CJK TC","Noto Serif CJK JP",serif';c.fillText(__t("board.line_022"),102,90);c.restore()
   }
   bulletin.needsUpdate=true
 }
 postNotes([]);
 const boardZ=.32;
 const guestSign=sheet(2.906,1.507,boardZ,3.46,2.076,bulletin);guestSign.rotation.y=-Math.PI/2;guestSign.userData.action='board';interact.push(guestSign);
 box(2.951,1.507,boardZ,.079,2.206,3.59,walnut);
 for(const s of [-1,1]){
   box(2.888,1.507+s*1.066,boardZ,.089,.065,3.598,wood);
   box(2.888,1.507,boardZ+s*1.759,.088,2.12,.065,wood);
   box(2.839,1.507+s*1.044,boardZ,.009,.009,3.504,'#d4b375')
 }
 box(2.818,.427,boardZ,.235,.049,3.59,wood);
 box(2.774,.475,-.81,.093,.045,.223,'#403829');box(2.774,.51,-.81,.096,.025,.229,wood);
 for(let i=0;i<3;i++)box(2.739+i*.035,.464,.52+i*.027,.019,.02,.168,['#e9ead2','#efb4a3','#9bc4ca'][i]);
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
 plant(-2.45,0,1.74,1.81);plant(2.536,0,2.13,1.21);
 const cup=pot(-.628,.94,-1.643,.154,.205,'#f9eacc');
 pot(-.628,1.043,-1.643,.131,.004,'#5d381e');round(-.717,.946,-1.644,.089,.104,.035,'#ebd2a0');
 // The oak chair is pulled up to the deck while listening.
 const chairStart=scene.children.length;
 for(let x of [-.884,-.341])for(let z of [-1.1,-.58])box(x,.238,z,.045,.495,.042,wood);
 box(-.61,.475,-.83,.628,.071,.62,wood);
 round(-.61,.53,-.83,.652,.114,.622,'#77814f');
 for(let x of [-.884,-.341])box(x,.791,-.546,.048,.663,.047,wood);
 for(let n=0;n<6;n++)box(-.817+n*.083,.86,-.551,.027,.45,.039,wood);
 box(-.611,1.094,-.546,.669,.131,.056,wood);
 const chairParts=scene.children.slice(chairStart);
 // Linen, pillows and a checkered duvet.
 box(-2.16,.364,.043,1.36,.31,2.652,wood);
 box(-2.16,.623,.043,1.4,.255,2.682,'#f5e5bd');
 box(-2.16,.798,.47,1.431,.133,1.955,gingham);
 round(-2.18,.837,-.83,1.09,.235,.625,'#fff0ce');
 round(-2.41,.987,-1.03,.76,.47,.318,gingham).rotation.x=-.231;
 box(-2.159,.755,-1.31,1.473,.77,.066,wood);
 // 艾倫波. Local -X is his right, towards the viewer's left.
 const poe=new Scene(),head=new Scene(),portrait=new Camera(39,1,.025,22);
 scene.add(poe);poe.position.set(-1.864,.866,-.388);poe.rotation.y=.524;
 poe.add(head);head.position.set(0,.517,.065);
 const vec=(x,y,z)=>cam.position.clone().set(x,y,z);
 const fur='#161723',suit='#20212f',satin='#39354a',linen='#fff9ea',gold='#f7bb50',silver='#e4f3ff',coal='#080917';
 const custom=[],eyes=[],whiskers=[],pi=Math.PI;
 function part(parent,m){
   parent.add(m);m.userData.action='cat';interact.push(m);return m
 }
 const oval=(parent,...args)=>part(parent,round(...args));
 function surface(parent,cols,rows,fn,value){
   const shape=new Plane(1,1,cols,rows),p=shape.attributes.position;
   for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){
     const v=fn(i/cols,j/rows);
     p.setXYZ(j*(cols+1)+i,v.x,v.y,v.z)
   }
   shape.computeVertexNormals();custom.push(shape);
   const shapeMesh=object(shape,0,0,0,1,1,1,value);
   return parent===scene?shapeMesh:part(parent,shapeMesh)
 }
 function thread(parent,path,r,color,n=24){
   return surface(parent,n,7,(t,s)=>{
     const dir=path(Math.min(1,t+.001)).sub(path(Math.max(0,t-.001))).normalize();
     const u=dir.clone().cross(Math.abs(dir.z)>.97?vec(0,1,0):vec(0,0,1)).normalize();
     const v=dir.clone().cross(u),a=s*2*pi,k=typeof r==='function'?r(t):r;
     return path(t).addScaledVector(u,Math.cos(a)*k).addScaledVector(v,Math.sin(a)*k)
   },color)
 }
 const ring=(parent,x,y,z,r,width,color)=>thread(parent,t=>vec(x+r*Math.cos(2*pi*t),y+r*Math.sin(2*pi*t),z),width,color,48);
 const fold=(parent,a,b,c,col)=>surface(parent,1,1,(u,v)=>vec(...a).lerp(vec(...b),u).lerp(vec(...c),v),col);
 const contact=paint(128,128,(c,w,h)=>glow(c,64,64,64,'#291419bf','#2c180d00'));
 const shadeUnder=part(poe,sheet(-.05,.001,0,.95,.72,contact));shadeUnder.rotation.x=-pi/2;
 shadeUnder.material.transparent=true;shadeUnder.material.depthWrite=false;
 // A kitten's haunches, white glove paws, split coat skirts and wing collar.
 oval(poe,0,.214,-.05,.379,.454,.4,suit);
 oval(poe,0,.27,.072,.257,.302,.222,linen);
 for(const s of [-1,1]){
   oval(poe,s*.155,.12,-.079,.212,.226,.286,fur);
   oval(poe,s*.176,.041,.047,.142,.086,.166,fur);
   oval(poe,s*.182,.164,-.004,.138,.334,.247,suit).rotation.z=s*.33;
   oval(poe,s*.087,.195,.125,.121,.29,.116,suit).rotation.z=s*.048;
   oval(poe,s*.084,.085,.141,.117,.064,.119,linen);
   oval(poe,s*.084,.046,.182,.143,.097,.158,linen);
   for(const i of [-1,0,1])oval(poe,s*.084+i*.038,.037,.232,.056,.06,.074,linen);
   oval(poe,s*.134,.09,.181,.016,.016,.015,gold);
   fold(poe,[s*.172,.341,.162],[s*.034,.395,.189],[s*.029,.145,.199],satin);
   fold(poe,[s*.109,.402,.194],[s*.154,.351,.163],[s*.016,.252,.202],'#504459');
   fold(poe,[0,.383,.202],[s*.111,.377,.192],[s*.074,.295,.219],linen);
   oval(poe,s*.045,.333,.224,.091,.069,.042,coal).rotation.z=s*.18;
   oval(poe,s*.046,.342,.243,.051,.011,.009,satin).rotation.z=s*.26;
 }
 oval(poe,0,.333,.24,.044,.049,.041,suit);
 for(let i=0;i<3;i++)oval(poe,0,.279-i*.044,.19,.015,.015,.016,gold);
 thread(poe,t=>vec(.004+.139*t,.225-.061*Math.sin(t*pi),.203-.021*t),t=>.0025+.00095*Math.sin(t*105),gold,105);
 oval(poe,.144,.214,.184,.058,.059,.01,gold);
 oval(poe,.144,.214,.19,.047,.047,.005,linen);
 ring(poe,.144,.214,.193,.024,.002,gold);
 thread(poe,t=>vec(.144+Math.max(0,t-.5)*.03,.214+Math.abs(t-.5)*.027,.195),.0018,suit,4);
 // Head, ear tufts, eyes and fine silverwork.
 oval(head,0,0,0,.43,.33,.329,fur);
 oval(head,0,-.068,.068,.335,.173,.206,fur);
 for(const s of [-1,1]){
   const ear=part(head,object(cone,s*.145,.124,-.007,.19,.234,.152,fur));ear.rotation.z=-s*.35;
   fold(head,[s*.177,.214,.026],[s*.096,.083,.096],[s*.205,.057,.051],'#8a5364');
   fold(head,[s*.177,.191,.039],[s*.131,.093,.1],[s*.194,.071,.065],'#bb7780');
   fold(head,[s*.185,.014,.052],[s*.235,-.053,.027],[s*.113,-.118,.074],fur);
   const eye=new Scene();head.add(eye);eyes.push(eye);eye.position.set(s*.082,.009,.147);
   oval(eye,0,.003,-.004,.118,.111,.05,coal);
   const iris=oval(eye,0,0,0,.095,.097,.051,s===-1?'#148fff':'#ffac25');
   iris.material.emissive?.set(s===-1?'#006ddd':'#bf5605');
   oval(eye,0,-.011,.009,.079,.069,.041,s===-1?'#47d3ff':'#ffcc46');
   oval(eye,0,.006,.025,.035,.084,.02,'#050513');
   oval(eye,-.014,.026,.036,.022,.022,.01,'#ffffff');
   oval(eye,.017,-.021,.031,.009,.009,.006,linen);
   oval(head,s*.031,-.061,.15,.08,.059,.038,'#2d2838');
   thread(head,t=>vec(s*t*.043,-.061-.014*Math.sin(t*pi),.173),.0023,coal,12);
   const pad=new Scene();head.add(pad);pad.position.set(s*.059,-.059,.163);whiskers.push([pad,s]);
   for(let k=-1;k<=1;k++)thread(pad,t=>vec(s*(.015+t*(.23-.028*k*k)),k*(.009+.04*t)+.012*Math.sin(t*pi)-.017*t*t,.017*t),t=>.00185-.00135*t,'#d4c9bd',16);
 }
 fold(head,[-.021,-.043,.177],[.021,-.043,.177],[0,-.063,.182],'#c37b87');
 ring(head,-.082,.009,.19,.069,.0055,silver);
 ring(head,-.082,.009,.19,.06,.0018,'#8899ad');
 thread(head,t=>vec(-.082+.063*Math.cos(1.9+t*.75),.009+.063*Math.sin(1.9+t*.75),.194),.0021,'#ffffff');
 oval(head,-.15,.003,.191,.019,.019,.018,silver);
 thread(head,t=>vec(-.151-.061*t-.015*Math.sin(t*pi),.003-.181*Math.sin(t*pi)-.025*t,.19-.193*t*t),t=>.0029+.0012*Math.cos(153*t),silver,160);
 for(const [metal,shine] of [[satin,.3],[gold,.26],[silver,.18]]){mat(metal).roughness=shine;mat(metal).metalness=.21}
 // A continuous parchment ribbon curls away from the rump, with a rolled tip.
 const spine=t=>vec(-.1-.376*Math.sin(t*pi*.74),.088-.061*Math.sin(t*pi)+.398*t*t,-.17+.72*t-.453*t*t*t);
 const edge=t=>vec(-Math.min(1,t*1.7),.09,.51).normalize();
 const ink=paint(256,896,(c,w,h)=>{
   const g=c.createLinearGradient(0,0,w,0);
   for(const [p,v] of [[0,'#311621'],[.05,'#92452c'],[.13,'#deb073'],[.42,'#fff1c4'],[.86,'#edc389'],[.97,'#813923'],[1,'#33161a']])g.addColorStop(p,v);
   c.fillStyle=g;c.fillRect(0,0,w,h);
   for(let j=0;j<4800;j++){c.fillStyle=rand()>.5?'#42201422':'#ffe7af72';c.fillRect(rand()*w,rand()*h,rand()*5,2)}
   c.strokeStyle='#9c5d42';c.lineWidth=3;c.strokeRect(26,18,w-52,h-36);c.strokeRect(31,24,w-62,h-48);
   c.fillStyle='#442223';c.textAlign='center';c.font='bold 87px Georgia,serif';c.fillText('𝕻',128,116);
   c.font='bold 39px Georgia,serif';c.fillText(__t("props.poe"),128,164);
   for(let i=0;i<20;i++){
     let x=45,y=190+29*i;c.beginPath();c.moveTo(x,y);
     while(x<190){c.lineTo(x+=rand()*8+4,y-rand()*19);c.lineTo(x-4,y);if(rand()<.17)x+=9}
     c.strokeStyle='#493027';c.lineWidth=4;c.stroke()
   }
   c.fillStyle='#89282c';c.beginPath();c.arc(128,812,44,0,pi*2);c.fill();
   c.fillStyle='#ffdf94';c.font='50px serif';c.fillText('✦',128,830)
 });
 const scroll=paint(256,896,(c,w,h)=>c.drawImage(ink.image,0,0));
 const ribbon=surface(poe,10,112,(u,v)=>{
   const t=1-v,rag=.005*Math.sin(137*t)+.002*Math.sin(510*t);
   return spine(t).addScaledVector(edge(t),(.112+.108*t+rag)*(.5-u))
 },scroll);
 ribbon.material.alphaTest=.45;
 const roll=new Scene();poe.add(roll);roll.position.copy(spine(1));roll.rotation.y=.47;
 const rollGeo=new T.Cylinder(.036,.036,.233,32);custom.push(rollGeo);
 part(roll,object(rollGeo,0,0,0,1,1,1,'#ebc78c')).rotation.z=pi/2;
 for(const s of [-1,1]){
   thread(roll,t=>vec(s*.117,.034*Math.cos(t*2*pi),.034*Math.sin(t*2*pi)),.005,'#603322',36);
   thread(roll,t=>vec(s*.118,.032*t*Math.cos(t*15),.032*t*Math.sin(t*15)),.0025,'#7c4128',68)
 }
 let focused=false,petUntil=0;
 const motionOK=!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 // Winter at Angu's. All seasonal pieces live in the room's coordinate system.
 function decorateForChristmas(){
   const bronze='#c89747',cranberry='#a8272e',champagne='#f7e1a3',velvet='#7f1923';
   const needles=['#153d32','#1a503d','#226242','#387052','#235541'];
   const baubles=[cranberry,'#e4b358','#b52c26','#eadfbc','#7e2034'];
   const wire='#493b22',lampColors=['#fff4c2','#ffca69','#ffa15b'];
   const little=new T.Sphere(.5,9,6);custom.push(little);
   const ball=(x,y,z,w,h,d,color)=>object(little,x,y,z,w,h,d,color);
   const treeLight=new T.Point(0xffb45c,.96,2.55,2);
   const tx=2.39,tz=-1.535;
   treeLight.position.set(tx-.24,1.17,tz+.37);treeLight.name='tree-warmth';scene.add(treeLight);
   let lit=true;
   // Batch small opaque ornaments by finish, keeping triangle raycasts on the fir itself.
   const start=scene.children.length;
   const onTree=m=>{m.userData.action='christmas';return m};
   const pine=(x,y,z,l,a,col)=>{
     const m=ball(x,y,z,l*.43,l,l*.49,col);m.rotation.z=a;return m
   };
   const bow=(x,y,z,d,turn=0)=>{
     for(const s of [-1,1]){
       const edge=ball(x+d*.29*s,y+.057*d,z,d*.62,d*.355,d*.196,cranberry);edge.rotation.z=s*.31+turn;
       const tail=box(x+d*.215*s,y-.251*d,z-.025*d,d*.188,d*.658,d*.053,velvet);tail.rotation.z=s*.47+turn;
       ball(x+d*.33*s,y+.06*d,z+.078*d,d*.37,d*.127,d*.059,velvet).rotation.z=s*.27
     }
     ball(x,y,z+.07*d,d*.254,d*.264,d*.173,'#c5322e')
   };
   const star=(x,y,z,r,spin,tree)=>{
     // Folded gold paper star. Each ridge has its own surface normal.
     for(let face of [-1,1]){
       const vertex=k=>{
         const a=pi*.5+k*pi/5,rad=r*(k%2?.455:1);
         const dx=rad*Math.cos(a);
         return vec(x+dx*Math.cos(spin),y+rad*Math.sin(a),z-dx*Math.sin(spin))
       };
       const top=vec(x+face*r*.34*Math.sin(spin),y,z+face*r*.34*Math.cos(spin));
       for(let k=0;k<10;k++){
         const m=surface(scene,1,1,(u,v)=>vertex(k).lerp(vertex(k+1),u).lerp(top,v),
           tree?(k%2?'#ffd779':'#fff0ae'):(k%2?bronze:champagne));
         if(tree)onTree(m)
       }
     }
   };
   function gift(x,z,w,h,d,paper,ribbon){
     box(x,h*.5+.014,z,w,h,d,paper);
     box(x,h+.01,z,w+.018,.054,d+.018,paper);
     box(x,h*.5+.024,z,w*.144,h+.034,d+.024,ribbon);
     box(x,h*.5+.024,z,w+.025,h+.036,d*.167,ribbon);
     for(const s of [-1,1])thread(scene,t=>{
       const a=2*pi*t;
       return vec(x+s*w*.126*(1-Math.cos(a)),h+.056+w*.094*(1-Math.cos(a))+.034*Math.sin(a),z+.026*Math.sin(a))
     },.011,ribbon,16);
     ball(x,h+.062,z,.064,.052,.063,ribbon)
   }
   // Fir branches get longer and more irregular towards the floor.
   pot(tx,.032,tz,1.18,.048,velvet);pot(tx,.061,tz,1.115,.02,'#cc9848');
   pot(tx,.076,tz,1.063,.021,velvet);pot(tx,.29,tz,.224,.48,'#613427');
   const firRadius=y=>Math.max(.044,.521*(2.131-y)/1.73);
   for(let layer=0;layer<8;layer++){
     const base=.438+layer*.202,wide=firRadius(base),height=Math.min(.59,2.133-base);
     const m=surface(scene,112,8,(u,v)=>{
       const a=u*2*pi,scallop=.5+.5*Math.cos(14*a+layer*3.97);
       const flute=.5+.5*Math.sin(35*a-layer);
       const r=wide*(.86+.16*scallop+.052*flute)*Math.pow(1-v,.86);
       const y=base+height*v-(.113*scallop+.036*flute)*(1-v)**3;
       return vec(tx+r*Math.cos(a),y,tz+r*Math.sin(a))
     },needles[[0,1,2,1,4,2,1,3][layer]]);
     m.name='fir-'+layer;onTree(m)
   }
   const string=t=>{
     const y=.464+t*1.56,a=t*9*pi+1.4,r=firRadius(y)+.01;
     return vec(tx+Math.cos(a)*r,y-.037*Math.sin(a*5),tz+Math.sin(a)*r)
   };
   onTree(thread(scene,string,.0074,bronze,246));
   for(let k=0;k<80;k++){
     const p=string(k/80),r=.031+.013*(1-k/80);
     onTree(ball(p.x,p.y,p.z,r,r*1.2,r,lampColors[k%3]))
   }
   for(let j=0;j<6;j++){
     const count=10-j;
     for(let i=0;i<count;i++){
       const a=i/count*2*pi+j*2.37,y=.553+j*.224+.046*Math.sin(i*3.2+j),r=firRadius(y)+.006;
       const x=tx+r*Math.cos(a),z=tz+r*Math.sin(a),w=.106-j*.006;
       const type=(i+j*3)%5;
       onTree(ball(x,y,z,w,w*1.04,w,baubles[type]));
       onTree(box(x,y+w*.557,z,w*.32,w*.2,w*.32,bronze));
       onTree(ball(x-.033,y+w*.22,z+.023,w*.155,w*.18,w*.17,champagne))
     }
   }
   onTree(pot(tx,2.118,tz,.029,.204,bronze));
   star(tx,2.247,tz,.222,-.64,true);
   gift(2.047,-.979,.356,.245,.338,'#a82c32','#efc369');
   gift(2.562,-.887,.478,.327,.396,'#e9c895','#8d1b26');
   gift(2.252,-.654,.272,.173,.228,'#255d4b','#f1c36d');
   gift(1.745,-1.093,.188,.16,.204,'#942c26',champagne);
   // Twin swags, ribbon knots and stars over the forest window.
   for(let j=0;j<2;j++){
     const route=t=>vec(-2.65+1.67*(j+t),2.704-.233*Math.sin(pi*t),-2.212);
     thread(scene,route,.039,needles[0],32);
     for(let k=0;k<=40;k++){
       const p=route(k/40);
       for(const s of [-1,1])pine(p.x,p.y+.027*s,p.z+.013*Math.cos(k),.15+.069*rand(),.92*s+.18*Math.sin(k*3),needles[(k+(s>0?1:2))%5]);
       if(k%3===1)ball(p.x,p.y-.017,p.z+.071,.043,.049,.043,lampColors[k%2]);
       if(k%6===0)ball(p.x,p.y+.02,p.z+.065,.078,.078,.079,'#ad2930')
     }
     for(let t of [.22,.5,.78]){
       const p=route(t),l=t===.5?.282:.18;
       pot(p.x,p.y-l*.5,p.z+.04,.006,l,bronze);
       star(p.x,p.y-l,p.z+.04,t===.5?.096:.067,-.05,false)
     }
   }
   for(const x of [-2.65,-.98,.69])bow(x,2.697,-2.1,.213);
   // Two knit stockings hang off the shelf, above the tape deck.
   for(let i=0;i<2;i++){
     const x=1.024+.363*i,y=1.68-.042*i,z=-2.087,c=i?'#225541':'#ad2734';
     thread(scene,t=>vec(x+.041*Math.sin(t*pi),1.859-.18*t,z-.062*(1-t)),.009,bronze,12);
     box(x,y-.138,z,.177,.25,.059,c);ball(x-.05,y-.267,z,.284,.161,.081,c);
     ball(x-.169,y-.272,z,.113,.138,.09,'#ffedcd');
     box(x,y,z,.217,.079,.085,'#fff2ce');
     for(let n=0;n<3;n++)box(x,y-.13,z+.036,.011,.102,.008,champagne).rotation.z=n*pi/3
   }
   // Keep the wreath with the inside face of the door, separate from the other pine.
   const wreathStart=scene.children.length;
   for(let i=0;i<62;i++){
     const a=2*pi*i/62,x=.315*Math.cos(a),y=1.516+.315*Math.sin(a);
     pine(x,y,2.335,.186,a+.61,needles[i%5]);
     if(i%3===0)ball(x,y,2.276,.054,.053,.051,i%2?cranberry:bronze)
   }
   bow(0,1.236,2.255,.366);
   for(const mesh of scene.children.slice(wreathStart))mesh.userData.wreath=true;
   // Tartan throw stitched over the end of the duvet.
   const plaid=paint(512,192,(c,w,h)=>{
     c.fillStyle='#952b2b';c.fillRect(0,0,w,h);
     for(let x=0;x<w;x+=64){c.fillStyle='#17333183';c.fillRect(x,0,25,h);c.fillStyle='#f3d490c9';c.fillRect(x+41,0,2,h)}
     for(let y=0;y<h;y+=64){c.fillStyle='#1733317f';c.fillRect(0,y,w,25);c.fillStyle='#fbe2a5bf';c.fillRect(0,y+41,w,2)}
     for(let x=0;x<w;x+=4){c.fillStyle='#fff7dd12';c.fillRect(x,0,1,h)}
   });
   box(-2.157,.877,1.059,1.441,.026,.515,plaid);
   for(const x of [-2.884,-1.431])box(x,.666,1.059,.026,.452,.515,plaid);
   for(let i=0;i<49;i++)box(-2.85+i*.029,.873,1.341,.011,.014,.054+rand()*.032,'#e4ce9c');
   // One draw call per material and interaction type for the fixed decorations.
   const groups=new Map();
   for(const obj of scene.children.slice(start)){
     const key=obj.material.uuid+(obj.userData.action||'')+(obj.userData.wreath?'wreath':'');
     if(!groups.has(key))groups.set(key,[]);
     groups.get(key).push(obj)
   }
   for(const list of groups.values()){
     const head=list[0];
     if(list.length===1){if(head.userData.wreath)backWall.push(head);if(head.userData.action)interact.push(head);continue}
     const pos=[],normal=[],uv=[],indices=[];
     for(const m of list){
       m.updateMatrix();
       const geo=m.geometry.clone().applyMatrix4(m.matrix),offset=pos.length/3;
       pos.push(...geo.attributes.position.array);normal.push(...geo.attributes.normal.array);uv.push(...geo.attributes.uv.array);
       for(const n of geo.index.array)indices.push(n+offset);
       scene.remove(m);geo.dispose()
     }
     const shape=new Plane(1,1),Attr=flat.attributes.position.constructor;
     for(const [k,data,n] of [['position',pos,3],['normal',normal,3],['uv',uv,2]])shape.setAttribute(k,new Attr(new Float32Array(data),n));
     shape.setIndex(indices);custom.push(shape);
     const merged=new Mesh(shape,head.material);scene.add(merged);
     if(head.userData.wreath)backWall.push(merged);
     if(head.userData.action)target(merged,head.userData.action)
   }
   const starGlow=sheet(tx-.092,2.247,tz+.117,.725,.725,halo);
   const sparkle=[...lampColors,'#ffd779','#fff0ae'].map(c=>mat(c));
   const fairies={set(on){
     lit=on;treeLight.intensity=on?.96:0;starGlow.visible=on;
     for(const m of sparkle){m.emissive.set(on?'#ffb948':'#000000');m.emissiveIntensity=on?.91:0;m.color.set(on?'#ffdfa1':'#a6834e')}
   }};
   circuits.set('christmas',fairies);fairies.set(true);
   // Snow textures scroll behind the mullions and stay clipped to the glass.
   const snow=[];
   for(let layer=0;layer<2;layer++){
     const flurry=paint(768,896,c=>{
       for(let i=0;i<(layer?48:134);i++){
         const x=rand()*768,y=rand()*448,r=(layer?1.55:.7)*(1+rand());
         c.fillStyle='rgba(255,253,235,'+(.42+.53*rand())+')';
         for(let k=-1;k<=2;k++){c.beginPath();c.arc(x,y+448*k,r,0,pi*2);c.fill()}
       }
     });
     flurry.repeat.y=.5;mat(flurry).transparent=true;mat(flurry).depthWrite=false;
     sheet(-1.065,1.733,-2.461+layer*.005,3.42,1.97,flurry);
     sheet(-2.969+layer*.004,1.77,-.27,3.82,1.89,flurry).rotation.y=pi/2;
     snow.push(flurry)
   }
   return time=>{
     if(!motionOK)return;
     snow.forEach((t,j)=>{t.offset.y=(time/(j?12300:19600)%1)*.5});
     if(lit)sparkle.forEach((m,i)=>m.emissiveIntensity=.93+.24*Math.sin(time*.0017+i*1.86));
     for(const c of circuits.values())c.animate?.(time)
   }
 }
 const winter=decorateForChristmas();
 function pet(){cancel();focused=true;petUntil=performance.now()+1200}
 function animatePoe(now,ratio){
   const happy=now<petUntil;
   if(motionOK){
     head.rotation.z=happy?.11*Math.sin((petUntil-now)*.0026):.018*Math.sin(now*.0015);
     head.position.y=.517+.003*Math.sin(now*.003);
     for(const o of eyes)o.scale.y=now%5210<100?.07:1;
     for(const [m,s] of whiskers)m.rotation.z=s*(happy?.112:.018)*Math.sin(now*(happy?.034:.003))
   }
   if(focused){
     portrait.aspect=ratio;portrait.fov=360/pi*Math.atan(Math.max(.361,.323/ratio));
     portrait.updateProjectionMatrix();portrait.position.copy(poe.localToWorld(vec(-.132,.603,1.65)));
     portrait.lookAt(poe.localToWorld(vec(-.132,.356,.052)))
   }
 }

 // Seated scene. All transport positions use the deck's front lower edge as origin.
 const seat=new Camera(51,1,.01,22),unit=new Scene(),door=new Scene(),palm=new Scene();
 scene.add(unit);unit.position.set(.937,.837,-1.812);unit.name='rojo';
 function attach(group,m){group.add(m);return m}
 const slab=(g,...p)=>attach(g,box(...p)),decal=(g,...p)=>attach(g,sheet(...p));
 function bevel(g,x,y,z,w,h,d,r,color){
   const geo=new Box(w,h,d,6,6,6),pos=geo.attributes.position;
   custom.push(geo);
   for(let i=0;i<pos.count;i++){
     const v=vec(pos.getX(i),pos.getY(i),pos.getZ(i)),inner=v.clone();
     for(const [axis,size] of [['x',w],['y',h],['z',d]]){
       const a=v[axis]*2/size,b=size/2-r;
       inner[axis]=Math.min(1,Math.max(-1,a*2))*b;
       v[axis]=inner[axis]+Math.sign(a)*r*Math.max(0,Math.abs(a)*3-1)/2
     }
     v.sub(inner).normalize().multiplyScalar(r).add(inner);pos.setXYZ(i,v.x,v.y,v.z)
   }
   geo.computeVertexNormals();
   return attach(g,object(geo,x,y,z,1,1,1,color))
 }
 const discGeo=new T.Cylinder(.5,.5,1,36);custom.push(discGeo);
 function disc(g,x,y,z,w,d,color){
   const m=attach(g,object(discGeo,x,y,z,w,d,w,color));m.rotation.x=pi/2;return m
 }
 const honey='#d4ab6d',ebony='#201c1a',metal='#363431',bronze='#875632';
 const grain=paint(768,220,(c,w,h)=>{
   c.fillStyle='#7b4329';c.fillRect(0,0,w,h);
   for(let i=0;i<1150;i++){
     c.fillStyle=i%2?'#37191036':'#ffb65521';c.fillRect(rand()*w,rand()*h,rand()*275,rand()*2.4)
   }
 });
 const deckBody=bevel(unit,.107,.185,-.18,.716,.356,.268,.016,grain);
 deckBody.userData.action='tape';interact.push(deckBody);
 const shadeMap=paint(256,128,(c,w,h)=>{c.scale(1,.5);glow(c,128,128,128,'#220f05cf','#1d090000')});
 function cast(g,x,y,z,w,h){
   const m=decal(g,x,y,z,w,h,shadeMap);m.rotation.x=-pi/2;
   m.material.transparent=true;m.material.depthWrite=false;return m
 }
 // 16:9 panel. The mechanical arm ends at the rear VESA plate, never inside the LCD.
 let powerRing,powerIcon,powerCap,powerAt=-Infinity;
 function pressPower(){powerAt=performance.now()}
 function updatePower(now){
   if(!Number.isFinite(powerAt))return;
   const ms=now-powerAt;
   const depth=motionOK&&ms<145?.004:0;
   powerCap.position.z=-1.551-depth;powerIcon.position.z=-1.546-depth;
   powerRing.material.emissive.set(ms<275?'#ff9a14':'#44bb90');
   if(ms>=275)powerAt=-Infinity
 }
 function buildDesktop(){
 const graphite='#2a2b2a',edge='#786b55',frame='#151817',shell='#3c403d';
 const screenZ=-1.94;
 const component=(name,m)=>{m.name=name;return m};
 const bezel=(name,x,y,z,w,h,d,r,tint)=>component(name,bevel(scene,x,y,z,w,h,d,r,tint));
 cast(scene,0,.8375,-2.07,.91,.48);
 bezel('monitor-base',0,.856,-2.068,.577,.034,.331,.014,graphite);
 bezel('monitor-foot',0,.873,-2.068,.55,.013,.31,.005,edge);
 bezel('monitor-pillar',0,1.093,-2.177,.107,.445,.081,.024,shell);
 bezel('monitor-hinge',0,1.304,-2.116,.162,.15,.167,.039,graphite);
 bezel('monitor-mount',0,1.34,-2.055,.318,.244,.047,.019,frame);
 bezel('monitor-housing',0,1.402,-2.004,1.352,.788,.071,.029,graphite);
 bezel('monitor-rim',0,1.402,-1.966,1.355,.788,.018,.008,edge);
 const panel=bezel('monitor-bezel',0,1.402,-1.953,1.345,.778,.019,.009,frame);
 const monitor=component('monitor-screen',sheet(0,1.411,screenZ,1.304,.7334,screen));
 // Pick the active face from the front, never render its texture through the back.
 monitor.material.side=0;
 target(monitor,'pc');target(panel,'pc');
 bezel('monitor-chin',0,1.031,-1.943,1.316,.021,.007,.0025,shell);
 round(.607,1.031,-1.938,.009,.006,.003,'#b7e2cb');
 mat('#b7e2cb').emissive.set('#74bc93');
 mat(graphite).metalness=.35;mat(graphite).roughness=.52;
 mat(edge).metalness=.72;mat(edge).roughness=.36;
 // Walnut tower fins, inset connector strip and illuminated power ring.
 const cx=1.758;
 cast(scene,cx,.8375,-1.913,.662,.96);
 for(const dx of [-.144,.144])for(const z of [-2.115,-1.667])pot(cx+dx,.855,z,.047,.037,frame);
 bezel('desktop-case',cx,1.213,-1.899,.411,.687,.632,.023,shell);
 bezel('desktop-inset',cx,1.213,-1.584,.386,.657,.022,.009,frame);
 const grille=paint(384,512,(c,w,h)=>{
   c.fillStyle='#171a19';c.fillRect(0,0,w,h);c.fillStyle='#46453f';
   for(let y=0;y<h;y+=8)for(let x=0;x<w;x+=8)c.fillRect(x+(y%16?3:0),y,3,3)
 });
 sheet(cx,1.172,-1.57,.366,.526,grille);
 for(let i=0;i<13;i++)box(cx-.168+i*.028,1.17,-1.561,.014,.524,.021,['#9c7149','#78543b','#886449'][i%3]);
 box(cx,1.455,-1.565,.369,.009,.014,edge);
 // Keep the power switch separate from both the monitor and the case.
 const px=cx+.119,py=1.499;
 component('power-trim',disc(scene,px,py,-1.564,.076,.011,edge));
 powerRing=component('power-led',disc(scene,px,py,-1.557,.065,.007,'#83d7bc'));
 powerRing.material.emissive.set('#44bb90');
 powerCap=component('power-cap',disc(scene,px,py,-1.551,.055,.008,frame));
 const glyph=paint(128,128,c=>{
   c.lineCap='round';c.strokeStyle='#d3ffea';c.lineWidth=12;
   c.beginPath();c.arc(64,68,42,-.30*pi,1.30*pi);c.stroke();
   c.beginPath();c.moveTo(64,15);c.lineTo(64,62);c.stroke()
 });
 powerIcon=component('power-symbol',sheet(px,py,-1.546,.044,.044,glyph));
 powerIcon.material.transparent=true;powerIcon.material.depthWrite=false;
 target(powerCap,'power');target(powerRing,'power');
 for(const x of [cx-.135,cx-.06]){
   box(x,1.493,-1.566,.054,.021,.013,edge);box(x,1.493,-1.558,.046,.013,.006,'#0c1010');
   box(x,1.491,-1.554,.037,.004,.002,'#728890')
 }
 // Low-profile keyboard. Leave the space bar clear under the screen.
 cast(scene,0,.8375,-1.623,1.048,.383);
 bezel('keyboard',0,.855,-1.625,.85,.033,.261,.012,graphite);
 const keysByRow=[
   [1,1,1,1,1,1,1,1,1,1,1,1,1,2],
   [1.5,1,1,1,1,1,1,1,1,1,1,1,1.5,1],
   [1.75,1,1,1,1,1,1,1,1,1,1,1,2.25],
   [2.25,1,1,1,1,1,1,1,1,1,1,1.75,1],
   [1.25,1.25,1.25,6.25,1,1,1,1,1]
 ];
 keysByRow.forEach((row,j)=>{
   const step=.821/row.reduce((a,b)=>a+b,0);let x=-.4105;
   row.forEach((units,i)=>{
     const w=step*units;
     const color=(!j&&!i)?'#b65c45':(units>=2&&j!==4?'#647662':(units>1||j===4?'#c4ad87':'#e2d6b7'));
     box(x+w*.5,.88,-1.72+j*.048,w-.005,.019,.041,color);
     x+=w
   })
 });
 bezel('mousemat',.562,.84,-1.612,.229,.006,.321,.0028,'#405344');
 round(.56,.872,-1.612,.116,.061,.177,'#dfd2b7');
 round(.56,.9,-1.64,.012,.013,.034,edge);
 }
 buildDesktop();
 cast(unit,.11,.001,-.109,1.04,.658);
 cast(unit,.335,.0015,.237,.47,.281);
 const rail=(x,y,w,h)=>slab(unit,x,y,-.023,w,h,.056,metal);
 rail(.107,.049,.716,.084);rail(.107,.34,.716,.046);
 rail(-.205,.204,.092,.226);rail(.312,.204,.306,.226);
 for(const [x,y,w,h] of [[.107,.353,.712,.017],[.107,.017,.712,.017],[-.242,.185,.017,.337],[.456,.185,.017,.337]]){
   slab(unit,x,y,.008,w,h,.014,grain)
 }
 for(const y of [.028,.342])slab(unit,.107,y,.009,.685,.003,.004,honey);
 // The interior is recessed, leaving an unobstructed slot for the cassette.
 slab(unit,0,.204,-.044,.32,.226,.008,'#100f11');
 for(const x of [-.05923,.05923]){
   disc(unit,x,.194,-.032,.043,.012,metal);disc(unit,x,.194,-.024,.023,.012,honey)
 }
 for(const x of [-.155,.155])slab(unit,x,.205,.007,.008,.225,.01,honey);
 for(const y of [.091,.318])slab(unit,0,y,.007,.317,.007,.01,honey);
 const speaker=paint(480,525,(c,w,h)=>{
   c.fillStyle='#2d2219';c.fillRect(0,0,w,h);
   for(let i=0;i<w;i+=8){c.fillStyle=i%16?'#94744f':'#ae9063';c.fillRect(i,0,3,h)}
   for(let i=0;i<h;i+=7){c.fillStyle='#261f18a6';c.fillRect(0,i,w,3)}
   c.fillStyle='#271e19';c.fillRect(120,44,240,92);c.strokeStyle='#cfa368';c.strokeRect(126,50,228,80);
   c.fillStyle='#efd19b';c.font='bold 53px Georgia,serif';c.textAlign='center';c.fillText(__t("props.line_018"),240,111)
 });
 slab(unit,.305,.212,.009,.264,.247,.009,bronze);
 decal(unit,.305,.212,.015,.254,.237,speaker);
 const meter=paint(360,180,(c,w,h)=>{
   c.fillStyle='#fbe0a2';c.fillRect(0,0,w,h);c.lineWidth=4;
   for(let j=-10;j<=10;j++){const a=j*.066;c.strokeStyle=j>5?'#b52b1a':'#413022';c.beginPath();for(const r of [183,183-(j%5?14:34)])c.lineTo(180+Math.sin(a)*r,217-Math.cos(a)*r);c.stroke()}
   c.fillStyle='#513625';c.font='bold 37px serif';c.textAlign='center';c.fillText(__t("props.line_019"),180,128)
 });
 decal(unit,.255,.058,.009,.129,.052,meter);
 const needle=attach(unit,new Scene());needle.position.set(.255,.033,.011);
 slab(needle,0,.019,0,.0017,.038,.002,'#a43820');
 for(const x of [.355,.411,-.2]){
   disc(unit,x,.061+(x<0?.173:0),.015,.048,.024,ebony);
   disc(unit,x,.061+(x<0?.173:0),.029,.039,.008,honey);
   slab(unit,x-.005,.07+(x<0?.173:0),.034,.003,.012,.002,ebony).rotation.z=.4
 }
 const pilot=disc(unit,-.2,.155,.011,.016,.009,'#ca521a');
 const keys3D=[];
 for(let i=0;i<6;i++){
   const key=bevel(unit,-.127+.051*i,.057,.021,.045,.042,.052,.004,i===0?'#a33b28':'#e1cc9f');
   const icon=paint(96,80,c=>{c.fillStyle=i===0?'#fff2d7':'#31291d';c.textAlign='center';c.font='bold 39px sans-serif';c.fillText(['●','◀◀','▶','▶▶','■','Ⅱ'][i],48,55)});
   decal(key,0,0,.0263,.041,.033,icon);keys3D.push(key)
 }
 // Glass pocket. The tape and the door share the same hinge transform after seating.
 unit.add(door);door.name='cassette-door';door.position.set(0,.099,-.008);
 for(const s of [-1,1]){
   slab(door,s*.134,.091,.008,.014,.18,.05,bronze);
   slab(door,s*.135,.091,.035,.017,.18,.006,honey)
 }
 slab(door,0,.009,.008,.262,.018,.052,ebony);
 slab(door,0,.024,.035,.274,.046,.009,'#654128');
 slab(door,0,.045,.041,.267,.003,.004,honey);
 const glass=decal(door,0,.084,.034,.253,.075,paint(512,170,(c,w,h)=>{
   c.fillStyle='#b4d5d51c';c.fillRect(0,0,w,h);c.fillStyle='#fffff32b';
   for(const x of [87,157,470]){c.beginPath();c.moveTo(x,0);c.lineTo(x+42,0);c.lineTo(x-48,h);c.lineTo(x-90,h);c.fill()}
 }));
 glass.material.transparent=true;glass.material.depthWrite=false;
 slab(door,0,.122,.035,.269,.003,.007,honey);
 
 const rackX=.326;
 bevel(unit,rackX,.017,.244,.269,.031,.217,.006,grain);
 const dock=i=>[rackX,.105+i*.008,.326-.041*i,0,0,0];
 for(let i=0;i<5;i++){
   const [x,y,z]=dock(i);
   slab(unit,x,.025+i*.004,z,.25,.01+i*.008,.037,ebony);
   slab(unit,x,.037+i*.008,z+.019,.263,.032,.006,grain);
   slab(unit,x,.053+i*.008,z+.019,.264,.002,.007,honey)
 }
 for(const side of [-1,1])bevel(unit,rackX+side*.13,.049,.244,.012,.075,.214,.004,grain);
 const reelArt=paint(176,176,c=>{
   c.translate(88,88);c.scale(2,2);
   for(const [r,col] of [[42,'#706456'],[34,'#efdfb4'],[24,'#201d20']]){
     c.fillStyle=col;c.beginPath();c.arc(0,0,r,0,pi*2);c.fill()
   }
   for(let j=0;j<6;j++){
     c.rotate(pi/3);c.fillStyle='#efdfb4';c.beginPath();c.arc(22,0,5,0,pi*2);c.fill()
   }
 });
 const tapes=rojoCatalog.map(({id},i)=>{
   const cassette=attach(unit,new Scene());cassette.name='cassette-'+i;
   bevel(cassette,0,0,0,.234,.148,.023,.005,'#282527');
   const art=paint(1024,656,(c,w,h,map)=>{
     paintRojoFace(c,i,null);
     const image=new Image();
     image.onload=()=>{
       if(!alive)return;
       paintRojoFace(c,i,image);map.needsUpdate=true
     };
     image.src=tapeSources(config,id).art
   });
   const label=decal(cassette,0,0,.0116,.228,.146,art);
   label.name='rojo-'+id;label.userData.action='tape';interact.push(label);
   const hubs=[-1,1].map(side=>{
     const m=decal(cassette,side*133*.228/512,-2*.146/328,.012,.0392,.0392,reelArt);
     m.name='hub-'+id+(side<0?'-left':'-right');m.material.alphaTest=.45;return m
   });
   return {cassette,hubs}
 });

 // A single tailored glove. Loft each section along the joint line instead of using spheres.
 unit.add(palm);palm.name='right-glove';
 const glove='#34313a',welt='#635861',cloth='#28463e';
 function loft(g,points,color){
   const n=points.length-1,steps=n*5,around=20,geo=new Plane(1,1,steps,around),p=geo.attributes.position;
   custom.push(geo);
   const at=t=>{
     const k=Math.min(n-1,Math.floor(t)),q=t-k,A=points[Math.max(0,k-1)],B=points[k],C=points[k+1],D=points[Math.min(n,k+2)];
     return B.map((b,i)=>b+.5*q*((C[i]-A[i])+q*((2*A[i]-5*b+4*C[i]-D[i])+q*(-A[i]+3*b-3*C[i]+D[i]))))
   };
   let side=vec(0,0,1);
   for(let j=0;j<=steps;j++){
     const t=j/5,[x,y,z,r,w]=at(t);
     const tangent=vec(...at(Math.min(n,t+.015))).sub(vec(...at(Math.max(0,t-.015)))).normalize();
     const up=side.clone().cross(tangent).normalize();side=tangent.clone().cross(up).normalize();
     for(let k=0;k<=around;k++){
       const a=2*pi*k/around,u=vec(x,y,z).addScaledVector(up,Math.cos(a)*r).addScaledVector(side,Math.sin(a)*w);
       p.setXYZ(k*(steps+1)+j,u.x,u.y,u.z)
     }
   }
   geo.computeVertexNormals();return attach(g,object(geo,0,0,0,1,1,1,color))
 }
 const joint=(x,y,z)=>{const g=attach(palm,new Scene());g.position.set(x,y,z);return g};
 const thumb=joint(.156,.111,.023),finger=joint(.14,.127,-.017);
 loft(palm,[[.111,.128,-.004,.001,.001],[.133,.129,-.004,.026,.039],[.161,.119,.006,.041,.054],[.197,.107,.023,.043,.055],[.235,.093,.046,.033,.045],[.278,.08,.064,.032,.043]],glove);
 loft(thumb,[[-.101,-.055,.003,.0002,.0002],[-.096,-.054,.003,.009,.011],[-.08,-.046,.005,.014,.015],[-.059,-.037,.011,.015,.016],[-.041,-.032,.017,.017,.016],[-.016,-.015,.017,.023,.019],[.007,-.005,.01,.029,.023],[.039,.001,.002,.022,.022],[.058,.004,0,.002,.002]],glove);
 loft(finger,[[-.082,-.074,-.007,.0003,.0003],[-.079,-.067,-.007,.009,.011],[-.069,-.049,-.009,.013,.012],[-.061,-.025,-.006,.013,.014],[-.044,-.006,.001,.014,.014],[-.011,.008,.006,.016,.017],[.02,.005,.01,.015,.017]],glove);
 for(let i=0;i<3;i++){
   const x=.105+i*.026,y=.119-i*.006,z=-.036+i*.003;
   loft(palm,[[x+.008,y-.041,z+.005,.001,.001],[x-.002,y-.046,z,.011,.01],[x-.011,y-.027,z-.005,.013,.013],[x-.013,y-.007,z,.014,.014],[x+.002,y+.011,z+.004,.016,.016],[x+.035,y+.016,z+.009,.016,.016],[x+.055,y,z+.021,.012,.012]],glove)
 }
 // Raised piping on the glove and fine gold braiding on the cuff.
 function braid(g,path,r,color){
   const m=thread(g,path,r,color,30);interact.pop();delete m.userData.action
 }
 braid(thumb,t=>vec(-.098+.09*t,-.05+.031*t,.012+.026*t-.009*t*t),.00075,welt);
 for(let i=-1;i<=1;i++)braid(palm,t=>vec(.155+t*.074,.13-.028*t+i*.011,.057+.034*t-.007*i*i),.00085,welt);
 const sleeve=joint(.241,.091,.048);
 const tailor=(start,end,r,color)=>{
   const cuff=attach(sleeve,object(discGeo,0,0,0,r*2,(end-start),r*2,color));
   const axis=vec(1,-.24,.48).normalize();
   cuff.position.copy(axis).multiplyScalar((start+end)/2);
   cuff.quaternion.setFromUnitVectors(vec(0,1,0),axis)
 };
 tailor(-.016,.066,.051,'#e5d3b0');
 tailor(.024,.104,.067,cloth);
 tailor(.029,.032,.0678,honey);tailor(.039,.045,.0678,honey);
 loft(sleeve,[[.067,-.016,.032,.064,.064],[.096,-.023,.046,.065,.065],[.113,-.026,.055,.068,.07],[.138,-.03,.074,.065,.069],[.204,-.048,.138,.077,.08],[.44,-.12,.329,.091,.104],[.82,-.4,.59,.105,.126]],cloth);
 // All poses are relative to the deck, so the hand follows the same physical cassette through the slot.
 const clamp01=x=>Math.min(1,Math.max(0,x)),smooth=x=>{x=clamp01(x);return x*x*(3-2*x)};
 const blend=(a,b,t)=>a.map((v,k)=>v+(b[k]-v)*t);
 function pose(m,p){m.position.set(p[0],p[1],p[2]);m.rotation.set(p[3],p[4],p[5],'YXZ')}
 const tilt=.66;
 function pocket(angle,offset=0){
   const v=.096+offset,z=.006;
   return [0,.099+v*Math.cos(angle)-z*Math.sin(angle),-.008+v*Math.sin(angle)+z*Math.cos(angle),angle,0,0]
 }
 let seated=false,loaded=-1,loading=-1,startTime=0,onLatch=null;
 function setDown(){
   for(const [i,tape] of tapes.entries())pose(tape.cassette,dock(i));
   palm.visible=false;door.rotation.x=0;pilot.material.emissive.setHex(0);keys3D[2].position.z=keys3D[4].position.z=.021;needle.rotation.z=.49
 }
 setDown();
 function takeChair(on){
   if(seated!==on)for(const part of chairParts){part.position.x+=on?1.6:-1.6;part.position.z+=on?-.17:.17}
   seated=on
 }
 function sit(){cancel();takeChair(true);onLatch=null;loaded=loading=-1;setDown()}
 function listen(i,name,ready,sound){
   cancel();takeChair(i>=0);onLatch=ready;
   if(!seated){loaded=loading=-1;setDown();return}
   sound?.(loaded>=0,!motionOK);
   loading=i;startTime=performance.now();
   if(!motionOK){setDown();pose(tapes[i].cassette,pocket(0));loaded=i;loading=-1;onLatch=null;ready?.()}
 }
 // Run this path in reverse to put the previous recording back into its own rack slot.
 function loadPose(i,u,exchange){
   const tape=tapes[i].cassette,home=dock(i),read=[.079,.246,.407,-.31,-.095,-.055];
   const high=[.211,.282,.356,-.16,-.12,-.088],align=pocket(tilt,.184);
   const between=(a,b)=>smooth((u-a)/(b-a));
   let p=home;
   if(u<.29)p=blend(home,[home[0],.268,home[2],0,0,0],between(.19,.29));
   else if(u<.355)p=blend([home[0],.268,home[2],0,0,0],high,between(.29,.355));
   else if(u<.445)p=blend(high,read,between(.355,.445));
   else if(u<.636)p=read;
   else if(u<.78)p=blend(read,align,between(.636,.78));
   else p=pocket(tilt,.184*(1-between(.78,.886)));
   // The door stays open from ejection until the next cassette is seated.
   const open=tilt*(exchange?1:between(0,.106))*(1-between(.948,1));
   door.rotation.x=open;
   if(u>=.886)p=pocket(open);
   pose(tape,p);
   const grasp=between(.136,.189)*(1-between(.887,.916));
   const approach=1-between(.008,.15),away=between(.907,.995);
   palm.visible=u>.005&&u<.995;
   const handPose=u<.887?p:pocket(tilt);
   pose(palm,handPose);
   palm.position.x+=.48*approach+.61*away;
   palm.position.y+=.149*approach+.187*smooth(away*4);
   palm.position.z+=.18*approach+.23*away;
   thumb.rotation.y=(1-grasp)*.28;finger.rotation.y=-(1-grasp)*.22;
   sleeve.rotation.x=-handPose[3]*.76;sleeve.rotation.z=-.27*smooth((handPose[1]-.19)/.17)+.14*between(.75,.86);
   return p
 }
 function listeningView(now,ratio,playing,dtReel){
   let aim=[.114+.071*clamp01((1.49-ratio)*3),.142,.01],zoom=0;
   keys3D[4].position.z=.021;
   if(loading>=0){
     const elapsed=Math.max(0,now-startTime),swap=loaded>=0;
     const takingOut=swap&&elapsed<returnMS;
     if(elapsed<185)keys3D[4].position.z=.021-.014*Math.sin(pi*elapsed/185);
     const u=clamp01((elapsed-(swap?returnMS:0))/insertMS);
     if(takingOut){
       loadPose(loaded,1-elapsed/returnMS,true)
     }else{
       if(swap)pose(tapes[loaded].cassette,dock(loaded));
       loadPose(loading,u,swap);
       zoom=smooth((u-.26)/.19)*(1-smooth((u-.636)/.15))
     }
     if(u>=1){
       loaded=loading;loading=-1;palm.visible=false;
       const ready=onLatch;onLatch=null;ready?.()
     }
   }
   const active=playing&&loading<0&&loaded>=0;
   if(active)for(const reel of tapes[loaded].hubs)reel.rotation.z-=dtReel;
   pilot.material.emissive.setHex(active?0xff5624:0);
   keys3D[2].position.z=active?.009:.021;
   needle.rotation.z=active?.12+.3*Math.sin(now*.009)+.13*Math.sin(now*.021):.5;
   seat.position.set(.99,1.25,-1.00);
   seat.aspect=ratio;
   const half=Math.max(.433,.595/ratio);
   seat.fov=360/pi*Math.atan(half*(1-.15*zoom));seat.updateProjectionMatrix();
   aim=blend(aim,[.08,.243,.401],zoom);
   seat.lookAt(unit.position.clone().add(vec(...aim)));
   return seat
 }
 // The hotel batches the booth, wall panels and trim into a few shared meshes.
 // Copy just the entrance indices. Their materials and the sign atlas stay hotel-owned.
 let passage;
 function buildPassage(){
   const hotel=T.hotel;
   const sources=hotel?cinemaSources(hotel.scene):T.projection?.(T);
   if(!sources?.solid||!sources.signs)return null;
   const root=new Scene(),leaf=new Scene(),seams=new Scene(),knob=new Scene();
   const {hinge,handle}=projectionDoor;
   root.name='projection-door';leaf.name='door-leaf';knob.name='brass-knob';
   root.position.z=2.5;root.add(leaf,seams);leaf.add(knob);
   leaf.position.set(...hinge);
   knob.position.set(...handle).sub(leaf.position);
   const target={frame:root,door:leaf,knob,seam:seams};
   const offset={frame:[0,0,0],door:hinge,knob:handle,seam:[0,0,0]};
   const reverse=new Scene();
   reverse.name='booth-inside';reverse.position.set(hinge[0],0,2.496);reverse.scale.z=-1;
   const inside=new (T.Standard||Material)({vertexColors:true,side:2,toneMapped:false});
   materials.set(inside,inside);
   for(const [finish,src] of Object.entries(sources)){
     const attrs=src.geometry.attributes;
     const parts=splitProjection(src.geometry,finish);
     for(const [kind,ids] of Object.entries(parts)){
       if(!ids.length)continue;
       const group=target[kind],origin=offset[kind],geo=new Plane(1,1);
       const FloatAttr=flat.attributes.position.constructor;
       geo.setIndex(null);geo.deleteAttribute('uv');
       for(const [name,attr] of Object.entries(attrs)){
         if(!['position','normal','uv','uv1','color'].includes(name))continue;
         const n=attr.itemSize,values=new Float32Array(ids.length*n);
         for(let j=0;j<ids.length;j++){
           const i=ids[j],p=j*n;
           values[p]=attr.getX(i);values[p+1]=attr.getY(i);
           if(n>2)values[p+2]=attr.getZ(i);
           if(n>3)values[p+3]=attr.getW(i);
           if(name==='position'){
             values[p]-=28+origin[0];values[p+1]-=7.2+origin[1];values[p+2]+=32-origin[2]
           }
         }
         geo.setAttribute(name,new FloatAttr(values,n))
       }
       // Keep the hotel's original sign UVs, colors, normals and cinema shaders.
       const m=new Mesh(geo,src.material);m.name='booth-'+finish+'-'+kind;group.add(m);
       if(finish==='solid'&&(kind==='door'||kind==='knob')){
         const back=new Mesh(geo,inside);back.name='booth-reverse-'+kind;
         if(kind==='knob')back.position.copy(knob.position);
         reverse.add(back)
       }
       custom.push(geo)
     }
     if(!hotel){
       materials.set(src.material,src.material);src.geometry.dispose();
       if(src.material.map)textures.push(src.material.map)
     }
   }
   // The plaque faces the auditorium. Reuse both panels and the knob on the
   // room side under the wreath, with the same handedness and warmer lighting.
   scene.remove(backWall[1],backWall[2]);backWall.splice(1,2,reverse);scene.add(reverse);
   const start=hotel?.camera.clone(false);
   const approach=start?.clone(false);
   const aligned=cam.clone(false);
   aligned.rotation.set(-.153,pi,0,'YXZ');
   backWall.forEach(m=>m.visible=false);
   // The GLB's [28, 7.2, -32] becomes [0, 4, 28] in the hotel. Preserve that
   // world transform so position-dependent materials do not change at the cut.
   scene.add(root,cam,sunshine.target);
   scene.position.set(0,4,30.5);scene.rotation.y=pi;
   return {root,leaf,knob,seams,start,approach,aligned}
 }
 function approachDoor(u){
   const {start,approach,aligned}=passage;
   const t=smooth(u);
   approach.position.lerpVectors(start.position,vec(0,5.56,26.57),t);
   approach.quaternion.slerpQuaternions(start.quaternion,aligned.quaternion,t);
   approach.aspect=stage.clientWidth/Math.max(1,stage.clientHeight);
   approach.fov=start.fov+(Math.max(74,roomFov(approach.aspect))-start.fov)*t;
   approach.updateProjectionMatrix();
   renderer.render(T.hotel.scene,approach)
 }
 function passThrough(u){
   const {leaf,knob,seams}=passage;
   knob.rotation.z=-.48*(smooth((u-.09)/.145)-smooth((u-.295)/.13));
   // From the auditorium the round knob is on the left. The free edge
   // recedes into the room and swings to the right around the right jamb.
   leaf.rotation.y=projectionDoor.swing*smooth((u-.215)/.58);
   seams.visible=u<.235;
   const step=smooth((u-.37)/.63);
   cam.position.set(-.15*step,1.56-.07*step,3.93-1.892*step);
   cam.rotation.set(-.153+.085*step,-.033*step,0,'YXZ');
   cam.fov=roomFov(cam.aspect)+(1-smooth((u-.28)/.65))*Math.max(0,74-roomFov(cam.aspect));cam.updateProjectionMatrix()
 }
 function finishPassage(){
   scene.remove(passage.root,cam,sunshine.target);passage=null;backWall.forEach(m=>m.visible=true);
   scene.position.set(0,0,0);scene.rotation.y=0;cam.position.set(-.15,1.49,2.038);
   cam.fov=roomFov(cam.aspect);cam.updateProjectionMatrix()
 }
 const roomFov=ratio=>Math.min(105,Math.max(61,360/pi*Math.atan(1.13/ratio)));
 let yaw=-.033,pitch=-.068,last=0,drag=null;
 const keys=new Set(),ray=new Ray();let tapeHit=-1;
 cam.position.set(-.15,1.49,2.038);cam.rotation.order='YXZ';
 const titles={get power(){return __t("studio.line_018")},get pendant(){return __t("studio.line_019")},get deskLamp(){return __t("studio.line_020")},get christmas(){return __t("studio.line_021")},get pc(){return __t("studio.line_004")},get tape(){return __t("studio.line_005")},get board(){return __t("studio.line_017")},get cat(){return __t("studio.line_022")}};
 function pick(e){
   const r=canvas.getBoundingClientRect();
   ray.setFromCamera({x:(e.clientX-r.left)*2/r.width-1,y:1-(e.clientY-r.top)*2/r.height},seated?seat:focused?portrait:cam);
   if(seated){
     // Rack slots only: the tape already in the deck is behind its door.
     const found=ray.intersectObjects(tapes.map(t=>t.cassette),true)[0]?.object;
     tapeHit=tapes.findIndex(t=>found&&(t.cassette===found||t.cassette===found.parent));
     return tapeHit>=0?'tape':undefined
   }
   const hit=ray.intersectObjects(interact,false)[0];
   // Keep a fingertip-sized target when the physical switch is only a few pixels.
   if(!focused&&!seated&&cam.position.z>powerIcon.position.z){
     const p=powerIcon.position.clone().project(cam);
     const dx=(1+p.x)*r.width/2-(e.clientX-r.left);
     const dy=(1-p.y)*r.height/2-(e.clientY-r.top);
     if(p.z>=-1&&p.z<=1&&Math.hypot(dx,dy)<=(e.pointerType==='touch'?21:11)
       &&(!hit||hit.distance+.04>=cam.position.distanceTo(powerIcon.position)))return 'power'
   }
   return hit?.object.userData.action
 }
 const down=e=>{
   if(passage||e.button!==0||e.isPrimary===false||drag)return;
   canvas.setPointerCapture(e.pointerId);
   drag={id:e.pointerId,x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,key:pick(e),tape:tapeHit,moved:false}
 };
 const motion=e=>{
   if(!drag){
     if(e.pointerType==='mouse'&&canvas.style){
       const key=pick(e);canvas.style.cursor=key?'pointer':'';canvas.title=titles[key]||''
     }
     return
   }
   if(focused||seated||e.pointerId!==drag.id)return;
   if(!drag.moved&&Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<7)return;
   drag.moved=true;
   yaw-=(e.clientX-drag.x)*.005;pitch=Math.max(-1.24,Math.min(1.13,pitch-(e.clientY-drag.y)*.005));drag.x=e.clientX;drag.y=e.clientY
 };
 const up=e=>{
   if(!drag||e.pointerId!==drag.id)return;
   const d=drag;drag=null;
   if(d.moved||!d.key||Math.hypot(e.clientX-d.sx,e.clientY-d.sy)>8)return;
   if(pick(e)===d.key&&(!focused||d.key==='cat')&&(!seated||tapeHit===d.tape))show(d.key,seated?d.tape:-1)
 };
 const cancel=()=>{drag=null;keys.clear()};
 const handlers={pointerdown:down,pointermove:motion,pointerup:up,pointercancel:cancel,lostpointercapture:()=>{drag=null}};
 for(const [event,fn] of Object.entries(handlers))canvas.addEventListener(event,fn);
 if(!config.passage)stage.append(canvas);
 renderer.autoClear=true;
 return {
   fromCinema:!!T.hotel,
   approachDoor,
   mountEntry(animate){
     stage.append(canvas);
     passage=buildPassage();
     if(passage&&!animate)finishPassage();
     return !!passage
   },
   birdMix:side=>windowMix(cam.position.x,cam.position.z,yaw,side),
   release:cancel,pressPower,pet,sit,listen,postNotes,illuminate,retreat(){focused=false;cancel()},move(key,active){if(focused)return;if(active)keys.add(key);else keys.delete(key)},
   render(now,playing=false,entryProgress=1){
     updatePower(now);
     const dt=Math.min(.07,(now-last)/1000);last=now;
     const ratio=stage.clientWidth/Math.max(1,stage.clientHeight);
     if(cam.aspect!==ratio){cam.aspect=ratio;cam.fov=roomFov(ratio);cam.updateProjectionMatrix()}
     if(passage){
       if(entryProgress<1){
         passThrough(entryProgress);winter(now);animatePoe(now,ratio);
         renderer.render(scene,cam);return
       }
       finishPassage()
     }
     yaw+=(keys.has('ArrowLeft')-keys.has('ArrowRight'))*dt*1.7;
     pitch=Math.max(-1.24,Math.min(1.13,pitch+(keys.has('ArrowUp')-keys.has('ArrowDown'))*dt));
     const forward=(keys.has('KeyW')-keys.has('KeyS'))*1.6*dt;
     const right=(keys.has('KeyD')-keys.has('KeyA'))*1.6*dt;
     cam.position.x=Math.max(-1.15,Math.min(1.78,cam.position.x+right*Math.cos(yaw)-forward*Math.sin(yaw)));
     cam.position.z=Math.max(-1.14,Math.min(2.08,cam.position.z-forward*Math.cos(yaw)-right*Math.sin(yaw)));
     if(cam.position.z<-.255&&cam.position.x> -1.105&&cam.position.x<-.12){
       if(cam.position.z>-.4)cam.position.z=-.255;else cam.position.x=cam.position.x<-.61?-1.105:-.12
     }
     if(cam.position.x>1.564&&cam.position.z<-.235){
       const dx=cam.position.x-2.39,dz=cam.position.z+1.535,dist=Math.hypot(dx,dz);
       if(dist<.746){cam.position.x=2.39+dx*.746/dist;cam.position.z=.746*dz/dist-1.535}
     }
     winter(now);animatePoe(now,ratio);cam.rotation.set(pitch,yaw,0,'YXZ');renderer.render(scene,seated?listeningView(now,ratio,playing,dt*2.4):focused?portrait:cam)
   },
   dispose(){
     alive=false;renderer.autoClear=prev;if(canvas.style)canvas.style.cursor='';canvas.title='';
     for(const [event,fn] of Object.entries(handlers))canvas.removeEventListener(event,fn);
     old.insertBefore(canvas,next);for(const m of materials.values())m.dispose();textures.forEach(t=>t.dispose());geometry.dispose();flat.dispose();globe.dispose();cone.dispose();potGeo.dispose();for(const g of [...custom,...customLamp])g.dispose()
   }
 }
}

function connectHotel({player,world,game,tapes,screen,video,ray,clock,projector,mute,room,touch,album,latch,photos}){
 const {rules,make,button,$}=album;
 album.share.bind(game.book);
 const checkGate=rules.gateWatcher(tapes,()=>album.unlock(latch));
 tapes.onCollected=checkGate;
 const door=button($('#game'),__t("gate.line_003"),enter);door.className='ang-door';door.hidden=true;__change(()=>{door.textContent=__t("gate.line_003")});
 const gameCanvas=player.canvas;
 const aim=ray();
 let enabled=false,inside=false;
 function playing(){return player.locked&&!game.opened&&!game.busy&&!game.watch.over&&!game.ending&&!game.fall.active&&!document.hidden&&document.hasFocus()}
 function near(){return rules.atDoor(world.level,world.roomAt(player.position.x,player.position.z).id,player.position)}
 function looking(area){
   const tv=screen?.(area.id);
   if(!tv)return null;
   for(let node=tv;node;node=node.parent)if(!node.visible)return null;
   aim.setFromCamera({x:0,y:0},player.camera);
   const hit=aim.intersectObject(tv,false)[0];
   if(!hit||hit.distance>13)return null;
   // The office CRT and its case share an instanced mesh. Only triangles
   // marked as the tube in the OFFICE_TUBE shader display the programme.
   if(tv.material?.defines?.OFFICE_TUBE){
     const paint=tv.geometry.attributes.color;
     if(!paint||!hit.face||![hit.face.a,hit.face.b,hit.face.c].every(i=>
       paint.getX(i)>.95&&paint.getY(i)<.01&&paint.getZ(i)>.95))return null;
   }
   return tv;
 }
 function gate(){
   if(!rules.canEnter(tapes))return __t("gate.locked",{count:rules.count});
   const prompt=touch?__t("gate.line_004"):__t("gate.line_005");
   return game.book.eligible?prompt:__t("gate.pause",{action:prompt});
 }
 function enter(){
   if(inside||!playing()||!near()||!rules.canEnter(tapes))return;
   door.hidden=true;enabled=false;rules.reset();
   inside=true;game.anguPause();mute();projector(false);clock();
   try{room.open(leave,()=>rules.visit(tapes),!game.book.eligible)}catch(err){console.error('Room unavailable',err);leave()}
 }
 function leave(){
   if(!inside)return;
   try{room.close()}finally{inside=false;game.anguResume();clock()}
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
   if(!rules.earned.tv){
     const receiver=active&&!game.sleeping&&!game.dream.active&&looking(area);
     rules.tv(time,video(),!!receiver,receiver);
   }
   enabled=active&&rules.atDoor(world.level,area.id,player.position)&&rules.canEnter(tapes);
   if(door.hidden!==!(touch&&enabled))door.hidden=!(touch&&enabled);
 }
 return {frame,gate,get inside(){return inside},draw(time){room.draw(time)}};
}


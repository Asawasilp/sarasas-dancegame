const SAVE_KEY='swr-save';
const NEW={coins:0,total:0,plays:0,stage:0,song:0,ch:[0,1],own:[[0],[0],[0],[0]],wear:[0,0,0,0],name:'',best:{},top:[]};
let SV=JSON.parse(JSON.stringify(NEW));
try{Object.assign(SV,JSON.parse(localStorage.getItem(SAVE_KEY))||{})}catch(e){}
const save=()=>{try{localStorage.setItem(SAVE_KEY,JSON.stringify(SV))}catch(e){}};
for(let i=0;i<4;i++){SV.own[i]=SV.own[i]||[0];SV.wear[i]=SV.wear[i]||0}
SV.used=SV.used||[];
const PRICE=[0,300,600,1000],FREE=[0,4,8],ORDER=[1,5,9,2,6,10,3,7,11];
const need=i=>FREE.includes(i)?0:[10,25,45,70,100,135,175,220,270][ORDER.indexOf(i)]*1000;
const SHEET=['girl','boy','girl2','boy2'].map(n=>PRICE.map((_,c)=>{const i=new Image();i.src=`assets/characters/${n}-${c}.webp`;return i}));
// draw frame k (0-13 poses, 14 happy, 15 sad) with its left edge at X
function wings(x,boy,cx,cy,u,flap){
 for(const s of [-1,1]){x.save();x.translate(cx+s*14*u,cy);x.scale(s*u,u);x.rotate(-flap);
  x.shadowColor=boy?'#9b5cff':'#fff';x.shadowBlur=14;x.fillStyle=boy?'#14101f':'#fff';x.strokeStyle=boy?'#8f6be0':'#9fc8ff';x.lineWidth=2.5;
  [[-.75,122,17],[-.48,115,18],[-.21,102,18],[.07,86,17],[.36,68,15],[.66,50,13]].forEach(([a,len,r])=>{x.save();x.rotate(a);x.beginPath();x.ellipse(len/2,0,len/2,r,0,0,7);x.fill();x.stroke();x.restore()});
  x.restore()}
}
function sprite(x,ch,w,k,X,Y,H,still){const im=SHEET[ch][w],fh=k>13?160:310;if(!im.complete||!im.width)return;
 if(w===3&&k<14){const u=H/310;wings(x,ch%2,X+100*u,Y+170*u,u,still?.05:Math.sin(performance.now()/160)*.22)}
 x.drawImage(im,k%7*200,(k/7|0)*310,200,fh,X,Y,H*200/fh,H)}
function thumb(ch,w,k){const c=document.createElement('canvas'),pad=w===3&&k<14?60:0;c.width=200+pad*2;c.height=k>13?160:310;const im=SHEET[ch][w],go=()=>sprite(c.getContext('2d'),ch,w,k,pad,0,c.height,true);im.complete?go():im.addEventListener('load',go);return c}

const T={
th:{yourname:"ตั้งชื่อของคุณ",name2ph:"ชื่อผู้เล่น 2",agree:"ฉันเป็นผู้ปกครอง หรือผู้ปกครองอนุญาตแล้ว",needok:"กรุณาติ๊กช่องยืนยันผู้ปกครองก่อน",pick_:"เลือก",usedcode:"โค้ดนี้ถูกใช้แล้ว",checking:"กำลังตรวจสอบ...",neterr:"เชื่อมต่อไม่ได้ ลองใหม่อีกครั้ง",thanks2:"ทุกกำลังใจช่วยให้เราพัฒนาเกมต่อไป",support:"สนับสนุนผู้พัฒนา",credit2:"ที่มา",sinfo:"การสนับสนุนเป็นทางเลือก เกมเล่นได้ครบโดยไม่ต้องจ่าย ของตอบแทนคือเหรียญสำหรับซื้อชุดและตราดาว ไม่เพิ่มคะแนน",parent:"⚠️ ต้องให้ผู้ปกครองเป็นผู้อนุญาตและชำระเงินเท่านั้น",baht:"บาท",how2:"สแกนจ่าย ตรวจชื่อผู้รับ แล้วส่งสลิปเพื่อรับโค้ดที่",closed:"ยังไม่เปิดรับการสนับสนุน",redeem:"ใช้โค้ด",codeph:"ใส่โค้ด",badcode:"โค้ดไม่ถูกต้องหรือใช้แล้ว",thanks:"ขอบคุณที่ช่วยสนับสนุน! 💖",shop:"ร้านชุด",rank:"สถิติการแข่งขัน",buy:"ซื้อ",wear:"สวมใส่",wearing:"ใส่อยู่",nick:"ชื่อเล่น",plays:"เล่นแล้ว",total:"คะแนนสะสม",top:"10 อันดับคะแนนสูงสุด",mybest:"สถิติส่วนตัว",reset:"ล้างข้อมูล",sure:"กดอีกครั้งเพื่อยืนยัน",record:"สถิติใหม่!",change:"เปลี่ยนเพลง",expert:"ผู้เชี่ยวชาญ",music:"เลือกเพลง",artist:"ศิลปิน",listen:"ทดลองฟัง",halt:"หยุด",choose:"เลือกเพลง",friend:"เพื่อน",join:"เข้าห้อง",room:"เลขห้อง",go:"▶ เริ่มเต้น",send:"ส่งต่อ",waithost:"รอเจ้าของห้องเริ่มรอบใหม่",wait:"ส่งลิงก์หรือเลขห้องให้เพื่อน แล้วรอเพื่อนเข้าห้อง",ready2:"เพื่อนเข้าห้องแล้ว! กดเริ่มได้เลย",connecting:"กำลังเชื่อมต่อ...",joined:"เข้าห้องแล้ว รอเจ้าของห้องกดเริ่ม",invited:"เพื่อนชวนคุณ! เลือกตัวละครที่ผู้เล่น 1 แล้วกด “เข้าห้อง”",bad:"ใส่เลขห้อง 6 หลัก",fail:"เชื่อมต่อไม่ได้ ตรวจเลขห้องและอินเทอร์เน็ต",lost:"การเชื่อมต่อกับเพื่อนหลุด",nonet:"โหมดออนไลน์ใช้ได้เมื่อเปิดเกมจาก GitHub เท่านั้น",invite:"💌 เชิญเพื่อนมาเต้น",invnote:"ส่งข้อความนี้ให้เพื่อน เพื่อนเล่นบนเครื่องของตัวเอง แล้วมาเทียบคะแนนกัน",copy:"คัดลอก",copied:"คัดลอกแล้ว ✓",close:"ปิด",come:"มาเต้นแข่งกันใน Sarasas Witaed School Cover Dance!",mine:"ฉันได้",ca:"เวทีแฟนตาซี",cb:"เวทีคอนเสิร์ต",cc:"ธรรมชาติและท่องเที่ยว",c1:"ผู้เล่น 1",c2:"ผู้เล่น 2 / AI",how:"กดลูกศรตามลำดับให้ครบ แล้วกดปุ่ม “จังหวะ” ตอนลูกบอลเข้าวงสีทอง (เคาะที่ 4) กดผิดก็กดปุ่มที่ถูกต่อได้เลย",level:"ระดับ",easy:"ง่าย",normal:"ปานกลาง",hard:"ยาก",solo:"เล่นคนเดียว แข่งกับ AI",duo:"เล่น 2 คน แบ่งครึ่งจอ",keys:"คีย์บอร์ด: เล่นคนเดียวใช้ลูกศรหรือ WASD + Space • 2 คน: คนที่ 1 ใช้ WASD + Space คนที่ 2 ใช้ลูกศร + Enter • มือถือและแท็บเล็ตแตะปุ่มบนจอ",credit:"พัฒนาโดย วรวลัญช์ โชติอัศวศิลป์ SWPR ชั้นมัธยมศึกษาปีที่ 2 ปีการศึกษา 2569",again:"เล่นอีกครั้ง",home:"กลับหน้าแรก",beat:"จังหวะ",p1:"ผู้เล่น 1",p2:"ผู้เล่น 2",you:"คุณ",ai:"AI",score:"คะแนน",combo:"คอมโบ",max:"คอมโบสูงสุด",win:"ชนะ!",draw:"เสมอกัน!",ready:"เตรียมตัว",turn:"รอบ",j:["PERFECT เป๊ะ!","เยี่ยม","ดี","เกือบแล้ว","พลาด"]},
en:{yourname:"Your name",name2ph:"Player 2 name",agree:"I am a parent, or my parent has approved",needok:"Please tick the parent confirmation first",pick_:"Choose",usedcode:"This code has already been used",checking:"Checking...",neterr:"Couldn’t connect. Please try again",thanks2:"Your support helps us keep improving the game",support:"Support the developer",credit2:"Source",sinfo:"Support is optional. The whole game is playable for free. Rewards are coins for costumes and a star badge, with no score bonus.",parent:"⚠️ A parent must approve and make any payment.",baht:"THB",how2:"A parent scans to pay, then sends the slip to get a code from",closed:"Support is not open yet",redeem:"Redeem",codeph:"Enter code",badcode:"Invalid or already used code",thanks:"Thank you for your support! 💖",shop:"Costume Shop",rank:"Dance Competition",buy:"Buy",wear:"Wear",wearing:"Wearing",nick:"Nickname",plays:"Games",total:"Total score",top:"Top 10 scores",mybest:"Personal bests",reset:"Reset data",sure:"Press again to confirm",record:"New record!",change:"Change song",expert:"Expert",music:"Music Selection",artist:"Artist",listen:"Preview",halt:"Stop",choose:"Select",friend:"Friend",join:"Join",room:"Room",go:"▶ Start",send:"Share",waithost:"Waiting for the host to start again",wait:"Send the link or room number to a friend, then wait",ready2:"Your friend is here! Press Start",connecting:"Connecting...",joined:"Joined. Waiting for the host to start",invited:"You’re invited! Pick your character in the Player 1 row, then press Join",bad:"Enter the 6-digit room number",fail:"Couldn’t connect. Check the room number and your internet",lost:"Lost the connection to your friend",nonet:"Online mode only works when the game is opened from GitHub",invite:"💌 Invite a friend",invnote:"Send this to a friend. They play on their own device, then you compare scores.",copy:"Copy",copied:"Copied ✓",close:"Close",come:"Dance against me in Sarasas Witaed School Cover Dance!",mine:"My score:",ca:"Fantasy stages",cb:"Concert stages",cc:"Nature and travel",c1:"Player 1",c2:"Player 2 / AI",how:"Press the arrows in order, then press BEAT when the ball reaches the gold ring (4th beat). After a wrong arrow, just press the right one and carry on.",level:"Level",easy:"Easy",normal:"Normal",hard:"Hard",solo:"1 player vs AI",duo:"2 players, split screen",keys:"Keyboard: solo uses arrows or WASD + Space • 2 players: P1 WASD + Space, P2 arrows + Enter • On phones and tablets, tap the buttons",credit:"Developed by วรวลัญช์ โชติอัศวศิลป์ SWPR, Mathayom 2, academic year 2026",again:"Play again",home:"Main menu",beat:"BEAT",p1:"Player 1",p2:"Player 2",you:"You",ai:"AI",score:"Score",combo:"Combo",max:"Max combo",win:"wins!",draw:"It’s a draw!",ready:"Get ready",turn:"Round",j:["PERFECT","GREAT","COOL","BAD","MISS"]}};
const $=s=>document.querySelector(s);
let lang='th';try{lang=localStorage.getItem('swr-lang')==='en'?'en':'th'}catch(e){}
const t=k=>T[lang][k];
const ARW=['←','↓','↑','→'],COL=['#3fe0ff','#7cf08a','#ffd84a','#ff5fb7'],TURNS_0=0;let TURNS=24;
let ac,P=[],run=false,solo=true,lv=1,bpm,M,t0,seq=[],nextNote,timer,raf;

function applyLang(){
 document.documentElement.lang=lang;
 document.querySelectorAll('[data-k]').forEach(e=>e.textContent=t(e.dataset.k));
 $('#lang').textContent=lang==='th'?'English':'ภาษาไทย';
 P.forEach(p=>p.btn&&(p.btn.textContent=t('beat')));
 if(!$('#end').hidden)results();
}
$('#lang').onclick=e=>{lang=lang==='th'?'en':'th';try{localStorage.setItem('swr-lang',lang)}catch(x){}applyLang();e.target.blur()};
$('#full').onclick=e=>{e.target.blur();try{const d=document;(d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen()).catch(()=>{})}catch(x){}};

// original synth music
function tone(f,at,len,type,vol,drop){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,at);if(drop)o.frequency.exponentialRampToValueAtTime(drop,at+len);g.gain.setValueAtTime(vol,at);g.gain.exponentialRampToValueAtTime(.001,at+len);o.connect(g).connect(out||ac.destination);o.start(at);o.stop(at+len)}
// title en, title th, bpm, turns, level, chords, melody, wave, colors, icon
const LV=['easy','normal','hard','expert'];
let SONG=0,out,pv,pvT;
const W=()=>[1.25,1,.9,.8][lv];
const makeSeq=()=>Array.from({length:SONGS[SONG].turns+1},(_,m)=>Array.from({length:Math.min([2,3,3,4][lv]+(m>>3),[3,4,5,6][lv])},()=>Math.random()*4|0));
function note(i,at,step,s){
 const b=i%8,bar=i>>3,root=s.chords[(bar>>1)%4];
 if(b%2===0)tone(150,at,.18,'sine',.5,45);else tone(7000,at,.04,'square',.03);
 if(b===2||b===6)tone(220,at,.1,'triangle',.25,90);
 if(b===6)tone(1320,at,.12,'square',.08);
 tone(root,at,step*.8,'sawtooth',.07);
 tone(root*s.melody[(b+bar)%8],at,step*.9,s.wave,s.wave==='triangle'?.12:.035);
}
function music(){
 const step=60/bpm/2;
 while(t0+nextNote*step<ac.currentTime+.2){const i=nextNote++;if(i>>3>=TURNS+1)return;note(i,t0+i*step,step,SONGS[SONG])}
}
let pvF;
function quiet(){if(pvF){pvF.pause();pvF=null}clearTimeout(pvT);if(out){out.disconnect();out=null}pv=null}
function preview(n){
 const again=pv===n;quiet();if(!again){audio();out=ac.createGain();if(SONGS[n].file){const f=new Audio(SONGS[n].file);f.play().catch(()=>{});pvF=f}out.connect(ac.destination);pv=n;const s=SONGS[n],step=30/s.bpm;for(let i=0;i<32&&!s.file;i++)note(i,ac.currentTime+.05+i*step,step,s);pvT=setTimeout(()=>{quiet();songs()},32*step*1000+200)}
 songs();
}
function songs(){
 const s_=SONGS[SONG];SV.song=SONG;save();$('#pick').textContent=`🎵 ${t('music')}: ${s_[lang]}`;
 const g=$('#songs');g.innerHTML='';
 SONGS.forEach((s,n)=>{
  const {bpm:b,turns,level:l,color1:c1,color2:c2,icon:ic}=s,sec=Math.round((turns+1)*240/b),d=document.createElement('div');d.className='song'+(n===SONG?' on':'');
  d.innerHTML=`<canvas width="200" height="120"></canvas><b>${s[lang]}</b><br>${t('artist')}: ${s.artist}<br><small>${t('credit2')}: ${s.source||'-'}${s.trackId?' #'+s.trackId:''}</small><br>⏱ ${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')} · ${b} BPM<br>${t('level')}: ${t(LV[l])} ${'★'.repeat(l+1)}<br><button>${pv===n?'■ '+t('halt'):'▶ '+t('listen')}</button><button>${t('choose')}</button>`;
  const x=d.querySelector('canvas').getContext('2d'),gr=x.createLinearGradient(0,0,200,120);gr.addColorStop(0,c1);gr.addColorStop(1,c2);x.fillStyle=gr;x.fillRect(0,0,200,120);
  x.strokeStyle='#ffffff55';x.lineWidth=5;for(let r=30;r<110;r+=22){x.beginPath();x.arc(100,60,r,0,7);x.stroke()}
  x.font='56px serif';x.textAlign='center';x.textBaseline='middle';x.fillText(ic,100,62);
  const [a,c]=d.querySelectorAll('button');a.onclick=()=>preview(n);
  c.onclick=()=>{quiet();SONG=n;$('#lv').value=l;$('#music').hidden=true;$('#menu').hidden=false;songs()};
  g.append(d);
 });
}

function start(isSolo){
 solo=isSolo;lv=+$('#lv').value;$('#page').hidden=true;quiet();stopFile();bpm=SONGS[SONG].bpm;TURNS=SONGS[SONG].turns;M=240/bpm;$('#music').hidden=true;
 ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume();
 seq=makeSeq();
 if(NET)seq=NET.seq;
 $('#share').hidden=true;
 const g=$('#game');g.innerHTML='';g.className=!solo&&!NET?'duo':'';
 P=[0,1].map(i=>{
  const el=document.createElement('div');el.className='half'+(i===(NET?NET.me:0)?' me':'');
  const c=document.createElement('canvas');el.append(c);
  const p={ch:NET?NET.ch[i]:CH[i],wear:NET?NET.wear[i]:SV.wear[CH[i]],net:!!NET&&i!==NET.me,i,c,x:c.getContext('2d'),ai:solo&&i===1,score:0,combo:0,max:0,n:[0,0,0,0,0],m:0,typed:0,done:false,judge:-1,jt:-9,pose:0,bad:-9};
  if(!p.ai&&!p.net){
   const pad=document.createElement('div'),dp=document.createElement('div');pad.className='pad';dp.className='dp';p.pad=pad;pad.append(dp);
   [...ARW,''].forEach((a,k)=>{const b=document.createElement('button');b.textContent=k<4?a:t('beat');
    if(k<4){b.style.cssText=`grid-area:${['2/1','3/2','1/2','2/3'][k]};color:${COL[k]};border-color:${COL[k]}`;dp.append(b)}else{b.className='beat';p.btn=b;pad.append(b)}
    b.onpointerdown=e=>{e.preventDefault();k<4?arrow(p,k):beat(p)}});
   el.append(pad);
  }
  g.append(el);return p;
 });
 $('#menu').hidden=$('#end').hidden=true;g.hidden=false;$('#quit').hidden=false;
 t0=ac.currentTime+(NET?NET.delay:.1);nextNote=0;run=true;
 clearInterval(timer);const so=SONGS[SONG];
 if(so.file){song_=player;const a_=player;a_.src=so.file;a_.muted=false;a_.currentTime=0;a_.onplaying=()=>{a_.onplaying=null;t0=ac.currentTime-a_.currentTime-(so.offset||0)};fileT=setTimeout(()=>a_.play().catch(()=>{}),Math.max(0,(t0+(so.offset||0)-ac.currentTime)*1000))}
 else{timer=setInterval(music,40);music()}
 cancelAnimationFrame(raf);frame();
}
let song_,fileT;const player=new Audio();let unlocked=false;
addEventListener('pointerdown',()=>{if(unlocked||run||pvF)return;unlocked=true;player.src=SONGS.find(s=>s.file).file;player.muted=true;player.play().then(()=>{if(!run)player.pause()}).catch(()=>{unlocked=false})},true);
function stopFile(){clearTimeout(fileT);if(song_){song_.onplaying=null;song_.pause();song_=null}}
function stop(){run=false;stopFile();clearInterval(timer);cancelAnimationFrame(raf);$('#quit').hidden=true;$('#game').hidden=true;ac&&ac.suspend()}

const now=()=>ac.currentTime-(ac.outputLatency||0)-t0;
function sync(p){
 const m=Math.max(0,Math.floor(now()/M));
 if(m===p.m)return;
 if(p.m>0&&p.m<=TURNS&&!p.done&&!p.net)rate(p,4);
 p.m=m;p.typed=0;p.done=false;
 if(p.ai){const r=Math.random();p.fail=r<[.4,.28,.18,.1][lv];p.err=Math.random()*[.38,.3,.24,.18][lv]*(Math.random()<.5?-1:1)}
}
function arrow(p,k){
 if(!run)return;sync(p);
 const s=seq[p.m];if(!p.m||!s||p.done||p.typed>=s.length)return;
 if(s[p.typed]===k){p.typed++;p.pose=k+1}else{p.bad=now()}
 send(p);
}
function beat(p){
 if(!run)return;sync(p);
 const s=seq[p.m];if(!p.m||!s||p.done)return;
 const e=Math.abs(now()-(p.m+.75)*M);
 rate(p,p.typed<s.length?4:e<.09*W()?0:e<.16*W()?1:e<.24*W()?2:e<.35*W()?3:4);
}
function rate(p,j){
 p.done=true;p.judge=j;p.jt=now();p.n[j]++;
 if(j<3){p.combo++;p.max=Math.max(p.max,p.combo);p.score+=Math.round([1000,700,400][j]*(1+Math.min(p.combo,20)/10))}
 else{p.combo=0;if(j===3)p.score+=200}
 send(p);
}

function frame(){
 if(!run)return;
 const T_=now();
 P.forEach(p=>{
  sync(p);
  if(p.ai&&p.m>0&&p.m<=TURNS&&!p.done){
   const f=T_/M%1,s=seq[p.m],n=Math.min(s.length-(p.fail?1:0),Math.floor(f/.65*s.length));
   if(n>p.typed){p.typed=n;p.pose=s[n-1]+1}
   if(f>=.75+p.err/M)beat(p);
  }
  draw(p,T_);
 });
 if(T_>=(TURNS+1)*M){stop();$('#end').hidden=false;award();results();return}
 raf=requestAnimationFrame(frame);
}

function draw(p,T_){
 const c=p.c,x=p.x,d=Math.min(1.5,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;
 if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=w*d;c.height=h*d}
 x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);
 const f=Math.max(0,T_/M%1),bt=(f*4)%1,col=p.i?'#ff5fb7':'#3fe0ff';
 const txt=(s,X,Y,size,c2,al='center')=>{x.font=`700 ${size}px 'Chakra Petch',sans-serif`;x.textAlign=al;x.textBaseline='middle';x.lineWidth=4;x.strokeStyle='#1b1140';x.lineJoin='round';x.strokeText(s,X,Y);x.fillStyle=c2;x.fillText(s,X,Y)};
 scene(x,w,h,T_,ST,bt);x.shadowColor='#000';x.shadowBlur=0;
 const u=Math.min(h*.075,w*.07),cx=w/2,pb=p.pad?p.pad.offsetHeight:0,low=h<470,fy=low?h-36:h-78-pb*.5;
 x.fillStyle=bt<.2?col:'#4a3599';x.beginPath();x.ellipse(cx,fy,u*3,u*.5,0,0,7);x.fill();
 // dancer
 const since=T_-p.jt,miss=p.judge===4&&since<M*.7,cheer=p.judge>=0&&p.judge<3&&since<M*.5;
 const beatNo=Math.max(0,Math.floor(T_*bpm/60)),mv=SONGS[SONG].moves||[4,6,8,9];
 const k=miss?0:cheer?mv[(beatNo+p.m)%mv.length]:p.pose?[1,7,3,2][p.pose-1]:[0,1,0,2][beatNo&3];
 const hh=Math.max(60,Math.min(fy-(low?142:84),w*1.5)),sc=hh/300,bob=miss?0:Math.abs(Math.sin(bt*Math.PI))*hh*.035;
 sprite(x,p.ch,p.wear,k,cx-100*sc,fy-300*sc-bob,310*sc);
 if(miss||cheer){const z=Math.min(80,w*.2);sprite(x,p.ch,p.wear,miss?15:14,w-z*1.25-6,74,z)}
 // HUD
 const name=nm(p)+(SV.star&&p===P[NET?NET.me:0]?' ⭐':'');
 x.font="700 18px 'Chakra Petch',sans-serif";x.fillStyle=col;x.fillRect(6,5,Math.min(w-12,x.measureText(name).width+20),28);txt(name,16,20,18,'#fff','left');txt(p.score.toLocaleString(),10,42,24,'#fff','left');
 if(p.combo>1)txt(`${t('combo')} x${p.combo}`,10,66,15,'#ffd84a','left');
 txt(p.m?`${t('turn')} ${Math.min(p.m,TURNS)}/${TURNS}`:'',w/2,62,13,'#c9bdf5');
 if(!p.m)txt(`${t('ready')} ${4-Math.floor(f*4)}`,w/2,h*.3,30,'#ffd84a');
 if(p.judge>=0&&T_-p.jt<M*.6)txt(t('j')[p.judge],w/2,low?h*.47:h*.2,Math.min(40,w*.1)*(1+Math.max(0,.15-(T_-p.jt))*2),['#ffd84a','#7cf08a','#3fe0ff','#ffa25f','#ff6b6b'][p.judge]);
 // arrows
 const s=p.m&&!p.done?seq[p.m]:null;
 if(s){const z=Math.min(38,(w-16)/s.length),sx=cx-z*s.length/2,y=low?98:h-58-pb;
  s.forEach((k,i)=>{x.fillStyle=i<p.typed?COL[k]:T_-p.bad<.25?'#a32b4f':'#2b1d63';x.fillRect(sx+i*z+2,y-z/2,z-4,z);txt(ARW[k],sx+i*z+z/2,y,z*.7,i<p.typed?'#1b1140':COL[k])})}
 p.btn&&p.btn.classList.toggle('now',p.m>0&&Math.abs(f-.75)<.08);
 // beat bar
 const line=(pts,c2,lw)=>{x.strokeStyle=c2;x.lineWidth=lw;x.lineCap='round';x.beginPath();pts.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.stroke()};
 const bx=14,bw=w-28,y=low?132:h-18-pb;
 line([[bx,y],[bx+bw,y]],'#6a52c9',8);
 x.strokeStyle='#ffd84a';x.lineWidth=4;x.beginPath();x.arc(bx+bw*.75,y,13,0,7);x.stroke();
 x.fillStyle='#fff';x.beginPath();x.arc(bx+bw*f,y,8,0,7);x.fill();
}

function results(){
 const [a,b]=P,name=nm;
 $('#winner').textContent=a.score===b.score?t('draw'):`${name(a.score>b.score?a:b)} ${t('win')}`;
 const hi=a.score<b.score?b:a,lo=hi===a?b:a;
 $('#cheer').replaceChildren(thumb(hi.ch,hi.wear,3),thumb(lo.ch,lo.wear,a.score===b.score?14:15));
 const row=(l,f)=>`<tr><td>${l}</td><td>${f(a)}</td><td>${f(b)}</td></tr>`;
 $('#res').innerHTML=row('',name)+row(t('score'),p=>p.score.toLocaleString())+row(t('max'),p=>p.max)+t('j').map((l,i)=>row(l,p=>p.n[i])).join('');
}

$('#solo').onclick=()=>{leave();start(true)};
$('#duo').onclick=()=>{leave();start(false)};
$('#again').onclick=()=>{if(!NET)return start(solo);if(NET.me===0)hostGo();else alert(t('waithost'))};
$('#home').onclick=$('#quit').onclick=()=>{leave();stop();$('#end').hidden=true;$('#menu').hidden=false};
const K={KeyA:[0,0],KeyS:[0,1],KeyW:[0,2],KeyD:[0,3],Space:[0,4],ArrowLeft:[1,0],ArrowDown:[1,1],ArrowUp:[1,2],ArrowRight:[1,3],Enter:[1,4],NumpadEnter:[1,4]};
addEventListener('keydown',e=>{
 const k=K[e.code];if(!run||!k)return;e.preventDefault();if(e.repeat)return;
 const p=P[NET?NET.me:solo?0:k[0]];k[1]<4?arrow(p,k[1]):beat(p);
});
document.addEventListener('visibilitychange',()=>{if(run&&!NET)document.hidden?ac.suspend():ac.resume()});
applyLang();
const CH=SV.ch;
document.querySelectorAll('.pick').forEach((row,i)=>row.querySelectorAll('button').forEach((b,c)=>{
 b.setAttribute('aria-label',(c%2?'boy ':'girl ')+(c>1?2:1));b.append(thumb(c,SV.wear[c],4));
 const mark=()=>row.querySelectorAll('button').forEach((o,n)=>o.setAttribute('aria-pressed',n===CH[i]));
 b.onclick=()=>{CH[i]=c;save();mark()};mark();
}));

// name th, name en, sky top, sky bottom, floor, decorations, particle, effect

let ST=SV.stage;
function scene(x,w,h,T_,n,bt){
 const [,,c1,c2,fl,dec,pt,fx]=SG[n],g=x.createLinearGradient(0,0,0,h),fy=h*.72,z=Math.min(w,h);
 g.addColorStop(0,c1);g.addColorStop(1,c2);x.fillStyle=g;x.fillRect(0,0,w,h);
 const poly=(c,...q)=>{x.fillStyle=c;x.beginPath();x.moveTo(q[0],q[1]);for(let i=2;i<q.length;i+=2)x.lineTo(q[i],q[i+1]);x.fill()};
 if(fx==='sea'){x.fillStyle='#2b9fd6';x.fillRect(0,fy-h*.14,w,h*.14)}
 if(fx==='spot'){x.fillStyle='#ffffff30';x.fillRect(w*.08,h*.16,w*.84,h*.34);for(let i=0;i<12;i++){x.fillStyle=`hsla(${i*30+T_*60},90%,65%,.5)`;const q=h*.26*Math.abs(Math.sin(T_*3+i));x.fillRect(w*(.11+i*.066),h*.48-q,w*.045,q)}}
 if(fx==='laser'||fx==='spot')for(let i=0;i<6;i++){const sx=w*(i/5),ex=w/2+Math.sin(T_*1.7+i*2)*w*.6,v=fx==='spot'?w*.09:3;poly(`hsla(${i*60+Math.floor(T_*2)*50},100%,65%,${bt<.3?.45:.2})`,sx,0,ex-v,h,ex+v,h)}
 if(fx==='lanna')for(const cx of [.2,.8])for(let i=0;i<3;i++){const y=fy-z*(.1+i*.1),r=z*(.2-i*.045);poly('#3b130c',w*cx-r,y,w*cx,y-z*.14,w*cx+r,y);poly('#ffc94a',w*cx-r,y,w*cx+r,y,w*cx+r,y+4,w*cx-r,y+4)}
 poly(fl,0,h,w*.12,fy,w*.88,fy,w,h);
 x.strokeStyle='#ffffff55';x.lineWidth=1;for(let i=1;i<6;i++){x.beginPath();x.moveTo(w*(.12+i*.127),fy);x.lineTo(w*i/6,h);x.stroke()}
 x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';
 const d=dec.split(' ').filter(Boolean);x.font=`${z*.17}px serif`;
 d.forEach((e,i)=>x.fillText(e,w*(.12+i*.76/Math.max(1,d.length-1)),fy-z*(fx==='lanna'?.45:.05)));
 const P_=[...pt];if(P_.length)for(let i=0;i<22;i++){
  const fall=fx==='fall'||n===9,up=fx==='lanna'||n===0,v=(i%5+2)*.015*(up?-1:fall?1:.25);
  const py=((i*.137+T_*v)%1+1)%1*h,px=((i*.618)%1)*w+Math.sin(T_+i)*12;
  x.globalAlpha=fall||up?.9:.4+.6*Math.abs(Math.sin(T_*2+i));x.font=`${z*.025+i%4*3}px serif`;x.fillText(P_[i%P_.length],px,py)}
 x.globalAlpha=1;
 if(fx==='crowd'){x.fillStyle='#090a20';for(let i=0;i<14;i++){x.beginPath();x.arc(w*i/13,fy+Math.sin(T_*6+i)*4,z*.045,0,7);x.fill()}}
}
function gallery(){
 const g=$('#stages');g.innerHTML='';
 SG.forEach((s,i)=>{
  if(i%4===0){const b=document.createElement('b');b.textContent=t(['ca','cb','cc'][i/4]);g.append(b)}
  const lock=SV.total<need(i),b=document.createElement('button'),c=document.createElement('canvas');b.disabled=lock;c.width=160;c.height=120;
  scene(c.getContext('2d'),160,120,1,i,0);b.append(c,(lock?`🔒 ${need(i).toLocaleString()}`:s[lang==='th'?0:1]));b.setAttribute('aria-pressed',i===ST);
  b.onclick=()=>{ST=i;SV.stage=i;save();g.querySelectorAll('button').forEach((o,n)=>o.setAttribute('aria-pressed',n===i))};g.append(b);
 });
}
let NET=null,peer=null;
const web=/^https?:/.test(location.protocol),blocked=/claude/.test(location.hostname);
const clean=s=>String(s||'').replace(/[<>&"'`]/g,'').trim().slice(0,12);
const nm=p=>NET?clean(NET.names&&NET.names[p.i])||t(p.i===NET.me?'you':'friend'):solo?(p.i?t('ai'):clean(SV.name)||t('you')):clean(p.i?SV.name2:SV.name)||t(p.i?'p2':'p1');
const say=k=>$('#stat').textContent=$('#note').textContent=k?t(k):'';
function send(p){if(NET&&p.i===NET.me&&NET.conn&&NET.conn.open)NET.conn.send({t:'s',m:p.m,typed:p.typed,done:p.done,judge:p.judge,pose:p.pose,score:p.score,combo:p.combo,max:p.max,n:p.n,hit:p.done})}
function leave(){const q=peer;peer=NET=null;q&&q.destroy();say('')}
function audio(){ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}
function lost(){const playing=run;leave();if(playing){stop();$('#menu').hidden=false}$('#share').hidden=true;say('lost')}
function wire(c){
 NET.conn=c;c.on('close',()=>{if(NET&&NET.conn===c)lost()});
 c.on('data',d=>{
  if(!NET)return;
  if(d.t==='hi'){NET.gch=d.ch&3;NET.gname=clean(d.name);NET.gw=d.wear&3;c.send({t:'ping',a:performance.now()});$('#go').disabled=false;say('ready2')}
  else if(d.t==='ping')c.send({t:'pong',a:d.a});
  else if(d.t==='pong')NET.rtt=Math.min(1000,performance.now()-d.a);
  else if(d.t==='go'&&NET.me===1){Object.assign(NET,{names:(d.names||[]).map(clean),seq:d.seq,ch:d.ch,wear:d.wear,delay:3});$('#lv').value=d.lv;ST=d.st;SONG=d.song;start(false)}
  else if(d.t==='s'&&P[1-NET.me]){const q=P[1-NET.me];sync(q);
   if(d.hit&&(q.judge!==d.judge||q.sm!==d.m)){q.jt=now();q.sm=d.m;q.judge=d.judge}
   Object.assign(q,{score:d.score,combo:d.combo,max:d.max,n:d.n,pose:d.pose});
   if(d.m===q.m){q.typed=d.typed;q.done=d.done}
   if(!$('#end').hidden)results()}
 });
}
function newPeer(id){if(typeof Peer==='undefined'||blocked){say('nonet');return null}return new Peer(id,window.PEEROPT)}
function host(){
 leave();audio();const code=String(100000+Math.random()*900000|0),q=newPeer('swr-dance-'+code);
 $('#share').hidden=false;$('#go').hidden=false;$('#go').disabled=true;$('#num').textContent='';$('#msg').value='';
 if(!q){say('nonet');return}
 peer=q;NET={me:0,rtt:0};say('wait');
 q.on('open',()=>{$('#num').textContent=code;$('#msg').value=`${t('come')}\n${t('room')} ${code}`+(web?`\n${location.origin+location.pathname}#room-${code}`:'')});
 q.on('connection',c=>{if(NET.conn&&NET.conn.open)return c.close();wire(c)});
 q.on('error',()=>{say('fail')});
}
function join(){
 const code=$('#code').value.trim();if(!/^\d{6}$/.test(code))return say('bad');
 leave();audio();const q=newPeer();if(!q)return;peer=q;NET={me:1};say('connecting');
 q.on('open',()=>{const c=q.connect('swr-dance-'+code,{reliable:true});c.on('open',()=>{c.send({t:'hi',name:clean(SV.name),ch:CH[0],wear:SV.wear[CH[0]]});say('joined')});wire(c)});
 q.on('error',()=>{leave();say('fail')});
}
function hostGo(){
 if(!NET||!NET.conn||!NET.conn.open)return;
 lv=+$('#lv').value;
 NET.seq=makeSeq();
 NET.ch=[CH[0],NET.gch];NET.names=[clean(SV.name),NET.gname];NET.wear=[SV.wear[CH[0]],NET.gw];
 NET.conn.send({t:'go',seq:NET.seq,ch:NET.ch,names:NET.names,wear:NET.wear,lv,st:ST,song:SONG});
 NET.delay=3+NET.rtt/2000;start(false);
}
document.querySelectorAll('.inv:not(#go)').forEach(b=>b.onclick=()=>{if(!$('#end').hidden){stop();$('#end').hidden=true;$('#menu').hidden=false}host()});
$('#go').onclick=hostGo;$('#joinb').onclick=join;
$('#copy').onclick=async()=>{const m=$('#msg');m.select();try{await navigator.clipboard.writeText(m.value)}catch(e){document.execCommand('copy')}$('#copy').textContent=t('copied')};
$('#send').onclick=()=>{navigator.share&&navigator.share({text:$('#msg').value}).catch(()=>{})};
$('#close').onclick=()=>{$('#share').hidden=true;leave()};
function fromHash(){const m=location.hash.match(/^#room-(\d{6})$/);if(m){$('#code').value=m[1];say('invited')}}
addEventListener('hashchange',fromHash);
const ph=()=>{$('#code').placeholder=t('room');$('#copy').textContent=t('copy')};
$('#lang').addEventListener('click',ph);ph();fromHash();
// animated stage on the main menu
let last=0;
(function show(ms){
 requestAnimationFrame(show);if(ms-last<32)return;last=ms;
 const c=$('#bg');c.hidden=!$('#game').hidden;if(c.hidden)return;
 const w=innerWidth,H=innerHeight,T_=ms/1000||0,x=c.getContext('2d');
 if(c.width!==w||c.height!==H){c.width=w;c.height=H}
 scene(x,w,H,T_,ST,(T_*2)%1);
 x.globalCompositeOperation='lighter';
 for(let i=0;i<5;i++){const sx=w*(i+.5)/5,ex=sx+Math.sin(T_*1.3+i*1.7)*w*.35;x.fillStyle=`hsla(${i*72+T_*40},100%,60%,.16)`;x.beginPath();x.moveTo(sx,0);x.lineTo(ex-w*.09,H);x.lineTo(ex+w*.09,H);x.fill()}
 x.fillStyle='#fff';for(let i=0;i<45;i++){const a=Math.max(0,Math.sin(T_*3+i*2.3));x.globalAlpha=a;x.beginPath();x.arc((i*.618%1)*w,(i*.383%1)*H,a*3,0,7);x.fill()}
 x.globalAlpha=1;x.globalCompositeOperation='source-over';
 [0,1].forEach(i=>{const s=Math.min(H*.3,w*.3);sprite(x,SV.ch[i],SV.wear[SV.ch[i]],4+(Math.floor(T_*2)+i*3)%10,i?w-s*.65:0,H-s,s)});
})();
$('#lang').addEventListener('click',gallery);
SONG=SONGS[SV.song]?SV.song:0;$('#lv').value=SONGS[SONG].level;
gallery();
$('#pick').onclick=()=>{$('#menu').hidden=true;$('#music').hidden=false;songs()};
$('#back').onclick=()=>{quiet();$('#music').hidden=true;$('#menu').hidden=false;songs()};
$('#lang').addEventListener('click',songs);songs();

let gain=null;
function award(){
 const p=P[NET?NET.me:0],coins=Math.floor(p.score/200),key=SONGS[SONG].en+'|'+lv,old=SV.best[key]||{score:0,combo:0,perfect:0,plays:0};
 gain={coins,record:p.score>old.score};
 SV.coins+=coins;SV.total+=p.score;SV.plays++;
 SV.best[key]={score:Math.max(old.score,p.score),combo:Math.max(old.combo,p.max),perfect:Math.max(old.perfect,p.n[0]),plays:old.plays+1};
 SV.top.push({name:SV.name,score:p.score,song:SONGS[SONG].en,lv});SV.top.sort((a,b)=>b.score-a.score);SV.top.length=Math.min(10,SV.top.length);
 save();gallery();
}
let view='shop';
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
const title=en=>(SONGS.find(s=>s.en===en)||{})[lang]||en;
function page(v){
 if(v){view=v;$('#menu').hidden=true;$('#page').hidden=false}
 const g=$('#body');g.innerHTML='';$('#ptitle').textContent=t(view);
 if(view==='support'){
  const ready=SUPPORT.open&&SUPPORT.api&&SUPPORT.contact;
  g.append(el('p',t('sinfo')),el('p',t('parent')));
  const lab=el('label'),ok=el('input'),grid=el('div',null,'grid'),pay=el('div');ok.type='checkbox';lab.append(ok,' '+t('agree'));
  SUPPORT.tiers.forEach(r=>{const d=el('div',null,'song'),c=el('button',t('pick_'));c.disabled=!ready;
   c.onclick=()=>{pay.innerHTML='';if(!ok.checked){pay.append(el('p',t('needok')));return}
    const im=el('img');im.src=SUPPORT.qr;im.alt='PromptPay QR';im.style.width='min(280px,85%)';
    pay.append(im,el('p',`${r.thb} ${t('baht')} · ${SUPPORT.name}`),el('p',`${t('how2')} ${SUPPORT.contact}`))};
   d.append(el('b',`${r.thb} ${t('baht')}`),el('p',`🪙 ${r.coins.toLocaleString()} + ⭐`),c);grid.append(d)});
  g.append(lab,grid,pay);if(!ready)g.append(el('p',t('closed')));
  const inp=el('input'),b=el('button',t('redeem')),msg=el('p');inp.placeholder=t('codeph');inp.maxLength=12;b.disabled=!ready;
  b.onclick=()=>redeem(inp.value.trim().toUpperCase(),b,msg);
  g.append(inp,b,msg);
 }else if(view==='shop'){
  g.append(el('h3',`🪙 ${SV.coins.toLocaleString()}`));const grid=el('div',null,'grid');g.append(grid);
  [0,1,2,3].forEach(ch=>PRICE.forEach((pr,c)=>{
   const has=SV.own[ch].includes(c),on=SV.wear[ch]===c,d=el('div',null,'song'+(on?' on':'')),b=el('button',on?t('wearing'):has?t('wear'):`${t('buy')} 🪙${pr}`);
   b.disabled=on||(!has&&SV.coins<pr);
   b.onclick=()=>{if(!has){SV.coins-=pr;SV.own[ch].push(c)}SV.wear[ch]=c;save();thumbs();page()};
   d.append(thumb(ch,c,4),b);grid.append(d);
  }));
 }else{
  const name=el('input');name.maxLength=16;name.value=SV.name;name.placeholder=t('nick');name.oninput=()=>{SV.name=name.value;save()};
  g.append(name,el('p',`${t('plays')} ${SV.plays} · ${t('total')} ${SV.total.toLocaleString()}`),el('h3',t('top')));
  SV.top.forEach((r,i)=>g.append(el('p',`${i+1}. ${r.name||t('you')} · ${r.score.toLocaleString()} · ${title(r.song)} (${t(LV[r.lv])})`)));
  g.append(el('h3',t('mybest')));
  Object.entries(SV.best).forEach(([k,r])=>{const [s,l]=k.split('|');g.append(el('p',`${title(s)} (${t(LV[l])}): ${r.score.toLocaleString()} · ${t('max')} ${r.combo} · PERFECT ${r.perfect}`))});
  const del=el('button',t('reset'));let sure=false;del.onclick=()=>{if(!sure){sure=true;del.textContent=t('sure');return}SV=JSON.parse(JSON.stringify(NEW));try{localStorage.removeItem(SAVE_KEY)}catch(e){}location.reload()};g.append(del);
 }
}
function thumbs(){document.querySelectorAll('.pick button').forEach((b,i)=>b.replaceChildren(thumb(i%4,SV.wear[i%4],4)))}
const showGain=()=>$('#gain').textContent=gain?`+${gain.coins} 🪙${gain.record?' · 🏆 '+t('record'):''}`:'';
const results_=results;results=()=>{results_();showGain()};
$('#supb').onclick=()=>page('support');$('#shopb').onclick=()=>page('shop');$('#rankb').onclick=()=>page('rank');
$('#pback').onclick=()=>{$('#page').hidden=true;$('#menu').hidden=false};
$('#change').onclick=()=>{leave();$('#end').hidden=true;$('#music').hidden=false;songs()};
$('#lang').addEventListener('click',()=>{if(!$('#page').hidden)page()});

async function redeem(code,b,msg){
 if(!/^SW[0-9A-F]{10}$/.test(code)){msg.textContent=t('badcode');return}
 if(SV.used.includes(code)){msg.textContent=t('usedcode');return}
 if(!SV.dev){SV.dev=Math.random().toString(36).slice(2)+Date.now().toString(36);save()}
 b.disabled=true;msg.textContent=t('checking');
 try{
  const d=await(await fetch(`${SUPPORT.api}?code=${code}&dev=${SV.dev}`)).json();
  const tier=d.ok&&SUPPORT.tiers.find(r=>r.thb===d.thb);
  if(tier&&!SV.used.includes(code)){SV.used.push(code);SV.coins+=tier.coins;SV.star=true;save();msg.textContent='';thankYou(tier)}
  else msg.textContent=t(d.why==='used'?'usedcode':'badcode');
 }catch(e){msg.textContent=t('neterr')}
 b.disabled=false;
}
function thankYou(tier){
 const o=el('div',null,'thanks'),box=el('div'),c=el('button',t('close'));
 box.append(thumb(SV.ch[0],SV.wear[SV.ch[0]],3),el('h2',t('thanks')),el('p',t('thanks2')),el('p',`+${tier.coins.toLocaleString()} 🪙 ⭐`),c);
 for(let i=0;i<30;i++){const h=el('i',['💖','⭐','🎉','🎵'][i%4]);h.style.cssText=`left:${Math.random()*100}%;animation-delay:${-Math.random()*4}s`;o.append(h)}
 o.append(box);document.body.append(o);c.onclick=()=>{o.remove();page()};
}

// player names on the main menu
function names(){[['#n1','name','yourname'],['#n2','name2','name2ph']].forEach(([id,key,ph])=>{const i=$(id);i.value=SV[key]||'';i.placeholder=t(ph);i.oninput=()=>{SV[key]=clean(i.value);save()}})}
$('#lang').addEventListener('click',names);$('#pback').addEventListener('click',names);names();

import {S,save} from './store.js';
import {B,toast,ov} from './bus.js';
import {td,dIdx,DAYS,DS,dlabel,fmt,esc,ico,I,yt,e1,addD} from './util.js';
import {GG} from './data.js';
import {groupOf} from './gen.js';
import {trained,weekDays,lastSets,best1rm,streak,weekStats} from './stats.js';
import {ring} from './ui.js';
import {figure} from './fig.js';
import {suggest,wellCard,blockCard,readiness} from './coach.js';
import {reportBanner} from './report.js';
import {waterCard} from './nutrition.js';
import {beep,unlock,say} from './extra.js';
import {exFig,ensure} from './exdb.js';
import {adapt,mode,missedCard,modeCard,goalWeeks,noteCard,autoBlock,newBlockCard} from './adapt.js';
import {WARM,checkList,coolOpen,cardioCard,backupBanner,newBadges,miniAnat,plates,deloadCard} from './more.js';
let ovd=null;const di=()=>ovd&&ovd.d===td()?ovd.i:dIdx();
const dayPlan=()=>{const p=S().plan;return p?adapt(p[di()],mode()):null};
const doneToday=n=>S().log.filter(x=>x.d===td()&&x.n===n&&x.t!=='w');
const dateTxt=()=>new Date().toLocaleDateString('tr-TR',{day:'numeric',month:'long',weekday:'long'});
export function view(){
  autoBlock();
  const s=S(),p=s.plan,day=dayPlan(),now=new Date(),nm=s.prof.name,hr=now.getHours(),gr=hr<6?'İyi geceler':hr<12?'Günaydın':hr<18?'İyi günler':'İyi akşamlar';
  const t=td(),w=weekDays(),tr=trained();
  let h=`<div class="top"><div><div class="d">${dateTxt()}</div><h1>${gr}${nm?', '+esc(nm):''}</h1></div><div class="avatar">BBF</div></div>`;
  h+=`<div class="strip">${w.map((d,i)=>`<div class="${d===t?'on':''} ${tr.has(d)?'dn':''}">${DS[i]}<b>${+d.slice(8)}</b></div>`).join('')}</div>`;
  if(!p)h+=`<div class="hero"><div class="kick">Başlayalım</div><div class="t">Sana özel haftalık programını oluştur</div><div class="meta">Hedefini ve antrenman günlerini seç, gerisini biz kuralım.</div><button class="btn" data-a="nav.go" data-t="prog">Programımı oluştur</button></div>`;
  else if(!day)h+=`<div class="card" data-a="nav.go" data-t="home" style="cursor:pointer"><div class="kick">Bugün · ${DAYS[di()]}</div><div class="b" style="font-size:18px;margin:4px 0">Dinlenme günü 😴</div><div class="xs mu">Evde hızlı antrenman yapmak istersen dokun ›</div></div>`;
  else{const sets=day.ex.reduce((a,e)=>a+e.s,0),dn=s.log.filter(x=>x.d===t&&x.t!=='w'&&day.ex.some(e=>e.n===x.n)).length,pct=Math.min(100,Math.round(dn/sets*100));
   h+=`<div class="card" data-a="nav.go" data-t="fit" style="cursor:pointer;border-color:rgba(198,255,58,.25)"><div style="display:flex;justify-content:space-between;align-items:center"><div class="kick">Bugünün antrenmanı</div><span class="mu">›</span></div><div class="b" style="font-size:18px;margin:4px 0 10px">${esc(day.t)}</div><div class="bar"><i style="width:${pct}%"></i></div><div class="xs mu" style="margin-top:6px">${dn?dn+' / '+sets+' set tamamlandı':day.ex.length+' hareket · '+sets+' set'}</div></div>`}
  h+=(ovd&&ovd.d===t&&ovd.i!==dIdx()?'':missedCard())+modeCard();
  h+=newBlockCard()+noteCard(readiness);
  h+=p?wellCard():'';
  h+=(p?blockCard():'')+reportBanner()+backupBanner();
  h+=cardioCard();
  const ws=weekStats(),g=s.goals.wg,gw=goalWeeks();
  h+=`<div class="card"><h2>Bu hafta</h2><div class="rings">${ring(Math.min(ws.days,g),g,'var(--ac)',ws.days+'/'+g,'Antrenman')}${ring(ws.sets,g*18,'var(--ac2)',ws.sets,'Set')}${ring(gw,8,'var(--ac3)',gw+'/8','Hedef haftası')}</div></div>`;
  h+=waterCard();
  return h}
export function fitView(){
  const s=S(),p=s.plan,day=dayPlan(),t=td();
  let h=`<div class="top"><div><div class="d">${dateTxt()}</div><h1>Fitness</h1></div></div>`;
  if(!p)h+=`<div class="hero"><div class="kick">Başlayalım</div><div class="t">Önce haftalık programını oluştur</div><div class="meta">Hedefini ve antrenman günlerini seç, gerisini biz kuralım.</div><button class="btn" data-a="nav.go" data-t="prog">Programımı oluştur</button></div>`;
  else if(!day)h+=`<div class="hero"><div class="kick">Bugün · ${DAYS[di()]}</div><div class="t">Dinlenme günü 😴</div><div class="meta">Kaslar bu günlerde onarılır. İstersen yine de bir antrenman seçebilir ya da evde hızlı antrenman yapabilirsin.</div><button class="btn g" data-a="nav.go" data-t="home">Evde hızlı antrenman</button><button class="btn o" style="margin-top:10px" data-a="today.pd">Yine de bir antrenman seç</button></div>`;
  else{const sets=day.ex.reduce((a,e)=>a+e.s,0),dn=s.log.filter(x=>x.d===t&&x.t!=='w'&&day.ex.some(e=>e.n===x.n)).length,pct=Math.min(100,Math.round(dn/sets*100)),mn=Math.round(sets*2.6+4);
   h+=`<div class="hero"><div class="kick">Bugün · ${DAYS[di()]}</div><div class="t">${esc(day.t)}</div><div class="meta"><span><b>${day.ex.length}</b>hareket</span><span><b>${sets}</b>set</span><span><b>~${mn}</b>dk</span></div><div class="bar" style="margin-bottom:8px"><i style="width:${pct}%"></i></div><div class="xs mu" style="margin-bottom:14px">${dn?dn+' / '+sets+' set tamamlandı':'Hazırsan başlayabilirsin'}</div><button class="btn" data-a="today.start">${ico(I.play,18)} ${dn&&dn<sets?'Devam et':dn>=sets?'Tekrar aç':'Antrenmanı başlat'}</button><button class="btn o" style="margin-top:10px;border:0;font-size:13px;padding:8px" data-a="today.pd">Başka antrenman seç</button></div>`;
   h+=`<div class="card"><h2>Bugünün hareketleri</h2>${day.ex.map(e=>{const sg=suggest(e),d=doneToday(e.n).length;return `<div class="row"><div class="g"><div class="b">${esc(e.n)}</div><div class="xs mu">${e.s} set × ${e.r} · Hedef: ${sg.w?sg.w+' kg × ':''}${sg.r}</div></div>${sg.w>0||(S().wadj||{})[e.n]?`<div style="display:flex;align-items:center;gap:6px"><button class="x" style="width:32px;height:32px" data-a="today.wa" data-n="${esc(e.n)}" data-d="-2.5">${ico(I.minus,14)}</button><button class="x" style="width:32px;height:32px" data-a="today.wa" data-n="${esc(e.n)}" data-d="2.5">${ico(I.plus,14)}</button></div>`:''}<div class="xs ${d>=e.s?'':'mu'}" style="min-width:28px;text-align:right;${d>=e.s?'color:var(--ac)':''}">${d>=e.s?ico(I.check,20):d+'/'+e.s}</div></div>`}).join('')}</div>`;
   if(p)h+=blockCard()}
  return h}
let wo=null;
export const actions={
 start(){const d=dayPlan();if(!d)return;const first=d.ex.findIndex(e=>doneToday(e.n).length<e.s);wo={ei:first<0?0:first,rest:0,t0:Date.now(),w:null,r:null,st:'n',pl:false,phase:null,wm:WARM.map(()=>false)};try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(l=>{if(wo)wo.wl=l;else l.release()}).catch(()=>{})}catch(e){}if(!S().wc[td()]&&!S().log.some(x=>x.d===td())){wo.phase='warm'}else prime();draw()},
 wt(d){wo.wm[+d.i]=!wo.wm[+d.i];draw()},
 go(){S().wc[td()]=1;save();wo.phase=null;prime();draw()},
 cool(){coolOpen()},
 pd(){const p=S().plan;if(!p)return;ov(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><button class="x" data-a="today.pdx">${ico(I.x,18)}</button><span class="b">Hangi antrenmanı yapacaksın?</span><span style="width:36px"></span></div><div class="card">${p.map((d,i)=>d?`<div class="row" data-a="today.pds" data-i="${i}" style="cursor:pointer"><div class="g"><div class="b">${DAYS[i]}${i===dIdx()?' · bugün':''}</div><div class="xs mu">${esc(d.t)} · ${d.ex.length} hareket</div></div><span class="mu">›</span></div>`:'').join('')}</div>`)},
 mode(d){S().am={d:td(),m:d.v};save();B.render()},
 shift(d){ovd={d:td(),i:+d.i};S().am=null;save();B.render();toast('Bugüne alındı ✓')},
 skp(d){S().cov[weekDays()[+d.i]]=+d.i;save();B.render()},
 undob(){const k=S().blkn;if(k&&k.prev){S().plan=k.prev;k.ch=0;k.prev=null;save();B.render();toast('Eski program geri geldi')}},
 wa(d){const s=S();s.wadj=s.wadj||{};s.wadj[d.n]=(s.wadj[d.n]||0)+ +d.d;save();B.render()},
 hf(){unlock();wo.hf=!wo.hf;say(wo.hf?'Eller serbest açık. '+status():'Eller serbest kapalı.',true);draw()},
 stat(){unlock();say(status(),true)},
 pdx(){ov(null)},
 pds(d){ovd={d:td(),i:+d.i};ov(null);B.render()},
 st(d){wo.st=d.v;draw()},
 pl(){wo.pl=!wo.pl;draw()},
 close(){rel();clearInterval(wo&&wo.iv);wo=null;ov(null);B.render()},
 w(d,el){wo.w=Math.max(0,Math.round((wo.w+ +d.d)/2.5)*2.5);draw()},
 r(d){wo.r=Math.max(1,wo.r+ +d.d);draw()},
 ex(d){wo.ei=+d.i;wo.rest=0;clearInterval(wo.iv);prime();draw()},
 done(){unlock();try{const w=S().wadj;if(w)delete w[dayPlan().ex[wo.ei].n]}catch(e){}const day=dayPlan(),e=day.ex[wo.ei],have=doneToday(e.n).length,st=wo.st||'n',row={d:td(),n:e.n,i:have,w:wo.w,r:wo.r};if(st!=='n')row.t=st;
   S().log.push(row);save();wo.st='n';try{navigator.vibrate&&navigator.vibrate(30)}catch(x){}
   if(st==='w'){wo.next=wo.ei;rest(45);return}
   const nowN=have+1;if(nowN>=e.s){const nx=day.ex.findIndex((x,i)=>i>wo.ei&&doneToday(x.n).length<x.s),any=day.ex.findIndex(x=>doneToday(x.n).length<x.s);
     if(any<0){return finish()}wo.next=nx>=0?nx:any}else wo.next=wo.ei;
   rest(S().goals.rest||90)},
 skip(){skip()},
 add(d){wo.restEnd+=d.d*1000;wo.rest+=+d.d;wo.restMax+=+d.d;draw()},
 finish(){finish()},
 undo(){const l=S().log;for(let i=l.length-1;i>=0;i--)if(l[i].d===td()){l.splice(i,1);break}save();prime();draw()}
};
const rel=()=>{try{wo&&wo.wl&&wo.wl.release()}catch(e){}};
function status(){const day=dayPlan();if(!day)return'';const left=day.ex.map(e=>({n:e.n,k:Math.max(0,e.s-doneToday(e.n).length)})).filter(x=>x.k>0),sets=left.reduce((a,x)=>a+x.k,0),mn=Math.max(1,Math.round((Date.now()-wo.t0)/60000)),cur=day.ex[wo.ei],ck=cur?Math.max(0,cur.s-doneToday(cur.n).length):0;
  if(!sets)return 'Antrenmanın bitti. Toplam '+mn+' dakika sürdü. Harika iş çıkardın.';
  return 'Süre '+mn+' dakika. '+(ck?cur.n+' hareketinde '+ck+' set kaldı. ':'')+'Toplam '+left.length+' hareket, '+sets+' set kaldı.'}
function sayNext(){const day=dayPlan(),e=day&&day.ex[wo.next!=null?wo.next:wo.ei];if(!e)return;const dn=doneToday(e.n),prev=dn.length?dn[dn.length-1]:null,sg=suggest(e),w=prev?prev.w:sg.w,r=prev?prev.r:sg.r;say('Sıradaki: '+e.n+'. '+(w?w+' kilo, ':'')+r+' tekrar. Hazır ol.',!!(wo&&wo.hf))}
function rest(sec){if(wo.hf)say('Set tamam. '+status()+' '+sec+' saniye dinlen.',true);else say('Set tamam. '+sec+' saniye dinlen.');wo.restEnd=Date.now()+sec*1000;wo.rest=sec;wo.restMax=sec;clearInterval(wo.iv);wo.iv=setInterval(()=>{wo.rest=Math.ceil((wo.restEnd-Date.now())/1000);if(wo.rest<=0){clearInterval(wo.iv);try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}beep(3);sayNext();wo.rest=0;skip();return}draw()},500);draw()}
function skip(){clearInterval(wo.iv);wo.rest=0;if(wo.next!=null)wo.ei=wo.next;wo.next=null;prime();draw()}
function prime(){const day=dayPlan(),e=day.ex[wo.ei],dn=doneToday(e.n),prev=dn.length?dn[dn.length-1]:null,sg=suggest(e);
  wo.w=prev?prev.w:sg.w;wo.r=prev?prev.r:sg.r;wo.hint=prev?null:sg.why}
function finish(){const _m=Math.max(1,Math.round((Date.now()-(wo?wo.t0:Date.now()))/60000)),_s=S().log.filter(x=>x.d===td()&&x.t!=='w').length;say('Antrenman tamam. '+_m+' dakikada '+_s+' set yaptın. Harika iş çıkardın.',!!(wo&&wo.hf));rel();clearInterval(wo.iv);const t=td(),L=S().log.filter(x=>x.d===t&&x.t!=='w'),names=[...new Set(L.map(x=>x.n))],prs=names.filter(n=>{const b=best1rm(n,t),m=Math.max(...L.filter(x=>x.n===n&&x.w>0).map(x=>e1(x.w,x.r)),0);return m>0&&m>b&&b>0});
  const vol=L.reduce((a,x)=>a+x.w*x.r,0),mn=Math.max(1,Math.round((Date.now()-wo.t0)/60000));S().done[t]=true;if(ovd&&ovd.d===t&&ovd.i!==dIdx())S().cov[t]=ovd.i;S().dur[t]=Math.max(S().dur[t]||0,mn);save();const nb=newBadges();
  ov(`<div class="rest"><div style="font-size:64px">🎉</div><h1>Antrenman tamam!</h1><p class="mu">Harika iş çıkardın.</p><div class="stats" style="margin-top:24px"><div><b>${L.length}</b><span>Set</span></div><div><b>${fmt(vol)}</b><span>Hacim (kg)</span></div><div><b>${mn}</b><span>Dakika</span></div></div>${prs.length?`<div class="card" style="text-align:left"><h2>🏆 Yeni rekorlar</h2>${prs.map(n=>`<div class="row"><div class="g b">${esc(n)}</div></div>`).join('')}</div>`:''}${nb.length?`<div class="card" style="text-align:left"><h2>🎖️ Yeni rozetler</h2>${nb.map(b=>`<div class="row"><div style="font-size:24px">${b.ic}</div><div class="g"><div class="b">${b.n}</div><div class="xs mu">${b.d}</div></div></div>`).join('')}</div>`:''}<textarea class="in" data-i="x.note" rows="2" placeholder="Antrenman notu (isteğe bağlı)" style="margin-bottom:10px;resize:none">${esc(S().notes[t]||'')}</textarea><button class="btn g" data-a="today.cool" style="margin-bottom:10px">🧘 Soğuma esnemeleri</button><button class="btn" data-a="today.close">Kapat</button></div>`);wo=null}
function draw(){if(wo.phase==='warm'){ov(checkList('Isınma','Önce ısın',WARM,wo.wm,'today.wt',`<button class="btn" style="margin-top:6px" data-a="today.go">${ico(I.play,18)} Antrenmana başla</button><button class="btn o" style="margin-top:10px" data-a="today.go">Isınmayı geç</button><button class="btn o" style="margin-top:10px;border:0" data-a="today.close">Vazgeç</button>`));return}
 const day=dayPlan(),e=day.ex[wo.ei],dn=doneToday(e.n),total=day.ex.reduce((a,x)=>a+x.s,0),dnAll=S().log.filter(x=>x.d===td()&&day.ex.some(z=>z.n===x.n)).length,g=groupOf(e.n),gg=GG[g];
 if(wo.rest>0){const nx=day.ex[wo.next!=null?wo.next:wo.ei];
  ov(`<div class="rest"><div class="kick">Dinlen</div><div class="big">${wo.rest}</div><div class="mu">saniye</div><div class="bar" style="margin:22px 0"><i style="width:${(wo.rest/wo.restMax*100).toFixed(1)}%"></i></div><div class="mu sm">Sıradaki</div><h2 style="margin-top:4px">${esc(nx.n)}</h2><div style="display:flex;gap:10px;margin-top:18px"><button class="btn g" data-a="today.add" data-d="15">+15 sn</button><button class="btn" data-a="today.skip">Geç</button></div><div class="pills" style="justify-content:center;margin-top:16px"><button class="pill ${wo.hf?'on':''}" data-a="today.hf">🎧 Eller serbest${wo.hf?' · açık':''}</button><button class="pill" data-a="today.stat">🗣️ Durumu söyle</button></div></div>`);return}
 ensure(e.n).then(ok=>{if(ok&&wo&&!wo.rest&&wo.phase!=='warm'&&dayPlan().ex[wo.ei]&&dayPlan().ex[wo.ei].n===e.n)draw()});
 ov(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px"><button class="x" data-a="today.close">${ico(I.x,18)}</button><div class="sm mu">Hareket ${wo.ei+1} / ${day.ex.length}</div><button class="pill" data-a="today.finish">Bitir</button></div>
 <div class="bar" style="margin-bottom:18px"><i style="width:${Math.round(dnAll/total*100)}%"></i></div>
 <div class="pills" style="margin-bottom:14px"><button class="pill ${wo.hf?'on':''}" data-a="today.hf">🎧 Eller serbest${wo.hf?' · açık':''}</button><button class="pill" data-a="today.stat">🗣️ Durumu söyle</button></div>
 <div class="scroll" style="margin-bottom:12px">${day.ex.map((x,i)=>`<button class="pill ${i===wo.ei?'on':''}" data-a="today.ex" data-i="${i}">${doneToday(x.n).length>=x.s?'✓ ':''}${esc(x.n)}</button>`).join('')}</div>
 <div style="display:flex;justify-content:space-between;align-items:center;gap:10px"><div><h1 style="font-size:26px">${esc(e.n)}</h1><div class="mu sm">${e.s} set × ${e.r} tekrar · <a href="${yt(e.n)}" target="_blank" rel="noopener">▶ Videosunu izle</a> <a href="#" data-a="x.vl" data-n="${esc(e.n)}">✎</a></div></div>${exFig(e.n,118)||figure(e.n,g,118)||miniAnat(g)}</div>
 <div class="setp">${Array.from({length:e.s},(_,i)=>`<button class="${i<dn.length?'dn':i===dn.length?'cur':''}">${i<dn.length?ico(I.check,18):i+1}</button>`).join('')}</div>
 ${wo.hint?`<div class="tip" style="margin:0 0 12px;border-color:rgba(198,255,58,.3)">💡 ${wo.hint}</div>`:''}
 <div class="pills" style="margin-top:4px">${[['n','Normal set'],['w','Isınma'],['f','Zor / başarısız']].map(x=>`<button class="pill ${(wo.st||'n')===x[0]?'on':''}" data-a="today.st" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>
 <label class="l">Ağırlık</label>${stepW()}${plateRow()}<label class="l">Tekrar</label>${stepR()}
 <button class="btn" style="margin-top:20px;padding:18px" data-a="today.done">${ico(I.check,20)} Seti tamamla</button>
 ${dn.length?`<button class="btn o" style="margin-top:10px" data-a="today.undo">Son seti geri al</button>`:''}
 ${gg?`<div class="tip"><b>Nasıl yapılır:</b> ${gg[1]}<br><span class="mu"><b>Sık hata:</b> ${gg[2]}</span></div>`:''}`)}
const stepW=()=>`<div class="step"><button data-a="today.w" data-d="-2.5">${ico(I.minus)}</button><div class="v"><b>${wo.w}</b><span>kg</span></div><button data-a="today.w" data-d="2.5">${ico(I.plus)}</button></div>`;
const stepR=()=>`<div class="step"><button data-a="today.r" data-d="-1">${ico(I.minus)}</button><div class="v"><b>${wo.r}</b><span>tekrar</span></div><button data-a="today.r" data-d="1">${ico(I.plus)}</button></div>`;

function plateRow(){const P=plates(wo.w);return `<div style="margin-top:8px"><button class="pill" data-a="today.pl">🧮 Plakalar</button> <label class="pill" style="cursor:pointer">🎥 Form çek<input type="file" accept="video/*" capture data-i="x.vid" data-n="${esc(dayPlan().ex[wo.ei].n)}" style="display:none"></label>${wo.pl?`<div class="xs mu" style="margin-top:8px">${P?`Bar ${P.bar} kg · Her yana: <b style="color:var(--tx)">${P.out.join(' + ')||'—'} kg</b>${P.left?' (kalan '+P.left+' kg)':''}`:'Bar ağırlığından az; dambıl veya makine ağırlığı.'}</div>`:''}</div>`}

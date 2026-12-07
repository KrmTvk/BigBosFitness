import {S,save} from './store.js';
import {B,toast,ov} from './bus.js';
import {td,wkStart,DAYS,DS,esc,ico,I,yt} from './util.js';
import {HM,HML,GG,LIB} from './data.js';
import {generate,libFor,groupOf} from './gen.js';
let pd=null,wz={goal:'kas',days:[0,2,4],focus:''},ht='h',pk=null,wzOpen=false;
const goals=[['kas','Kas yap'],['yag','Yağ yak'],['form','Formda kal']],focuses=[['','Genel'],['karin','Karın'],['kalca','Kalça'],['sirt','Geniş sırt'],['kol','Kol']];
const hmSc=(e,ad=0)=>{const L=HML.find(x=>x[0]===(S().hml||'o'))||HML[1];if(e[5]==='f')return[e[1],e[2]];return[Math.max(2,e[1]+L[2]),String(e[2]).replace(/\d+/,m=>Math.max(1,Math.round(m*L[3])+ad*(/sn/.test(e[2])?5:1)))]};
export function view(){
  const s=S(),p=s.plan,di=pd==null?((new Date().getDay()+6)%7):pd;
  let h=`<div class="top"><h1>Program</h1></div>`;
  if(p){h+=`<div class="scroll" style="margin-bottom:12px">${DS.map((d,i)=>`<button class="pill ${i===di?'on':''}" data-a="prog.day" data-i="${i}">${d}${p[i]?'':' ·'}</button>`).join('')}</div>`;
   const d=p[di];h+=`<div class="card"><div class="kick" style="margin-bottom:4px">${DAYS[di]}</div>${d?`<h2>${esc(d.t)}</h2>${d.ex.map((e,i)=>`<div class="row"><div class="g" data-a="prog.ed" data-i="${i}" style="cursor:pointer"><div class="b">${esc(e.n)}</div><div class="xs mu">${e.s} set × ${e.r}${e.w?' · '+e.w+' kg':''} · düzenle</div></div><button class="x" data-a="prog.swap" data-i="${i}" title="Değiştir">${ico(I.swap,17)}</button><button class="x" data-a="prog.rm" data-i="${i}">${ico(I.trash,17)}</button></div>`).join('')}<button class="btn g s" style="margin-top:12px" data-a="prog.add">${ico(I.plus,16)} Hareket ekle</button>`:`<h2>Dinlenme günü 😴</h2><p class="mu sm" style="margin:0 0 12px">Bu güne antrenman atanmamış.</p><button class="btn g s" data-a="prog.add">${ico(I.plus,16)} Hareket ekle</button>`}</div>`}
  if(p||S().tpl.length)h+=tplCard(di);
  h+=`<div class="card"><div class="row" style="border:0;padding:0" data-a="prog.wz"><div class="g"><h2 style="margin:0">${p?'Programı yeniden oluştur':'Programını oluştur'}</h2></div><span class="mu">${wzOpen||!p?'−':'+'}</span></div>`;
  if(wzOpen||!p){h+=`<label class="l">Hedefin</label><div class="pills">${goals.map(g=>`<button class="pill ${wz.goal===g[0]?'on':''}" data-a="prog.goal" data-v="${g[0]}">${g[1]}</button>`).join('')}</div>
  <label class="l">Antrenman günlerin</label><div class="pills">${DS.map((d,i)=>`<button class="pill ${wz.days.includes(i)?'on':''}" data-a="prog.dtog" data-i="${i}">${d}</button>`).join('')}</div>
  <label class="l">Odak</label><div class="pills">${focuses.map(f=>`<button class="pill ${wz.focus===f[0]?'on':''}" data-a="prog.focus" data-v="${f[0]}">${f[1]}</button>`).join('')}</div>
  <button class="btn" style="margin-top:18px" data-a="prog.gen">${ico(I.star,18)} Oluştur</button>${p?'<div class="xs mu" style="margin-top:8px;text-align:center">Mevcut programın değişir.</div>':''}`}
  h+=`</div>`;
  return h}
const hopen=new Set();let hk=null;
const hdraw=()=>{if(!hk)return;const T=HM[hk],dn=S().home[td()]||{},lv=S().hml||'o',L=T[1].filter(e=>!e[4]||e[4].includes(lv)),tot=L.reduce((a,e)=>a+hmSc(e)[0],0),dd=L.reduce((a,e)=>a+(dn[hk+'-'+T[1].indexOf(e)]||[]).length,0);ov(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><button class="x" data-a="home.stop">${ico(I.x,18)}</button><span class="b">Antrenman</span><span style="width:36px"></span></div><h1 style="font-size:24px">${T[0]}</h1><div class="xs mu" style="margin:4px 0 8px">${dd} / ${tot} set tamamlandı</div><div class="bar" style="margin-bottom:8px"><i style="width:${tot?Math.round(dd/tot*100):0}%"></i></div>${rowsOf(hk,true)}<button class="btn" style="margin-top:16px" data-a="home.stop">${dd>=tot&&tot?'Bitti 🎉':'Kapat'}</button>`)};
const rowsOf=(k,all)=>{const lv=S().hml||'o',dn=S().home[td()]||{};let h='';
  HM[k][1].forEach((e,i)=>{if(e[4]&&!e[4].includes(lv))return;const ad=(S().hadj||{})[k+'-'+i]||0,sc=hmSc(e,ad),d=dn[k+'-'+i]||[],op=all||hopen.has(k+'-'+i);if(!op){h+=`<div class="row" data-a="home.opn" data-k="${k}" data-i="${i}" style="cursor:pointer"><div class="g b">${esc(e[0])}</div><span class="xs ${d.length>=sc[0]?'':'mu'}" style="${d.length>=sc[0]?'color:var(--ac)':''}">${d.length}/${sc[0]} · ${sc[0]} × ${sc[1]} ›</span></div>`;return}h+=`<div class="row" style="display:block"><div ${all?'':`data-a="home.opn" data-k="${k}" data-i="${i}"`} style="display:flex;justify-content:space-between${all?'':';cursor:pointer'}"><b>${esc(e[0])}</b><span class="xs mu">${sc[0]} × ${sc[1]} ⌃</span></div><div class="xs mu" style="margin:3px 0 8px">${esc(e[3])} <a href="${yt(e[0])}" target="_blank" rel="noopener">▶</a></div><div style="display:flex;align-items:center;gap:10px;margin:0 0 8px"><button class="x" data-a="home.adj" data-k="${k}" data-i="${i}" data-d="-1">${ico(I.minus,16)}</button><span class="xs mu">Tekrar: <b style="color:var(--tx)">${sc[1]}</b>${ad?` (${ad>0?'+':''}${ad})`:''}</span><button class="x" data-a="home.adj" data-k="${k}" data-i="${i}" data-d="1">${ico(I.plus,16)}</button></div><div style="display:flex;gap:6px">${Array.from({length:sc[0]},(_,j)=>`<button class="pill ${d.includes(j)?'on':''}" style="flex:1;justify-content:center" data-a="home.tog" data-k="${k}" data-i="${i}" data-j="${j}">${d.includes(j)?'✓':j+1}</button>`).join('')}</div></div>`});
  return h};
export function homeView(){
  let h=`<div class="top"><h1>Ev</h1></div>`;
  const lv=S().hml||'o',T=HM[ht],t=td(),dn=(S().home[t]||{});
  h+=`<div class="card"><h2>${ico(I.home,18)} Evde Fitness</h2><div class="mu sm" style="margin:-6px 0 12px">Salona gidemediğin günler için ekipmansız hareketler.</div><div class="pills">${HML.map(l=>`<button class="pill ${lv===l[0]?'on':''}" data-a="home.lvl" data-v="${l[0]}">${l[1]}</button>`).join('')}</div><div class="scroll" style="margin-top:10px">${Object.keys(HM).map(k=>`<button class="pill ${ht===k?'on':''}" data-a="home.tab" data-v="${k}">${HM[k][0]}</button>`).join('')}</div>`;
  h+=autoTip(ht)+`<button class="btn" style="margin:4px 0 8px" data-a="home.go" data-k="${ht}">${ico(I.play,18)} Antrenmanı başlat</button>`+rowsOf(ht);
  h+=`</div>`;
  return h}

function pickHtml(){const gs=pk.g||null;return `<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><h2 style="margin:0">${pk.mode==='swap'?'Hareketi değiştir':'Hareket ekle'}</h2><button class="x" data-a="prog.pkx">${ico(I.x,18)}</button></div>${Object.keys(GG).filter(g=>LIB.some(l=>l[0]===g)).map(g=>`<div class="kick" style="margin:14px 0 4px;color:var(--mu)">${GG[g][0]}</div>${libFor(g).map(l=>`<div class="row" data-a="prog.sel" data-n="${esc(l[1])}"><div class="g"><div class="b">${esc(l[1])}</div><div class="xs mu">${esc(l[2]||'Vücut ağırlığı')}</div></div></div>`).join('')}`).join('')}`}
const wnum=t=>{const m=String(t||'').match(/(\d+(?:[.,]\d+)?)\s*(?:-\s*\d+(?:[.,]\d+)?)?\s*kg/);return m?(v=>v>0?Math.max(2.5,Math.round(v/2.5)*2.5):0)(parseFloat(m[1].replace(',','.'))):0};
let ed=null;
const tplCard=di=>{const T=S().tpl,d=S().plan&&S().plan[di];return `<div class="card"><h2>📋 Şablonlarım</h2>${T.map((t,i)=>`<div class="row"><div class="g"><div class="b">${esc(t.name)}</div><div class="xs mu">${t.ex.length} hareket</div></div><button class="btn s g" data-a="prog.tld" data-i="${i}">${DS[di]}'ye yükle</button><button class="x" data-a="prog.tdl" data-i="${i}">${ico(I.x,15)}</button></div>`).join('')||'<div class="xs mu" style="margin-bottom:4px">Beğendiğin bir antrenman gününü şablon olarak kaydet, istediğin güne tek dokunuşla yükle.</div>'}${d&&d.ex.length?`<button class="btn g s" style="margin-top:12px" data-a="prog.tsv">${DS[di]} gününü şablon olarak kaydet</button>`:''}</div>`};
const edDraw=()=>ov(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><button class="x" data-a="prog.pkx">${ico(I.x,18)}</button><span class="b" style="flex:1;text-align:center;padding:0 8px">${esc(ed.n)}</span><span style="width:36px"></span></div><label class="l">Set sayısı</label><div class="step"><button data-a="prog.eds" data-d="-1">${ico(I.minus)}</button><div class="v"><b>${ed.s}</b><span>set</span></div><button data-a="prog.eds" data-d="1">${ico(I.plus)}</button></div><label class="l">Tekrar</label><div class="pills">${['5','6-8','8-10','10-12','12','15','20'].map(r=>`<button class="pill ${ed.r===r?'on':''}" data-a="prog.edr" data-v="${r}">${r}</button>`).join('')}</div><label class="l">Başlangıç ağırlığı</label><div class="step"><button data-a="prog.edw" data-d="-2.5">${ico(I.minus)}</button><div class="v"><b>${ed.w}</b><span>kg</span></div><button data-a="prog.edw" data-d="2.5">${ico(I.plus)}</button></div><button class="btn" style="margin-top:20px" data-a="prog.edok">Kaydet</button>`);
export const actions={
 tsv(){const di=pd==null?((new Date().getDay()+6)%7):pd,d=S().plan[di];ov(`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><button class="x" data-a="prog.pkx">${ico(I.x,18)}</button><span class="b">Şablon adı</span><span style="width:36px"></span></div><input class="in" id="tn" value="${esc(d.t)}"><button class="btn" style="margin-top:16px" data-a="prog.tss" data-i="${di}">Kaydet</button>`)},
 tss(d){const n=document.getElementById('tn').value.trim()||'Şablon',dd=S().plan[+d.i];S().tpl.push({id:'t'+Date.now(),name:n,ex:dd.ex.map(x=>Object.assign({},x))});save();ov(null);toast('Şablon kaydedildi');B.render()},
 tld(d){const di=pd==null?((new Date().getDay()+6)%7):pd,t=S().tpl[+d.i],p=S().plan||(S().plan=Array(7).fill(null));if(p[di]&&p[di].ex.length&&!confirm(DAYS[di]+' gününün programı değişsin mi?'))return;p[di]={t:t.name,ex:t.ex.map(x=>Object.assign({},x))};save();toast('Yüklendi');B.render()},
 tdl(d){if(!confirm('Şablon silinsin mi?'))return;S().tpl.splice(+d.i,1);save();B.render()},
 ed(d){const p=S().plan,di=pd==null?((new Date().getDay()+6)%7):pd,e=p[di].ex[+d.i];ed={i:+d.i,di,n:e.n,s:e.s,r:String(e.r),w:e.w||0};edDraw()},
 eds(d){ed.s=Math.max(1,Math.min(10,ed.s+ +d.d));edDraw()},edr(d){ed.r=d.v;edDraw()},edw(d){ed.w=Math.max(0,Math.round((ed.w+ +d.d)*10)/10);edDraw()},
 edok(){const e=S().plan[ed.di].ex[ed.i];e.s=ed.s;e.r=ed.r;e.w=ed.w;save();ed=null;ov(null);toast('Güncellendi');B.render()},
 day(d){pd=+d.i;B.render()},wz(){wzOpen=!wzOpen;B.render()},goal(d){wz.goal=d.v;B.render()},focus(d){wz.focus=d.v;B.render()},
 dtog(d){const i=+d.i;wz.days=wz.days.includes(i)?wz.days.filter(x=>x!==i):[...wz.days,i];B.render()},
 gen(){if(!wz.days.length)return toast('En az bir gün seç');S().plan=generate(wz.days,wz.goal,wz.focus);S().blk={s:wkStart(td())};save();wzOpen=false;pd=wz.days[0];toast('Programın hazır 💪');B.render()},
 rm(d){const p=S().plan,di=pd==null?((new Date().getDay()+6)%7):pd;p[di].ex.splice(+d.i,1);save();B.render();hdraw()},
 swap(d){pk={mode:'swap',i:+d.i};ov(pickHtml())},add(){pk={mode:'add'};ov(pickHtml())},pkx(){pk=null;ov(null)},
 sel(d){const p=S().plan,di=pd==null?((new Date().getDay()+6)%7):pd,l=LIB.find(x=>x[1]===d.n);p[di]=p[di]||{t:'Özel antrenman',ex:[]};const e={n:l[1],g:l[0],s:3,r:l[3]?'8-10':'12',w:wnum(l[2])};if(pk.mode==='swap'){const o=p[di].ex[pk.i];e.s=o.s;e.r=o.r;p[di].ex[pk.i]=e}else p[di].ex.push(e);save();pk=null;ov(null);B.render()}
};
function autoTip(k){const h=S().home,T=HM[k],lv=S().hml||'o',L=T[1].filter(e=>!e[4]||e[4].includes(lv)),tot=L.reduce((a,e)=>a+hmSc(e)[0],0),ds=Object.keys(h).filter(d=>d<td()&&Object.keys(h[d]).some(x=>x.startsWith(k+'-'))).sort().reverse().slice(0,2);
  if(ds.length<2||!tot)return'';const fr=ds.map(d=>T[1].reduce((a,e,i)=>a+((h[d][k+'-'+i]||[]).length),0)/tot),ix=HML.findIndex(x=>x[0]===lv);
  if(fr.every(f=>f>=.95)&&ix<HML.length-1)return `<div class="tip" style="margin:0 0 10px">💡 Son iki antrenmanı eksiksiz bitirdin. <b>${HML[ix+1][1]}</b> seviyeye geçmeye hazırsın.<button class="btn s" style="margin-top:8px" data-a="home.lvl" data-v="${HML[ix+1][0]}">${HML[ix+1][1]}'a geç</button></div>`;
  if(fr.every(f=>f<=.5)&&ix>0)return `<div class="tip" style="margin:0 0 10px">💡 Son iki antrenmanda yarısını bile tamamlayamadın. <b>${HML[ix-1][1]}</b> seviyeyle daha rahat devam edebilirsin.<button class="btn s g" style="margin-top:8px" data-a="home.lvl" data-v="${HML[ix-1][0]}">${HML[ix-1][1]}'a in</button></div>`;return''}
export const home={
 adj(d){const h=S().hadj=S().hadj||{},k=d.k+'-'+d.i;h[k]=Math.max(-10,Math.min(10,(h[k]||0)+ +d.d));save();B.render();hdraw()},
 go(d){hk=d.k||ht;hdraw()},stop(){hk=null;ov(null);B.render()},
 opn(d){const k=(d.k||ht)+'-'+d.i;hopen.has(k)?hopen.delete(k):hopen.add(k);B.render()},
 lvl(d){S().hml=d.v;save();B.render()},tab(d){ht=d.v;B.render()},
 tog(d){const t=td(),h=S().home;h[t]=h[t]||{};const k=(d.k||ht)+'-'+d.i,a=h[t][k]=h[t][k]||[],j=+d.j,x=a.indexOf(j);x>=0?a.splice(x,1):a.push(j);save();B.render();hdraw()}
};

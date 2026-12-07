import {S,save,replace,defaults,flush,P,setPhotos,snapList} from './store.js';
import {B,toast,ov} from './bus.js';
import {importCsv} from './imp.js';
import {td,esc,ico,I,fmt,dlabel} from './util.js';
const VER='v2.39 · 7 Ara 2026';
export function view(){
  const s=S(),p=s.prof,g=s.goals,d=s.lbk?Math.floor((Date.now()-s.lbk)/864e5):null,old=!!localStorage.getItem('kf2');
  let h=`<div class="top"><h1>Ben</h1></div>
  <div class="card"><h2>Profil</h2><label class="l" style="margin-top:0">Adın</label><input class="in" data-i="me.name" value="${esc(p.name)}" placeholder="Adın">
  <label class="l">Hedefin</label><div class="pills">${[['kas','Kas yap'],['yag','Yağ yak'],['form','Formda kal']].map(x=>`<button class="pill ${p.goal===x[0]?'on':''}" data-a="me.goal" data-v="${x[0]}">${x[1]}</button>`).join('')}</div></div>
  <div class="card"><h2>Ses ve koç</h2><div class="pills"><button class="pill ${s.snd!==0?'on':''}" data-a="x.snd">${s.snd!==0?'🔔 Dinlenme sesi açık':'🔕 Dinlenme sesi kapalı'}</button><button class="pill ${s.vc!==0?'on':''}" data-a="x.vc">${s.vc!==0?'🗣️ Sesli koç açık':'🤐 Sesli koç kapalı'}</button></div></div>
  <div class="card"><h2>Görünüm</h2><div class="pills">${[['d','Koyu'],['l','Açık'],['a','Otomatik']].map(x=>`<button class="pill ${(s.th||'d')===x[0]?'on':''}" data-a="me.th" data-v="${x[0]}">${x[1]}</button>`).join('')}</div></div>
  <div class="card"><h2>Günlük hedefler</h2>${[['wg','Haftalık antrenman günü',1,7,1],['water','Su (bardak)',4,16,1],['rest','Set arası dinlenme (sn)',30,300,15],['bar','Bar ağırlığı (kg)',5,30,2.5]].map(r=>`<div class="row"><div class="g">${r[1]}</div><div style="display:flex;align-items:center;gap:10px"><button class="x" data-a="me.goalv" data-k="${r[0]}" data-d="-${r[4]}" data-mn="${r[2]}" data-mx="${r[3]}">${ico(I.minus,16)}</button><b style="min-width:44px;text-align:center">${g[r[0]]}</b><button class="x" data-a="me.goalv" data-k="${r[0]}" data-d="${r[4]}" data-mn="${r[2]}" data-mx="${r[3]}">${ico(I.plus,16)}</button></div></div>`).join('')}</div>
  <div class="card"><h2>${ico(I.dl,18)} Veri ve yedek</h2><div class="sm mu" style="margin:-4px 0 12px">Son yedek: ${d===null?'hiç alınmadı':d===0?'bugün':d+' gün önce'}. Veriler bu cihazda saklanır, yedek almayı unutma.</div>
  <button class="btn" data-a="me.export">Yedeği kaydet / paylaş</button>
  <label class="btn g" style="margin-top:10px;cursor:pointer">Yedekten geri yükle<input type="file" accept=".json,application/json" data-i="me.import" style="display:none"></label>
  <label class="btn g" style="margin-top:10px;cursor:pointer">Hevy / Strong aktar (.csv)<input type="file" accept=".csv,text/csv,text/plain" data-i="me.csv" style="display:none"></label>
  ${old?`<button class="btn o" style="margin-top:10px" data-a="me.old">Eski uygulamadan verileri aktar</button>`:''}
  </div>
  <div class="card"><h2>🔁 Cihaza aktar (kod)</h2><div class="sm mu" style="margin:-4px 0 12px">Yeni telefona geçerken kodu kopyala, diğer cihazda yapıştır. Fotoğraflar dahil değildir, onları yedek dosyasıyla taşı.</div><button class="btn g" data-a="x.code">Aktarma kodu oluştur</button><textarea id="tcode" class="in" rows="3" readonly style="display:none;margin-top:10px;font-size:11px"></textarea><button class="btn o s" style="margin-top:8px" data-a="x.cshare">Paylaş</button><label class="l">Başka cihazdan gelen kodu yapıştır</label><textarea id="tin" class="in" rows="3" placeholder="BBF1:…" style="font-size:11px"></textarea><button class="btn" style="margin-top:10px" data-a="x.cimp">İçe aktar</button></div>
  <div class="card"><h2>🖼️ Hareket görselleri</h2><div class="sm mu" style="margin:-4px 0 10px">Hangi hareketlerde fotoğraf olduğunu kontrol et.</div><button class="btn g" data-a="x.exm">Eksikleri bul</button><div id="exm" class="xs mu" style="margin-top:10px"></div></div>
  <div class="card"><h2>🛟 Otomatik yedekler</h2><div class="sm mu" style="margin:-4px 0 8px">Son 7 günün anlık görüntüsü bu cihazda saklanır. Yanlışlıkla bir şey silersen buradan dön.</div><div id="snl" class="xs mu">Yükleniyor…</div></div>
  <div class="card"><div class="row" style="border:0;padding:0"><div class="g">Eski uygulama</div><a href="../">Aç ›</a></div><div class="row"><div class="g">Sürüm</div><span class="mu">${VER}</span></div><button class="btn bad" style="margin-top:12px" data-a="me.reset">Tüm verileri sil</button></div>`;
  snapList().then(l=>{const el=document.getElementById('snl');if(el)el.innerHTML=l.length?l.slice().reverse().map(d=>`<div class="row"><div class="g b" style="color:var(--tx)">${dlabel(d)}</div><button class="btn s g" data-a="x.snap" data-d="${d}">Geri yükle</button></div>`).join(''):'Henüz yedek yok. Uygulamayı kullandıkça oluşur.'});
  return h}
let rst=false;
export function applyTheme(){const t=S().th||'d',l=t==='l'||(t==='a'&&matchMedia('(prefers-color-scheme: light)').matches);document.documentElement.dataset.th=l?'l':'d';const m=document.querySelector('meta[name=theme-color]');if(m)m.content=l?'#f2f2f6':'#07080b'}
export const actions={
 th(d){S().th=d.v;save();applyTheme();B.render()},
 goal(d){S().prof.goal=d.v;save();B.render()},
 goalv(d){const g=S().goals,k=d.k;g[k]=Math.min(+d.mx,Math.max(+d.mn,Math.round((g[k]+ +d.d)*100)/100));save();B.render()},
 async export(){S().lbk=Date.now();save();flush();const j=JSON.stringify({app:'BBF3',t:Date.now(),s:S(),ph:P()}),fn='bigbos-yedek-'+td()+'.json';try{const f=new File([j],fn,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'BigBos Fitness yedek'});B.render();return}}catch(e){if(e&&e.name==='AbortError')return}const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([j],{type:'application/json'}));a.download=fn;document.body.appendChild(a);a.click();a.remove();B.render()},
 old(){try{const o=JSON.parse(localStorage.getItem('kf2')),r=importOld(o);if(!confirm('Eski uygulamadan '+r.sets+' set, '+(r.plan?'program, ':'')+r.body+' kilo kaydı aktarılacak. Mevcut v2 verilerinle birleştirilsin mi?'))return;mergeOld(r);toast('Aktarıldı ✓');B.render()}catch(e){toast('Aktarılamadı')}},
 reset(){if(!rst){rst=true;toast('Emin misin? Tekrar dokun');setTimeout(()=>rst=false,3000);return}replace(defaults());setPhotos([]);rst=false;toast('Sıfırlandı');B.render()}
};
export const inputs={
 csv(el){const f=el.files&&el.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const x=importCsv(String(r.result));if(!x.sets)throw 0;if(!confirm(x.days+' antrenman, '+x.sets+' set aktarılacak. Mevcut verilerinle birleştirilsin mi?'))return;mergeOld(x);toast('Aktarıldı ✓ '+x.sets+' set');B.render()}catch(e){toast('Dosya okunamadı (Hevy veya Strong CSV olmalı)')}};r.readAsText(f);el.value=''},
 name(el){S().prof.name=el.value;save()},
 import(el){const f=el.files&&el.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{const o=JSON.parse(r.result);if(o.app!=='BBF3'||!o.s)throw 0;if(!confirm('Mevcut verilerin yedektekiyle değiştirilecek. Devam edilsin mi?'))return;replace(o.s);if(Array.isArray(o.ph))setPhotos(o.ph);toast('Yedek yüklendi');B.render()}catch(e){toast('Geçersiz yedek dosyası')}};r.readAsText(f);el.value=''}
};
// Eski uygulamanın kayıtlarını v2 biçimine çevir
export function importOld(o){
  const log=(o.h||[]).filter(x=>x&&x.date&&x.n&&x.w!=null).map(x=>({d:x.date,n:x.n,i:x.i||0,w:+x.w||0,r:+x.r||0}));
  let plan=null;const pr=o.prog||o.P;
  if(Array.isArray(pr)&&pr.length){plan=Array(7).fill(null);pr.slice(0,7).forEach((d,i)=>{if(d&&Array.isArray(d.ex)&&d.ex.length)plan[i]={t:d.t||d.n||'Antrenman',ex:d.ex.map(e=>({n:e[0],s:+e[1]||3,r:String(e[2]||'10'),w:parseFloat(e[4])||0}))}});if(!plan.some(Boolean))plan=null}
  const body=[];(o.bw||o.body||[]).forEach(x=>{const kg=parseFloat(x.kg||x.w||x.v),d=x.d||x.date;if(d&&kg>20)body.push({d,kg})});
  return{log,plan,body,sets:log.length}}
export function mergeOld(r){const s=S(),k=new Set(s.log.map(x=>x.d+'|'+x.n+'|'+x.i+'|'+x.w+'|'+x.r));r.log.forEach(x=>{const key=x.d+'|'+x.n+'|'+x.i+'|'+x.w+'|'+x.r;if(!k.has(key)){s.log.push(x);k.add(key)}});s.log.sort((a,b)=>a.d<b.d?-1:1);if(r.plan&&!s.plan)s.plan=r.plan;r.body.forEach(b=>{if(!s.body.some(x=>x.d===b.d))s.body.push(b)});s.body.sort((a,b)=>a.d<b.d?-1:1);save()}

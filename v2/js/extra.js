// Ses, video linki, aktarma kodu, yedek geri yükleme
import {S,save,replace,snapList,snapGet,flush} from './store.js';
import {B,toast} from './bus.js';
let ac=null;
export const unlock=()=>{try{if(!ac)ac=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){}};
export function beep(n=1){if(S().snd===0)return;try{unlock();if(!ac)return;for(let i=0;i<n;i++){const t=ac.currentTime+i*.22,o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=i===n-1&&n>1?1100:880;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.35,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.18);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.2)}}catch(e){}}
const b64=buf=>{let s='';const a=new Uint8Array(buf);for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode.apply(null,a.subarray(i,i+8192));return btoa(s)};
const unb64=t=>{const s=atob(t),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a};
export async function encode(){const j=JSON.stringify(S());try{if(window.CompressionStream){const st=new Blob([j]).stream().pipeThrough(new CompressionStream('gzip'));return 'BBF1:'+b64(await new Response(st).arrayBuffer())}}catch(e){}return 'BBF0:'+btoa(unescape(encodeURIComponent(j)))}
export async function decode(t){t=String(t||'').trim().replace(/\s+/g,'');if(t.startsWith('BBF1:')){const st=new Blob([unb64(t.slice(5))]).stream().pipeThrough(new DecompressionStream('gzip'));return JSON.parse(await new Response(st).text())}if(t.startsWith('BBF0:'))return JSON.parse(decodeURIComponent(escape(atob(t.slice(5)))));throw new Error('kod')}
export function say(t,force){if(S().vc===0&&!force)return;try{const s=window.speechSynthesis;if(!s)return;s.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='tr-TR';const v=s.getVoices().find(x=>(x.lang||'').toLowerCase().startsWith('tr'));if(v)u.voice=v;u.rate=1.02;s.speak(u)}catch(e){}}
import {missing} from './exdb.js';
import {LIB,HM} from './data.js';
export const actions={
 async exm(){const el=document.getElementById('exm');if(!el)return;el.textContent='Kontrol ediliyor…';const names=[...new Set(LIB.map(x=>x[1]).concat(Object.values(HM).flatMap(t=>t[1].map(e=>e[0]))))],r=await missing(names);if(!r){el.textContent='Liste indirilemedi. İnternete bağlanıp tekrar dene.';return}el.innerHTML='<b style="color:var(--tx)">'+(names.length-r.length)+' / '+names.length+' hareketin görseli var.</b>'+(r.length?'<div style="margin-top:6px">Görseli olmayanlar (3D figür gösterilir):<br>'+r.map(n=>n.replace(/</g,'&lt;')).join(', ')+'</div>':'')},
 vc(){S().vc=S().vc===0?1:0;save();if(S().vc)say('Sesli koç açık. Hadi başlayalım.');B.render()},
 vl(d){const n=d.n,cur=(S().vl||{})[n]||'',v=prompt(n+' için YouTube linki yapıştır (boş bırakırsan sıfırlanır):',cur);if(v===null)return;S().vl=S().vl||{};const t=v.trim();if(!t)delete S().vl[n];else if(/^https?:\/\//.test(t))S().vl[n]=t;else return toast('Geçerli bir link gir');save();toast(t?'Video linki kaydedildi':'Sıfırlandı');B.render()},
 async code(){const el=document.getElementById('tcode');if(!el)return;toast('Hazırlanıyor…');const c=await encode();el.value=c;el.style.display='block';el.select();try{await navigator.clipboard.writeText(c);toast('Kod kopyalandı ✓')}catch(e){toast('Kodu seçip kopyala')}},
 async cshare(){const el=document.getElementById('tcode');if(!el||!el.value)return actions.code();try{await navigator.share({text:el.value})}catch(e){}},
 async cimp(){const el=document.getElementById('tin');const v=el&&el.value;if(!v)return toast('Önce kodu yapıştır');try{const o=await decode(v);if(!o||!Array.isArray(o.log))throw 0;if(!confirm('Mevcut verilerin bu koddakiyle değiştirilecek. Devam edilsin mi?'))return;replace(o);toast('Aktarıldı ✓');B.render()}catch(e){toast('Kod geçersiz')}},
 async snap(d){const o=await snapGet(d.d);if(!o)return toast('Yedek bulunamadı');if(!confirm(d.d+' tarihli otomatik yedek yüklensin mi? Mevcut veriler değişir.'))return;replace(o);toast('Yedek yüklendi');B.render()},
 snd(){S().snd=S().snd===0?1:0;save();if(S().snd)beep(1);B.render()}
};
export async function snapCard(){const l=(await snapList()).slice().reverse();return l}

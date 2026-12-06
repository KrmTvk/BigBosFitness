// Hareket figürleri: iskelet (açılarla) çizilen, başlangıç ve bitiş pozu arasında geçiş yapan SVG
const D=a=>[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)];
const ad=(p,a,l)=>{const d=D(a);return[p[0]+d[0]*l,p[1]+d[1]*l]};
const S={h:[100,72],t:-90,th:90,sh:90},L={h:[90,76],t:-30,th:105,sh:80},BN={h:[60,112],t:0,th:-20,sh:70};
const T={
 curl:[{...S,ua:80,fa:84},{...S,ua:90,fa:-45}],
 ohp:[{...S,ua:60,fa:-90},{...S,ua:-90,fa:-90}],
 raise:[{...S,ua:80,fa:84},{...S,ua:5,fa:5}],
 tri:[{...S,ua:-90,fa:150},{...S,ua:-90,fa:-90}],
 kick:[{...L,ua:170,fa:90},{...L,ua:170,fa:175}],
 row:[{...L,ua:80,fa:84},{...L,ua:165,fa:95}],
 squat:[{...S,ua:60,fa:-80},{h:[78,108],t:-62,th:-8,sh:100,ua:60,fa:-80}],
 lunge:[{...S,th:95,th2:85,sh2:90,ua:80,fa:84},{h:[95,102],t:-90,th:0,sh:90,th2:120,sh2:172,ua:80,fa:84}],
 hinge:[{...S,ua:80,fa:84},{h:[78,72],t:-18,th:92,sh:88,ua:80,fa:84}],
 bench:[{...BN,ua:80,fa:-90,bench:1},{...BN,ua:-90,fa:-90,bench:1}],
 fly:[{...BN,ua:-90,fa:-90,bench:1},{...BN,ua:40,fa:40,bench:1}],
 pull:[{...BN,ua:-90,fa:-90,bench:1},{...BN,ua:-5,fa:-5,bench:1}],
 push:[{h:[72.5,107],t:-29,th:151,sh:151,ua:90,fa:90,nodb:1},{h:[77,117.5],t:-18,th:162,sh:162,ua:125,fa:25,nodb:1}],
 plank:[{h:[77,117.5],t:-12,th:168,sh:168,ua:90,fa:0,nodb:1},{h:[77,115],t:-12,th:168,sh:168,ua:90,fa:0,nodb:1}],
 crunch:[{h:[70,116],t:0,th:-55,sh:75,ua:-60,fa:-165,nodb:1},{h:[70,116],t:-35,th:-55,sh:75,ua:-30,fa:-150,nodb:1}],
 bridge:[{h:[110,118],t:180,th:-55,sh:80,nodb:1,noarm:1},{h:[110,90],t:138,th:35,sh:90,nodb:1,noarm:1}],
 calf:[{...S,ua:80,fa:84},{...S,h:[100,66],ua:80,fa:84,ft:-40}],
 shrug:[{...S,ua:80,fa:84},{...S,sd:-7,ua:80,fa:84}],
 chop:[{...S,ua:-135,fa:-135},{...S,t:-75,ua:45,fa:45}],
 carry:[{...S,th:100,th2:80,sh2:90,ua:80,fa:84},{...S,th:80,th2:100,sh2:90,ua:80,fa:84}]};
export const TEMPLATES=Object.keys(T);
export function tplOf(n,g){
  const r=x=>x.test(n);
  if(r(/Şınav|Dips/))return 'push';
  if(r(/Plank|Dead Bug|Bird Dog|Superman/))return 'plank';
  if(r(/Crunch|Reverse Crunch|Clamshell|Yatış|Bacak Kaldırma/))return 'crunch';
  if(r(/Bridge|Thrust|Donkey/))return 'bridge';
  if(r(/Woodchop|Twist|Büküş/))return 'chop';
  if(r(/Valiz|Çiftçi|Yürüyüş/)&&!r(/Topuk/))return 'carry';
  if(r(/Shrug|Upright/))return 'shrug';
  if(r(/Calf|Ayak Ucu|Baldır/))return 'calf';
  if(r(/Pullover/))return 'pull';
  if(r(/Fly|Squeeze Fly/)&&g==='goğ')return 'fly';
  if(g==='goğ')return 'bench';
  if(g==='omz'){if(r(/Press|Arnold/))return 'ohp';return 'raise'}
  if(g==='krk')return 'raise';
  if(g==='bic'||g==='önk')return 'curl';
  if(g==='tri')return r(/Kickback/)?'kick':'tri';
  if(g==='sır')return r(/Deadlift/)?'hinge':'row';
  if(r(/Deadlift|Romanian/))return 'hinge';
  if(r(/Lunge|Split|Step/))return 'lunge';
  if(g==='bac'||g==='kal'||g==='icb')return 'squat';
  return null}
function frame(P){
  const hip=P.h,s0=ad(hip,P.t,42),sho=[s0[0],s0[1]+(P.sd||0)],el=ad(sho,P.ua||90,26),ha=ad(el,P.fa||90,24),kn=ad(hip,P.th,30),fo=ad(kn,P.sh,30),to=ad(fo,P.ft||0,9),hd=ad(sho,P.t,15);
  let o='';
  if(P.bench)o+=`<rect x="34" y="118" width="120" height="8" rx="3" fill="var(--s3)"/>`;
  if(P.th2!=null){const k2=ad(hip,P.th2,30),f2=ad(k2,P.sh2,30);o+=`<path d="M${hip}L${k2}L${f2}L${ad(f2,0,9)}" opacity=".4"/>`}
  o+=`<path d="M${hip}L${kn}L${fo}L${to}"/><path d="M${hip}L${sho}"/>`;
  if(!P.noarm){o+=`<path d="M${sho}L${el}L${ha}"/>`;
   if(!P.nodb){const a=(P.fa||90)+90;o+=`<g transform="translate(${ha[0].toFixed(1)} ${ha[1].toFixed(1)}) rotate(${a})" fill="var(--ac)" stroke="none"><rect x="-8" y="-2" width="16" height="4" rx="2"/><rect x="-10" y="-6" width="4" height="12" rx="2"/><rect x="6" y="-6" width="4" height="12" rx="2"/></g>`}}
  o+=`<circle cx="${hd[0].toFixed(1)}" cy="${hd[1].toFixed(1)}" r="8" fill="var(--bg)"/>`;
  return o}
export function figure(n,g,h=128){
  const k=tplOf(n,g);if(!k)return '';const [A,B]=T[k];
  const st='fill="none" stroke="var(--tx)" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"';
  return `<svg viewBox="8 -4 164 146" height="${h}" style="flex-shrink:0;background:var(--s2);border-radius:16px;overflow:hidden"><line x1="0" y1="138" x2="200" y2="138" stroke="var(--s3)" stroke-width="3"/><g ${st} class="fa">${frame(A)}</g><g ${st} class="fb">${frame(B)}</g></svg>`}

// Hareket figürleri: iskelet (açılarla) çizilen, başlangıç ve bitiş pozu arasında geçiş yapan SVG
const D=a=>[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)];
const ad=(p,a,l)=>{const d=D(a);return[p[0]+d[0]*l,p[1]+d[1]*l]};
const S={h:[100,72],t:-90,th:90,sh:90},L={h:[90,76],t:-30,th:105,sh:80,fc:25},BN={h:[60,112],t:0,th:-20,sh:70,fc:-90};
const T={
 curl:[{...S,ua:80,fa:84},{...S,ua:90,fa:-45}],
 ohp:[{...S,ua:60,fa:-90},{...S,ua:-90,fa:-90}],
 raise:[{...S,ua:80,fa:84},{...S,ua:5,fa:5}],
 tri:[{...S,ua:-90,fa:150},{...S,ua:-90,fa:-90}],
 kick:[{...L,ua:170,fa:90},{...L,ua:170,fa:175}],
 row:[{...L,ua:80,fa:84},{...L,ua:165,fa:95}],
 squat:[{...S,ua:60,fa:-80},{h:[78,108],t:-62,th:-8,sh:100,ua:60,fa:-80}],
 lunge:[{...S,th:95,th2:85,sh2:90,ua:80,fa:84},{h:[95,102],t:-90,th:0,sh:90,th2:120,sh2:172,ua:80,fa:84}],
 hinge:[{...S,ua:80,fa:84},{fc:15,h:[78,72],t:-18,th:92,sh:88,ua:80,fa:84}],
 bench:[{...BN,ua:80,fa:-90,bench:1},{...BN,ua:-90,fa:-90,bench:1}],
 fly:[{...BN,ua:-90,fa:-90,bench:1},{...BN,ua:40,fa:40,bench:1}],
 pull:[{...BN,ua:-90,fa:-90,bench:1},{...BN,ua:-5,fa:-5,bench:1}],
 push:[{h:[72.5,107],t:-29,th:151,sh:151,ua:90,fa:90,nodb:1,fc:30},{h:[77,117.5],t:-18,th:162,sh:162,ua:125,fa:25,nodb:1,fc:30}],
 plank:[{h:[77,117.5],t:-12,th:168,sh:168,ua:90,fa:0,nodb:1,fc:30},{h:[77,115],t:-12,th:168,sh:168,ua:90,fa:0,nodb:1,fc:30}],
 crunch:[{fc:-90,h:[70,116],t:0,th:-55,sh:75,ua:-60,fa:-165,nodb:1},{fc:-90,h:[70,116],t:-35,th:-55,sh:75,ua:-30,fa:-150,nodb:1}],
 bridge:[{fc:-90,h:[110,118],t:180,th:-55,sh:80,nodb:1,noarm:1},{fc:-90,h:[110,90],t:138,th:35,sh:90,nodb:1,noarm:1}],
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

const AN=['t','ua','fa','th','sh','th2','sh2','ft','fc'],LN=['x','y','sd'];
const norm=P=>({x:P.h[0],y:P.h[1],t:P.t,ua:P.ua??80,fa:P.fa??84,th:P.th,sh:P.sh,th2:P.th2,sh2:P.sh2,sd:P.sd||0,ft:P.ft||0,fc:P.fc||0,bench:P.bench,nodb:P.nodb,noarm:P.noarm});
const dif=(a,b)=>((b-a+540)%360)-180;
function mix(A,B,p){const o={bench:A.bench,nodb:A.nodb,noarm:A.noarm};LN.forEach(k=>o[k]=A[k]+(B[k]-A[k])*p);AN.forEach(k=>{const a=A[k]??B[k],b=B[k]??A[k];o[k]=a==null?undefined:a+dif(a,b)*p});return o}
const f1=n=>(+n).toFixed(1),pt=p=>f1(p[0])+' '+f1(p[1]),lp=(a,b,u)=>[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];
function seg(p,q,r0,r1,fill,op){const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;
  return `<path fill="${fill}"${op?` opacity="${op}"`:''} d="M${pt([p[0]+nx*r0,p[1]+ny*r0])}L${pt([q[0]+nx*r1,q[1]+ny*r1])}A${f1(r1)} ${f1(r1)} 0 0 0 ${pt([q[0]-nx*r1,q[1]-ny*r1])}L${pt([p[0]-nx*r0,p[1]-ny*r0])}A${f1(r0)} ${f1(r0)} 0 0 0 ${pt([p[0]+nx*r0,p[1]+ny*r0])}Z"/>`}
const SK='#e9bd98',SKD='#b7835f',SHT='#3a3a44',SHD='#2a2a32',SHO='#2b2b33',LM='#c6ff3a',HAIR='#2a1f1a';
const HLM={bic:['ua'],tri:['ua'],omz:['ua','sho'],önk:['fa'],goğ:['chest'],sır:['back'],krk:['back'],trp:['back','sho'],bel:['back'],kar:['abs'],yan:['abs'],bac:['th'],icb:['th'],kal:['hip'],kly:['hip'],bal:['sh'],kvl:['sh']};
function draw(P,hl){
  const H=new Set(hl?hl.split(','):[]),hip=[P.x,P.y],s0=ad(hip,P.t,42),sho=[s0[0],s0[1]+P.sd],el=ad(sho,P.ua,26),ha=ad(el,P.fa,24),kn=ad(hip,P.th,30),fo=ad(kn,P.sh,30),to=ad(fo,P.ft,9),hd=ad(sho,P.t,17),nk=ad(sho,P.t,8);
  const th2=P.th2??P.th+9,sh2=P.sh2??P.sh-9,k2=ad(hip,th2,30),f2=ad(k2,sh2,30),t2=ad(f2,P.ft,9),el2=ad(sho,P.ua+14,26),ha2=ad(el2,P.fa+16,24);
  let o=`<ellipse cx="${f1(Math.min(fo[0],f2[0],hip[0])+ (Math.max(fo[0],f2[0],sho[0])-Math.min(fo[0],f2[0],hip[0]))/2)}" cy="139" rx="${f1(Math.max(26,Math.abs(sho[0]-fo[0])/2+16))}" ry="4" fill="#000" opacity=".4"/>`;
  if(P.bench)o+=`<rect x="34" y="119" width="124" height="9" rx="4" fill="#3b3b45"/><rect x="34" y="119" width="124" height="3" rx="2" fill="#5a5a66"/><rect x="50" y="127" width="5" height="11" fill="#2b2b33"/><rect x="138" y="127" width="5" height="11" fill="#2b2b33"/>`;
  // uzak bacak ve kol
  o+=seg(hip,k2,8,6,SKD)+seg(k2,f2,6,4.2,SKD)+seg(f2,t2,3.6,3.2,'#b9b9c2');
  if(!P.noarm)o+=seg(sho,el2,5,4.2,SKD)+seg(el2,ha2,4.2,3.3,SKD);
  // gövde
  o+=seg(hip,sho,10,11.5,SHT);
  if(H.has('chest'))o+=seg(lp(hip,sho,.58),lp(hip,sho,.95),9,10,LM,.85);
  if(H.has('back'))o+=seg(lp(hip,sho,.45),lp(hip,sho,.95),9,10.5,LM,.8);
  if(H.has('abs'))o+=seg(lp(hip,sho,.15),lp(hip,sho,.55),7,8,LM,.85);
  o+=seg(sho,nk,3.6,3.6,SK);
  // yakın bacak
  const sw=H.has('hip')?LM:SHO;
  o+=seg(hip,kn,8.5,6.6,H.has('th')?LM:SK)+seg(hip,lp(hip,kn,.5),9.6,8.4,sw)+seg(kn,fo,6.2,4.3,H.has('sh')?LM:SK)+seg(fo,to,3.8,3.2,'#f2f2f5');
  // kol
  if(!P.noarm){o+=seg(sho,el,5.4,4.5,H.has('ua')?LM:SK)+seg(el,ha,4.5,3.5,H.has('fa')?LM:SK)+`<circle cx="${f1(ha[0])}" cy="${f1(ha[1])}" r="3.8" fill="${SK}"/>`;
   if(H.has('sho'))o+=`<circle cx="${f1(sho[0])}" cy="${f1(sho[1])}" r="6.5" fill="${LM}" opacity=".9"/>`;
   if(!P.nodb){const a=P.fa+90;o+=`<g transform="translate(${f1(ha[0])} ${f1(ha[1])}) rotate(${f1(a)})"><rect x="-8" y="-2" width="16" height="4" rx="2" fill="#9a9aa6"/><rect x="-11" y="-7" width="5" height="14" rx="2.2" fill="#55555f"/><rect x="6" y="-7" width="5" height="14" rx="2.2" fill="#55555f"/><rect x="-11" y="-7" width="5" height="3" rx="1.5" fill="#77777f"/><rect x="6" y="-7" width="5" height="3" rx="1.5" fill="#77777f"/></g>`}}
  // baş: saç + yüz
  const fd=D(P.fc);o+=`<circle cx="${f1(hd[0])}" cy="${f1(hd[1])}" r="9.4" fill="${HAIR}"/><circle cx="${f1(hd[0]+fd[0]*2.6)}" cy="${f1(hd[1]+fd[1]*2.6)}" r="7.6" fill="${SK}"/>`;
  return o}
export function figure(n,g,h=128){
  const k=tplOf(n,g);if(!k)return '';const [A,B]=T[k],hl=(HLM[g]||[]).join(',');
  return `<svg data-fg="${k}" data-hl="${hl}" viewBox="8 -26 164 168" height="${h}" style="flex-shrink:0;background:linear-gradient(#202027,#17171c);border-radius:16px;overflow:hidden"><line x1="8" y1="138" x2="172" y2="138" stroke="#2c2c34" stroke-width="2"/><g class="fgb">${draw(norm(A),hl)}</g></svg>`}
const TN={};for(const k in T)TN[k]=[norm(T[k][0]),norm(T[k][1])];
const T0=performance.now(),ez=x=>x*x*(3-2*x);
setInterval(()=>{if(typeof document==='undefined'||document.hidden)return;const els=document.querySelectorAll('svg[data-fg]');if(!els.length)return;const ph=(((performance.now()-T0)/3400)%1)*2,u=ph<1?ph:2-ph,p=ez(Math.min(1,Math.max(0,(u-.12)/.76)));els.forEach(sv=>{const a=TN[sv.dataset.fg];if(!a)return;sv.querySelector('.fgb').innerHTML=draw(mix(a[0],a[1],p),sv.dataset.hl)})},40);

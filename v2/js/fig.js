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
export function seg(p,q,r0,r1,fill,op,g){const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l;
  return `<path${g?` data-g="${g}"`:''} fill="${fill}"${op?` opacity="${op}"`:''} d="M${pt([p[0]+nx*r0,p[1]+ny*r0])}L${pt([q[0]+nx*r1,q[1]+ny*r1])}A${f1(r1)} ${f1(r1)} 0 0 0 ${pt([q[0]-nx*r1,q[1]-ny*r1])}L${pt([p[0]-nx*r0,p[1]-ny*r0])}A${f1(r0)} ${f1(r0)} 0 0 0 ${pt([p[0]+nx*r0,p[1]+ny*r0])}Z"/>`}
const SK='#e9bd98',SKD='#b7835f',SHT='#3a3a44',SHD='#2a2a32',SHO='#2b2b33',LM='#c6ff3a',HAIR='#2a1f1a';
const HLM={bic:['ua'],tri:['ua'],omz:['ua','sho'],önk:['fa'],goğ:['chest'],sır:['back'],krk:['back'],trp:['back','sho'],bel:['back'],kar:['abs'],yan:['abs'],bac:['th'],icb:['th'],kal:['hip'],kly:['hip'],bal:['sh'],kvl:['sh']};
function draw(P,hl,yaw=0){
  const H=new Set(hl?hl.split(','):[]),th0=yaw*Math.PI/180,c=Math.cos(th0),sn=Math.sin(th0),CX=100;
  const V=(p,z)=>{const dx=p[0]-CX;return[CX+dx*c+z*sn,p[1],-dx*sn+z*c]};
  const hip=[P.x,P.y],s0=ad(hip,P.t,42),sho=[s0[0],s0[1]+P.sd],el=ad(sho,P.ua,26),ha=ad(el,P.fa,24),kn=ad(hip,P.th,30),fo=ad(kn,P.sh,30),to=ad(fo,P.ft,9),hd=ad(sho,P.t,17),nk=ad(sho,P.t,8);
  const th2=P.th2??P.th+9,sh2=P.sh2??P.sh-9,k2=ad(hip,th2,30),f2=ad(k2,sh2,30),t2=ad(f2,P.ft,9),el2=ad(sho,P.ua+14,26),ha2=ad(el2,P.fa+16,24);
  const it=[],cap=(a,b,r0,r1,fill,op,bias=0)=>it.push([(a[2]+b[2])/2+bias,seg(a,b,r0,r1,fill,op)]);
  const LZ=6,SZ=11,AZ=14;
  const hipC=V(hip,0),shC=V(sho,0),hipN=V(hip,LZ),hipF=V(hip,-LZ),knN=V(kn,LZ),foN=V(fo,LZ),toN=V(to,LZ),k2F=V(k2,-LZ),f2F=V(f2,-LZ),t2F=V(t2,-LZ);
  const shN=V(sho,SZ),shF=V(sho,-SZ),elN=V(el,AZ),haN=V(ha,AZ),el2F=V(el2,-AZ),ha2F=V(ha2,-AZ);
  const mnx=Math.min(fo[0],f2[0],hip[0]),mxx=Math.max(fo[0],f2[0],sho[0]);
  let o=`<ellipse cx="${f1(CX)}" cy="139" rx="${f1(Math.max(40,(mxx-mnx)/2+22))}" ry="6" fill="none" stroke="#2c2c34" stroke-width="1.5"/><ellipse cx="${f1((mnx+mxx)/2)}" cy="139" rx="${f1((mxx-mnx)/2+14)}" ry="4" fill="#000" opacity=".45"/>`;
  if(P.bench){const q=(x,y,z)=>V([x,y],z),pl=(a,fill)=>`<polygon points="${a.map(v=>f1(v[0])+','+f1(v[1])).join(' ')}" fill="${fill}"/>`;
   const t=[q(34,119,-9),q(158,119,-9),q(158,119,9),q(34,119,9)],f=[q(34,119,9),q(158,119,9),q(158,128,9),q(34,128,9)],g=[q(34,119,-9),q(158,119,-9),q(158,128,-9),q(34,128,-9)];
   const nearer=c>=0;o+=pl(nearer?g:f,'#34343d')+pl(t,'#4d4d58')+pl(nearer?f:g,'#3b3b45')+`<rect x="${f1(q(52,128,0)[0]-2)}" y="128" width="4" height="10" fill="#2b2b33"/><rect x="${f1(q(140,128,0)[0]-2)}" y="128" width="4" height="10" fill="#2b2b33"/>`}
  // uzak bacak ve kol
  cap(hipF,k2F,8,6,SKD);cap(k2F,f2F,6,4.2,SKD);cap(f2F,t2F,3.6,3.2,'#b9b9c2');
  if(!P.noarm){cap(shF,el2F,5,4.2,SKD);cap(el2F,ha2F,4.2,3.3,SKD)}
  // gövde (kesit: derinlik x genişlik)
  const tr0=Math.hypot(10*c,13*sn),tr1=Math.hypot(11.5*c,16*sn);
  cap(hipC,shC,tr0,tr1,SHT,0,0);
  const ov=(u0,u1,r0,r1,w0,w1)=>{const a=lp(hipC,shC,u0),b=lp(hipC,shC,u1);return it.push([(a[2]+b[2])/2+.2,seg(a,b,Math.hypot(r0*c,w0*sn),Math.hypot(r1*c,w1*sn),LM,.85)])};
  if(H.has('chest'))ov(.58,.95,9.5,10.5,12,14);if(H.has('back'))ov(.45,.95,9.5,10.5,12,14);if(H.has('abs'))ov(.15,.55,8,8.5,9,10);
  cap(shF,shN,5.5,5.5,SHT,0,.1);
  cap(shC,V(nk,0),3.6,3.6,SK,0,.3);
  // yakın bacak
  cap(hipN,knN,8.5,6.6,H.has('th')?LM:SK);cap(hipN,lp(hipN,knN,.5),9.6,8.4,H.has('hip')?LM:SHO,0,.05);cap(knN,foN,6.2,4.3,H.has('sh')?LM:SK);cap(foN,toN,3.8,3.2,'#f2f2f5');
  cap(hipF,hipN,7,7,H.has('hip')?LM:SHO,0,-.05);
  if(!P.noarm){cap(shN,elN,5.4,4.5,H.has('ua')?LM:SK,0,.2);cap(elN,haN,4.5,3.5,H.has('fa')?LM:SK,0,.2);it.push([haN[2]+.3,`<circle cx="${f1(haN[0])}" cy="${f1(haN[1])}" r="3.8" fill="${SK}"/>`]);
   if(H.has('sho'))it.push([shN[2]+.3,`<circle cx="${f1(shN[0])}" cy="${f1(shN[1])}" r="6.5" fill="${LM}" opacity=".9"/>`]);
   if(!P.nodb){const a=V(ha,AZ-9),b=V(ha,AZ+9),pa=[V(ha,AZ-9),V(ha,AZ-5)],pb=[V(ha,AZ+5),V(ha,AZ+9)];cap(a,b,1.9,1.9,'#9a9aa6',0,.5);cap(pa[0],pa[1],6.2,6.2,'#55555f',0,.5);cap(pb[0],pb[1],6.2,6.2,'#55555f',0,.5)}}
  // baş
  const hdC=V(hd,0),fd=D(P.fc),fz=-fd[0]*sn;
  it.push([.6,`<circle cx="${f1(hdC[0])}" cy="${f1(hdC[1])}" r="9.4" fill="${HAIR}"/>`+(fz>-.35?`<circle cx="${f1(hdC[0]+fd[0]*c*3)}" cy="${f1(hdC[1]+fd[1]*3)}" r="${f1(7.6-Math.abs(fz)*.8)}" fill="${SK}"/>`:'')]);
  it.sort((a,b)=>a[0]-b[0]);return o+it.map(x=>x[1]).join('')}
export function figure(n,g,h=128){
  const k=tplOf(n,g);if(!k)return '';const [A,B]=T[k],hl=(HLM[g]||[]).join(',');
  return `<svg data-fg="${k}" data-hl="${hl}" viewBox="8 -26 164 168" height="${h}" style="flex-shrink:0;background:linear-gradient(#202027,#17171c);border-radius:16px;overflow:hidden;touch-action:pan-y;cursor:grab"><line x1="8" y1="138" x2="172" y2="138" stroke="#2c2c34" stroke-width="2"/><g class="fgb">${draw(norm(A),hl,28)}</g><text x="168" y="134" text-anchor="end" font-size="7" fill="#6d6d78">↔ döndür</text></svg>`}
const TN={};for(const k in T)TN[k]=[norm(T[k][0]),norm(T[k][1])];
let UY=null,dr=null;
if(typeof document!=='undefined'){
 document.addEventListener('pointerdown',e=>{const sv=e.target.closest&&e.target.closest('svg[data-fg]');if(sv)dr={x:e.clientX,y:UY!=null?UY:+sv.dataset.yaw||28}});
 document.addEventListener('pointermove',e=>{if(dr)UY=dr.y+(e.clientX-dr.x)*.8});
 document.addEventListener('pointerup',()=>{dr=null});document.addEventListener('pointercancel',()=>{dr=null})}
const T0=performance.now(),ez=x=>x*x*(3-2*x);
setInterval(()=>{if(typeof document==='undefined'||document.hidden)return;const els=document.querySelectorAll('svg[data-fg]');if(!els.length)return;const now=performance.now(),ph=(((now-T0)/3400)%1)*2,u=ph<1?ph:2-ph,p=ez(Math.min(1,Math.max(0,(u-.12)/.76))),yaw=UY!=null?UY:28+24*Math.sin(now/1700);els.forEach(sv=>{const a=TN[sv.dataset.fg];if(!a)return;sv.dataset.yaw=yaw;sv.querySelector('.fgb').innerHTML=draw(mix(a[0],a[1],p),sv.dataset.hl,yaw)})},40);
export const _t={draw,TN};

// Veri deposu: IndexedDB (ana) + localStorage (yedek kopya)
const DB='bbf3',ST='kv';
let db=null,state=null,timer=null;
const idb=()=>new Promise((res,rej)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>r.result.createObjectStore(ST);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const idbGet=k=>new Promise(res=>{try{const t=db.transaction(ST).objectStore(ST).get(k);t.onsuccess=()=>res(t.result);t.onerror=()=>res(null)}catch(e){res(null)}});
const idbPut=(k,v)=>{try{db.transaction(ST,'readwrite').objectStore(ST).put(v,k)}catch(e){}};
export const defaults=()=>({v:3,prof:{name:'',wt:0,goal:'kas'},goals:{wg:4,kcal:2500,prot:140,water:8,rest:90,bar:20},plan:null,log:[],done:{},body:[],water:{},food:{},home:{},hml:'o',lbk:0,cardio:[],meas:[],bdg:{},wc:{},notes:{},dur:{},cf:[],th:'d',blk:null,well:{},tg:[],tpl:[],vids:[],cov:{},am:null,mt:[],vl:{},snd:1,first:Date.now()});
export async function load(){
  try{const op=idb().then(d=>(db=d)).catch(()=>null);await Promise.race([op,new Promise(res=>setTimeout(res,1500))]);if(db)state=await Promise.race([idbGet('state'),new Promise(res=>setTimeout(()=>res(null),1500))])}catch(e){}
  if(!state){try{state=JSON.parse(localStorage.getItem('bbf3')||'null')}catch(e){state=null}}
  state=norm(state||{});
  try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
  return state}
export const S=()=>state;
export function save(){clearTimeout(timer);timer=setTimeout(flush,120)}
export function flush(){if(!state)return;snap();if(db)idbPut('state',JSON.parse(JSON.stringify(state)));try{localStorage.setItem('bbf3',JSON.stringify(state))}catch(e){}}
function norm(o){const d=defaults(),r=Object.assign(d,o);r.goals=Object.assign(defaults().goals,o.goals||{});return r}
export function replace(o){state=norm(o);flush()}
const idbPutP=(k,v)=>new Promise((res,rej)=>{if(!db)return rej(new Error('nodb'));try{const t=db.transaction(ST,'readwrite');t.objectStore(ST).put(v,k);t.oncomplete=()=>res();t.onerror=()=>rej(t.error);t.onabort=()=>rej(t.error)}catch(e){rej(e)}});
export const vidPut=(id,b)=>idbPutP('vid:'+id,b);
export const vidGet=id=>db?idbGet('vid:'+id):Promise.resolve(null);
export const vidDel=id=>{try{db&&db.transaction(ST,'readwrite').objectStore(ST).delete('vid:'+id)}catch(e){}};
let PH=[];
export const P=()=>PH;
export async function loadPhotos(){try{if(db)PH=(await Promise.race([idbGet('photos'),new Promise(res=>setTimeout(()=>res(null),1500))]))||[]}catch(e){PH=[]}}
export function setPhotos(a){PH=a;if(db)idbPut('photos',PH.slice())}
addEventListener('pagehide',flush);document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});

let lastSnap=0;
function snap(){if(!db||!state||Date.now()-lastSnap<18e5)return;lastSnap=Date.now();const d=new Date().toLocaleDateString('en-CA');idbGet('snaps').then(l=>{l=Array.isArray(l)?l:[];if(!l.includes(d))l.push(d);l.sort();while(l.length>7){const o=l.shift();try{db.transaction(ST,'readwrite').objectStore(ST).delete('snap:'+o)}catch(e){}}idbPut('snaps',l);idbPut('snap:'+d,JSON.parse(JSON.stringify(state)))})}
export const snapList=()=>db?idbGet('snaps').then(l=>l||[]):Promise.resolve([]);
export const snapGet=d=>db?idbGet('snap:'+d):Promise.resolve(null);

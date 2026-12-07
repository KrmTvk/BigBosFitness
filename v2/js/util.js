import {S} from './store.js';
export const td=(d=new Date())=>d.toLocaleDateString('en-CA');
export const dIdx=(d=new Date())=>(d.getDay()+6)%7;
export const addD=(s,n)=>{const d=new Date(s+'T12:00');d.setDate(d.getDate()+n);return td(d)};
export const wkStart=s=>addD(s,-dIdx(new Date(s+'T12:00')));
export const e1=(w,r)=>Math.round(w*(1+r/30)*10)/10;
export const fmt=n=>Math.round(n).toLocaleString('tr-TR');
export const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const DAYS=['Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi','Pazar'];
export const DS=['Pzt','Sal','Çar','Per','Cum','Cmt','Paz'];
export const MONTHS=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
export const dlabel=s=>{const d=new Date(s+'T12:00');return d.getDate()+' '+MONTHS[d.getMonth()]};
const YQ={'Mekik':'crunch karın egzersizi nasıl yapılır','Şınav':'şınav doğru form nasıl çekilir','Dar Şınav':'diamond close grip push up','Diz Üstü Şınav':'diz üstü şınav nasıl yapılır','Pike Şınav':'pike push up','Sandalye Squat':'chair squat nasıl yapılır','Sandalye Dips':'bench dips sandalye arka kol','Duvar Şınavı':'wall push up','Elmas Şınav':'diamond push up nasıl yapılır','Ayak Yüksek Pike Şınav':'decline pike push up','Archer Şınav':'archer push up','Alkışlı Şınav':'clap push up','Duvar Squat':'wall sit egzersizi','Geri Lunge':'reverse lunge nasıl yapılır','Zıplamalı Squat':'jump squat','Bulgar Split Squat':'bulgarian split squat','Destekli Pistol Squat':'assisted pistol squat','Oturarak Diz Çekme':'seated knee tuck','Yerinde Koşu':'yerinde koşu high knees egzersiz','Tempolu Yürüyüş':'tempolu yürüyüş egzersiz','Yarım Burpee':'half burpee','Yüksek Diz Koşusu':'high knees','Ayakta Diz Çekme':'standing knee raise','Kol Başın Arkasında Yan Esneme':'triceps side stretch','Skater':'skater jumps egzersiz','Plank Jack':'plank jacks','Hollow Hold':'hollow body hold','V-Up':'v up crunch','Leg Raise':'lying leg raise','Superman':'superman egzersizi sırt','Göğüs Sıkıştırma':'power twister göğüs egzersizi','Yarım Hareket Sıkıştırma':'power twister göğüs','Alt Göğüs Sıkıştırma':'power twister alt göğüs','Üst Göğüs Sıkıştırma':'power twister üst göğüs','Triceps Sıkıştırma (dirsek gövdede)':'power twister triceps','Dizde Karın Tekerleği':'ab roller dizde karın tekerleği','Yarım Mesafe Karın Tekerleği':'ab roller kısa mesafe başlangıç','Yan Tekerlek Kaydırma':'ab wheel side roll out'};
export const yt=n=>{let v=null;try{v=S().vl&&S().vl[n]}catch(e){}return v||'https://www.youtube.com/results?search_query='+encodeURIComponent(YQ[n]||n+' nasıl yapılır')};
export const ico=(p,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
export const I={
 today:'<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M18.4 5.6L17 7M7 17l-1.4 1.4"/>',
 dumb:'<path d="M6 7v10M3 9.5v5M18 7v10M21 9.5v5M6 12h12"/>',
 prog:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>',
 chart:'<path d="M5 20V10M12 20V4M19 20v-7"/>',
 food:'<path d="M7 3v8a3 3 0 0 0 3 3v7M7 3v5M10 3v5M17 3c-2 2-2 6 0 8v10"/>',
 me:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
 play:'<path d="M7 4l13 8-13 8z" fill="currentColor"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',
 swap:'<path d="M7 7h12l-3-3M17 17H5l3 3"/>',trash:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>',
 home:'<path d="M4 11l8-7 8 7M6 10v10h12V10"/>',timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 3h6"/>',
 flame:'<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>',
 drop:'<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
 dl:'<path d="M12 4v12M7 11l5 5 5-5M5 20h14"/>',
 star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'};

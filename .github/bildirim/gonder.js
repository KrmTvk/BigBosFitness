// BigBos Fitness: sends one notification to the phone. Run by .github/workflows/bildirim.yml.
// The BBF_PUSH secret is the code the app shows under Ayarlar → Bildirimler:
// {"v":1,"pub":"<VAPID public>","priv":"<VAPID private>","sub":{endpoint,keys},"t":["sabah",...]}
const webpush = require('web-push');

// Istanbul times (UTC+3 all year). GitHub starts scheduled runs up to ~2 hours late, so each run starts early
// and waits inside the job until the exact minute. days: '*' every day, '1-5' Mon–Fri, '0' Sunday, '0,6' weekend, 'last' last day of the month
const PLAN = [
  { s: 'sabah', k: 'sabah', at: '09:00', days: '*' },
  { s: 'antrenman', k: 'antrenman', at: '12:00', days: '1-5' },
  { s: 'ogle', k: 'fizik', at: '15:00', days: '*' },
  { s: 'hafta', k: 'sabah', at: '18:00', days: '0' },
  { s: 'fizik', k: 'fizik', at: '20:00', days: '*' },
  { s: 'ay', k: 'sabah', at: '21:00', days: 'last' },
  { s: 'aksam', k: 'aksam', at: '22:00', days: '0,6' },
];
// which messages each early run looks after (cron lines are UTC)
const WINDOWS = {
  '30 3 * * *': ['sabah', 'antrenman'],   // starts 06:30 → 09:00 morning, 12:00 gym (weekdays)
  '30 9 * * *': ['ogle', 'hafta'],        // starts 12:30 → 15:00 short physio, 18:00 Sunday summary
  '15 14 * * *': ['fizik', 'ay', 'aksam'], // starts 17:15 → 20:00 physio, 21:00 month-end summary, 22:00 weekend home workout
  // earlier start times, still understood if GitHub fires one after the change
  '0 4 * * *': ['sabah', 'antrenman'],
  '0 10 * * *': ['ogle', 'hafta'],
  '30 14 * * *': ['fizik', 'ay', 'aksam'],
};
const LATE_MS = 150 * 60e3; // a message more than 2.5 hours late is skipped

// old one-message cron lines, still understood
const SLOTS = {
  '3 6 * * *': ['sabah', 'sabah'],         // 09:03 every day: knee check and a short mobility round
  '17 9 * * 1-5': ['antrenman', 'antrenman'], // 12:17 Monday–Friday: gym
  '7 12 * * *': ['fizik', 'ogle'],         // 15:07 every day: short physio round
  '55 16 * * *': ['fizik', 'fizik'],       // 19:55 every day: full physio session and ice
  '47 18 * * 0,6': ['aksam', 'aksam'],     // 21:47 Saturday–Sunday: home workout
  '17 15 * * 0': ['sabah', 'hafta'],       // 18:17 Sunday: the week's summary (rides on the morning switch)
  '13 17 28-31 * *': ['sabah', 'ay'],      // 20:13 on the last day of the month: the month's summary (other days are skipped below)
};
// a message that belongs to another switch the user can turn on or off
const TYPE = { ogle: 'fizik', hafta: 'sabah', ay: 'sabah' };

// Shown when the phone has no fresh plan for today (the app was not opened today)
const FALLBACK = {
  sabah: { title: 'Günaydın', body: 'Diz kontrolünü doldur ve 5 dakikalık hareket turunu yap.', v: 'fizik' },
  antrenman: { title: 'Antrenman zamanı 💪', body: 'Bugün salon mu ev mi? Programın BigBos’ta.', v: 'bugun' },
  aksam: { title: 'Ev antrenmanı zamanı', body: 'Power Twister programın BigBos’ta hazır.', v: 'ev' },
  ogle: { title: 'Kısa fizik tedavi turu', body: '5 dakika: ön bacak kasma, topuk kaydırma, dizi düzleştirme.', v: 'fizik' },
  fizik: { title: 'Akşam fizik tedavisi', body: 'Bugünün bütün egzersizleri, sonra 15 dk buz.', v: 'fizik' },
  hafta: { title: 'Haftan bitti', body: 'Haftalık özetin BigBos’ta: İlerleme’ye bak.', v: 'ilerleme' },
  ay: { title: 'Ay bitti', body: 'Aylık özetin BigBos’ta: İlerleme’ye bak.', v: 'ilerleme' },
  test: { title: 'BigBos Fitness', body: 'Deneme bildirimi: bildirimler çalışıyor 👍', v: 'bugun' },
};

// true when tomorrow in Istanbul (UTC+3, no daylight saving) is the 1st, i.e. today is the month's last day
function lastDayIstanbul(now = Date.now()) {
  const t = new Date(now + 3 * 3600e3);
  return new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate() + 1)).getUTCDate() === 1;
}

function readCode(raw) {
  raw = String(raw || '').trim();
  if (!raw) return null;
  try { return JSON.parse(raw); } catch (e) {}
  try { return JSON.parse(Buffer.from(raw, 'base64').toString('utf8')); } catch (e) {}
  return null;
}

// today's Istanbul date parts for a moment in time
function ist(now = Date.now()) {
  const t = new Date(now + 3 * 3600e3);
  return { y: t.getUTCFullYear(), mo: t.getUTCMonth(), d: t.getUTCDate(), dow: t.getUTCDay() };
}
function dayOk(days, now) {
  const { dow } = ist(now);
  if (days === '*') return true;
  if (days === 'last') return lastDayIstanbul(now);
  if (days === '1-5') return dow >= 1 && dow <= 5;
  return days.split(',').map(Number).includes(dow);
}
// the messages this run sends today, with their exact UTC times, in order
function todaysPlan(sched, now = Date.now()) {
  const keys = WINDOWS[sched] || [];
  const { y, mo, d } = ist(now);
  return PLAN.filter(p => keys.includes(p.s) && dayOk(p.days, now)).map(p => {
    const [h, mi] = p.at.split(':').map(Number);
    return Object.assign({ when: Date.UTC(y, mo, d, h - 3, mi) }, p);
  }).sort((a, b) => a.when - b.when);
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
const hm = t => new Date(t + 3 * 3600e3).toISOString().slice(11, 16);

async function main() {
  const c = readCode(process.env.BBF_PUSH);
  if (!c) { console.log('BBF_PUSH yok ya da okunamadı; bildirim gönderilmedi.'); return; }
  const sched = (process.env.SCHED || '').trim(), K = (process.env.K || '').trim();
  if (!K && WINDOWS[sched]) {
    const plan = todaysPlan(sched);
    if (!plan.length) { console.log('Bu pencerede bugün gönderilecek bildirim yok.'); return; }
    console.log('Bugünün planı: ' + plan.map(p => p.s + ' ' + p.at).join(', '));
    for (const p of plan) {
      const wait = p.when - Date.now();
      if (wait < -LATE_MS) { console.log(`"${p.s}" çok gecikti (${hm(p.when)}), atlandı.`); continue; }
      if (wait > 0) { console.log(`"${p.s}" için ${hm(p.when)} bekleniyor…`); await sleep(wait); }
      await send(c, p.k, p.s);
    }
    return;
  }
  const sl = SLOTS[sched] || [];
  const m = K || sl[1] || '';
  const k = sl[0] || TYPE[m] || m;
  if (!k) { console.log('Bu çalışma bir bildirim saatine denk gelmiyor.'); return; }
  if (m === 'ay' && sched && !lastDayIstanbul()) { console.log('Bugün ayın son günü değil; aylık özet gönderilmedi.'); return; }
  await send(c, k, m);
}

async function send(c, k, m) {
  if (k !== 'test' && Array.isArray(c.t) && !c.t.includes(k)) { console.log(`"${k}" bildirimi uygulamada kapalı.`); return; }
  if (!FALLBACK[m]) { console.log('Bilinmeyen bildirim türü: ' + m); return; }
  if (!c.sub || !c.sub.endpoint || !c.pub || !c.priv) { console.log('Kod eksik; uygulamadan yeniden kur.'); return; }
  webpush.setVapidDetails('https://krmtvk.github.io/BigBosFitness/v3/', c.pub, c.priv);
  try {
    const r = await webpush.sendNotification(c.sub, JSON.stringify({ k, s: m, fb: FALLBACK[m] }), { TTL: 3 * 3600, urgency: 'normal' });
    console.log(`"${m}" gönderildi (${r.statusCode}).`);
  } catch (e) {
    if (e.statusCode === 404 || e.statusCode === 410) {
      console.log('::warning::Telefonun aboneliği artık geçerli değil. Uygulamada Ayarlar → Bildirimler’den yeniden kur ve yeni kodu BBF_PUSH olarak kaydet.');
      return;
    }
    console.log('::error::Gönderilemedi: ' + (e.statusCode || '') + ' ' + (e.body || e.message));
    process.exitCode = 1;
  }
}

if (require.main === module) main();
module.exports = { SLOTS, PLAN, WINDOWS, FALLBACK, readCode, lastDayIstanbul, todaysPlan };

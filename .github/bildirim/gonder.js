// BigBos Fitness: sends one notification to the phone. Run by .github/workflows/bildirim.yml.
// The BBF_PUSH secret is the code the app shows under Ayarlar → Bildirimler:
// {"v":1,"pub":"<VAPID public>","priv":"<VAPID private>","sub":{endpoint,keys},"t":["sabah",...]}
const webpush = require('web-push');

// GitHub cron line → [type the user switches on or off, which message] (times are UTC; Istanbul is UTC+3 all year)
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

async function main() {
  const c = readCode(process.env.BBF_PUSH);
  if (!c) { console.log('BBF_PUSH yok ya da okunamadı; bildirim gönderilmedi.'); return; }
  const sl = SLOTS[(process.env.SCHED || '').trim()] || [];
  const m = (process.env.K || '').trim() || sl[1] || '';
  const k = sl[0] || TYPE[m] || m;
  if (!k) { console.log('Bu çalışma bir bildirim saatine denk gelmiyor.'); return; }
  if (m === 'ay' && (process.env.SCHED || '').trim() && !lastDayIstanbul()) { console.log('Bugün ayın son günü değil; aylık özet gönderilmedi.'); return; }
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
module.exports = { SLOTS, FALLBACK, readCode, lastDayIstanbul };

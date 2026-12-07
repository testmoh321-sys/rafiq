{
'use strict';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const C = window.RAFIQ_CONTENT;
const MAKKAH = {lat: 21.4225, lng: 39.8262};

/* ---------- i18n ---------- */
const T = {
 ar: {appName:'رفيق', fallbackMsg:'تعذّر تحديد موقعك، فالمواقيت الآن حسب مكة المكرمة.', useMyLoc:'حدّد موقعي',
  todayTimes:'مواقيت اليوم', calTitle:'تنبيه الأذان والجوال مقفل',
  calDesc:'أضف مواقيت الصلاة لثلاثين يومًا إلى تقويم الآيفون، مع تنبيه عند وقت كل صلاة يصلك حتى والجوال مقفل. كرّر ذلك كل شهر.',
  calBtn:'أضف المواقيت إلى التقويم', calHelp:'إذا لم يفتح التقويم: افتح الرابط في Safari واضغط الزر مرة أخرى، ثم اختر «إضافة الكل».',
  startCompass:'تشغيل البوصلة', compassTip:'أمسك الجوال بشكل مسطّح وبعيدًا عن المعادن والمغناطيس.',
  searchSurah:'ابحث عن سورة بالاسم أو الرقم…', morning:'أذكار الصباح', evening:'أذكار المساء', reset:'إعادة',
  tabHome:'الرئيسية', tabQibla:'القبلة', tabQuran:'القرآن', tabAdhkar:'الأذكار',
  settings:'الإعدادات', location:'الموقع', updateLoc:'تحديث موقعي', method:'طريقة الحساب', asrCalc:'حساب العصر',
  inAppAlerts:'تنبيه داخل التطبيق عند الأذان', sound:'صوت التنبيه',
  notifNote:'الآيفون لا يسمح لتطبيقات الويب بإطلاق إشعار والتطبيق مغلق، لذلك استخدم زر «أضف المواقيت إلى التقويم» في الرئيسية للتنبيه والجوال مقفل.',
  done:'تم', credits:'نص القرآن: الرسم العثماني من موسوعة القرآن الكريم (quranenc.com). الترجمة الإنجليزية: محمد مارمادوك بكثال. حساب المواقيت: مكتبة Adhan.',
  snooze:'ذكّرني بعد ٥ دقائق', close:'إغلاق', auto:'تلقائي حسب منطقتك', shafi:'الجمهور (شافعي، مالكي، حنبلي)', hanafi:'حنفي',
  fajr:'الفجر', sunrise:'الشروق', dhuhr:'الظهر', jumuah:'الجمعة', asr:'العصر', maghrib:'المغرب', isha:'العشاء',
  next:'الصلاة القادمة', at:'الساعة', methodIs:'طريقة الحساب:', prayedQ:'هل صليت {p}؟', yes:'نعم، صليت', notYet:'ليس بعد',
  timeFor:'حان الآن وقت صلاة {p}', reminder:'تذكير', remind2:'لا تنسَ صلاة {p}',
  qiblaFrom:'اتجاه القبلة {d}° من الشمال', dist:'المسافة إلى الكعبة: {k} كم', aligned:'أنت باتجاه القبلة ✓',
  right:'استدر يمينًا {d}°', left:'استدر يسارًا {d}°', noSensor:'البوصلة غير متاحة هنا. استخدم الدرجة أعلاه مع تطبيق البوصلة في الآيفون.',
  denied:'لم يُسمح بالوصول للبوصلة. فعّلها من إعدادات Safari ثم حاول مجددًا.', compassOn:'البوصلة تعمل',
  cont:'تابع القراءة', verses:'آياتها {n}', mk:'مكية', md:'مدنية', prevS:'السورة السابقة', nextS:'السورة التالية', loading:'جارٍ التحميل…',
  progress:'{d} من {t}', dua:'دعاء', hadith:'حديث شريف', wisdom:'حكمة', paused:'متوقف', loadErr:'تعذّر التحميل، تأكد من الاتصال وحاول مجددًا.',
  myLoc:'موقعي الحالي', makkah:'مكة المكرمة', locating:'جارٍ تحديد الموقع…', counterDone:'تم ✓', noResults:'لا توجد نتائج'},
 en: {appName:'Rafiq', fallbackMsg:"Couldn't get your location, so times are for Makkah for now.", useMyLoc:'Use my location',
  todayTimes:"Today's prayer times", calTitle:'Adhan alerts on a locked phone',
  calDesc:'Add 30 days of prayer times to your iPhone Calendar, with an alert at each prayer that reaches you even when the phone is locked. Repeat every month.',
  calBtn:'Add prayer times to Calendar', calHelp:"If Calendar didn't open: open the link in Safari, tap the button again, then choose “Add All”.",
  startCompass:'Start compass', compassTip:'Hold the phone flat, away from metal and magnets.',
  searchSurah:'Search surah by name or number…', morning:'Morning', evening:'Evening', reset:'Reset',
  tabHome:'Home', tabQibla:'Qibla', tabQuran:'Quran', tabAdhkar:'Adhkar',
  settings:'Settings', location:'Location', updateLoc:'Update my location', method:'Calculation method', asrCalc:'Asr calculation',
  inAppAlerts:'In-app alert at adhan time', sound:'Alert sound',
  notifNote:"iPhone doesn't let web apps send notifications while closed, so use “Add prayer times to Calendar” on the home screen for alerts on a locked phone.",
  done:'Done', credits:"Qur'an text: Uthmani script from The Noble Qur'an Encyclopedia (quranenc.com). English translation: Marmaduke Pickthall. Prayer times: Adhan library.",
  snooze:'Remind me in 5 min', close:'Close', auto:'Automatic for your region', shafi:"Standard (Shafi'i, Maliki, Hanbali)", hanafi:'Hanafi',
  fajr:'Fajr', sunrise:'Sunrise', dhuhr:'Dhuhr', jumuah:"Jumu'ah", asr:'Asr', maghrib:'Maghrib', isha:'Isha',
  next:'Next prayer', at:'at', methodIs:'Method:', prayedQ:'Did you pray {p}?', yes:'Yes, I prayed', notYet:'Not yet',
  timeFor:"It's time for {p}", reminder:'Reminder', remind2:"Don't forget {p}",
  qiblaFrom:'Qibla is {d}° from north', dist:'Distance to the Kaaba: {k} km', aligned:'You are facing the Qibla ✓',
  right:'Turn right {d}°', left:'Turn left {d}°', noSensor:'Compass not available here. Use the degree above with the iPhone Compass app.',
  denied:'Compass access was denied. Allow Motion & Orientation in Safari settings and try again.', compassOn:'Compass on',
  cont:'Continue reading', verses:'{n} verses', mk:'Meccan', md:'Medinan', prevS:'Previous surah', nextS:'Next surah', loading:'Loading…',
  progress:'{d} of {t}', dua:'Supplication', hadith:'Hadith', wisdom:'Wisdom', paused:'Paused', loadErr:"Couldn't load. Check your connection and try again.",
  myLoc:'My location', makkah:'Makkah', locating:'Locating…', counterDone:'Done ✓', noResults:'No results'}
};
const METHODS = [
 ['MuslimWorldLeague','رابطة العالم الإسلامي','Muslim World League'],
 ['UmmAlQura','أم القرى (السعودية)','Umm al-Qura (Saudi Arabia)'],
 ['Egyptian','الهيئة المصرية العامة للمساحة','Egyptian General Authority'],
 ['Karachi','جامعة العلوم الإسلامية، كراتشي','University of Islamic Sciences, Karachi'],
 ['Dubai','دبي','Dubai'], ['Qatar','قطر','Qatar'], ['Kuwait','الكويت','Kuwait'],
 ['Turkey','تركيا (ديانت)','Turkey (Diyanet)'], ['Tehran','طهران','Tehran'],
 ['Singapore','سنغافورة وماليزيا وإندونيسيا','Singapore / Malaysia / Indonesia'],
 ['NorthAmerica','أمريكا الشمالية (ISNA)','North America (ISNA)'],
 ['MoonsightingCommittee','لجنة رؤية الهلال','Moonsighting Committee'],
];

/* ---------- state ---------- */
const KEY = 'rafiq.v1';
let S = {lang:'ar', coords:null, method:'auto', madhab:'shafi', alerts:true, sound:true, prayed:{}, alerted:{}, asked:{}, dk:{}, lastSurah:null, qfs:26, snooze:null};
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const t = (k, v = {}) => (T[S.lang][k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x]);
const loc = () => S.lang === 'ar' ? 'ar-u-nu-arab' : 'en-US';
const num = n => Number(n).toLocaleString(loc());
const dkey = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const fmtTime = d => new Intl.DateTimeFormat(loc(), {hour:'numeric', minute:'2-digit'}).format(d);
const pad = n => String(n).padStart(2, '0');

/* ---------- prayer calc ---------- */
function autoMethod() {
  let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) {}
  const m = {'Asia/Riyadh':'UmmAlQura','Asia/Aden':'UmmAlQura','Asia/Dubai':'Dubai','Asia/Muscat':'Dubai','Asia/Qatar':'Qatar','Asia/Bahrain':'Qatar',
    'Asia/Kuwait':'Kuwait','Africa/Cairo':'Egyptian','Asia/Karachi':'Karachi','Europe/Istanbul':'Turkey','Asia/Tehran':'Tehran',
    'Asia/Singapore':'Singapore','Asia/Kuala_Lumpur':'Singapore','Asia/Jakarta':'Singapore'};
  if (m[tz]) return m[tz];
  if (/^America\/(?!Argentina|Sao_Paulo|Bogota|Lima|Santiago|Caracas)/.test(tz)) return 'NorthAmerica';
  return 'MuslimWorldLeague';
}
const methodName = () => S.method === 'auto' ? autoMethod() : S.method;
const coords = () => S.coords || {...MAKKAH, fallback: true};
function times(date) {
  const c = new adhan.Coordinates(coords().lat, coords().lng);
  const p = adhan.CalculationMethod[methodName()]();
  p.madhab = S.madhab === 'hanafi' ? adhan.Madhab.Hanafi : adhan.Madhab.Shafi;
  try { p.highLatitudeRule = adhan.HighLatitudeRule.recommended(c); } catch (e) {}
  return new adhan.PrayerTimes(c, date, p);
}
const PR = ['fajr','dhuhr','asr','maghrib','isha'];
const pname = (p, d = new Date()) => p === 'dhuhr' && d.getDay() === 5 ? t('jumuah') : t(p);
function nextPrayer(now) {
  const pt = times(now);
  for (const p of PR) if (pt[p] > now) return {p, at: pt[p]};
  const tm = new Date(now); tm.setDate(tm.getDate() + 1);
  return {p: 'fajr', at: times(tm).fajr};
}
function currentPrayer(now) {
  const pt = times(now); let cur = null;
  for (const p of PR) if (pt[p] <= now) cur = {p, at: pt[p]};
  return cur;
}

/* ---------- language / static text ---------- */
function applyLang() {
  document.documentElement.lang = S.lang;
  document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('appName');
  document.querySelectorAll('[data-t]').forEach(el => el.textContent = t(el.dataset.t));
  document.querySelectorAll('[data-tp]').forEach(el => el.placeholder = t(el.dataset.tp));
  $('#langBtn').textContent = S.lang === 'ar' ? 'EN' : 'ع';
  $('#prevS').textContent = t('prevS'); $('#nextS').textContent = t('nextS');
}

/* ---------- home ---------- */
const pinSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
const chkSvg = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
function renderHero() {
  const now = new Date(), c = coords();
  const place = c.fallback ? t('makkah') : (c.name || t('myLoc'));
  let hij = '';
  try { hij = new Intl.DateTimeFormat(S.lang === 'ar' ? 'ar-SA-u-ca-islamic-umalqura-nu-arab' : 'en-u-ca-islamic-umalqura', {day:'numeric', month:'long', year:'numeric'}).format(now); } catch (e) {}
  const greg = new Intl.DateTimeFormat(loc(), {weekday:'long', day:'numeric', month:'long'}).format(now);
  $('#heroWrap').innerHTML = `<div class="hero">
    <div class="loc">${pinSvg}<span>${esc(place)}</span></div>
    <div class="dates">${esc(greg)}${hij ? ' · ' + esc(hij) : ''}</div>
    <div class="nxt">${esc(t('next'))}</div>
    <div class="nm" id="hNm"></div>
    <div class="cd" id="hCd"></div>
    <div class="at" id="hAt"></div></div>`;
  tickHero();
}
function tickHero() {
  const now = new Date(), n = nextPrayer(now);
  const s = Math.max(0, Math.floor((n.at - now) / 1000));
  const nm = $('#hNm'); if (!nm) return;
  nm.textContent = pname(n.p, n.at);
  const cd = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s % 3600 / 60))}:${pad(s % 60)}`;
  $('#hCd').textContent = S.lang === 'ar' ? cd.replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) : cd;
  $('#hAt').textContent = `${t('at')} ${fmtTime(n.at)}`;
}
function renderTimes() {
  const now = new Date(), pt = times(now), dk = dkey(now), cur = currentPrayer(now);
  const pr = S.prayed[dk] || {};
  $('#plist').innerHTML = ['fajr','sunrise','dhuhr','asr','maghrib','isha'].map(p => `
    <li class="${p === 'sunrise' ? 'sun' : ''} ${cur && cur.p === p ? 'now' : ''}">
      <button class="chk ${pr[p] ? 'on' : ''}" data-p="${p}" aria-label="${esc(pname(p))}" aria-pressed="${!!pr[p]}"><span>${pr[p] ? chkSvg : ''}</span></button>
      <span class="n">${esc(pname(p, now))}</span><span class="t">${esc(fmtTime(pt[p]))}</span></li>`).join('');
  const mm = METHODS.find(m => m[0] === methodName());
  $('#methodLine').textContent = `${t('methodIs')} ${mm ? mm[S.lang === 'ar' ? 1 : 2] : ''} · ${t(S.madhab)}`;
  $('#locNotice').classList.toggle('hide', !(S.coords && S.coords.fallback));
  renderAsk();
}
$('#plist').addEventListener('click', e => {
  const b = e.target.closest('.chk'); if (!b) return;
  const dk = dkey(); S.prayed[dk] = S.prayed[dk] || {};
  S.prayed[dk][b.dataset.p] = !S.prayed[dk][b.dataset.p];
  pruneDays(); save(); renderTimes();
});
function renderAsk() {
  const now = new Date(), cur = currentPrayer(now), dk = dkey(now), box = $('#askPrayed');
  const a = S.asked[dk] || {};
  if (!cur || (S.prayed[dk] || {})[cur.p] || now - cur.at < 15 * 60e3 || (a[cur.p] && now < a[cur.p])) { box.innerHTML = ''; return; }
  box.innerHTML = `<div class="card" style="border-color:var(--gold)"><div class="h2">${esc(t('prayedQ', {p: pname(cur.p)}))}</div>
    <div class="row"><button class="btn" id="askYes">${esc(t('yes'))}</button><button class="btn gh" id="askNo">${esc(t('notYet'))}</button></div></div>`;
  $('#askYes').onclick = () => { (S.prayed[dk] = S.prayed[dk] || {})[cur.p] = true; save(); renderTimes(); };
  $('#askNo').onclick = () => { (S.asked[dk] = S.asked[dk] || {})[cur.p] = Date.now() + 20 * 60e3; save(); renderAsk(); };
}
function pruneDays() {
  const keep = new Set([0, 1, 2].map(i => { const d = new Date(); d.setDate(d.getDate() - i); return dkey(d); }));
  for (const k of ['prayed','alerted','asked','dk']) for (const d of Object.keys(S[k])) if (!keep.has(d)) delete S[k][d];
}

/* daily card */
let di = Math.floor((Date.now() / 864e5)) % C.daily.length, dPaused = false;
function renderDaily(fade) {
  const d = C.daily[di], tx = $('#dtx');
  const draw = () => {
    $('#dk').textContent = t(d.k);
    tx.textContent = d.ar;
    $('#den').textContent = S.lang === 'en' ? d.en : '';
    $('#den').classList.toggle('hide', S.lang !== 'en');
    $('#dsrc').textContent = S.lang === 'ar' ? d.sa : d.se;
    $('#dpause').textContent = dPaused ? t('paused') : '';
    $('#ddots').innerHTML = C.daily.map((_, i) => `<i class="${i === di ? 'on' : ''}"></i>`).join('');
    tx.style.opacity = 1; $('#den').style.opacity = .85;
  };
  if (fade) { tx.style.opacity = 0; $('#den').style.opacity = 0; setTimeout(draw, 350); } else draw();
}
setInterval(() => { if (!dPaused && !document.hidden && $('#v-home').classList.contains('on')) { di = (di + 1) % C.daily.length; renderDaily(true); } }, 9000);
$('#daily').addEventListener('click', () => { dPaused = !dPaused; renderDaily(false); });

/* calendar export */
function icsDate(d) { return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`; }
$('#calBtn').addEventListener('click', () => {
  const L = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Rafiq//Prayer Times//AR','CALSCALE:GREGORIAN','METHOD:PUBLISH','X-WR-CALNAME:' + (S.lang === 'ar' ? 'مواقيت الصلاة - رفيق' : 'Prayer times - Rafiq')];
  const stamp = icsDate(new Date());
  for (let i = 0; i < 30; i++) {
    const d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + i);
    const pt = times(d);
    for (const p of PR) {
      const st = pt[p], en = new Date(st.getTime() + 15 * 60e3);
      const title = S.lang === 'ar' ? `صلاة ${pname(p, d)}` : `${pname(p, d)} prayer`;
      L.push('BEGIN:VEVENT', `UID:rafiq-${dkey(d)}-${p}@rafiq`, 'DTSTAMP:' + stamp, 'DTSTART:' + icsDate(st), 'DTEND:' + icsDate(en),
        'SUMMARY:' + title, 'TRANSP:TRANSPARENT', 'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + title, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT');
    }
  }
  L.push('END:VCALENDAR');
  const blob = new Blob([L.join('\r\n')], {type: 'text/calendar;charset=utf-8'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'rafiq-prayer-times.ics';
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60e3);
  $('#calHelp').classList.remove('hide');
});

/* ---------- location ---------- */
function locate() {
  if (!navigator.geolocation) { if (!S.coords) fallback(); return; }
  $('#setLoc').textContent = t('locating');
  navigator.geolocation.getCurrentPosition(pos => {
    S.coords = {lat: pos.coords.latitude, lng: pos.coords.longitude, name: ''};
    save(); refreshAll(); renderQibla(); reverseName();
  }, () => { if (!S.coords || S.coords.fallback) fallback(); else renderSettings(); }, {enableHighAccuracy: false, timeout: 15000, maximumAge: 3 * 3600e3});
}
function fallback() { S.coords = {...MAKKAH, fallback: true}; save(); refreshAll(); renderQibla(); }
function reverseName() {
  const c = S.coords; if (!c || c.fallback) return;
  fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${c.lat}&longitude=${c.lng}&localityLanguage=${S.lang}`)
    .then(r => r.json()).then(j => {
      const n = [j.city || j.locality, j.countryName].filter(Boolean).join('، ');
      if (n && S.coords === c) { c.name = n; c.nameLang = S.lang; save(); renderHero(); renderSettings(); }
    }).catch(() => {});
}
$('#retryLoc').addEventListener('click', locate);

/* ---------- alerts ---------- */
let actx = null;
function unlockAudio() { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); actx.resume(); } catch (e) {} }
document.addEventListener('pointerdown', unlockAudio, {once: true});
function chime() {
  if (!S.sound || !actx) return;
  const now = actx.currentTime;
  [523.25, 659.25, 783.99, 659.25].forEach((f, i) => {
    const o = actx.createOscillator(), g = actx.createGain();
    o.type = 'sine'; o.frequency.value = f; o.connect(g); g.connect(actx.destination);
    const s = now + i * .55; g.gain.setValueAtTime(0, s); g.gain.linearRampToValueAtTime(.25, s + .04); g.gain.exponentialRampToValueAtTime(.001, s + 1.6);
    o.start(s); o.stop(s + 1.7);
  });
}
let alertP = null;
function showAlert(p, isReminder) {
  alertP = p;
  $('#alSub').textContent = isReminder ? t('reminder') : fmtTime(new Date());
  $('#alTitle').textContent = isReminder ? t('remind2', {p: pname(p)}) : t('timeFor', {p: pname(p)});
  $('#alertSheet').classList.remove('hide');
  chime();
  try { if (document.hidden && 'Notification' in window && Notification.permission === 'granted') navigator.serviceWorker.ready.then(r => r.showNotification(t('appName'), {body: $('#alTitle').textContent, icon: 'icons/icon-192.png', tag: 'rafiq-' + p})); } catch (e) {}
}
$('#alClose').onclick = () => $('#alertSheet').classList.add('hide');
$('#alSnooze').onclick = () => { S.snooze = {p: alertP, at: Date.now() + 5 * 60e3}; save(); $('#alertSheet').classList.add('hide'); };
function checkAlerts() {
  const now = new Date(), dk = dkey(now);
  if (S.snooze && Date.now() >= S.snooze.at) { const p = S.snooze.p; S.snooze = null; save(); showAlert(p, true); return; }
  if (!S.alerts) return;
  const pt = times(now); S.alerted[dk] = S.alerted[dk] || {};
  for (const p of PR) {
    const dt = now - pt[p];
    if (dt >= 0 && dt < 10 * 60e3 && !S.alerted[dk][p]) { S.alerted[dk][p] = true; save(); showAlert(p, false); renderTimes(); break; }
  }
}

/* ---------- qibla ---------- */
let qBearing = 0, heading = null, compassOn = false;
(() => { let s = ''; for (let i = 0; i < 72; i++) { const a = i * 5 * Math.PI / 180, l = i % 18 === 0 ? 10 : i % 2 === 0 ? 6 : 3;
  s += `<line x1="${100 + 94 * Math.sin(a)}" y1="${100 - 94 * Math.cos(a)}" x2="${100 + (94 - l) * Math.sin(a)}" y2="${100 - (94 - l) * Math.cos(a)}" stroke="var(--mute)" stroke-width="${l > 5 ? 1.6 : .8}"/>`; }
  $('#ticks').innerHTML = s; })();
function renderQibla() {
  const c = coords();
  qBearing = adhan.Qibla(new adhan.Coordinates(c.lat, c.lng));
  const R = 6371, rad = x => x * Math.PI / 180, dLa = rad(MAKKAH.lat - c.lat), dLo = rad(MAKKAH.lng - c.lng);
  const h = Math.sin(dLa / 2) ** 2 + Math.cos(rad(c.lat)) * Math.cos(rad(MAKKAH.lat)) * Math.sin(dLo / 2) ** 2;
  const km = Math.round(2 * R * Math.asin(Math.sqrt(h)));
  $('#qdeg').textContent = num(Math.round(qBearing)) + '°';
  $('#qsub').textContent = `${t('qiblaFrom', {d: num(Math.round(qBearing))})} · ${t('dist', {k: num(km)})}`;
  $('#needle').setAttribute('transform', `rotate(${qBearing} 100 100)`);
  drawCompass();
}
function drawCompass() {
  const st = $('#qstate');
  if (heading == null) { $('#rose').style.transform = ''; if (compassOn) st.textContent = ''; return; }
  $('#rose').style.transform = `rotate(${-heading}deg)`;
  const diff = ((qBearing - heading + 540) % 360) - 180, ad = Math.round(Math.abs(diff));
  st.classList.toggle('ok', ad <= 5);
  st.textContent = ad <= 5 ? t('aligned') : diff > 0 ? t('right', {d: num(ad)}) : t('left', {d: num(ad)});
}
function onOrient(e) {
  let hd = null;
  if (typeof e.webkitCompassHeading === 'number') hd = e.webkitCompassHeading;
  else if (e.absolute && typeof e.alpha === 'number') hd = 360 - e.alpha;
  if (hd == null) return;
  heading = hd; requestAnimationFrame(drawCompass);
}
$('#compassBtn').addEventListener('click', async () => {
  const st = $('#qstate');
  try {
    if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
      const r = await DeviceOrientationEvent.requestPermission();
      if (r !== 'granted') { st.textContent = t('denied'); return; }
    }
    if (typeof DeviceOrientationEvent === 'undefined') { st.textContent = t('noSensor'); return; }
    if (!compassOn) {
      window.addEventListener('deviceorientationabsolute', onOrient, true);
      window.addEventListener('deviceorientation', onOrient, true);
      compassOn = true;
    }
    $('#compassBtn').textContent = t('compassOn');
    setTimeout(() => { if (heading == null) st.textContent = t('noSensor'); }, 2500);
  } catch (e) { st.textContent = t('noSensor'); }
});

/* ---------- quran ---------- */
let SUR = null, QAR = null, QEN = null, curS = null;
const arDigits = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const normAr = s => s.replace(/[ً-ٰٟۖ-ۭـ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/^سوره\s*/, '').replace(/\s+/g, '');
const normEn = s => s.toLowerCase().replace(/[^a-z0-9]/g, '').replace(/^(surah|sura|al)/, '');
async function getJSON(u) { const r = await fetch(u); if (!r.ok) throw new Error(r.status); return r.json(); }
async function loadSurahs() { if (!SUR) SUR = await getJSON('data/surahs.json'); return SUR; }
async function renderSurahList() {
  try { await loadSurahs(); } catch (e) { $('#slist').innerHTML = `<li class="mute" style="padding:14px">${esc(t('loadErr'))}</li>`; return; }
  const q = $('#qsearch').value.trim();
  const qa = normAr(q), qe = normEn(q);
  const list = SUR.filter(s => !q || String(s.n) === q.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)) ||
    (qa && normAr(s.ar).includes(qa)) || (qe && (normEn(s.tr).includes(qe) || normEn(s.en).includes(qe))));
  $('#slist').innerHTML = list.length ? list.map(s => `<li><button data-s="${s.n}">
    <span class="snum"><b>${esc(num(s.n))}</b></span>
    <span class="sinfo"><div class="${S.lang === 'ar' ? 'sar' : ''}">${esc(S.lang === 'ar' ? 'سورة ' + s.ar : s.tr)}</div><div class="en">${S.lang === 'en' ? esc(s.en) + ' · ' : ''}${esc(t(s.t))} · ${esc(t('verses', {n: num(s.v)}))}</div></span>
    ${S.lang === 'en' ? `<span class="sar">${esc(s.ar)}</span>` : ''}</button></li>`).join('') : `<li class="mute" style="padding:14px">${esc(t('noResults'))}</li>`;
  const ls = S.lastSurah && SUR[S.lastSurah - 1];
  $('#contRead').innerHTML = ls ? `<div class="card cont"><div><div class="small mute">${esc(t('cont'))}</div><div style="font-weight:700">${esc(S.lang === 'ar' ? ls.ar : ls.tr)}</div></div><button class="btn" data-s="${ls.n}">${esc(S.lang === 'ar' ? 'افتح' : 'Open')}</button></div>` : '';
}
$('#qsearch').addEventListener('input', renderSurahList);
$('#v-quran').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) openSurah(+b.dataset.s); });
async function openSurah(n) {
  curS = n; S.lastSurah = n; save();
  $('#qList').classList.add('hide'); $('#qRead').classList.remove('hide');
  const s = SUR[n - 1];
  $('#rtitle').textContent = S.lang === 'ar' ? `سورة ${s.ar}` : `${s.n}. ${s.tr}`;
  $('#rbody').innerHTML = `<p class="mute">${esc(t('loading'))}</p>`;
  window.scrollTo(0, 0);
  try {
    if (!QAR) QAR = await getJSON('data/quran-ar.json');
    if (S.lang === 'en' && !QEN) QEN = await getJSON('data/quran-en.json');
  } catch (e) { $('#rbody').innerHTML = `<p class="mute">${esc(t('loadErr'))}</p>`; return; }
  if (curS !== n) return;
  const bas = n !== 1 && n !== 9 ? `<div class="bsm">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</div>` : '';
  $('#rbody').innerHTML = bas + QAR[n - 1].map((v, i) => `<div class="ayah"><div class="a">${esc(v)} <span class="am">﴿${arDigits(i + 1)}﴾</span></div>${S.lang === 'en' && QEN ? `<div class="e">${i + 1}. ${esc(QEN[n - 1][i])}</div>` : ''}</div>`).join('');
  $('#prevS').style.visibility = n > 1 ? '' : 'hidden';
  $('#nextS').style.visibility = n < 114 ? '' : 'hidden';
}
function setQfs() { document.documentElement.style.setProperty('--qfs', S.qfs + 'px'); }
$('#fsPlus').onclick = () => { S.qfs = Math.min(40, S.qfs + 2); setQfs(); save(); };
$('#fsMinus').onclick = () => { S.qfs = Math.max(18, S.qfs - 2); setQfs(); save(); };
$('#backBtn').onclick = () => { curS = null; $('#qRead').classList.add('hide'); $('#qList').classList.remove('hide'); renderSurahList(); };
$('#prevS').onclick = () => curS > 1 && openSurah(curS - 1);
$('#nextS').onclick = () => curS < 114 && openSurah(curS + 1);

/* ---------- adhkar ---------- */
let dset = null;
function defaultSet() { const now = new Date(), pt = times(now); return (now >= pt.asr || now < pt.fajr) ? 'e' : 'm'; }
function renderAdhkar(scrollNext) {
  dset = dset || defaultSet();
  $('#segM').classList.toggle('on', dset === 'm'); $('#segE').classList.toggle('on', dset === 'e');
  const list = dset === 'm' ? C.morning : C.evening, dk = dkey();
  const st = ((S.dk[dk] = S.dk[dk] || {})[dset] = S.dk[dk][dset] || {});
  let doneN = 0;
  $('#dklist').innerHTML = list.map(z => {
    const left = st[z.id] ?? z.c, done = left <= 0; if (done) doneN++;
    const fad = S.lang === 'ar' ? z.fa : z.fe;
    return `<div class="card dk ${done ? 'done' : ''}" id="dk-${z.id}"><div class="tx">${esc(z.t)}</div>
      ${fad ? `<div class="fd">${esc(fad)}</div>` : ''}
      <div class="ft"><span class="src">${esc(S.lang === 'ar' ? z.sa : z.se)}${z.c > 1 ? ' · ' + esc(S.lang === 'ar' ? `العدد: ${num(z.c)}` : `${z.c}×`) : ''}</span>
      <button class="cnt" data-z="${z.id}">${done ? esc(t('counterDone')) : esc(num(left))}</button></div></div>`;
  }).join('');
  $('#dprog').textContent = t('progress', {d: num(doneN), t: num(list.length)});
  $('#dbar').style.width = (doneN / list.length * 100) + '%';
  if (scrollNext) { const n = $('#dklist .dk:not(.done)'); if (n) n.scrollIntoView({behavior: 'smooth', block: 'center'}); }
}
$('#dklist').addEventListener('click', e => {
  const b = e.target.closest('.cnt'); if (!b) return;
  const z = (dset === 'm' ? C.morning : C.evening).find(x => x.id === b.dataset.z), st = S.dk[dkey()][dset];
  const left = st[z.id] ?? z.c; if (left <= 0) return;
  st[z.id] = left - 1; save();
  try { navigator.vibrate && navigator.vibrate(st[z.id] === 0 ? 40 : 10); } catch (er) {}
  if (st[z.id] === 0) renderAdhkar(true);
  else { b.textContent = num(st[z.id]); }
});
$('#segM').onclick = () => { dset = 'm'; renderAdhkar(); };
$('#segE').onclick = () => { dset = 'e'; renderAdhkar(); };
$('#resetDk').onclick = () => { const dk = dkey(); if (S.dk[dk]) S.dk[dk][dset] = {}; save(); renderAdhkar(); window.scrollTo({top: 0, behavior: 'smooth'}); };

/* ---------- settings ---------- */
function renderSettings() {
  const c = coords();
  $('#setLoc').textContent = c.fallback ? t('makkah') : `${c.name ? c.name + ' · ' : ''}${c.lat.toFixed(3)}, ${c.lng.toFixed(3)}`;
  const am = METHODS.find(m => m[0] === autoMethod());
  $('#selMethod').innerHTML = `<option value="auto">${esc(t('auto'))} (${esc(am[S.lang === 'ar' ? 1 : 2])})</option>` + METHODS.map(m => `<option value="${m[0]}">${esc(m[S.lang === 'ar' ? 1 : 2])}</option>`).join('');
  $('#selMethod').value = S.method;
  $('#selMadhab').innerHTML = `<option value="shafi">${esc(t('shafi'))}</option><option value="hanafi">${esc(t('hanafi'))}</option>`;
  $('#selMadhab').value = S.madhab;
  $('#swAlerts').classList.toggle('on', S.alerts); $('#swAlerts').setAttribute('aria-checked', S.alerts);
  $('#swSound').classList.toggle('on', S.sound); $('#swSound').setAttribute('aria-checked', S.sound);
}
$('#setBtn').onclick = () => { renderSettings(); $('#setSheet').classList.remove('hide'); };
$('#closeSet').onclick = () => $('#setSheet').classList.add('hide');
$('#setSheet').addEventListener('click', e => { if (e.target.id === 'setSheet') $('#setSheet').classList.add('hide'); });
$('#setLocBtn').onclick = locate;
$('#selMethod').onchange = e => { S.method = e.target.value; save(); refreshAll(); };
$('#selMadhab').onchange = e => { S.madhab = e.target.value; save(); refreshAll(); };
$('#swAlerts').onclick = () => {
  S.alerts = !S.alerts; save(); renderSettings();
  try { if (S.alerts && 'Notification' in window && Notification.permission === 'default') Notification.requestPermission(); } catch (e) {}
};
$('#swSound').onclick = () => { S.sound = !S.sound; save(); renderSettings(); unlockAudio(); if (S.sound) chime(); };

/* ---------- nav ---------- */
function show(v) {
  document.querySelectorAll('.view').forEach(x => x.classList.toggle('on', x.id === 'v-' + v));
  document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  $('#heroWrap').classList.toggle('hide', v !== 'home');
  window.scrollTo(0, 0);
  if (v === 'quran' && !curS) renderSurahList();
  if (v === 'adhkar') renderAdhkar();
  if (v === 'qibla') renderQibla();
}
$('#tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(b.dataset.v); });
$('#langBtn').onclick = () => {
  S.lang = S.lang === 'ar' ? 'en' : 'ar'; save(); applyLang(); refreshAll();
  if (S.coords && !S.coords.fallback && S.coords.nameLang !== S.lang) reverseName();
  if (curS) openSurah(curS); else if ($('#v-quran').classList.contains('on')) renderSurahList();
  if ($('#v-adhkar').classList.contains('on')) renderAdhkar();
  renderQibla(); renderSettings();
};
function refreshAll() { renderHero(); renderTimes(); renderDaily(false); }

/* ---------- start ---------- */
applyLang(); setQfs(); pruneDays();
if (!S.coords) { S.coords = null; refreshAll(); renderQibla(); locate(); } else { refreshAll(); renderQibla(); }
let lastDay = dkey();
setInterval(() => {
  if (document.hidden) return;
  tickHero(); checkAlerts();
  if (dkey() !== lastDay) { lastDay = dkey(); dset = null; refreshAll(); }
}, 1000);
setInterval(() => { if (!document.hidden) renderTimes(); }, 60e3);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { refreshAll(); checkAlerts(); } });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
}

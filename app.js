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
  searchSurah:'ابحث باسم السورة أو رقمها أو نص الآية…', morning:'أذكار الصباح', evening:'أذكار المساء', reset:'إعادة',
  tabHome:'الرئيسية', tabQibla:'القبلة', tabQuran:'القرآن', tabAdhkar:'الأذكار',
  settings:'الإعدادات', location:'الموقع', updateLoc:'تغيير المدينة', method:'طريقة الحساب', asrCalc:'حساب العصر',
  inAppAlerts:'تنبيه عند دخول وقت الصلاة (والتطبيق مفتوح)', sound:'صوت التنبيه (نغمة قصيرة)',
  notifNote:'ملاحظة: الآيفون لا يسمح لتطبيقات الويب بإطلاق إشعار والتطبيق مغلق، فالتنبيه يظهر عندما يكون التطبيق مفتوحًا.', theme:'المظهر', thAuto:'تلقائي (حسب الجوال)', thLight:'فاتح (نهاري)', thDark:'داكن (ليلي)',
  done:'تم', credits:'نص القرآن: الرسم العثماني من موسوعة القرآن الكريم (quranenc.com). الترجمة الإنجليزية: محمد مارمادوك بكثال. حساب المواقيت: مكتبة Adhan.',
  snooze:'ذكّرني بعد ٥ دقائق', close:'إغلاق', auto:'تلقائي حسب منطقتك', shafiShort:'الجمهور', hanafiShort:'حنفي', shafi:'الجمهور (شافعي، مالكي، حنبلي)', hanafi:'حنفي',
  fajr:'الفجر', sunrise:'الشروق', dhuhr:'الظهر', jumuah:'الجمعة', asr:'العصر', maghrib:'المغرب', isha:'العشاء',
  next:'الصلاة القادمة', at:'الساعة', methodIs:'طريقة الحساب:', prayedQ:'هل صليت {p}؟', yes:'نعم، صليت', notYet:'ليس بعد', dontForget:'لا تنسَ صلاة {p}، الصلاة نور.',
  timeFor:'حان الآن وقت صلاة {p}', reminder:'تذكير', remind2:'لا تنسَ صلاة {p}',
  qiblaFrom:'اتجاه القبلة {d}° من الشمال', dist:'المسافة إلى الكعبة: {k} كم', aligned:'أنت باتجاه القبلة ✓', calib:'دقة البوصلة ضعيفة: حرّك الجوال على شكل رقم 8 في الهواء عدة مرات، وأبعده عن المعادن وجراب المغناطيس (MagSafe).',
  right:'استدر يمينًا {d}°', left:'استدر يسارًا {d}°', noSensor:'البوصلة غير متاحة هنا. استخدم الدرجة أعلاه مع تطبيق البوصلة في الآيفون.',
  denied:'لم يُسمح بالوصول للبوصلة. فعّلها من إعدادات Safari ثم حاول مجددًا.', compassOn:'البوصلة تعمل',
  cont:'تابع القراءة', modeAyah:'آية بآية', modePage:'صفحات', tafsirBtn:'التفسير', tfTip:'وضع التفسير مفعّل: اضغط على أي كلمة لتظهر معناها وتفسير الآية. الكلمات المنقّطة لها معنى.', tfOnMsg:'تم تفعيل وضع التفسير', tfOffMsg:'تم إيقاف وضع التفسير', wordMeaning:'معنى الكلمة', wordsMeanings:'معاني كلمات الآية', tafsirName:'التفسير الميسر', tfSource:'المصدر: التفسير الميسر، والميسر في غريب القرآن (مجمع الملك فهد لطباعة المصحف الشريف).', aboutSurah:'عن السورة', juz:'الجزء {n}', prevP:'الصفحة السابقة', nextP:'الصفحة التالية', bmTip:'اضغط على أي آية لحفظ موضعك.', bmSaved:'تم حفظ موضعك: {s}، آية {a}', bmRemoved:'تم إلغاء العلامة', verses:'آياتها {n}', mk:'مكية', md:'مدنية', prevS:'السورة السابقة', nextS:'السورة التالية', loading:'جارٍ التحميل…',
  progress:'{d} من {t}', dua:'دعاء', hadith:'حديث شريف', wisdom:'حكمة', paused:'متوقف', swipeHint:'اسحب يمينًا أو يسارًا', loadErr:'تعذّر التحميل، تأكد من الاتصال وحاول مجددًا.',
  myLoc:'موقعي الحالي', friTitle:'جمعة مباركة', kahfQ:'هل قرأت سورة الكهف اليوم؟', openKahf:'افتح سورة الكهف', salQ:'هل صليت على النبي ﷺ؟', salYes:'اللهم صلِّ على محمد ﷺ', friList:'قائمة الجمعة', kahf:'قراءة سورة الكهف', salat:'الصلاة على النبي ﷺ', times:'{n} مرة', salNext:'سيعود التذكير بعد ربع ساعة',
  seasons:'مواسم الصيام', ramadan:'رمضان', ramadanDay:'اليوم {d} من رمضان', white:'الأيام البيض ({m})', ashura:'يوم عاشوراء', tasua:'يوم تاسوعاء', arafah:'يوم عرفة', fitr:'عيد الفطر', adha:'عيد الأضحى', monthu:'صيام {d}', mon:'الاثنين', thu:'الخميس', today:'اليوم', tomorrow:'غدًا', calNote:'حسب تقويم أم القرى، وقد يختلف يومًا حسب رؤية الهلال في بلدك.', untilRam:'باقي على رمضان', dayUnit:'يوم', digits:'الأرقام', digArab:'عربية (١٢٣)', digLatn:'إنجليزية (123)', ayahRes:'نتائج في نص الآيات ({n})', ayahMore:'أول {n} نتيجة فقط، اكتب كلمات أكثر لتضييق البحث.', surahRes:'السور', ayahOf:'آية {n}', searching:'جارٍ البحث في الآيات…', makkah:'مكة المكرمة', pickCity:'اختر مدينتك', pickTitle:'اختر المدينة', searchCity:'ابحث عن مدينة أو دولة…', useGps:'استخدم موقعي الحالي (GPS)', manual:'مدينتك مش موجودة؟ اضغط هنا', saveCoords:'حفظ الموقع', badCoords:'ما قدرت أقرأ الإحداثيات. الصقها متل المثال: \u206621.422487, 39.826206\u2069', g1:'افتح تطبيق خرائط جوجل (Google Maps) وحدّد مكانك.', g2:'اضغط مطوّلًا على مكانك على الخريطة، فيظهر دبوس أحمر.', g3:'بتطلع الإحداثيات (رقمين) فوق بخانة البحث أو تحت بالبطاقة. اضغط عليها مطوّلًا وانسخها. وعالكمبيوتر: كليك يمين على المكان، ثم اضغط على الأرقام لتنسخها.', g4:'ارجع هون، والصقها بالخانة تحت، واضغط «حفظ الموقع».', gEx:'مثال: \u206621.422487, 39.826206\u2069', paste:'لصق', pasteHint:'اضغط مطوّلًا على الخانة واختر «لصق».', placeName:'اسم المكان (اختياري)، مثلًا: بيتي', coordOk:'✓ تمام: {c} · التوقيت: {z}', pickMsg:'اختر مدينتك لتظهر مواقيت الصلاة الصحيحة. المواقيت الآن حسب مكة المكرمة.', gpsFail:'تعذّر تحديد الموقع، اختر مدينتك من القائمة.', customLoc:'موقع مخصص', locating:'جارٍ تحديد الموقع…', counterDone:'تم ✓', noResults:'لا توجد نتائج'},
 en: {appName:'Rafiq', fallbackMsg:"Couldn't get your location, so times are for Makkah for now.", useMyLoc:'Use my location',
  todayTimes:"Today's prayer times", calTitle:'Adhan alerts on a locked phone',
  calDesc:'Add 30 days of prayer times to your iPhone Calendar, with an alert at each prayer that reaches you even when the phone is locked. Repeat every month.',
  calBtn:'Add prayer times to Calendar', calHelp:"If Calendar didn't open: open the link in Safari, tap the button again, then choose “Add All”.",
  startCompass:'Start compass', compassTip:'Hold the phone flat, away from metal and magnets.',
  searchSurah:'Search surah name, number, or verse text…', morning:'Morning', evening:'Evening', reset:'Reset',
  tabHome:'Home', tabQibla:'Qibla', tabQuran:'Quran', tabAdhkar:'Adhkar',
  settings:'Settings', location:'Location', updateLoc:'Change city', method:'Calculation method', asrCalc:'Asr calculation',
  inAppAlerts:'Alert at prayer time (while app is open)', sound:'Alert sound (short chime)',
  notifNote:"Note: iPhone doesn't let web apps send notifications while closed, so alerts show while the app is open.", theme:'Appearance', thAuto:'Automatic (match phone)', thLight:'Light', thDark:'Dark',
  done:'Done', credits:"Qur'an text: Uthmani script from The Noble Qur'an Encyclopedia (quranenc.com). English translation: Marmaduke Pickthall. Prayer times: Adhan library.",
  snooze:'Remind me in 5 min', close:'Close', auto:'Automatic for your region', shafiShort:'Standard', hanafiShort:'Hanafi', shafi:"Standard (Shafi'i, Maliki, Hanbali)", hanafi:'Hanafi',
  fajr:'Fajr', sunrise:'Sunrise', dhuhr:'Dhuhr', jumuah:"Jumu'ah", asr:'Asr', maghrib:'Maghrib', isha:'Isha',
  next:'Next prayer', at:'at', methodIs:'Method:', prayedQ:'Did you pray {p}?', yes:'Yes, I prayed', notYet:'Not yet', dontForget:"Don't forget to pray {p}. Prayer is light.",
  timeFor:"It's time for {p}", reminder:'Reminder', remind2:"Don't forget {p}",
  qiblaFrom:'Qibla is {d}° from north', dist:'Distance to the Kaaba: {k} km', aligned:'You are facing the Qibla ✓', calib:'Low compass accuracy: wave the phone in a figure 8 a few times, away from metal and magnetic (MagSafe) cases.',
  right:'Turn right {d}°', left:'Turn left {d}°', noSensor:'Compass not available here. Use the degree above with the iPhone Compass app.',
  denied:'Compass access was denied. Allow Motion & Orientation in Safari settings and try again.', compassOn:'Compass on',
  cont:'Continue reading', modeAyah:'Verse by verse', modePage:'Pages', tafsirBtn:'Tafsir', tfTip:'Tafsir mode is on: tap any word to see its meaning and the verse tafsir (Arabic). Dotted words have a meaning.', tfOnMsg:'Tafsir mode on', tfOffMsg:'Tafsir mode off', wordMeaning:'Word meaning', wordsMeanings:'Word meanings in this verse', tafsirName:'Al-Tafsir al-Muyassar', tfSource:'Source: Al-Tafsir al-Muyassar and Al-Muyassar fi Gharib al-Quran (King Fahd Complex).', aboutSurah:'About the surah', juz:'Juz {n}', prevP:'Previous page', nextP:'Next page', bmTip:'Tap any verse to save your place.', bmSaved:'Saved your place: {s}, verse {a}', bmRemoved:'Bookmark removed', verses:'{n} verses', mk:'Meccan', md:'Medinan', prevS:'Previous surah', nextS:'Next surah', loading:'Loading…',
  progress:'{d} of {t}', dua:'Supplication', hadith:'Hadith', wisdom:'Wisdom', paused:'Paused', swipeHint:'Swipe left or right', loadErr:"Couldn't load. Check your connection and try again.",
  myLoc:'My location', friTitle:"Jumu'ah Mubarak", kahfQ:'Did you read Surat al-Kahf today?', openKahf:'Open Surat al-Kahf', salQ:'Did you send blessings on the Prophet ﷺ?', salYes:'Allahumma salli ala Muhammad ﷺ', friList:'Friday checklist', kahf:'Read Surat al-Kahf', salat:'Blessings on the Prophet ﷺ', times:'{n}×', salNext:"I'll remind you again in 15 minutes",
  seasons:'Fasting days', ramadan:'Ramadan', ramadanDay:'Day {d} of Ramadan', white:'White days ({m})', ashura:'Day of Ashura', tasua:"Day of Tasu'a", arafah:'Day of Arafah', fitr:'Eid al-Fitr', adha:'Eid al-Adha', monthu:'{d} fast', mon:'Monday', thu:'Thursday', today:'Today', tomorrow:'Tomorrow', calNote:'Based on the Umm al-Qura calendar; may differ by a day with local moon sighting.', untilRam:'Until Ramadan', dayUnit:'days', digits:'Numbers', digArab:'Arabic (١٢٣)', digLatn:'English (123)', ayahRes:'Matches in verses ({n})', ayahMore:'Showing the first {n} only. Type more words to narrow it down.', surahRes:'Surahs', ayahOf:'verse {n}', searching:'Searching verses…', makkah:'Makkah', pickCity:'Choose your city', pickTitle:'Choose a city', searchCity:'Search city or country…', useGps:'Use my current location (GPS)', manual:'City not listed? Tap here', saveCoords:'Save location', badCoords:"Couldn't read the coordinates. Paste them like the example: 21.422487, 39.826206", g1:'Open Google Maps.', g2:'Press and hold on your location until a red pin appears.', g3:'The coordinates (two numbers) show in the search bar at the top or in the card at the bottom. Press and hold to copy them. On a computer: right-click the place, then click the numbers to copy.', g4:'Come back here, paste them below, and tap “Save location”.', gEx:'Example: 21.422487, 39.826206', paste:'Paste', pasteHint:'Press and hold the box and choose “Paste”.', placeName:'Place name (optional), e.g. Home', coordOk:'✓ Got it: {c} · Time zone: {z}', pickMsg:'Choose your city to see the correct prayer times. Times are for Makkah for now.', gpsFail:"Couldn't get your location. Choose your city from the list.", customLoc:'Custom location', locating:'Locating…', counterDone:'Done ✓', noResults:'No results'}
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
let S = {qmode:'ayah', tafsir:false, madhab:'auto', fri:{}, theme:'auto', lang:'ar', coords:null, method:'auto', alerts:true, sound:true, prayed:{}, alerted:{}, asked:{}, dk:{}, lastSurah:null, qfs:26, snooze:null};
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
if (!S.madhabV2) { if (S.madhab === 'shafi') S.madhab = 'auto'; S.madhabV2 = true; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const t = (k, v = {}) => (T[S.lang][k] ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x]);
const nu = () => S.digits || (S.lang === 'ar' ? 'arab' : 'latn');
const loc = () => (S.lang === 'ar' ? 'ar' : 'en-US') + '-u-nu-' + nu();
const dig = x => nu() === 'arab' ? String(x).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) : String(x).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const num = n => Number(n).toLocaleString(loc());
const dkeyCivil = d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const dkey = (inst = new Date()) => dkeyCivil(cityDay(inst));
let DEVTZ = 'UTC'; try { DEVTZ = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) {}
const TZ = () => (S.coords && S.coords.tz) || DEVTZ;
function cityDay(inst = new Date()) {
  let y, m, d;
  try { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', {timeZone: TZ(), year:'numeric', month:'numeric', day:'numeric'}).formatToParts(inst).map(x => [x.type, x.value])); y = +p.year; m = +p.month; d = +p.day; }
  catch (e) { y = inst.getFullYear(); m = inst.getMonth() + 1; d = inst.getDate(); }
  return new Date(y, m - 1, d, 12);
}
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12);
const fmtTime = d => { try { return new Intl.DateTimeFormat(loc(), {hour:'numeric', minute:'2-digit', timeZone: TZ()}).format(d); } catch (e) { return new Intl.DateTimeFormat(loc(), {hour:'numeric', minute:'2-digit'}).format(d); } };
const pad = n => String(n).padStart(2, '0');

/* ---------- prayer calc ---------- */
function autoMethod() {
  const tz = TZ();
  const m = {'Asia/Riyadh':'UmmAlQura','Asia/Aden':'UmmAlQura','Asia/Dubai':'Dubai','Asia/Muscat':'Dubai','Asia/Qatar':'Qatar','Asia/Bahrain':'Qatar',
    'Asia/Kuwait':'Kuwait','Africa/Cairo':'Egyptian','Asia/Karachi':'Karachi','Europe/Istanbul':'Turkey','Asia/Tehran':'Tehran',
    'Asia/Singapore':'Singapore','Asia/Kuala_Lumpur':'Singapore','Asia/Jakarta':'Singapore'};
  if (m[tz]) return m[tz];
  if (/^America\/(?!Argentina|Sao_Paulo|Bogota|Lima|Santiago|Caracas)/.test(tz)) return 'NorthAmerica';
  return 'MuslimWorldLeague';
}
const HANAFI_TZ = ['Asia/Karachi','Asia/Kolkata','Asia/Calcutta','Asia/Dhaka','Asia/Kabul','Europe/Istanbul','Asia/Tashkent','Asia/Samarkand','Asia/Dushanbe','Asia/Bishkek','Asia/Almaty'];
const autoMadhab = () => HANAFI_TZ.includes(TZ()) ? 'hanafi' : 'shafi';
const madhabName = () => S.madhab === 'auto' ? autoMadhab() : S.madhab;
const methodName = () => S.method === 'auto' ? autoMethod() : S.method;
const coords = () => S.coords || {...MAKKAH, fallback: true};
function times(date) {
  const c = new adhan.Coordinates(coords().lat, coords().lng);
  const p = adhan.CalculationMethod[methodName()]();
  p.madhab = madhabName() === 'hanafi' ? adhan.Madhab.Hanafi : adhan.Madhab.Shafi;
  try { p.highLatitudeRule = adhan.HighLatitudeRule.recommended(c); } catch (e) {}
  return new adhan.PrayerTimes(c, date, p);
}
const PR = ['fajr','dhuhr','asr','maghrib','isha'];
const pname = (p, d = new Date()) => p === 'dhuhr' && d.getDay() === 5 ? t('jumuah') : t(p);
function nextPrayer(now) {
  const day = cityDay(now), pt = times(day);
  for (const p of PR) if (pt[p] > now) return {p, at: pt[p], day};
  const tm = addDays(day, 1);
  return {p: 'fajr', at: times(tm).fajr, day: tm};
}
function currentPrayer(now) {
  const pt = times(cityDay(now)); let cur = null;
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
  const place = placeName();
  let hij = '';
  try { hij = new Intl.DateTimeFormat((S.lang === 'ar' ? 'ar-SA' : 'en') + '-u-ca-islamic-umalqura-nu-' + nu(), {day:'numeric', month:'long', year:'numeric', timeZone: TZ()}).format(now); } catch (e) {}
  let greg = ''; try { greg = new Intl.DateTimeFormat(loc(), {weekday:'long', day:'numeric', month:'long', timeZone: TZ()}).format(now); } catch (e) {}
  $('#heroWrap').innerHTML = `<div class="hero">
    <button class="loc" id="heroLoc">${pinSvg}<span>${esc(place)}</span><span style="opacity:.7">▾</span></button>
    <div class="dates">${esc(greg)}${hij ? ' · ' + esc(hij) : ''}</div>
    <div class="nxt">${esc(t('next'))}</div>
    <div class="nm" id="hNm"></div>
    <div class="cd" id="hCd"></div>
    <div class="at" id="hAt"></div></div>`;
  $('#heroLoc').onclick = openPicker;
  tickHero();
}
function tickHero() {
  const now = new Date(), n = nextPrayer(now);
  const s = Math.max(0, Math.floor((n.at - now) / 1000));
  const nm = $('#hNm'); if (!nm) return;
  nm.textContent = pname(n.p, n.day);
  const cd = `${pad(Math.floor(s / 3600))}:${pad(Math.floor(s % 3600 / 60))}:${pad(s % 60)}`;
  $('#hCd').textContent = dig(cd);
  $('#hAt').textContent = `${t('at')} ${fmtTime(n.at)}`;
}
function renderTimes() {
  const now = new Date(), day = cityDay(now), pt = times(day), dk = dkey(now), cur = currentPrayer(now);
  const pr = S.prayed[dk] || {};
  $('#plist').innerHTML = ['fajr','sunrise','dhuhr','asr','maghrib','isha'].map(p => `
    <li class="${p === 'sunrise' ? 'sun' : ''} ${cur && cur.p === p ? 'now' : ''}">
      <button class="chk ${pr[p] ? 'on' : ''}" data-p="${p}" aria-label="${esc(pname(p))}" aria-pressed="${!!pr[p]}"><span>${pr[p] ? chkSvg : ''}</span></button>
      <span class="n">${esc(pname(p, day))}</span><span class="t">${esc(fmtTime(pt[p]))}</span></li>`).join('');
  const mm = METHODS.find(m => m[0] === methodName());
  $('#methodLine').textContent = `${t('methodIs')} ${mm ? mm[S.lang === 'ar' ? 1 : 2] : ''} · ${t(madhabName())}`;
  $('#locNotice').classList.toggle('hide', !!(S.coords && !S.coords.fallback));
  renderAsk(); renderFriday(); renderSeasons();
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
  if (!cur || (S.prayed[dk] || {})[cur.p] || now - cur.at < 15 * 60e3) { box.innerHTML = ''; return; }
  const later = !!a[cur.p], pn = pname(cur.p, cityDay(now));
  box.innerHTML = `<div class="card ask ${later ? 'later' : ''}"><div class="h2">${esc(t('prayedQ', {p: pn}))}</div>
    ${later ? `<div class="remind">${esc(t('dontForget', {p: pn}))}</div>` : ''}
    <div class="row"><button class="btn" id="askYes">${esc(t('yes'))}</button><button class="btn gh" id="askNo">${esc(t('notYet'))}</button></div></div>`;
  $('#askYes').onclick = () => { (S.prayed[dk] = S.prayed[dk] || {})[cur.p] = true; save(); renderTimes(); };
  $('#askNo').onclick = () => {
    (S.asked[dk] = S.asked[dk] || {})[cur.p] = true; save(); renderAsk();
    const r = $('#askPrayed .remind'); if (r) { r.classList.remove('pulse'); void r.offsetWidth; r.classList.add('pulse'); }
  };
}
function pruneDays() {
  const keep = new Set([0, 1, 2].map(i => dkeyCivil(addDays(cityDay(), -i))));
  for (const k of ['prayed','alerted','asked','dk','fri']) for (const d of Object.keys(S[k])) if (!keep.has(d)) delete S[k][d];
}

/* friday */
function renderFriday() {
  const box = $('#friday'), day = cityDay();
  if (day.getDay() !== 5) { box.innerHTML = ''; return; }
  const dk = dkey(), f = (S.fri[dk] = S.fri[dk] || {kahf: false, sal: 0, salAt: 0});
  const salDue = Date.now() - (f.salAt || 0) >= 15 * 60e3;
  let h = `<div class="card fri"><div class="h2">${esc(t('friTitle'))}</div>`;
  if (!f.kahf) h += `<div class="fq"><div class="fqt">${esc(t('kahfQ'))}</div><div class="row"><button class="btn" id="kahfYes">${esc(t('yes').split('،')[0].split(',')[0])}</button><button class="btn gh" id="kahfOpen">${esc(t('openKahf'))}</button></div></div>`;
  if (salDue) h += `<div class="fq"><div class="fqt">${esc(t('salQ'))}</div><div class="row"><button class="btn gold" id="salYes">${esc(t('salYes'))}</button></div></div>`;
  h += `<div class="flist"><div class="small mute" style="font-weight:600">${esc(t('friList'))}</div>
    <button class="fi" id="fiKahf"><span class="chk ${f.kahf ? 'on' : ''}"><span>${f.kahf ? chkSvg : ''}</span></span><span style="flex:1">${esc(t('kahf'))}</span></button>
    <div class="fi"><span class="chk ${f.sal ? 'on' : ''}"><span>${f.sal ? chkSvg : ''}</span></span><span style="flex:1">${esc(t('salat'))}</span><span class="mute small">${f.sal ? esc(t('times', {n: num(f.sal)})) : ''}</span></div></div></div>`;
  box.innerHTML = h;
  const ky = $('#kahfYes'); if (ky) ky.onclick = () => { f.kahf = true; save(); renderFriday(); };
  const ko = $('#kahfOpen'); if (ko) ko.onclick = () => { show('quran'); loadSurahs().then(() => openSurah(18)); };
  const sy = $('#salYes'); if (sy) sy.onclick = () => { f.sal = (f.sal || 0) + 1; f.salAt = Date.now(); save(); renderFriday(); toast(t('salNext')); };
  $('#fiKahf').onclick = () => { f.kahf = !f.kahf; save(); renderFriday(); };
}

/* seasons */
const hijCache = {};
function hijri(d) {
  const k = dkeyCivil(d); if (hijCache[k]) return hijCache[k];
  let r = null;
  try {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', {day:'numeric', month:'numeric', year:'numeric', timeZone:'UTC'}).formatToParts(new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 12))).map(x => [x.type, x.value]));
    r = {d: +p.day, m: +p.month};
  } catch (e) {}
  return hijCache[k] = r;
}
function hMonthName(d) { try { return new Intl.DateTimeFormat((S.lang === 'ar' ? 'ar-SA' : 'en') + '-u-ca-islamic-umalqura', {month:'long', timeZone:'UTC'}).format(new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate(), 12))); } catch (e) { return ''; } }
function inDays(n) {
  if (n === 0) return t('today'); if (n === 1) return t('tomorrow');
  if (S.lang !== 'ar') return `in ${n} days`;
  if (n === 2) return 'بعد يومين';
  return `بعد ${num(n)} ${n <= 10 ? 'أيام' : 'يومًا'}`;
}
function renderSeasons() {
  const box = $('#seasons'), base = cityDay();
  if (!hijri(base)) { box.innerHTML = ''; return; }
  const ev = []; let ram = null, ramDay = null;
  for (let i = 0; i < 400; i++) {
    const d = addDays(base, i), h = hijri(d); if (!h) continue;
    if (h.m === 9 && i === 0) ramDay = h.d;
    if (h.m === 9 && h.d === 1 && ram == null && i > 0) ram = i;
    if (i > 30) { if (ram != null) break; continue; }
    if (h.m === 1 && h.d === 9) ev.push([i, t('tasua')]);
    if (h.m === 1 && h.d === 10) ev.push([i, t('ashura')]);
    if (h.m === 12 && h.d === 9) ev.push([i, t('arafah')]);
    if (h.m === 10 && h.d === 1) ev.push([i, t('fitr')]);
    if (h.m === 12 && h.d === 10) ev.push([i, t('adha')]);
    if (h.m !== 9 && h.d >= 13 && h.d <= 15 && !(h.m === 12 && h.d === 13)) {
      if (h.d === 13 || (h.m === 12 && h.d === 14) || i === 0) ev.push([i, t('white', {m: hMonthName(d)}) + (i === 0 && h.d > 13 ? ` · ${num(h.d)}` : '')]);
    }
    if (i <= 1 && h.m !== 9 && (d.getDay() === 1 || d.getDay() === 4) && i === 1) ev.push([i, t('monthu', {d: t(d.getDay() === 1 ? 'mon' : 'thu')})]);
  }
  ev.sort((a, b) => a[0] - b[0]);
  const list = ev.slice(0, 5);
  const ramHtml = ramDay ? `<div class="ram"><div class="rl">${esc(t('ramadan'))}</div><div class="rn">${esc(t('ramadanDay', {d: num(ramDay)}))}</div></div>`
    : ram != null ? `<div class="ram"><div class="rl">${esc(t('untilRam'))}</div><div class="rn"><b>${esc(num(ram))}</b> ${esc(t('dayUnit'))}</div></div>` : '';
  box.innerHTML = `<div class="card"><div class="h2">${esc(t('seasons'))}</div>${ramHtml}
    ${list.map(([i, n]) => `<div class="ev ${i === 0 ? 'now' : ''}"><span>${esc(n)}</span><span class="when">${esc(inDays(i))}</span></div>`).join('')}
    <p class="small mute" style="margin:8px 0 0">${esc(t('calNote'))}</p></div>`;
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
    $('#dpause').textContent = dPaused ? t('paused') : t('swipeHint');
    $('#ddots').innerHTML = C.daily.map((_, i) => `<i class="${i === di ? 'on' : ''}"></i>`).join('');
    tx.style.opacity = 1; $('#den').style.opacity = .85;
  };
  if (fade) { tx.style.opacity = 0; $('#den').style.opacity = 0; setTimeout(draw, 350); } else draw();
}
let dLast = Date.now();
setInterval(() => { if (!dPaused && Date.now() - dLast >= 5000 && !document.hidden && $('#v-home').classList.contains('on')) { dLast = Date.now(); di = (di + 1) % C.daily.length; renderDaily(true); } }, 250);
let sx = null, sy = null, swiped = false;
function stepDaily(dir) {
  di = (di + dir + C.daily.length) % C.daily.length; dLast = Date.now();
  const tx = $('#dtx'), en = $('#den'), off = (S.lang === 'ar' ? -1 : 1) * dir * 40;
  [tx, en].forEach(el => { el.style.transition = 'none'; el.style.transform = `translateX(${off}px)`; el.style.opacity = 0; });
  renderDaily(false);
  requestAnimationFrame(() => requestAnimationFrame(() => [tx, en].forEach(el => { el.style.transition = 'transform .3s ease, opacity .3s ease'; el.style.transform = ''; el.style.opacity = el === en ? .85 : 1; })));
}
const dc = $('#daily');
dc.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; swiped = false; }, {passive: true});
dc.addEventListener('touchmove', e => {
  if (sx == null) return;
  const dx = e.touches[0].clientX - sx, dy = e.touches[0].clientY - sy;
  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) {
    swiped = true; sx = null;
    // RTL: finger moving right shows next; LTR: finger moving left shows next
    const next = S.lang === 'ar' ? dx > 0 : dx < 0;
    stepDaily(next ? 1 : -1);
  }
}, {passive: true});
dc.addEventListener('touchend', () => { sx = null; });
let mx = null;
dc.addEventListener('mousedown', e => { mx = e.clientX; swiped = false; });
dc.addEventListener('mouseup', e => { if (mx == null) return; const dx = e.clientX - mx; mx = null; if (Math.abs(dx) > 45) { swiped = true; stepDaily((S.lang === 'ar' ? dx > 0 : dx < 0) ? 1 : -1); } });
dc.addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') stepDaily(((e.key === 'ArrowLeft') === (S.lang === 'ar')) ? 1 : -1); });
dc.addEventListener('click', () => { if (swiped) { swiped = false; return; } dPaused = !dPaused; renderDaily(false); });

/* ---------- location ---------- */
const CITIES = window.RAFIQ_CITIES || [];
function placeName() {
  const c = S.coords;
  if (!c || c.fallback) return t('makkah');
  if (c.city) return S.lang === 'ar' ? `${c.city[0]}، ${c.city[2]}` : `${c.city[1]}, ${c.city[3]}`;
  return c.name || (c.gps ? t('myLoc') : t('customLoc'));
}
function setCoords(c) { S.coords = c; dset = null; save(); refreshAll(); renderQibla(); renderSettings(); if ($('#v-adhkar').classList.contains('on')) renderAdhkar(); }
function locate() {
  const msg = $('#pickMsg');
  if (!navigator.geolocation) { msg.textContent = t('gpsFail'); return; }
  msg.textContent = t('locating');
  navigator.geolocation.getCurrentPosition(pos => {
    msg.textContent = '';
    setCoords({lat: pos.coords.latitude, lng: pos.coords.longitude, tz: DEVTZ, gps: true, name: ''});
    closePicker(); reverseName();
  }, () => { msg.textContent = t('gpsFail'); }, {enableHighAccuracy: false, timeout: 15000, maximumAge: 3 * 3600e3});
}
function reverseName() {
  const c = S.coords; if (!c || !c.gps) return;
  fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${c.lat}&longitude=${c.lng}&localityLanguage=${S.lang}`)
    .then(r => r.json()).then(j => {
      const n = [j.city || j.locality, j.countryName].filter(Boolean).join(S.lang === 'ar' ? '، ' : ', ');
      if (n && S.coords === c) { c.name = n; c.nameLang = S.lang; save(); renderHero(); renderSettings(); }
    }).catch(() => {});
}
function renderCities() {
  const q = $('#citySearch').value.trim(), qa = normAr(q), qe = normEn(q);
  const list = CITIES.map((c, i) => [c, i]).filter(([c]) => !q || (qa && (normAr(c[0]).includes(qa) || normAr(c[2]).includes(qa))) || (qe && (normEn(c[1]).includes(qe) || normEn(c[3]).includes(qe))));
  const cur = S.coords && S.coords.city;
  $('#cityList').innerHTML = list.length ? list.map(([c, i]) => `<li><button data-c="${i}" class="${cur && cur[1] === c[1] && cur[3] === c[3] ? 'on' : ''}"><span class="cn">${esc(S.lang === 'ar' ? c[0] : c[1])}</span><span class="cc">${esc(S.lang === 'ar' ? c[2] : c[3])}</span></button></li>`).join('')
    : `<li class="mute" style="padding:14px">${esc(t('noResults'))}</li>`;
}
function openPicker() {
  $('#pickSheet').classList.remove('hide'); $('#setSheet').classList.add('hide');
  $('#citySearch').value = ''; $('#pickMsg').textContent = ''; renderCities();
}
function closePicker() { $('#pickSheet').classList.add('hide'); }
$('#citySearch').addEventListener('input', () => { renderCities(); const sc = $('#pickSheet .pickscroll'); if (sc) sc.scrollTop = 0; });
$('#cityList').addEventListener('click', e => {
  const b = e.target.closest('[data-c]'); if (!b) return;
  const c = CITIES[+b.dataset.c];
  setCoords({lat: c[4], lng: c[5], tz: c[6], city: [c[0], c[1], c[2], c[3]]}); closePicker();
});
$('#gpsBtn').addEventListener('click', locate);
$('#pickClose').addEventListener('click', closePicker);
$('#pickSheet').addEventListener('click', e => { if (e.target.id === 'pickSheet') closePicker(); });
function parseCoords(raw) {
  let x = String(raw || '').trim();
  if (!x) return null;
  x = x.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
       .replace(/٫/g, '.').replace(/[،؛]/g, ',').replace(/[−–—]/g, '-').replace(/‏|‎|؜/g, '');
  let m = x.match(/@(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)/) || x.match(/[?&](?:q|query|ll|center|destination)=(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/);
  let la, lo;
  if (m) { la = +m[1]; lo = +m[2]; }
  else {
    const dms = [...x.matchAll(/(\d+(?:\.\d+)?)\s*°\s*(?:(\d+(?:\.\d+)?)\s*['′’]\s*)?(?:(\d+(?:\.\d+)?)\s*["″”]\s*)?\s*([NSEWnsewشجقغ])/g)];
    if (dms.length >= 2) {
      const v = d => { let n = +d[1] + (+(d[2] || 0)) / 60 + (+(d[3] || 0)) / 3600; if (/[SWswجغ]/.test(d[4])) n = -n; return {n, lat: /[NSnsشج]/.test(d[4])}; };
      const a = v(dms[0]), b2 = v(dms[1]);
      la = a.lat ? a.n : b2.n; lo = a.lat ? b2.n : a.n;
    } else {
      const nums = x.match(/-?\d+(?:\.\d+)?/g);
      if (!nums || nums.length < 2) return null;
      la = +nums[0]; lo = +nums[1];
    }
  }
  if (!isFinite(la) || !isFinite(lo) || Math.abs(la) > 90 || Math.abs(lo) > 180) return null;
  return {lat: Math.round(la * 1e6) / 1e6, lng: Math.round(lo * 1e6) / 1e6};
}
function guessTz(la, lo) {
  let best = null, bd = 1e9; const rad = v => v * Math.PI / 180;
  for (const c of CITIES) {
    const h = Math.sin(rad(c[4] - la) / 2) ** 2 + Math.cos(rad(la)) * Math.cos(rad(c[4])) * Math.sin(rad(c[5] - lo) / 2) ** 2;
    const d = 2 * 6371 * Math.asin(Math.sqrt(h)); if (d < bd) { bd = d; best = c; }
  }
  return bd < 1500 ? best[6] : DEVTZ;
}
function coordPreview() {
  const p = parseCoords($('#inCoords').value), el = $('#coordPrev');
  if (!$('#inCoords').value.trim()) { el.textContent = ''; return null; }
  if (!p) { el.style.color = '#c0392b'; el.textContent = t('badCoords'); return null; }
  el.style.color = 'var(--ok)';
  el.textContent = t('coordOk', {c: `⁦${dig(p.lat)}, ${dig(p.lng)}⁩`, z: guessTz(p.lat, p.lng)});
  return p;
}
$('#inCoords').addEventListener('input', coordPreview);
$('#pasteBtn').addEventListener('click', async () => {
  try { const txt = await navigator.clipboard.readText(); if (txt) { $('#inCoords').value = txt; coordPreview(); return; } } catch (e) {}
  $('#inCoords').focus(); $('#pickMsg').textContent = t('pasteHint');
});
$('#saveCoords').addEventListener('click', () => {
  const p = coordPreview();
  if (!p) { $('#coordPrev').style.color = '#c0392b'; $('#coordPrev').textContent = t('badCoords'); return; }
  const nm = $('#inName').value.trim().slice(0, 40);
  setCoords({lat: p.lat, lng: p.lng, tz: guessTz(p.lat, p.lng), name: nm}); closePicker();
  $('#inCoords').value = ''; $('#inName').value = ''; $('#coordPrev').textContent = '';
});
$('#retryLoc').addEventListener('click', openPicker);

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
  const pt = times(cityDay(now)); S.alerted[dk] = S.alerted[dk] || {};
  for (const p of PR) {
    const dt = now - pt[p];
    if (dt >= 0 && dt < 10 * 60e3 && !S.alerted[dk][p]) { S.alerted[dk][p] = true; save(); showAlert(p, false); renderTimes(); break; }
  }
}

/* ---------- qibla ---------- */
let qBearing = 0, heading = null, compassOn = false, roseAngle = null, hAcc = null;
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
  $('#qsub').textContent = `${placeName()} · ${t('qiblaFrom', {d: num(Math.round(qBearing))})} · ${t('dist', {k: num(km)})}`;
  $('#needle').setAttribute('transform', `rotate(${qBearing} 100 100)`);
  drawCompass();
}
function drawCompass() {
  const st = $('#qstate');
  if (heading == null) { $('#rose').style.transform = ''; if (compassOn) st.textContent = ''; return; }
  const target = -heading;
  if (roseAngle == null) roseAngle = target;
  else { let d = ((target - roseAngle) % 360 + 540) % 360 - 180; roseAngle += d; }
  $('#rose').style.transform = `rotate(${roseAngle}deg)`;
  const diff = ((qBearing - heading + 540) % 360) - 180, ad = Math.round(Math.abs(diff));
  st.classList.toggle('ok', ad <= 5);
  st.textContent = ad <= 5 ? t('aligned') : diff > 0 ? t('right', {d: num(ad)}) : t('left', {d: num(ad)});
  $('#qacc').textContent = (hAcc != null && (hAcc < 0 || hAcc > 20)) ? t('calib') : '';
}
function onOrient(e) {
  let hd = null;
  if (typeof e.webkitCompassHeading === 'number') { hd = e.webkitCompassHeading; hAcc = typeof e.webkitCompassAccuracy === 'number' ? e.webkitCompassAccuracy : null; }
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
const arDigits = n => dig(n);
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
    ${S.lang === 'en' ? `<span class="sar">${esc(s.ar)}</span>` : ''}</button></li>`).join('') : (q.length >= 3 ? '' : `<li class="mute" style="padding:14px">${esc(t('noResults'))}</li>`);
  $('#slistCard').classList.toggle('hide', !list.length && q.length >= 3);
  const mk = S.mark, ls = mk ? SUR[mk.s - 1] : (S.lastSurah && SUR[S.lastSurah - 1]);
  $('#contRead').innerHTML = ls ? `<button class="card cont" data-s="${ls.n}" ${mk ? `data-a="${mk.a}"` : ''} style="width:100%;text-align:start">
    <span class="bm">${bmSvg}</span><span style="flex:1"><span class="small mute" style="display:block">${esc(t('cont'))}</span>
    <span style="font-weight:700">${esc(S.lang === 'ar' ? 'سورة ' + ls.ar : ls.tr)}${mk ? ' · ' + esc(t('ayahOf', {n: num(mk.a)})) : ''}</span></span>
    <span class="btn">${esc(S.lang === 'ar' ? 'افتح' : 'Open')}</span></button>` : '';
}
let QS = null, qTimer = null, qSeq = 0;
const bmSvg = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1z"/></svg>';
let toastT = null;
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2200); }
const normQ = s => s.replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/\s+/g, ' ').trim();
async function searchAyat() {
  const seq = ++qSeq, raw = $('#qsearch').value.trim(), box = $('#ayahRes');
  const isAr = /[\u0600-\u06FF]/.test(raw), q = isAr ? normQ(raw) : raw.toLowerCase().replace(/\s+/g, ' ');
  if (q.replace(/\s/g, '').length < 3 || /^[0-9٠-٩]+$/.test(q)) { box.innerHTML = ''; return; }
  box.innerHTML = `<p class="small mute">${esc(t('searching'))}</p>`;
  try {
    if (!QAR) QAR = await getJSON('data/quran-ar.json');
    if (isAr && !QS) QS = await getJSON('data/quran-search.json');
    if (!isAr && !QEN) QEN = await getJSON('data/quran-en.json');
  } catch (e) { if (seq === qSeq) box.innerHTML = `<p class="small mute">${esc(t('loadErr'))}</p>`; return; }
  if (seq !== qSeq) return;
  const src = isAr ? QS : QEN, hits = [];
  for (let s = 0; s < 114; s++) for (let a = 0; a < src[s].length; a++) if ((isAr ? src[s][a] : src[s][a].toLowerCase()).includes(q)) hits.push([s, a]);
  const MAX = 60, shown = hits.slice(0, MAX);
  box.innerHTML = hits.length ? `<div class="h2" style="margin-top:16px">${esc(t('ayahRes', {n: num(hits.length)}))}</div>
    <div class="card" style="padding:4px 14px">${shown.map(([s, a]) => `<button class="ares" data-s="${s + 1}" data-a="${a + 1}">
      <span class="ameta">${esc(S.lang === 'ar' ? 'سورة ' + SUR[s].ar : SUR[s].tr)} · ${esc(t('ayahOf', {n: num(a + 1)}))}</span>
      <span class="atext">${esc(QAR[s][a])}</span>${!isAr ? `<span class="aen">${esc(QEN[s][a])}</span>` : ''}</button>`).join('')}</div>
    ${hits.length > MAX ? `<p class="small mute">${esc(t('ayahMore', {n: num(MAX)}))}</p>` : ''}` : '';
}
$('#qsearch').addEventListener('input', () => { renderSurahList(); clearTimeout(qTimer); qTimer = setTimeout(searchAyat, 300); });
$('#v-quran').addEventListener('click', e => { if (e.target.closest('#qRead')) return; const b = e.target.closest('[data-s]'); if (b) openSurah(+b.dataset.s, b.dataset.a ? +b.dataset.a : 0); });
/* reader: ayah mode + page mode + tafsir */
let PAGES = null, curP = null; const TF = {};
const TCH = [1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5, 5, 5, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 8, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10, 10];
async function getTafsir(n) { if (!TF[n]) { const d = await getJSON(`data/tafsir/t${TCH[n - 1]}.json`); for (const k in d) TF[k] = d[k]; } return TF[n]; }
function pageOf(s, a) {
  let lo = 0, hi = PAGES.length - 1;
  while (lo < hi) { const m = (lo + hi + 1) >> 1, p = PAGES[m]; if (p[0] < s || (p[0] === s && p[1] <= a)) lo = m; else hi = m - 1; }
  return lo + 1;
}
function pageAyahs(p) {
  const out = [], st = PAGES[p - 1], en = PAGES[p] || [115, 1];
  let s = st[0], a = st[1];
  while (s < en[0] || (s === en[0] && a < en[1])) { out.push([s, a]); a++; if (a > QAR[s - 1].length) { s++; a = 1; if (s > 114) break; } }
  return out;
}
const tfOn = () => !!S.tafsir;
function wordsHtml(s, a) {
  const v = QAR[s - 1][a - 1];
  if (!tfOn()) return esc(v);
  const g = TF[s] ? TF[s].g[a - 1] : [], mk = new Set();
  g.forEach(x => { if (x[2] >= 0) for (let k = 0; k < Math.max(1, x[3]); k++) mk.add(x[2] + k); });
  return v.trim().split(/\s+/).map((w, i) => `<span class="w${mk.has(i) ? ' g' : ''}" data-wi="${i}">${esc(w)}</span>`).join(' ');
}
const bsmHtml = `<div class="bsm">بِسۡمِ ٱللَّهِ ٱلرَّحۡمَٰنِ ٱلرَّحِيمِ</div>`;
function readerTools() {
  $('#mAyah').classList.toggle('on', S.qmode !== 'page'); $('#mPage').classList.toggle('on', S.qmode === 'page');
  $('#tfBtn').classList.toggle('on', tfOn()); $('#tfBtn').setAttribute('aria-pressed', tfOn());
  $('#rtip').textContent = tfOn() ? t('tfTip') : t('bmTip');
  closeTf();
}
async function loadReaderData(surahs) {
  if (!QAR) QAR = await getJSON('data/quran-ar.json');
  if (!PAGES) PAGES = await getJSON('data/pages.json');
  if (S.lang === 'en' && S.qmode !== 'page' && !QEN) QEN = await getJSON('data/quran-en.json');
  if (tfOn()) await Promise.all((surahs || []).map(n => getTafsir(n).catch(() => null)));
}
async function openSurah(n, ayah = 0) {
  if (!QAR || !PAGES) { try { await loadReaderData([]); } catch (e) {} }
  if (S.qmode === 'page' && PAGES) return openPage(pageOf(n, ayah || 1), ayah ? [n, ayah] : null);
  curS = n; curP = null; S.lastSurah = n; save();
  $('#qList').classList.add('hide'); $('#qRead').classList.remove('hide'); readerTools();
  const s = SUR[n - 1];
  $('#rtitle').textContent = S.lang === 'ar' ? `سورة ${s.ar}` : `${s.n}. ${s.tr}`;
  $('#rbody').innerHTML = `<p class="mute">${esc(t('loading'))}</p>`;
  window.scrollTo(0, 0);
  try { await loadReaderData([n]); } catch (e) { $('#rbody').innerHTML = `<p class="mute">${esc(t('loadErr'))}</p>`; return; }
  if (curS !== n || S.qmode === 'page') return;
  const intro = tfOn() && TF[n] && TF[n].i ? `<details class="sintro"><summary>${esc(t('aboutSurah'))}</summary><div>${esc(TF[n].i)}</div></details>` : '';
  $('#rbody').innerHTML = intro + (n !== 1 && n !== 9 ? bsmHtml : '') + QAR[n - 1].map((v, i) => `<div class="ayah ${S.mark && S.mark.s === n && S.mark.a === i + 1 ? 'mk' : ''}" id="ay-${i + 1}" data-su="${n}" data-ay="${i + 1}"><span class="bmk">${bmSvg}</span><div class="a">${wordsHtml(n, i + 1)} <span class="am">﴿${arDigits(i + 1)}﴾</span></div>${S.lang === 'en' && QEN ? `<div class="e">${dig(i + 1)}. ${esc(QEN[n - 1][i])}</div>` : ''}</div>`).join('');
  if (ayah) { const el = $('#ay-' + ayah); if (el) { el.classList.add('hl'); setTimeout(() => { const r = el.getBoundingClientRect(); window.scrollTo(0, window.scrollY + r.top - 160); }, 50); } }
  $('#prevS').textContent = t('prevS'); $('#nextS').textContent = t('nextS');
  $('#prevS').style.visibility = n > 1 ? '' : 'hidden';
  $('#nextS').style.visibility = n < 114 ? '' : 'hidden';
}
async function openPage(p, hl) {
  p = Math.max(1, Math.min(604, p)); curP = p;
  $('#qList').classList.add('hide'); $('#qRead').classList.remove('hide'); readerTools();
  try { await loadReaderData([]); } catch (e) { $('#rbody').innerHTML = `<p class="mute">${esc(t('loadErr'))}</p>`; return; }
  const list = pageAyahs(p), surahs = [...new Set(list.map(x => x[0]))];
  try { await loadReaderData(surahs); } catch (e) {}
  if (curP !== p) return;
  curS = list[0][0]; S.lastSurah = curS; S.lastPage = p; save();
  const s0 = SUR[curS - 1], juz = PAGES[p - 1][2];
  $('#rtitle').textContent = S.lang === 'ar' ? `سورة ${s0.ar}` : `${s0.n}. ${s0.tr}`;
  let h = `<div class="phead"><span>${esc(surahs.map(n => S.lang === 'ar' ? 'سورة ' + SUR[n - 1].ar : SUR[n - 1].tr).join(' · '))}</span><span>${esc(t('juz', {n: num(juz)}))}</span></div><div class="page">`;
  for (const [s, a] of list) {
    if (a === 1) h += `<div class="sban">${esc('سورة ' + SUR[s - 1].ar)}</div>` + (s !== 1 && s !== 9 ? bsmHtml : '');
    const mk = S.mark && S.mark.s === s && S.mark.a === a;
    h += `<span class="pa${mk ? ' mk' : ''}" id="pa-${s}-${a}" data-su="${s}" data-ay="${a}">${wordsHtml(s, a)} <span class="am">﴿${arDigits(a)}﴾</span></span> `;
  }
  h += `</div><div class="pnum">${esc(num(p))}</div>`;
  $('#rbody').innerHTML = h;
  $('#prevS').textContent = t('prevP'); $('#nextS').textContent = t('nextP');
  $('#prevS').style.visibility = p > 1 ? '' : 'hidden'; $('#nextS').style.visibility = p < 604 ? '' : 'hidden';
  if (hl) { const el = $(`#pa-${hl[0]}-${hl[1]}`); if (el) { el.classList.add('hl'); setTimeout(() => { const r = el.getBoundingClientRect(); window.scrollTo(0, Math.max(0, window.scrollY + r.top - 200)); }, 50); } }
  else window.scrollTo(0, 0);
}
function rerenderReader() { if (curP && S.qmode === 'page') openPage(curP); else if (curS) openSurah(curS); }
function closeTf() { const x = $('#rbody .tf'); if (x) x.remove(); $('#tfSheet').classList.add('hide'); document.body.classList.remove('tfopen'); document.querySelectorAll('#rbody .sel,#rbody .wsel').forEach(e => e.classList.remove('sel', 'wsel')); }
function tafsirHtml(s, a, wi) {
  const d = TF[s]; if (!d) return `<p class="mute">${esc(t('loadErr'))}</p>`;
  const g = d.g[a - 1] || [];
  const hit = wi == null ? [] : g.filter(x => x[2] >= 0 && wi >= x[2] && wi < x[2] + Math.max(1, x[3]));
  const rest = g.filter(x => !hit.includes(x));
  const ent = x => `<div class="wm"><span class="ph">﴿${esc(x[0])}﴾</span> ${esc(x[1])}</div>`;
  return `<div class="tfh"><b>${esc((S.lang === 'ar' ? 'سورة ' + SUR[s - 1].ar : SUR[s - 1].tr) + ' · ' + t('ayahOf', {n: num(a)}))}</b><button class="tfx" aria-label="close">✕</button></div>
    ${hit.length ? `<h4>${esc(t('wordMeaning'))}</h4>${hit.map(ent).join('')}` : ''}
    ${rest.length ? `<details ${hit.length ? '' : 'open'}><summary>${esc(t('wordsMeanings'))} (${esc(num(rest.length))})</summary>${rest.map(ent).join('')}</details>` : ''}
    <h4>${esc(t('tafsirName'))}</h4><div class="tft">${esc(d.t[a - 1] || '')}</div>
    <div class="small mute" style="margin-top:8px">${esc(t('tfSource'))}</div>`;
}
function showTafsir(el, s, a, wi) {
  closeTf();
  el.classList.add('sel');
  if (wi != null) { const w = el.querySelector(`.w[data-wi="${wi}"]`); if (w) w.classList.add('wsel'); }
  const html = tafsirHtml(s, a, wi);
  if (S.qmode === 'page') {
    const sh = $('#tfSheet'); sh.innerHTML = html; sh.classList.remove('hide'); sh.scrollTop = 0;
    document.body.classList.add('tfopen');
    const top = Math.max(0, window.scrollY + el.getBoundingClientRect().top - ($('.rhead').getBoundingClientRect().bottom + 12));
    requestAnimationFrame(() => window.scrollTo({top, behavior: 'smooth'}));
  } else {
    const box = document.createElement('div'); box.className = 'tf'; box.innerHTML = html; el.after(box);
    const r = box.getBoundingClientRect(); if (r.bottom > window.innerHeight - 80) window.scrollBy({top: Math.min(r.bottom - window.innerHeight + 100, r.top - 120), behavior: 'smooth'});
  }
}
function setQfs() { document.documentElement.style.setProperty('--qfs', S.qfs + 'px'); }
$('#rbody').addEventListener('click', e => {
  if (e.target.closest('.tfx')) { closeTf(); return; }
  if (e.target.closest('.tf')) return;
  if (swipedR) { swipedR = false; return; }
  const el = e.target.closest('.ayah,.pa'); if (!el || !curS) return;
  if (String(window.getSelection && window.getSelection())) return;
  const s = +el.dataset.su, a = +el.dataset.ay;
  if (tfOn()) {
    const w = e.target.closest('.w');
    if (el.classList.contains('sel') && !w && (S.qmode === 'page' ? !$('#tfSheet').classList.contains('hide') : $('#rbody .tf'))) { closeTf(); return; }
    showTafsir(el, s, a, w ? +w.dataset.wi : null); return;
  }
  document.querySelectorAll('#rbody .mk').forEach(x => x.classList.remove('mk'));
  if (S.mark && S.mark.s === s && S.mark.a === a) { S.mark = null; save(); toast(t('bmRemoved')); return; }
  S.mark = {s, a}; save(); el.classList.add('mk');
  toast(t('bmSaved', {s: S.lang === 'ar' ? 'سورة ' + SUR[s - 1].ar : SUR[s - 1].tr, a: num(a)}));
});
$('#tfSheet').addEventListener('click', e => { if (e.target.closest('.tfx')) closeTf(); });
let rsx = null, rsy = null, swipedR = false;
$('#rbody').addEventListener('touchstart', e => { rsx = e.touches[0].clientX; rsy = e.touches[0].clientY; swipedR = false; }, {passive: true});
$('#rbody').addEventListener('touchmove', e => {
  if (rsx == null || S.qmode !== 'page') return;
  const dx = e.touches[0].clientX - rsx, dy = e.touches[0].clientY - rsy;
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.6) { swipedR = true; rsx = null; openPage(curP + (dx > 0 ? 1 : -1)); }
}, {passive: true});
$('#rbody').addEventListener('touchend', () => { rsx = null; });
$('#mAyah').onclick = () => { if (S.qmode !== 'page') return; const at = curP ? pageAyahs(curP)[0] : [curS, 1]; S.qmode = 'ayah'; save(); openSurah(at[0], at[1] > 1 ? at[1] : 0); };
$('#mPage').onclick = () => { if (S.qmode === 'page') return; S.qmode = 'page'; save(); openSurah(curS || 1, 0); };
$('#tfBtn').onclick = () => { S.tafsir = !S.tafsir; save(); toast(t(S.tafsir ? 'tfOnMsg' : 'tfOffMsg')); rerenderReader(); };
$('#fsPlus').onclick = () => { S.qfs = Math.min(40, S.qfs + 2); setQfs(); save(); };
$('#fsMinus').onclick = () => { S.qfs = Math.max(18, S.qfs - 2); setQfs(); save(); };
$('#backBtn').onclick = () => { closeTf(); curS = null; curP = null; $('#qRead').classList.add('hide'); $('#qList').classList.remove('hide'); renderSurahList(); };
$('#prevS').onclick = () => { if (S.qmode === 'page') openPage(curP - 1); else if (curS > 1) openSurah(curS - 1); };
$('#nextS').onclick = () => { if (S.qmode === 'page') openPage(curP + 1); else if (curS < 114) openSurah(curS + 1); };

/* ---------- adhkar ---------- */
let dset = null;
function defaultSet() { const now = new Date(), pt = times(cityDay(now)); return (now >= pt.asr || now < pt.fajr) ? 'e' : 'm'; }
function renderAdhkar(scrollNext) {
  dset = dset || defaultSet();
  $('#segM').classList.toggle('on', dset === 'm'); $('#segE').classList.toggle('on', dset === 'e');
  const list = dset === 'm' ? C.morning : C.evening, dk = dkey();
  const st = ((S.dk[dk] = S.dk[dk] || {})[dset] = S.dk[dk][dset] || {});
  let doneN = 0;
  $('#dklist').innerHTML = list.map(z => {
    const left = Math.min(st[z.id] ?? z.c, z.c), done = left <= 0; if (done) doneN++;
    const fad = S.lang === 'ar' ? z.fa : z.fe;
    return `<div class="card dk ${done ? 'done' : ''}" id="dk-${z.id}" role="button" tabindex="0"><div class="tx">${esc(dig(z.t))}</div>
      ${fad ? `<div class="fd">${esc(fad)}</div>` : ''}
      <div class="ft"><span class="src">${esc(S.lang === 'ar' ? z.sa : z.se)}${z.c > 1 ? ' · ' + esc(S.lang === 'ar' ? `العدد: ${num(z.c)}` : `${z.c}×`) : ''}</span>
      <span class="cnt" aria-live="polite">${done ? esc(t('counterDone')) : esc(num(left))}</span></div></div>`;
  }).join('');
  $('#dprog').textContent = t('progress', {d: num(doneN), t: num(list.length)});
  $('#dbar').style.width = (doneN / list.length * 100) + '%';
  
}
function updateDkProgress() {
  const list = dset === 'm' ? C.morning : C.evening, st = (S.dk[dkey()] || {})[dset] || {};
  const doneN = list.filter(z => (Math.min(st[z.id] ?? z.c, z.c)) <= 0).length;
  $('#dprog').textContent = t('progress', {d: num(doneN), t: num(list.length)});
  $('#dbar').style.width = (doneN / list.length * 100) + '%';
}
$('#dklist').addEventListener('click', e => {
  const card = e.target.closest('.dk'); if (!card) return;
  const sel = window.getSelection && String(window.getSelection()); if (sel) return;
  const id = card.id.slice(3), z = (dset === 'm' ? C.morning : C.evening).find(x => x.id === id);
  const dk = dkey(); S.dk[dk] = S.dk[dk] || {}; const st = (S.dk[dk][dset] = S.dk[dk][dset] || {});
  const left = Math.min(st[z.id] ?? z.c, z.c); if (left <= 0) return;
  st[z.id] = left - 1; save();
  const b = card.querySelector('.cnt');
  card.classList.remove('tap'); void card.offsetWidth; card.classList.add('tap');
  try { navigator.vibrate && navigator.vibrate(st[z.id] === 0 ? 40 : 10); } catch (er) {}
  if (st[z.id] === 0) {
    card.classList.add('done'); b.textContent = t('counterDone'); updateDkProgress();
  } else b.textContent = num(st[z.id]);
});
$('#segM').onclick = () => { dset = 'm'; renderAdhkar(); };
$('#segE').onclick = () => { dset = 'e'; renderAdhkar(); };
$('#resetDk').onclick = () => { const dk = dkey(); if (S.dk[dk]) S.dk[dk][dset] = {}; save(); renderAdhkar(); window.scrollTo({top: 0, behavior: 'smooth'}); };

/* ---------- settings ---------- */
function renderSettings() {
  const c = coords();
  $('#setLoc').textContent = c.fallback ? t('makkah') : `${placeName()} · \u2066${dig(c.lat.toFixed(3))}, ${dig(c.lng.toFixed(3))}\u2069`;
  const am = METHODS.find(m => m[0] === autoMethod());
  $('#selMethod').innerHTML = `<option value="auto">${esc(t('auto'))} (${esc(am[S.lang === 'ar' ? 1 : 2])})</option>` + METHODS.map(m => `<option value="${m[0]}">${esc(m[S.lang === 'ar' ? 1 : 2])}</option>`).join('');
  $('#selMethod').value = S.method;
  $('#selMadhab').innerHTML = `<option value="shafi">${esc(t('shafi'))}</option><option value="hanafi">${esc(t('hanafi'))}</option>`;
  $('#selMadhab').innerHTML = `<option value="auto">${esc(t('auto'))} (${esc(t(autoMadhab() === 'hanafi' ? 'hanafiShort' : 'shafiShort'))})</option>` + $('#selMadhab').innerHTML;
  $('#selMadhab').value = S.madhab;
  $('#selDigits').innerHTML = `<option value="arab">${esc(t('digArab'))}</option><option value="latn">${esc(t('digLatn'))}</option>`;
  $('#selDigits').value = nu();
  $('#selTheme').innerHTML = ['auto','light','dark'].map(v => `<option value="${v}">${esc(t({auto:'thAuto', light:'thLight', dark:'thDark'}[v]))}</option>`).join('');
  $('#selTheme').value = S.theme;
  $('#swAlerts').classList.toggle('on', S.alerts); $('#swAlerts').setAttribute('aria-checked', S.alerts);
  $('#swSound').classList.toggle('on', S.sound); $('#swSound').setAttribute('aria-checked', S.sound);
}
$('#setBtn').onclick = () => { renderSettings(); $('#setSheet').classList.remove('hide'); };
$('#closeSet').onclick = () => $('#setSheet').classList.add('hide');
$('#setSheet').addEventListener('click', e => { if (e.target.id === 'setSheet') $('#setSheet').classList.add('hide'); });
$('#setLocBtn').onclick = openPicker;
$('#selMethod').onchange = e => { S.method = e.target.value; save(); refreshAll(); };
$('#selMadhab').onchange = e => { S.madhab = e.target.value; save(); refreshAll(); };
const mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
function applyTheme() { document.documentElement.dataset.mode = S.theme === 'auto' ? (mq && mq.matches ? 'dark' : 'light') : S.theme; }
try { mq && mq.addEventListener('change', () => { if (S.theme === 'auto') applyTheme(); }); } catch (e) {}
$('#selTheme').onchange = e => { S.theme = e.target.value; save(); applyTheme(); };
$('#selDigits').onchange = e => {
  S.digits = e.target.value; save(); refreshAll(); renderQibla(); renderSettings();
  if (curS) rerenderReader(); else if ($('#v-quran').classList.contains('on')) renderSurahList();
  if ($('#v-adhkar').classList.contains('on')) renderAdhkar();
};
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
  if (S.coords && S.coords.gps && S.coords.nameLang !== S.lang) reverseName();
  if (curS) rerenderReader(); else if ($('#v-quran').classList.contains('on')) renderSurahList();
  if ($('#v-adhkar').classList.contains('on')) renderAdhkar();
  renderQibla(); renderSettings();
  if (!$('#pickSheet').classList.contains('hide')) renderCities();
};
function refreshAll() { renderHero(); renderTimes(); renderDaily(false); }

/* ---------- start ---------- */
applyTheme(); applyLang(); setQfs(); pruneDays();
refreshAll(); renderQibla();
if (!S.coords || S.coords.fallback) openPicker();
let lastDay = dkey();
setInterval(() => {
  if (document.hidden) return;
  tickHero(); checkAlerts();
  if (dkey() !== lastDay) { lastDay = dkey(); dset = null; refreshAll(); }
}, 1000);
setInterval(() => { if (!document.hidden) renderTimes(); }, 60e3);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { refreshAll(); checkAlerts(); } });
if ('serviceWorker' in navigator) {
  const hadCtrl = !!navigator.serviceWorker.controller; let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadCtrl && !reloaded) { reloaded = true; location.reload(); } });
  navigator.serviceWorker.register('sw.js').then(r => {
    document.addEventListener('visibilitychange', () => { if (!document.hidden) r.update().catch(() => {}); });
  }).catch(() => {});
}
}

/* اتزان – Etzan | app.js
 * Single-page vanilla JS app: state S (localStorage key "etzan"), render()/rr(), routes in V/R maps.
 * No build step. Open ../index.html in a browser.
 */
/* gender-aware phrasing (wording only; never restricts content) */
const gx = (t) =>
  String(t).replace(/\[\[([^\]|]*)\|([^\]|]*)(?:\|([^\]]*))?\]\]/g, (_, m, f, n) =>
    S.gd == "f" ? f : S.gd == "m" ? m : n || m,
  );

const $ = (s) => document.querySelector(s);
const STAR =
  '<svg width="52" height="52" viewBox="0 0 52 52"><g fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"><rect x="13" y="13" width="26" height="26"/><rect x="13" y="13" width="26" height="26" transform="rotate(45 26 26)"/></g><path d="M26 19c4.5 2.5 5.5 8 0 13-5.500-5-4.500-10.500 0-13z" fill="#fff"/></svg>';
const ICN = {
  activity: `<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>`,
  route: `<circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="5" r="2.5"/><path d="M8.5 19H15a3.5 3.5 0 0 0 0-7H9a3.5 3.5 0 0 1 0-7h6.5"/>`,
  book: `<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>`,
  heart: `<path d="M20.8 5.6a5.2 5.2 0 0 0-7.4 0L12 7l-1.4-1.4a5.2 5.2 0 0 0-7.4 7.4L12 21.5l8.8-8.5a5.2 5.2 0 0 0 0-7.4z"/>`,
  palette: `<path d="M12 3a9 9 0 1 0 0 18c1.7 0 2.5-1.2 2-2.6-.5-1.4.4-2.4 1.8-2.4H18a3 3 0 0 0 3-3c0-5-4-10-9-10z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7" r="1"/><circle cx="15.5" cy="7.5" r="1"/>`,
  camera: `<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>`,
  coffee: `<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 11h2a2.5 2.5 0 0 1 0 5h-2M8 3v3M12 3v3"/>`,
  users: `<circle cx="9" cy="8" r="3.2"/><circle cx="17" cy="9.5" r="2.5"/><path d="M3 20c0-3.6 2.7-6 6-6s6 2.4 6 6M15.5 14.3c3 0 5.5 1.7 5.5 5.2"/>`,
  leaf: `<path d="M12 21v-8M12 13c-4 0-7-3-7-8 5 0 7 3 7 8zM12 15c3.5 0 6-2.5 6-6.5-4.5 0-6 2.5-6 6.5z"/>`,
  chat: `<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/>`,
  cap: `<path d="M2 9l10-5 10 5-10 5zM6 11.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5"/>`,
  moon: `<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>`,
  landmark: `<path d="M3 21h18M5 21V10M9.5 21V10M14.5 21V10M19 21V10M3 10l9-6 9 6z"/>`,
  plane: `<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>`,
  meh: `<circle cx="12" cy="12" r="9"/><path d="M8 15h8M9 9.5h.01M15 9.5h.01"/>`,
  pin: `<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>`,
  clock: `<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`,
  target: `<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>`,
  sun: `<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>`,
  utensils: `<path d="M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 3c-2 1.5-3 4-3 7s1 4 3 4v7M17 3v18"/>`,
  dice: `<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01"/>`,
  lock: `<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>`,
  compass: `<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>`,
  sparkles: `<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>`,
  trophy: `<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 21h8M10 17h4"/>`,
  star: `<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>`,
  flame: `<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 .5 1.5 1 2 2 2 0-3-1-5 1-8z"/>`,
  x: `<path d="M6 6l12 12M18 6L6 18"/>`,
};
const ic = (k, f) =>
  `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"${f ? ' style="fill:currentColor"' : ""}>${ICN[k]}</svg>`;
const empty = (e, t, d) => `<div class="empty"><div class="eb">${e}</div><h3>${t}</h3><p>${d}</p></div>`;
const INTERESTS = Object.fromEntries(
  Object.entries({
    sports: ["activity", "رياضة"],
    walking: ["route", "مشي"],
    reading: ["book", "قراءة"],
    volunteering: ["heart", "تطوع"],
    art: ["palette", "فن"],
    photography: ["camera", "تصوير"],
    coffee: ["coffee", "مقاهي"],
    family: ["users", "عائلي"],
    outdoor: ["leaf", "أنشطة خارجية"],
    social: ["chat", "فعاليات اجتماعية"],
    learning: ["cap", "تعلّم"],
    religious: ["moon", "أنشطة دينية"],
    culture: ["landmark", "ثقافة"],
    travel: ["plane", "سفر"],
    wellness: ["sparkles", "استرخاء وهدوء"],
  }).map(([k, v]) => [k, ic(v[0]) + v[1]]),
);
const ACTS = [
  { id: 1, t: "امشِ 20 دقيقة في ممشى قريب", i: "walking", m: 20, o: 1 },
  { id: 2, t: "جرّب ملعب بادل قريب منك", i: "sports", m: 45, o: 1 },
  { id: 3, t: "اقرأ 10 صفحات من كتاب", i: "reading", m: 15, o: 0 },
  { id: 4, t: "التقط 5 صور لشيء جميل في حيّك", i: "photography", m: 30, o: 1 },
  { id: 5, t: "اشرب قهوة مختصة مع صديق", i: "coffee", m: 40, o: 0 },
  { id: 6, t: "ارسم أو لوّن لمدة 20 دقيقة", i: "art", m: 20, o: 0 },
  { id: 7, t: "وجبة عائلية بدون جوالات", i: "family", m: 40, o: 0 },
  { id: 8, t: "زر معلماً ثقافياً أو متحفاً", i: "culture", m: 90, o: 1 },
  { id: 9, t: "شارك في مبادرة تطوعية", i: "volunteering", m: 120, o: 1 },
  { id: 10, t: "تعلّم مهارة جديدة 15 دقيقة", i: "learning", m: 15, o: 0 },
  { id: 11, t: "اتصل بشخص تحبه وسلّم عليه", i: "social", m: 10, o: 0 },
  { id: 12, t: "نزهة عائلية على الواجهة البحرية", i: "outdoor", m: 90, o: 1 },
  { id: 13, t: "ورد هادئ أو تلاوة 15 دقيقة", i: "religious", m: 15, o: 0 },
  { id: 14, t: "خطّط لرحلة قصيرة نهاية الأسبوع", i: "travel", m: 30, o: 0 },
  { id: 15, t: "تمارين تنفس عميق 5 دقايق", i: "wellness", m: 5, o: 0 },
  { id: 16, t: "جلسة هدوء بدون جوال 15 دقيقة", i: "wellness", m: 15, o: 0 },
  { id: 17, t: "لعبة جماعية مع العائلة", i: "family", m: 40, o: 0 },
  { id: 18, t: "زيارة حديقة قريبة مع العائلة", i: "outdoor", m: 60, o: 1 },
  { id: 19, t: "اصنع شي بيدك 20 دقيقة", i: "art", m: 20, o: 0 },
  { id: 20, t: "جلسة مذاكرة 25 دقيقة بدون جوال", i: "learning", m: 25, o: 0 },
  { id: 21, t: "فعالية عائلية قريبة", i: "family", m: 90, o: 1 },
  { id: 22, t: "مكان هادي: مكتبة أو مقهى هادي", i: "reading", m: 45, o: 0 },
];
const PLACES = [
  { n: "ممشى الواجهة", c: "مشي", d: 1.2, f: 1, o: 1 },
  { n: "حديقة الحي", c: "حدائق", d: 0.8, f: 1, o: 1 },
  { n: "مكتبة عامة", c: "مكتبات", d: 2.4, f: 1, o: 0 },
  { n: "ملعب بادل", c: "رياضة", d: 3.1, f: 0, o: 1 },
  { n: "مركز ثقافي", c: "ثقافة", d: 4.6, f: 1, o: 0 },
  { n: "مقهى هادئ", c: "مقاهي", d: 1.9, f: 0, o: 0 },
  { n: "فعالية مجتمعية", c: "فعاليات", d: 5.2, f: 1, o: 1 },
  { n: "وجهة عائلية", c: "عائلي", d: 6.8, f: 1, o: 1 },
];
const CHAL = [
  { id: "c1", t: "امشِ 20 دقيقة", e: ic("route"), f: 0 },
  { id: "c2", t: "اقرأ 10 صفحات", e: ic("book"), f: 0 },
  { id: "c3", t: "وجبة عائلية بدون جوالات", e: ic("utensils"), f: 1 },
  { id: "c4", t: "جرّب هواية جديدة", e: ic("palette"), f: 0 },
  { id: "c5", t: "تواصل مع شخص تحبه", e: ic("chat"), f: 0 },
  { id: "c6", t: "لعبة جماعية مع العائلة", e: ic("dice"), f: 1 },
];
const CHM = []; /* multi-step journeys (ids k1..k6); CHAL keeps the original quick challenges untouched */
const chAll = () => [...CHAL, ...CHM];
const D = {
  step: "splash",
  ob: 0,
  user: null,
  interests: [],
  mood: null,
  time: 30,
  skip: 0,
  rec: null,
  saved: [],
  done: 0,
  chDone: [],
  chJoin: [],
  hist: [],
  streak: 1,
  loc: true,
  share: false,
  dark: false,
  tab: 0,
  nv: 2,
  as: "disc",
  cust: [],
  gd: null,
  cs: {},
  sq: "",
  gender: "",
  ch2: {},
  area: "",
  pm: "near",
  sq: "",
  sres: null,
  sbusy: false,
  sf: {},
  sdis: [],
  sof: { act: 0, ch: 0, pl: 0 },
  srj: 0,
  sall: false,
  a11y: {},
  ts: 1,
  theme: "system",
  fb: {},
  sched: [],
  geo: null,
  rj: 0,
  mc: "",
  tt: "",
  cp: {},
  mins: 0,
  smIds: [], // user_activity ids finished from the "كيف حالك" results (kept on this device, not in the database)
  xs: null,
  dis: [],
  bd: [],
  rem: false,
  remT: "عصراً",
  sg: 0,
  guest: false,
  fil: "all",
  fsec: 0,
  fr: 1500,
  run: false,
  tmp: {},
};
const mig = (o) => {
  if (!o.nv) {
    if (o.tab !== undefined) {
      o.as = o.tab == 3 ? "ch" : o.tab == 1 ? "disc" : o.as || "disc";
      o.tab = [0, 1, 1, 1, 2][o.tab] ?? 0;
    }
    o.nv = 2;
  }
  if (o.theme === undefined && o.dark !== undefined) o.theme = o.dark ? "dark" : "light";
  return o;
};
let S = D;
try {
  const x = localStorage.getItem("etzan");
  if (x)
    S = {
      ...D,
      ...mig(JSON.parse(x)),
      step: "splash",
      run: false,
      qd: null,
      ir: null,
      ia: null,
      ty: false,
      q: "",
      tmp: {},
      sres: null,
      sbusy: false,
      sr: null,
      sri: 0,
    };
} catch (e) {}
if (S.user && S.pe === undefined && (S.gd != null || (S.interests || []).length)) {
  S.pe = S.user.email;
  S.legacy = 1;
}
S.saved = [...new Set(S.saved || [])];
S.cust = S.cust || [];
(S.sched || []).forEach((z) => {
  if (z.kind == "cu" && !z.cuid) {
    const id = "u" + z.id;
    if (!S.cust.some((c) => c.id == id))
      S.cust.push({
        id,
        title: z.title,
        desc: z.desc,
        cat: z.cat,
        ints: z.ints || [],
        i: z.i || "wellness",
        dur: z.dur,
        loc: z.loc || { t: "none", txt: "" },
        part: z.part,
        created: z.created || Date.now(),
      });
    z.cuid = id;
  }
});
const save = () => {
  try {
    localStorage.setItem("etzan", JSON.stringify({ ...S, run: false }));
  } catch (e) {}
};
const toast = (m) => {
  const t = $("#toast");
  t.textContent = m;
  t.classList.add("show");
  clearTimeout(toast.h);
  toast.h = setTimeout(() => t.classList.remove("show"), 1800);
};
const go = (k) => {
  S.step = k;
  render();
};
const ICO = [
  '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
  '<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 21h8M10 17h4"/>',
  '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
];
const TABS = ["الرئيسية", "الأنشطة", "حسابي"];
const star = (n) =>
  '<div class="dots">' + [...Array(n)].map((_, i) => `<i class="${i == S.ob ? "on" : ""}"></i>`).join("") + "</div>";

function pick() {
  if (S.dis.length >= ACTS.length - 2) S.dis = [];
  const pool = ACTS.filter((a) => !S.dis.includes(a.id))
    .map((a) => {
      let sc = 0;
      if (S.interests.includes(a.i)) sc += 3;
      const m = S.mood;
      if (m == "out" || m == "change") sc += a.o ? 2 : 0;
      if (m == "active") sc += ["sports", "walking", "outdoor"].includes(a.i) ? 2 : 0;
      if (m == "bored") sc += 1;
      if (a.m <= S.time) sc += 2;
      else sc -= 2;
      sc += Math.min(2, S.hist.filter((h) => h.i == a.i).length * 0.5) + fbB(a);
      return { a, sc: sc + ((a.id * 7 + S.skip * 3) % 5) * 0.1 };
    })
    .sort((x, y) => y.sc - x.sc);
  S.rec = pool[S.skip % 3].a;
}
function finish(a, type, src) {
  S.done++;
  S.hist.unshift({ t: a, at: Date.now(), type, src, i: (ACTS.find((x) => x.t == a) || {}).i });
  S.streak = Math.max(S.streak, Math.min(7, 1 + Math.floor(S.done / 2)));
  save();
}
function toggleSave(k) {
  const i = S.saved.indexOf(k);
  if (i < 0) {
    S.saved = S.saved.filter((x) => x != k);
    S.saved.push(k);
    DB.setFavorite(k, true);
    toast("تمت الإضافة إلى المفضلة");
  } else {
    S.saved.splice(i, 1);
    DB.setFavorite(k, false);
    toast("تمت الإزالة من المفضلة");
  }
  save();
  rr();
}

/* VIEWS */
function splash() {
  setTimeout(() => {
    if (S.step == "splash")
      if (!S.user) go("ob");
      else if (restoreX()) go("ex");
      else boot();
  }, 1500);
  return `<div class="scr full fade"><div class="hero"><div class="logo">${STAR}</div><h1>اتزان</h1><p>خطوتك نحو توازن رقمي أجمل</p></div></div>`;
}
const OB = [
  [ic("compass"), "اكتشف أنشطة هادفة", "بدائل حقيقية تملأ وقت فراغك بدل التصفح التلقائي."],
  [ic("pin"), "اربط النشاط بمكان يناسبه", "أنواع أماكن مناسبة لنشاطك، وتبحث عن أماكن حقيقية قريبة عند الطلب."],
  [ic("leaf"), "ابنِ عادات رقمية صحية", "تحديات خفيفة وإنجازات تحفّزك دون مراقبة أو تقييد."],
  [ic("sparkles"), "توصيات تناسبك", "حسب اهتماماتك ومزاجك والوقت المتاح."],
];
function ob() {
  const o = OB[S.ob];
  return `<div class="scr full fade"><div class="hero"><div class="ill">${o[0]}</div><h1>${o[1]}</h1><p>${o[2]}</p></div>${star(4)}
<button class="btn" onclick="S.ob<3?(S.ob++,render()):go(S.user?'main':'auth')">${S.ob < 3 ? "التالي" : "ابدأ الآن"}</button>
${S.user ? '<button class="btn gh" style="margin-top:8px" onclick="gate(true)">تخطي</button>' : '<button class="btn gh" style="margin-top:8px" onclick="S.guest=true;S.tab=0;go(\'main\')">تصفّح كزائر</button>'}</div>`;
}
/* ===== AUTH: email only. AUTH = real Supabase (supabase-js) when CFG is filled, otherwise an explicit local demo ===== */
const CFG = {
    url: "https://nsygtdxisgydzsddmmtr.supabase.co",
    key: "sb_publishable_WQlC36K13Df7lGa38nlKww_xAz-Rtug", // public key, safe in the app (RLS protects the data)
  },
  REAL = !!(CFG.url && CFG.key);
const MSGE = {
  invalid: "الرمز غير صحيح، تأكد منه وحاول مرة ثانية.",
  expired: "انتهت صلاحية الرمز، اطلب رمزاً جديداً.",
  rate: "محاولات كثيرة، انتظر قليلاً ثم أعد المحاولة.",
  net: "تعذّر الاتصال، تحقق من الإنترنت.",
  cred: "البريد الإلكتروني أو كلمة المرور غير صحيحة.",
  exists: "هذا البريد مسجل مسبقاً، جرّب تسجيل الدخول.",
  unverified: "لم يتم تأكيد بريدك بعد.",
  auth: "انتهت جلستك، سجّل دخولك من جديد.",
  unknown: "حدث خطأ غير متوقع، حاول لاحقاً.",
};
/* Supabase client (supabase-js): keeps the session in its own storage and refreshes it
   automatically, so requests keep working after the 1-hour access token expires. */
const SBC = REAL && window.supabase ? window.supabase.createClient(CFG.url, CFG.key, {
  auth: { persistSession: true, autoRefreshToken: true, storageKey: "etzan_auth" },
}) : null;
/* Map a Supabase error to one of the MSGE keys */
const er = (error) => {
  if (!error) return "unknown";
  const status = error.status || 0,
    c = error.code || "",
    m = ((error.message || "") + "").toLowerCase();
  if (error.name == "AuthRetryableFetchError" || error.name == "FunctionsFetchError" || /failed to fetch|network/.test(m)) return "net";
  if (status == 429 || /rate_limit/.test(c)) return "rate";
  if (c == "otp_expired" || /expired/.test(m)) return "expired";
  if (c == "email_not_confirmed") return "unverified";
  if (c == "invalid_credentials") return "cred";
  if (c == "user_already_exists") return "exists";
  if (status == 401 || c == "PGRST301" || c == "PGRST303" || /jwt/.test(m)) return "auth";
  if (status == 403 || status == 422 || /invalid|token/.test(m)) return "invalid";
  return "unknown";
};
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
/* Current signed-in user id, or null when there is no valid session */
const uid = async () => {
  const { data } = await SBC.auth.getSession();
  return (data && data.session && data.session.user && data.session.user.id) || null;
};
const userOf = (u, em) => ({ name: ((u && u.user_metadata) || {}).name || em.split("@")[0], email: em });
const real = {
  async signUp(em, pw, nm) {
    const { data, error } = await SBC.auth.signUp({ email: em, password: pw, options: { data: { name: nm } } });
    if (error) return { ok: false, e: er(error) };
    if (data && data.user && data.user.identities && !data.user.identities.length) return { ok: false, e: "exists" };
    return { ok: true };
  },
  async verify(em, code, type) {
    const { data, error } = await SBC.auth.verifyOtp({ email: em, token: code, type });
    if (error) return { ok: false, e: er(error) };
    S.sess = { user: { id: data.user.id } };
    return { ok: true, user: userOf(data.user, em) };
  },
  async resend(em, type) {
    const { error } =
      type == "recovery"
        ? await SBC.auth.resetPasswordForEmail(em)
        : await SBC.auth.resend({ type: "signup", email: em });
    return error ? { ok: false, e: er(error) } : { ok: true };
  },
  async login(em, pw) {
    const { data, error } = await SBC.auth.signInWithPassword({ email: em, password: pw });
    if (error) return { ok: false, e: er(error) };
    S.sess = { user: { id: data.user.id } };
    return { ok: true, user: userOf(data.user, em) };
  },
  async recover(em) {
    const { error } = await SBC.auth.resetPasswordForEmail(em);
    return error ? { ok: false, e: er(error) } : { ok: true };
  },
  async setPassword(pw) {
    const { error } = await SBC.auth.updateUser({ password: pw });
    if (error) return { ok: false, e: er(error) };
    await SBC.auth.signOut({ scope: "local" });
    return { ok: true };
  },
  async updateName(n) {
    const id = await uid();
    if (!id) return { ok: false, e: "auth" };
    const a = await SBC.auth.updateUser({ data: { name: n } });
    if (a.error) return { ok: false, e: er(a.error) };
    const { error } = await SBC.from("profiles").update({ name: n }).eq("id", id);
    return error ? { ok: false, e: er(error) } : { ok: true };
  },
  async deleteAccount() {
    if (!(await uid())) return { ok: false, e: "auth" };
    const { error } = await SBC.functions.invoke("delete-account");
    if (error) return { ok: false, e: er(error) };
    await SBC.auth.signOut({ scope: "local" });
    return { ok: true };
  },
  async signOut() {
    await SBC.auth.signOut({ scope: "local" });
  },
  async getProfile(em) {
    const id = await uid();
    if (!id) return { ok: false, e: "auth" };
    const { data: row, error } = await SBC.from("profiles").select("gender,interests,phone,marketing_consent").eq("id", id).maybeSingle();
    if (error) return { ok: false, e: er(error) };
    return {
      ok: true,
      p: row
        ? {
            gender: row.gender == null ? null : row.gender == "none" ? "" : row.gender,
            interests: row.interests || [],
            phone: row.phone || "",
            mkt: !!row.marketing_consent,
          }
        : null,
    };
  },
  async saveProfile(em, patch) {
    const id = await uid();
    if (!id) return { ok: false, e: "auth" };
    const b = {};
    if ("gender" in patch) b.gender = patch.gender === "" ? "none" : patch.gender;
    if ("interests" in patch) b.interests = patch.interests;
    if ("phone" in patch) b.phone = patch.phone || null;
    if ("mkt" in patch) b.marketing_consent = !!patch.mkt;
    const { data, error } = await SBC.from("profiles").update(b).eq("id", id).select("id");
    if (error) return { ok: false, e: er(error) };
    return data && data.length ? { ok: true } : { ok: false, e: "unknown" };
  },
  async feedback(id, v) {
    const u = await uid();
    if (!u) return { ok: false, e: "auth" };
    const { error } = await SBC.from("recommendation_feedback").upsert(
      { user_id: u, activity_id: id, value: v },
      { onConflict: "user_id,activity_id" },
    );
    return error ? { ok: false, e: er(error) } : { ok: true };
  },
};
/* ===== DB sync (Phase 2): records activity progress in Supabase when REAL.
   The local state still drives the UI; a failed sync never blocks the user. ===== */
const DB = {
  /* a session row points to a catalog activity (number) or a custom activity (uuid, kind "cu") */
  _actRef: (aid, cu) => (cu ? { custom_activity_id: aid } : { activity_id: aid }),
  startActivity(aid, cu) {
    /* a custom activity's session waits for the activity itself to be saved first */
    return this._seq(cu ? "cu:" + aid : "act", async () => {
      if (!SBC || !(await uid())) return null;
      const { data, error } = await SBC.from("user_activities")
        .insert(this._actRef(aid, cu))
        .select("user_activity_id")
        .single();
      if (error) {
        console.warn("DB.startActivity:", error.message);
        return null;
      }
      return data.user_activity_id;
    });
  },
  async completeActivity(uaid, aid, m, cu) {
    if (!SBC || !(await uid())) return;
    const done = { status: "completed", completed_at: new Date().toISOString(), minutes: m || null };
    const { error } = uaid
      ? await SBC.from("user_activities").update(done).eq("user_activity_id", uaid)
      : await SBC.from("user_activities").insert({ ...this._actRef(aid, cu), ...done });
    if (error) console.warn("DB.completeActivity:", error.message);
  },
  /* stopped before the end: the row stays in_progress and keeps the minutes spent */
  async partialActivity(uaid, aid, m, cu) {
    if (!SBC || !(await uid())) return;
    const { error } = uaid
      ? await SBC.from("user_activities").update({ minutes: m }).eq("user_activity_id", uaid)
      : await SBC.from("user_activities").insert({ ...this._actRef(aid, cu), minutes: m });
    if (error) console.warn("DB.partialActivity:", error.message);
  },
  /* custom activities ("نشاط من اختياري"): created or edited, and deleted (kept hidden for history) */
  saveCustom(c) {
    return this._seq("cu:" + c.id, async () => {
      if (!SBC || !(await uid())) return;
      const { error } = await SBC.from("custom_activities").upsert({
        custom_activity_id: c.id,
        title: c.title,
        description: c.desc || null,
        category: c.cat || "ind",
        interests: c.ints || [],
        duration_minutes: c.dur,
        location_type: (c.loc && c.loc.t) || "none",
        location_text: (c.loc && c.loc.txt) || null,
        participation: c.part || "solo",
      });
      if (error) console.warn("DB.saveCustom:", error.message);
    });
  },
  deleteCustom(id) {
    return this._seq("cu:" + id, async () => {
      if (!SBC || !(await uid())) return;
      const { error } = await SBC.from("custom_activities")
        .update({ deleted_at: new Date().toISOString() })
        .eq("custom_activity_id", id);
      if (error) console.warn("DB.deleteCustom:", error.message);
    });
  },
  async addFocus(m) {
    if (!m || m < 1 || !SBC || !(await uid())) return;
    const { error } = await SBC.from("focus_sessions").insert({ minutes: Math.round(m) });
    if (error) console.warn("DB.addFocus:", error.message);
  },
  /* challenges: the frontend uses keys (c1..c6, k1..k11); the database uses numeric ids */
  _chIds: null,
  async challengeId(key) {
    if (!this._chIds) {
      const { data, error } = await SBC.from("challenges").select("challenge_id,challenge_key");
      if (error) {
        console.warn("DB.challengeId:", error.message);
        return null;
      }
      this._chIds = Object.fromEntries(data.map((r) => [r.challenge_key, r.challenge_id]));
    }
    return this._chIds[key] || null;
  },
  /* calls for the same challenge run one after another, so a join, a step and a completion
     made in quick succession never create two rows or arrive out of order */
  _q: {},
  _seq(key, fn) {
    const p = (this._q[key] || Promise.resolve()).then(fn).catch((e) => console.warn("DB:", e && e.message));
    this._q[key] = p;
    return p;
  },
  /* the current row of a challenge: joined, paused or left (not completed); created if missing */
  async challengeRow(key) {
    if (!SBC || !(await uid())) return null;
    const cid = await this.challengeId(key);
    if (!cid) return null;
    const { data } = await SBC.from("user_challenges")
      .select("user_challenge_id")
      .eq("challenge_id", cid)
      .neq("status", "completed")
      .order("started_at", { ascending: false })
      .limit(1);
    if (data && data[0]) return data[0].user_challenge_id;
    const { data: n, error } = await SBC.from("user_challenges")
      .insert({ challenge_id: cid })
      .select("user_challenge_id")
      .single();
    if (error) {
      console.warn("DB.challengeRow:", error.message);
      return null;
    }
    return n.user_challenge_id;
  },
  /* join (quick challenges: j is null), and for long challenges also pause, leave and resume */
  syncChallenge(key, j) {
    return this._seq(key, async () => {
      const id = await this.challengeRow(key);
      if (!id || !j) return;
      const st = { active: "in_progress", paused: "paused", left: "left" }[j.st];
      if (!st) return;
      const at = st == "paused" ? j.pausedAt : st == "left" ? j.leftAt : null;
      const { error } = await SBC.from("user_challenges")
        .update({ status: st, paused_ms: Math.round(j.pm || 0), stopped_at: at ? new Date(at).toISOString() : null })
        .eq("user_challenge_id", id);
      if (error) console.warn("DB.syncChallenge:", error.message);
    });
  },
  joinChallenge(key) {
    return this.syncChallenge(key, null);
  },
  /* progress inside a challenge: a session, a step, or an activity that counted toward it */
  logChallenge(key, { source, step = null, m = 0 }) {
    return this._seq(key, async () => {
      const id = await this.challengeRow(key);
      if (!id) return;
      const { error } = await SBC.from("user_challenge_logs").insert({
        user_challenge_id: id,
        source,
        step_index: step,
        minutes: Math.max(0, Math.round(m || 0)),
      });
      if (error) console.warn("DB.logChallenge:", error.message);
    });
  },
  completeChallenge(key) {
    return this._seq(key, async () => {
      const id = await this.challengeRow(key);
      if (!id) return;
      const { error } = await SBC.from("user_challenges")
        .update({ status: "completed", completed_at: new Date().toISOString(), stopped_at: null })
        .eq("user_challenge_id", id);
      if (error) console.warn("DB.completeChallenge:", error.message);
    });
  },
  /* favorites: the app keys are "a<activity id>", "c<challenge key>" and "p<place name>";
     each is stored as one row with the matching column */
  setFavorite(k, on) {
    return this._seq("fav:" + k, async () => {
      if (!SBC || !(await uid())) return;
      const id = k.slice(1);
      let col, val;
      if (k[0] == "a") (col = "activity_id"), (val = +id);
      else if (k[0] == "c") (col = "challenge_id"), (val = await this.challengeId(id));
      else if (k[0] == "p") (col = "place_key"), (val = (PLACES.find((x) => x.n == id) || {}).id);
      if (!col || !val) return;
      const { error } = on
        ? await SBC.from("user_favorites").insert({ [col]: val })
        : await SBC.from("user_favorites").delete().eq(col, val);
      if (error && error.code != "23505") console.warn("DB.setFavorite:", error.message); // 23505: already saved
    });
  },
  /* scheduled activities: the whole appointment is saved after every change
     (created, edited, reminder set/snoozed/shown, done, cancelled) */
  saveSched(z) {
    return this._seq("sch:" + z.id, async () => {
      if (!SBC || !(await uid()) || !UUID.test(z.id)) return;
      if (z.kind == "cu" && this._q["cu:" + z.cuid]) await this._q["cu:" + z.cuid]; // the custom activity is saved first
      const iso = (t) => (t ? new Date(t).toISOString() : null),
        r5 = (n) => (n == null || isNaN(n) ? null : Math.round(n * 1e5) / 1e5),
        cid = z.kind == "ch" || z.kind == "cs" ? await this.challengeId(z.cid) : null;
      const { error } = await SBC.from("scheduled_activities").upsert({
        scheduled_id: z.id,
        item_type: z.kind,
        activity_id: z.kind == "act" ? +z.aid : null,
        challenge_id: cid,
        step_index: z.kind == "cs" ? z.sidx : null,
        custom_activity_id: z.kind == "cu" && UUID.test(z.cuid || "") ? z.cuid : null,
        title: z.title,
        description: z.desc || null,
        category: CAT[z.cat] ? z.cat : null,
        interests: z.ints && z.ints.length ? z.ints : z.i ? [z.i] : [],
        duration_minutes: z.dur,
        location_type: (z.loc && z.loc.t) || "none",
        location_text: (z.loc && z.loc.txt) || null,
        place_key: z.pl || null,
        place_name: (z.pv && z.pv.n) || null,
        place_lat: r5(z.pv && z.pv.lat),
        place_lon: r5(z.pv && z.pv.lon),
        participation: z.part || "solo",
        scheduled_at: iso(z.ts),
        remind_minutes: z.remind == null ? null : z.remind,
        reminder_fired: !!z.fired,
        snooze_until: iso(z.snoozeTs),
        snooze_count: z.snz || 0,
        status: z.status || "upcoming",
        actual_minutes: z.actual == null ? null : z.actual,
        done_at: iso(z.doneAt),
        created_at: iso(z.created) || undefined,
      });
      if (error) console.warn("DB.saveSched:", error.message);
    });
  },
  /* invitations: a row per shared link; the invitee answers through the public invitation page */
  createInvite(z, id) {
    return this._seq("sch:" + z.id, async () => {
      if (!SBC || !(await uid())) return false;
      const { error } = await SBC.from("invitations").insert({ invitation_id: id, scheduled_id: z.id });
      if (error) console.warn("DB.createInvite:", error.message);
      return !error;
    });
  },
  async cancelInvite(id) {
    if (!SBC || !(await uid())) return;
    const { error } = await SBC.from("invitations").update({ status: "cancelled" }).eq("invitation_id", id);
    if (error) console.warn("DB.cancelInvite:", error.message);
  },
  /* states: the mood detected from what the user typed (bored, stress, ...) is recorded in user_states */
  _stIds: null,
  _lastSt: null,
  async recordState(key) {
    if (!key || !SBC || !(await uid())) return;
    if (!this._stIds) {
      const { data, error } = await SBC.from("states").select("state_id,state_key");
      if (error) return console.warn("DB.recordState:", error.message);
      this._stIds = Object.fromEntries(data.map((r) => [r.state_key, r.state_id]));
    }
    const sid = this._stIds[key];
    if (!sid) return;
    /* the same state within a minute is a repeated search, not a new mood: skip it */
    const now = Date.now();
    if (this._lastSt && this._lastSt.key == key && now - this._lastSt.at < 60000) return;
    this._lastSt = { key, at: now };
    const { error } = await SBC.from("user_states").insert({ state_id: sid });
    if (error) console.warn("DB.recordState:", error.message);
  },
  /* Load the signed-in user's progress from the database and rebuild everything that is stored there:
     history, achievements count, minutes, streak, badges, challenge progress and ratings.
     - Another user (or a first sign-in on this device): personal local data is reset first.
     - Same user: local notes (like a reminder-permission note) are kept. */
  async loadProgress() {
    if (!SBC) return false;
    const u = await uid();
    if (!u) return false;
    const [a, c, l, fo, f, fv, cu, sc, iv] = await Promise.all([
      SBC.from("user_activities").select("user_activity_id,activity_id,custom_activity_id,status,started_at,completed_at,minutes"),
      SBC.from("user_challenges").select(
        "user_challenge_id,status,started_at,completed_at,paused_ms,stopped_at,challenges(challenge_key,challenge_name)",
      ),
      SBC.from("user_challenge_logs").select("user_challenge_id,source,step_index,minutes,logged_at").order("logged_at"),
      SBC.from("focus_sessions").select("minutes,completed_at"),
      SBC.from("recommendation_feedback").select("activity_id,value"),
      SBC.from("user_favorites").select("activity_id,place_key,created_at,challenges(challenge_key)").order("created_at"),
      SBC.from("custom_activities").select("*").order("created_at"),
      SBC.from("scheduled_activities").select("*,challenges(challenge_key)").order("scheduled_at"),
      SBC.from("invitations").select("invitation_id,scheduled_id,status,invitee_name,responded_at,created_at").order("created_at"),
    ]);
    const err = a.error || c.error || l.error || fo.error || f.error || fv.error || cu.error || sc.error || iv.error;
    if (err) {
      console.warn("DB.loadProgress:", err.message);
      return false;
    }
    const fresh = S.puid !== u;
    if (fresh) {
      ["saved", "done", "chDone", "chJoin", "hist", "streak", "cust", "cs", "ch2", "fb", "sched", "cp", "mins", "smIds", "xs", "dis", "sdis", "bd", "phAsked"].forEach(
        (k) => (S[k] = structuredClone(D[k])),
      );
      S.puid = u;
    }
    const T = (x) => (x ? Date.parse(x) : Date.now()),
      isSes = (s) => s == "session" || /^s\d+$/.test(s),
      H = [];
    let mins = 0;
    /* activities */
    /* custom activities: deleted ones are hidden but still name their past sessions */
    const CU = {};
    cu.data.forEach(
      (r) =>
        (CU[r.custom_activity_id] = {
          t: r.title,
          i: (r.interests && r.interests[0]) || "wellness",
          cust: {
            id: r.custom_activity_id,
            title: r.title,
            desc: r.description || "",
            cat: r.category,
            ints: r.interests || [],
            i: (r.interests && r.interests[0]) || "wellness",
            dur: r.duration_minutes,
            loc: { t: r.location_type, txt: r.location_text || "" },
            part: r.participation,
            created: T(r.created_at),
          },
          gone: !!r.deleted_at,
        }),
    );
    S.cust = Object.values(CU)
      .filter((x) => !x.gone)
      .map((x) => x.cust);
    a.data.forEach((r) => {
      const x = r.custom_activity_id ? CU[r.custom_activity_id] : ACTS.find((q) => q.id == r.activity_id);
      if (!x) return;
      mins += r.minutes || 0;
      if (r.status == "completed")
        H.push({
          t: x.t,
          at: T(r.completed_at),
          type: "activity",
          i: x.i,
          min: r.minutes || undefined,
          src: (S.smIds || []).includes(r.user_activity_id) ? "smart" : undefined,
        });
      else if (r.minutes) H.push({ t: x.t, at: T(r.started_at), type: "activity", part: true, i: x.i, min: r.minutes });
    });
    /* challenges: the latest row of each challenge holds its state; logs hold the progress */
    const rows = c.data.filter((r) => r.challenges).sort((x, y) => T(x.started_at) - T(y.started_at)),
      logsOf = (id) => l.data.filter((g) => g.user_challenge_id == id),
      ST = { in_progress: "active", paused: "paused", left: "left", completed: "done" };
    S.chDone = [];
    S.chJoin = [];
    S.cp = {};
    S.cj = {};
    S.cs = {};
    rows.forEach((r) => {
      const k = r.challenges.challenge_key,
        ch = chAll().find((q) => q.id == k),
        L = logsOf(r.user_challenge_id),
        done = r.status == "completed",
        ses = L.filter((g) => isSes(g.source));
      if (done && !S.chDone.includes(k)) S.chDone.push(k);
      ses.forEach((g, n) => {
        mins += g.minutes || 0;
        const last = done && k[0] == "c" && n == ses.length - 1; // the session that completed a quick challenge
        if (last) return;
        const stp = ch && ch.st && g.step_index != null && ch.st[g.step_index];
        H.push(
          g.source == "session" || g.step_index != null
            ? { t: stp ? stp.t : ch ? ch.t : r.challenges.challenge_name, at: T(g.logged_at), type: "session", min: g.minutes }
            : { t: ch ? ch.t : r.challenges.challenge_name, at: T(g.logged_at), type: "activity", part: true, min: g.minutes },
        );
      });
      if (done) {
        const ls = ses.slice(-1)[0];
        H.push({ t: r.challenges.challenge_name, at: T(r.completed_at), type: "challenge", min: k[0] == "c" && ls ? ls.minutes : undefined });
      }
      if (k[0] == "c") {
        if (!S.chJoin.includes(k)) S.chJoin.push(k);
        const sum = ses.reduce((s, g) => s + (g.minutes || 0), 0);
        S.cp[k] = NEED[k] ? Math.min(NEED[k], done ? NEED[k] : sum) : sum;
      } else {
        S.cj[k] = {
          st: ST[r.status] || "active",
          at: T(r.started_at),
          log: L.map((g) => ({ t: T(g.logged_at), ref: g.source, m: g.minutes, ...(g.step_index != null ? { step: g.step_index } : {}) })),
          pm: Number(r.paused_ms) || 0,
          mins: L.reduce((s, g) => s + (g.minutes || 0), 0),
          ...(r.status == "paused" ? { pausedAt: T(r.stopped_at) } : {}),
          ...(r.status == "left" ? { leftAt: T(r.stopped_at) } : {}),
          ...(done ? { doneAt: T(r.completed_at) } : {}),
        };
        S.cs[k] = [...new Set(L.filter((g) => g.step_index != null).map((g) => g.step_index))];
      }
    });
    /* focus sessions */
    fo.data.forEach((r) => {
      mins += r.minutes || 0; // focus time counts in the "دقيقة" total too
      H.push({ t: "جلسة تركيز " + r.minutes + " دقيقة", at: T(r.completed_at), type: "focus" });
    });
    H.sort((x, y) => y.at - x.at);
    S.hist = H;
    S.done = H.filter((h) => !h.part && h.type != "session").length;
    S.mins = mins;
    S.streak = Math.max(1, Math.min(7, 1 + Math.floor(S.done / 2)));
    /* ratings */
    S.fb = {};
    f.data.forEach((r) => (S.fb[r.activity_id] = r.value));
    S.dis = [...new Set([...(S.dis || []), ...f.data.filter((r) => r.value == "down").map((r) => r.activity_id)])];
    /* scheduled activities and their invitations */
    const oldSch = Object.fromEntries((S.sched || []).map((z) => [z.id, z])),
      invOf = (id) =>
        iv.data
          .filter((v) => v.scheduled_id == id)
          .map((v) => ({
            id: v.invitation_id,
            at: T(v.created_at),
            status: v.status,
            name: v.invitee_name || "",
            ...(v.responded_at ? { rat: T(v.responded_at) } : {}),
          }));
    S.sched = sc.data.map((r) => {
      const o = oldSch[r.scheduled_id] || {};
      return {
        id: r.scheduled_id,
        kind: r.item_type,
        aid: r.activity_id || undefined,
        cid: r.challenges ? r.challenges.challenge_key : undefined,
        sidx: r.step_index == null ? undefined : r.step_index,
        cuid: r.custom_activity_id || undefined,
        title: r.title,
        desc: r.description || "",
        i: (r.interests && r.interests[0]) || "wellness",
        cat: r.category || undefined,
        ints: r.interests || [],
        dur: r.duration_minutes,
        loc: { t: r.location_type, txt: r.location_text || "" },
        ts: T(r.scheduled_at),
        remind: r.remind_minutes,
        remNote: o.remNote || "",
        part: r.participation,
        pl: r.place_key || null,
        pv: r.place_name ? { n: r.place_name, lat: Number(r.place_lat), lon: Number(r.place_lon) } : null,
        status: r.status,
        invites: invOf(r.scheduled_id),
        fired: r.reminder_fired,
        ...(r.snooze_until ? { snoozeTs: T(r.snooze_until) } : {}),
        ...(r.snooze_count ? { snz: r.snooze_count } : {}),
        ...(r.actual_minutes != null ? { actual: r.actual_minutes } : {}),
        ...(r.done_at ? { doneAt: T(r.done_at) } : {}),
        created: T(r.created_at),
      };
    });
    /* favorites, oldest first (the favorites list shows the newest on top) */
    S.saved = [
      ...new Set(
        fv.data
          .map((r) =>
            r.activity_id
              ? "a" + r.activity_id
              : r.challenges
                ? "c" + r.challenges.challenge_key
                : "p" + ((PLACES.find((x) => x.id == r.place_key) || {}).n || ""),
          )
          .filter((k) => k.length > 1),
      ),
    ];
    /* badges follow from the rebuilt progress (no celebration for ones already earned) */
    S.bd = [...new Set([...(S.bd || []), ...BD.filter((b) => b.ok()).map((b) => b.id)])];
    save();
    return true;
  },
};
const DK = "etzan_acc",
  dAcc = () => {
    try {
      return JSON.parse(localStorage.getItem(DK) || "{}");
    } catch (e) {
      return {};
    }
  },
  dSet = (a) => {
    try {
      localStorage.setItem(DK, JSON.stringify(a));
    } catch (e) {}
  };
const hx = async (t) =>
  [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)))]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
const DC = {},
  mkc = (em, type) => {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    DC[em] = { code, exp: Date.now() + 6e5, type, at: Date.now() };
    return code;
  };
const demo = {
  async signUp(em, pw, nm) {
    const a = dAcc();
    if (a[em] && a[em].v) return { ok: false, e: "exists" };
    a[em] = { name: nm, h: await hx(pw), v: false };
    dSet(a);
    return { ok: true, dc: mkc(em, "signup") };
  },
  async verify(em, code, type) {
    const d = DC[em];
    if (!d || d.type != type || Date.now() > d.exp) return { ok: false, e: "expired" };
    if (d.code != code) return { ok: false, e: "invalid" };
    delete DC[em];
    const a = dAcc();
    if (!a[em]) return { ok: false, e: "unknown" };
    if (type == "signup") {
      a[em].v = true;
      dSet(a);
    }
    return { ok: true, user: { name: a[em].name, email: em } };
  },
  async resend(em, type) {
    const d = DC[em];
    if (d && Date.now() - d.at < 6e4) return { ok: false, e: "rate" };
    if (!dAcc()[em]) return { ok: false, e: "unknown" };
    return { ok: true, dc: mkc(em, type) };
  },
  async login(em, pw) {
    const a = dAcc()[em];
    if (!a || a.h != (await hx(pw))) return { ok: false, e: "cred" };
    if (!a.v) return { ok: false, e: "unverified" };
    return { ok: true, user: { name: a.name, email: em } };
  },
  async recover(em) {
    return dAcc()[em] ? { ok: true, dc: mkc(em, "recovery") } : { ok: true, dc: null };
  },
  async setPassword(pw) {
    const em = S.tmp.pend.em,
      a = dAcc();
    if (a[em]) {
      a[em].h = await hx(pw);
      dSet(a);
    }
    return { ok: true };
  },
  async updateName(n) {
    const a = dAcc(),
      em = S.user && S.user.email;
    if (a[em]) {
      a[em].name = n;
      dSet(a);
    }
    return { ok: true };
  },
  async deleteAccount() {
    const a = dAcc(),
      em = S.user && S.user.email;
    if (a[em]) {
      delete a[em];
      dSet(a);
    }
    return { ok: true };
  },
  async getProfile(em) {
    const a = dAcc()[em];
    return a ? { ok: true, p: a.profile || null } : { ok: false, e: "unknown" };
  },
  async saveProfile(em, patch) {
    const a = dAcc();
    if (!a[em]) return { ok: false, e: "unknown" };
    a[em].profile = { ...(a[em].profile || {}), ...patch };
    dSet(a);
    const back = dAcc()[em];
    return back &&
      back.profile &&
      Object.keys(patch).every((k) => JSON.stringify(back.profile[k]) == JSON.stringify(patch[k]))
      ? { ok: true }
      : { ok: false, e: "net" };
  },
  async feedback() {
    return { ok: true };
  },
};
const AUTH = REAL ? real : demo;
const linkA = (m, t) =>
  `<a class="btn gh sm" role="button" href="#" onclick="S.tmp.mode='${m}';S.tmp.err='';render();return false">${t}</a>`;
function auth() {
  const m = S.tmp.mode || "signup",
    b = S.tmp.busy,
    e = S.tmp.err || "";
  return `<div class="scr fade"><div class="logo" style="width:60px;height:60px;border-radius:16px">${STAR}</div><h1 style="margin-top:16px">${m == "login" ? "أهلاً بعودتك" : m == "forgot" ? "استعادة كلمة المرور" : "أنشئ حسابك"}</h1><p>${m == "forgot" ? "سنرسل رمز تحقق إلى بريدك الإلكتروني." : "بالبريد الإلكتروني وكلمة المرور."}</p>
<div style="margin-top:24px">${m == "signup" ? '<input id="nm" aria-label="الاسم" placeholder="الاسم" autocomplete="name" maxlength="40">' : ""}<input id="id" type="email" aria-label="البريد الإلكتروني" dir="ltr" placeholder="name@email.com" inputmode="email" autocomplete="email" value="${esc(S.tmp.em || "")}">${m != "forgot" ? `<input id="pw" type="password" aria-label="كلمة المرور" dir="ltr" placeholder="كلمة المرور (6 أحرف على الأقل)" autocomplete="${m == "login" ? "current-password" : "new-password"}">` : ""}</div>
${e ? `<p role="alert" class="er">${e}</p>` : ""}<button class="btn" ${b ? "disabled" : ""} onclick="doAuth()">${b ? "جارٍ المعالجة..." : m == "login" ? "تسجيل الدخول" : m == "forgot" ? "إرسال الرمز" : "إنشاء حساب"}</button>
<div class="row sp" style="margin-top:16px">${m != "login" ? linkA("login", "لدي حساب") : linkA("signup", "حساب جديد")}${m != "forgot" ? linkA("forgot", "نسيت كلمة المرور؟") : ""}</div>${REAL ? "" : '<p style="font-size:calc(14px*var(--ts,1));margin-top:16px">وضع تجريبي: الحسابات تُحفظ على جهازك فقط ولا يُرسل بريد فعلي.</p>'}</div>`;
}
async function doAuth() {
  const m = S.tmp.mode || "signup",
    em = $("#id").value.trim().toLowerCase(),
    pw = $("#pw") ? $("#pw").value : "",
    nm = $("#nm") ? $("#nm").value.trim() : "";
  S.tmp.em = em;
  const bad = !/^\S+@\S+\.\S+$/.test(em)
    ? "أدخل بريداً إلكترونياً صحيحاً."
    : m != "forgot" && pw.length < 6
      ? "كلمة المرور يجب أن تكون 6 أحرف على الأقل."
      : m == "signup" && !nm
        ? "أدخل اسمك."
        : "";
  if (bad) {
    S.tmp.err = bad;
    return render();
  }
  S.tmp.err = "";
  S.tmp.busy = true;
  render();
  let r;
  try {
    r =
      m == "signup" ? await AUTH.signUp(em, pw, nm) : m == "login" ? await AUTH.login(em, pw) : await AUTH.recover(em);
  } catch (x) {
    r = { ok: false, e: "net" };
  }
  S.tmp.busy = false;
  if (!r.ok) {
    if (r.e == "unverified") {
      S.tmp.pend = { em, type: "signup" };
      let q;
      try {
        q = await AUTH.resend(em, "signup");
      } catch (x) {
        q = {};
      }
      S.tmp.dc = q.dc;
      S.tmp.rs = Date.now();
      S.tmp.code = [];
      S.tmp.err = "";
      return go("otp");
    }
    S.tmp.err = MSGE[r.e] || MSGE.unknown;
    return render();
  }
  if (m == "login") return afterAuth(r.user);
  S.tmp.pend = { em, type: m == "signup" ? "signup" : "recovery" };
  S.tmp.dc = r.dc;
  S.tmp.rs = Date.now();
  S.tmp.code = [];
  S.tmp.err = "";
  go("otp");
}
const dg = (v) => nz(v).replace(/\D/g, "");
function otp() {
  const p = S.tmp.pend || {},
    b = S.tmp.busy,
    e = S.tmp.err || "",
    c = S.tmp.code || [],
    l = Math.max(0, 60 - Math.floor((Date.now() - (S.tmp.rs || 0)) / 1000)),
    full = c.filter(Boolean).length == 6;
  return `<div class="scr fade"><h1>رمز التحقق</h1><p>${REAL ? "أرسلنا رمزاً من 6 أرقام إلى" : "هذا وضع تجريبي ولم يُرسل أي بريد. أدخل رمز التجربة للحساب"} <span dir="ltr">${esc(p.em || "")}</span></p>
${S.tmp.dc ? `<div class="card"><p style="margin:0">وضع تجريبي: لا يوجد خادم بريد. رمز التجربة: <b dir="ltr">${S.tmp.dc}</b></p></div>` : ""}
<div class="otp" dir="ltr" role="group" aria-label="رمز التحقق من 6 أرقام">${[0, 1, 2, 3, 4, 5].map((i) => `<input id="o${i}" inputmode="numeric" pattern="[0-9]*" autocomplete="${i ? "off" : "one-time-code"}" maxlength="6" aria-label="الرقم ${i + 1} من 6" value="${c[i] || ""}" onfocus="this.select()" oninput="oi(${i},this)" onkeydown="ok2(${i},event)" onpaste="op(event)">`).join("")}</div>
${e ? `<p role="alert" class="er">${e}</p>` : ""}${S.tmp.ok ? '<p role="status" style="font-weight:600;color:var(--tx)">تم التحقق بنجاح</p>' : ""}
<button class="btn" id="vb" ${full && !b ? "" : "disabled"} onclick="doOtp()">${b ? "جارٍ التحقق..." : "تحقق"}</button>
<button class="btn gh" id="rb" ${l > 0 || S.tmp.rsb ? "disabled" : ""} onclick="doResend()">${S.tmp.rsb ? "جارٍ الإرسال..." : l > 0 ? "إعادة الإرسال بعد " + l + " ثانية" : "إعادة إرسال الرمز"}</button><button class="btn gh" onclick="S.tmp.err='';go('auth')">تغيير البريد</button></div>`;
}
function upd() {
  const b = $("#vb");
  if (b) b.disabled = !((S.tmp.code || []).filter(Boolean).length == 6) || !!S.tmp.busy;
}
function fillCode(v, from) {
  S.tmp.code = S.tmp.code || [];
  for (let k = 0; k < v.length && from + k < 6; k++) {
    S.tmp.code[from + k] = v[k];
    const e = $("#o" + (from + k));
    if (e) e.value = v[k];
  }
  $("#o" + Math.min(5, from + v.length)).focus();
  S.tmp.err = "";
  upd();
}
function oi(i, el) {
  let v = dg(el.value);
  S.tmp.code = S.tmp.code || [];
  if (!v) {
    S.tmp.code[i] = "";
    el.value = "";
    return upd();
  }
  if (v.length >= 4) return fillCode(v.slice(0, 6), i ? 0 : 0);
  v = v.slice(-1);
  S.tmp.code[i] = v;
  el.value = v;
  S.tmp.err = "";
  if (i < 5) $("#o" + (i + 1)).focus();
  upd();
}
function op(e) {
  e.preventDefault();
  const v = dg((e.clipboardData || window.clipboardData).getData("text")).slice(0, 6);
  if (v) fillCode(v, 0);
}
function ok2(i, e) {
  if (e.key == "Backspace" && !e.target.value && i > 0) {
    const q = $("#o" + (i - 1));
    q.focus();
    q.value = "";
    S.tmp.code[i - 1] = "";
    upd();
    e.preventDefault();
  } else if (e.key == "ArrowLeft" && i > 0) $("#o" + (i - 1)).focus();
  else if (e.key == "ArrowRight" && i < 5) $("#o" + (i + 1)).focus();
  else if (e.key == "Enter") doOtp();
}
async function doOtp() {
  const p = S.tmp.pend,
    c = (S.tmp.code || []).join("");
  if (c.length != 6 || S.tmp.busy) return;
  S.tmp.busy = true;
  S.tmp.err = "";
  rr();
  let r;
  try {
    r = await AUTH.verify(p.em, c, p.type);
  } catch (x) {
    r = { ok: false, e: "net" };
  }
  S.tmp.busy = false;
  if (!r.ok) {
    S.tmp.err = MSGE[r.e] || MSGE.unknown;
    return rr();
  }
  S.tmp.ok = true;
  rr();
  setTimeout(() => {
    S.tmp.ok = false;
    S.tmp.code = [];
    if (p.type == "recovery") {
      S.tmp.err = "";
      go("np");
    } else afterAuth(r.user);
  }, 700);
}
async function doResend() {
  const p = S.tmp.pend;
  S.tmp.rsb = true;
  S.tmp.err = "";
  rr();
  let r;
  try {
    r = await AUTH.resend(p.em, p.type);
  } catch (x) {
    r = { ok: false, e: "net" };
  }
  S.tmp.rsb = false;
  if (r.ok) {
    S.tmp.rs = Date.now();
    S.tmp.dc = r.dc;
    S.tmp.code = [];
    toast("أرسلنا رمزاً جديداً");
  } else S.tmp.err = MSGE[r.e] || MSGE.unknown;
  rr();
}
setInterval(() => {
  if (S.step == "otp" && !S.tmp.rsb) {
    const l = Math.max(0, 60 - Math.floor((Date.now() - (S.tmp.rs || 0)) / 1000)),
      r = $("#rb");
    if (r) {
      r.disabled = l > 0;
      r.textContent = l > 0 ? "إعادة الإرسال بعد " + l + " ثانية" : "إعادة إرسال الرمز";
    }
  }
}, 1000);
function npview() {
  const e = S.tmp.err || "",
    b = S.tmp.busy;
  return `<div class="scr fade"><h1>كلمة مرور جديدة</h1><p>اختر كلمة مرور جديدة لحسابك.</p><div style="margin-top:24px"><input id="np" type="password" dir="ltr" aria-label="كلمة المرور الجديدة" placeholder="6 أحرف على الأقل" autocomplete="new-password"></div>${e ? `<p role="alert" class="er">${e}</p>` : ""}<button class="btn" ${b ? "disabled" : ""} onclick="doNP()">${b ? "جارٍ الحفظ..." : "حفظ كلمة المرور"}</button></div>`;
}
async function doNP() {
  const v = $("#np").value;
  if (v.length < 6) {
    S.tmp.err = "كلمة المرور يجب أن تكون 6 أحرف على الأقل.";
    return render();
  }
  S.tmp.busy = true;
  S.tmp.err = "";
  render();
  let r;
  try {
    r = await AUTH.setPassword(v);
  } catch (x) {
    r = { ok: false, e: "net" };
  }
  S.tmp.busy = false;
  if (!r.ok) {
    S.tmp.err = MSGE[r.e] || MSGE.unknown;
    return render();
  }
  S.sess = null;
  S.tmp.mode = "login";
  toast("تم تحديث كلمة المرور، سجّل دخولك");
  go("auth");
}
/* ===== contact details & marketing consent (optional) =====
   Saudi Personal Data Protection Law: the phone number is optional, and the association may contact the user
   about its news and offers only if they turn consent on; they can turn it off any time from "edit profile". */
const normPhone = (v) => {
  const d = String(v || "")
    .replace(/[٠-٩]/g, (c) => "٠١٢٣٤٥٦٧٨٩".indexOf(c))
    .replace(/[^\d+]/g, "");
  const m = d.match(/^(?:\+966|00966|966|0)?(5\d{8})$/);
  return m ? "+966" + m[1] : null;
};
const showPhone = (p) => (p ? "0" + p.slice(4) : "");
const mktBox = (on) =>
  `<label class="card row" style="gap:12px;align-items:flex-start;margin-top:16px;cursor:pointer"><input type="checkbox" style="width:22px;height:22px;flex:none;margin-top:2px" ${on ? "checked" : ""} onchange="S.tmp.cmkt=this.checked"><span><b style="display:block">أوافق على استلام أخبار وعروض الجمعية</b><span style="font-size:calc(14px*var(--ts,1))">على بريدي${S.tmp.cph != null ? (S.tmp.cph ? " وجوالي" : "") : S.phone ? " وجوالي" : ""}. اختياري، وتقدر تلغيه بأي وقت من تعديل الملف الشخصي.</span></span></label>`;
function phview() {
  const ph = S.tmp.cph != null ? S.tmp.cph : showPhone(S.phone),
    mk = S.tmp.cmkt != null ? S.tmp.cmkt : S.mkt,
    b = S.tmp.cbusy;
  return `<div class="scr fade xsc"><h1>خلّك على تواصل</h1><p>أضف رقم جوالك لو حاب تعرف عن فعاليات وبرامج جمعية الوفاء. هذي الخطوة اختيارية.</p>
<label class="lb" for="cph">رقم الجوال (اختياري)</label><input id="cph" type="tel" inputmode="tel" dir="ltr" maxlength="16" autocomplete="tel" placeholder="05XXXXXXXX" value="${esc(ph)}" oninput="S.tmp.cph=this.value;S.tmp.cerr=''">${S.tmp.cerr ? `<p role="alert" class="er">${S.tmp.cerr}</p>` : ""}
${mktBox(mk)}
<div class="xf"><button class="btn" ${b ? "disabled" : ""} onclick="saveContact(true)">${b ? "جارٍ الحفظ..." : "حفظ"}</button><button class="btn gh" style="margin-top:8px" ${b ? "disabled" : ""} onclick="skipContact()">لاحقاً</button></div></div>`;
}
/* validates and saves the phone number and consent; returns true when saved (or nothing changed) */
async function saveContact(fromStep) {
  const raw = S.tmp.cph != null ? S.tmp.cph.trim() : showPhone(S.phone),
    phone = raw ? normPhone(raw) : "",
    mkt = S.tmp.cmkt != null ? S.tmp.cmkt : S.mkt;
  if (phone === null) {
    S.tmp.cerr = "اكتب رقم جوال سعودي صحيح، مثل 05XXXXXXXX.";
    rr();
    return false;
  }
  if (phone != S.phone || mkt != S.mkt) {
    S.tmp.cbusy = true;
    rr();
    let r;
    try {
      r = await AUTH.saveProfile(S.user.email, { phone, mkt });
    } catch (x) {
      r = { ok: false, e: "net" };
    }
    S.tmp.cbusy = false;
    if (!r.ok) {
      S.tmp.cerr = (MSGE[r.e] || MSGE.unknown) + " لم يتم حفظ بيانات التواصل.";
      rr();
      return false;
    }
    S.phone = phone;
    S.mkt = mkt;
  }
  S.tmp.cph = S.tmp.cmkt = null;
  S.tmp.cerr = "";
  if (fromStep) {
    S.phAsked = 1;
    save();
    gate(true);
  }
  return true;
}
function skipContact() {
  S.tmp.cph = S.tmp.cmkt = null;
  S.tmp.cerr = "";
  S.phAsked = 1;
  save();
  gate(true);
}
/* ===== edit profile (name) ===== */
function epview() {
  if (!S.user) return "";
  const e = S.tmp.eerr || "",
    b = S.tmp.ebusy,
    v = S.tmp.en != null ? S.tmp.en : S.user.name;
  return `<div class="scr fade"><h1>تعديل الملف الشخصي</h1><p>غيّر اسمك الظاهر في التطبيق، واهتماماتك تبقى كما هي.</p><div style="margin-top:24px"><label for="en" style="font-weight:600">الاسم</label><input id="en" maxlength="40" autocomplete="name" value="${esc(v)}" oninput="S.tmp.en=this.value;S.tmp.eerr=''" style="margin-top:8px"></div>${e ? `<p role="alert" class="er">${e}</p>` : ""}
${REAL ? `<label class="lb" for="cph">رقم الجوال (اختياري)</label><input id="cph" type="tel" inputmode="tel" dir="ltr" maxlength="16" autocomplete="tel" placeholder="05XXXXXXXX" value="${esc(S.tmp.cph != null ? S.tmp.cph : showPhone(S.phone))}" oninput="S.tmp.cph=this.value;S.tmp.cerr=''">${S.tmp.cerr ? `<p role="alert" class="er">${S.tmp.cerr}</p>` : ""}${mktBox(S.tmp.cmkt != null ? S.tmp.cmkt : S.mkt)}` : ""}
<span class="lb">صياغة الرسائل (اختياري)</span><div>${[
    ["f", "مؤنث"],
    ["m", "مذكر"],
    ["", "بدون تحديد"],
  ]
    .map(([k, l]) => `<span class="chip ${(S.gd || "") == k ? "on" : ""}" onclick="setGender('${k}')">${l}</span>`)
    .join(
      "",
    )}</div><p style="font-size:calc(14px*var(--ts,1))">يُستخدم فقط لصياغة العبارات، ولا يقيّد الأنشطة المتاحة لك.</p><button class="btn" ${b ? "disabled" : ""} onclick="saveEP()">${b ? "جارٍ الحفظ..." : "حفظ التغييرات"}</button><button class="btn sec" style="margin-top:8px" onclick="S.tmp.en=null;S.tmp.eerr='';S.tab=2;go('main')">إلغاء</button></div>`;
}
async function saveEP() {
  const n = (S.tmp.en != null ? S.tmp.en : S.user.name).trim().replace(/\s+/g, " ");
  if (!n) {
    S.tmp.eerr = "الاسم لا يمكن أن يكون فارغاً.";
    return rr();
  }
  if (n.length > 40) {
    S.tmp.eerr = "الاسم طويل جداً، الحد الأقصى 40 حرفاً.";
    return rr();
  }
  if (REAL && !(await saveContact(false))) return;
  if (n == S.user.name) {
    S.tmp.en = null;
    S.tab = 2;
    toast("تم حفظ التغييرات");
    return go("main");
  }
  S.tmp.ebusy = true;
  rr();
  let r;
  try {
    r = await AUTH.updateName(n);
  } catch (x) {
    r = { ok: false, e: "net" };
  }
  S.tmp.ebusy = false;
  if (!r.ok) {
    S.tmp.eerr = (MSGE[r.e] || MSGE.unknown) + " لم يتم تغيير الاسم.";
    return rr();
  }
  S.user.name = n;
  S.tmp.en = null;
  save();
  toast("تم حفظ التغييرات");
  S.tab = 2;
  go("main");
}
/* ===== account deletion ===== */
function askDel() {
  M(
    '<h2 style="margin-top:0">حذف الحساب؟</h2><p>هل أنت متأكد من رغبتك في حذف حسابك؟ قد تفقد بياناتك واهتماماتك والأنشطة المحفوظة والتقدم الذي أحرزته.</p><p id="de" role="alert" class="er"></p><div class="row" style="margin-top:16px"><button class="btn sec" onclick="M()">إلغاء</button><button class="btn dng" id="db" onclick="doDel()">حذف الحساب</button></div>',
  );
}
async function doDel() {
  const b = $("#db"),
    e = $("#de");
  b.disabled = true;
  b.textContent = "جارٍ الحذف...";
  let r;
  try {
    r = await AUTH.deleteAccount();
  } catch (x) {
    r = { ok: false, e: "net" };
  }
  if (!r.ok) {
    b.disabled = false;
    b.textContent = "حذف الحساب";
    e.textContent = (MSGE[r.e] || MSGE.unknown) + " لم يتم حذف حسابك.";
    return;
  }
  const th = S.theme;
  try {
    localStorage.removeItem("etzan");
  } catch (x) {}
  S = structuredClone(D);
  S.theme = th;
  S.ob = 0;
  M();
  go("ob");
  toast("تم حذف حسابك");
}
/* ===== recommendation feedback ===== */
const fbB = (a) => {
  let u = 0,
    d = 0;
  for (const k in S.fb) {
    const x = ACTS.find((y) => y.id == k);
    if (x && x.i == a.i) {
      S.fb[k] == "up" ? u++ : d++;
    }
  }
  return Math.min(3, u * 1.5) - Math.min(2, d * 0.75);
};
const fbrow = (id, noAlt) => {
  const v = S.fb[id],
    b = S.fbb == id ? "disabled" : "";
  return `<div class="fbrow" role="group" aria-label="هل الاقتراح مناسب لك؟"><button class="fb" aria-pressed="${v == "up"}" ${b} onclick="fbk(${id},'up')">يناسبني</button><button class="fb" aria-pressed="${v == "down"}" ${b} onclick="fbk(${id},'down')">ما يناسبني</button>${noAlt ? "" : `<button class="fb" ${b} onclick="recAlt()">أعطني بديلًا</button>`}</div>`;
};
function recAlt() {
  const cur = S.rec && S.rec.id;
  S.rj = 0;
  for (let i = 0; i < 8; i++) {
    S.skip = (S.skip || 0) + 1;
    pick();
    if (!S.rec || S.rec.id != cur) break;
  }
  save();
  toast("عرضنا لك اقتراحًا بديلًا");
  rr();
}
async function fbk(id, v) {
  if (S.fb[id] === v)
    return toast(v == "up" ? "سجّلنا إعجابك بهذا الاقتراح مسبقاً" : "سجّلنا رأيك في هذا الاقتراح مسبقاً");
  const old = S.fb[id];
  S.fbb = id;
  rr();
  let r;
  try {
    r = await AUTH.feedback(id, v);
  } catch (x) {
    r = { ok: false };
  }
  S.fbb = null;
  if (!r.ok) {
    toast("تعذّر حفظ رأيك، حاول مرة ثانية");
    return rr();
  }
  S.fb[id] = v;
  if (v == "up") {
    S.rj = 0;
    S.dis = S.dis.filter((x) => x != id);
    save();
    toast("يسعدنا أن الاقتراح يناسبك!");
    rr();
  } else {
    if (!S.dis.includes(id)) S.dis.push(id);
    S.skip = 0;
    S.rj = (S.rj || 0) + 1;
    nextRec();
    save();
    toast("عرضنا لك اقتراحاً بديلاً");
    rr();
  }
}

const locked = () =>
  `<div class="lock fade"><div class="big">${ic("lock")}</div><h2>هذه الميزة للمسجّلين</h2><p>أنشئ حساباً مجانياً للحصول على توصيات وأنشطة وتحديات تناسبك.</p><br><button class="btn" onclick="S.tmp.mode='signup';go('auth')">إنشاء حساب</button></div>`;
function home() {
  const n = S.user ? S.user.name : "";
  if (S.guest)
    return `<div class="scr fade"><h1>أهلاً بك في اتزان</h1><p>تطبيق سعودي يساعدك على استبدال الاستخدام التلقائي للجوال بتجارب حقيقية ممتعة، دون مراقبة أو تقييد.</p>${[
      [ic("compass"), "اكتشف أنشطة هادفة"],
      [ic("lock"), "خصوصيتك بيدك"],
      [ic("users"), "تحديات للعائلة"],
    ]
      .map(
        (x) =>
          `<div class="card row"><div style="flex:none;font-size:26px;color:var(--pd);width:50px;height:50px;border-radius:16px;background:var(--tint);display:grid;place-items:center">${x[0]}</div><h3>${x[1]}</h3></div>`,
      )
      .join("")}${locked()}</div>`;
  if (!S.rec) pick();
  const r = S.rec,
    sv = S.saved.includes("a" + r.id);
  return `<div class="scr fade"><div class="gr"><div><p class="eb2">${greet()}</p><h1 style="margin:0">مرحباً ${n}</h1></div></div>${quote(n)}${smart()}${nextCard()}

${recSec()}<h2>أسبوعك</h2>${wk()}</div>`;
}

let tm;
const FT = [10, 20, 25, 45];
function fmt(s) {
  return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
}
function focus() {
  if (S.guest) return `<div class="scr">${locked()}</div>`;
  const tot = S.fsec || 1500,
    pc = 1 - S.fr / tot,
    C = 2 * Math.PI * 100;
  return `<div class="scr fade"><h1>جلسة تركيز</h1><p>ضع الجوال جانباً واستمتع بوقتك.</p><div class="timer"><svg width="230" height="230"><circle cx="115" cy="115" r="100" fill="none" stroke="var(--ln)" stroke-width="12"/><circle id="ring" cx="115" cy="115" r="100" fill="none" stroke="url(#g)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pc)}"/><defs><linearGradient id="g"><stop offset="0" stop-color="#E4D3EC"/><stop offset="1" stop-color="#7E4298"/></linearGradient></defs></svg><div id="tt">${fmt(S.fr)}</div></div>
<div style="text-align:center;margin-bottom:14px">${FT.map((m) => `<span class="chip ${tot == m * 60 ? "on" : ""}" onclick="setF(${m})">${m} د</span>`).join("")}</div>
<div class="row"><button class="btn" onclick="runF()">${S.run ? "إيقاف مؤقت" : "ابدأ"}</button><button class="btn gh" onclick="setF(tot/60)">إعادة</button></div></div>`;
}
function setF(m) {
  clearInterval(tm);
  S.run = false;
  S.fsec = m * 60;
  S.fr = m * 60;
  render();
}
function runF() {
  if (S.run) {
    clearInterval(tm);
    S.run = false;
    return render();
  }
  S.run = true;
  if (!S.fsec) S.fsec = S.fr;
  tm = setInterval(() => {
    S.fr--;
    if (S.fr <= 0) {
      clearInterval(tm);
      S.run = false;
      S.fr = S.fsec;
      S.mins = (S.mins || 0) + Math.round(S.fsec / 60);
      finish("جلسة تركيز", "focus");
      DB.addFocus(S.fsec / 60);
      toast("انتهت الجلسة");
      return render();
    }
    const t = $("#tt");
    if (t) {
      t.textContent = fmt(S.fr);
      $("#ring").style.strokeDashoffset = 2 * Math.PI * 100 * (S.fr / S.fsec);
    }
  }, 1000);
  render();
}

function qcCard(c) {
  const d = S.chDone.includes(c.id),
    pr = (S.cp || {})[c.id] || 0;
  return `<div class="card cc"><div class="ct"><h3>${c.t}</h3>${fav("c" + c.id)}</div><p class="cm">${c.f ? "تحدٍّ عائلي" : "تحدٍّ فردي"} · ${NEED[c.id]} دقيقة</p>${pr || d ? `<div class="bar" style="margin-top:12px" role="img" aria-label="${pr} من ${NEED[c.id]}"><i style="width:${d ? 100 : Math.min(100, Math.round((pr / NEED[c.id]) * 100))}%"></i></div><p class="cm" style="margin-top:6px">${d ? "اكتمل التحدي" : pr + " من " + NEED[c.id] + " دقيقة"}</p>` : ""}${d ? "" : `<button class="btn sm cb" onclick="openD('ch','${c.id}')">${pr ? "أكمل التحدي" : "عرض التفاصيل"}</button>`}</div>`;
}

function profile() {
  if (S.guest) return `<div class="scr">${locked()}</div>`;
  const u = S.user,
    fc = S.chDone.filter((c) => (chAll().find((x) => x.id == c) || {}).f).length;
  const A = BD.map((b) => [ic(b.i), b.t, b.ok()]);
  const sw = (k, l) =>
    `<div class="row sp" style="padding:8px 0"><span>${l}</span><div class="sw ${S[k] ? "on" : ""}" role="switch" tabindex="0" onclick="S['${k}']=!S['${k}'];${k == "dark" ? "applyT();" : ""}save();render()"></div></div>`;
  return `<div class="scr fade"><div class="row" style="gap:14px;margin-bottom:14px"><div class="logo" style="flex:none;width:64px;height:64px;font-size:26px;border-radius:50%;font-weight:800">${u.name[0]}</div><div><h1 style="font-size:calc(22px*var(--ts,1))">${u.name}</h1><p dir="ltr" style="text-align:start">${u.email || u.phone || ""}</p><button class="btn sec sm" style="margin-top:8px" onclick="S.tmp.en=null;S.tmp.eerr='';go('ep')">تعديل الملف الشخصي</button></div></div>
<div class="card stat"><div><b>${S.done}</b>أنشطة</div><div><b>${S.chDone.length}</b>تحديات</div><div><b>${S.streak}</b>أيام متتالية</div><div><b>${S.mins || 0}</b>دقيقة</div></div><p style="margin:-4px 4px 8px;font-size:calc(14px*var(--ts,1))">${S.hist.filter((h) => h.src == "smart").length} من اقتراحات "كيف حالك" أنجزتها</p><button class="card qb" onclick="openFav()"><span class="ib" style="flex:none">${ic("heart", true)}</span><span><b style="display:block">المفضلة</b><span class="mu">${S.saved.length ? S.saved.length + " عنصر محفوظ" : "لم تحفظ شيئاً بعد"}</span></span><span class="chev">${ic("chev")}</span></button>
<h2>الإنجازات</h2><div>${A.map((a) => `<span class="ach ${a[2] ? "on" : ""}" style="margin-inline-end:8px"><span style="font-size:26px">${a[0]}</span>${a[1]}</span>`).join("")}</div>
<h2>اهتماماتي</h2><div>${S.interests.map((k) => `<span class="chip on">${INTERESTS[k]}</span>`).join("")}</div><button class="btn sec" onclick="go('int')">تعديل الاهتمامات</button>
<h2>وضع الراحة</h2><div class="card"><div class="row sp"><div><h3>وضع الراحة ${S.a11y.cm ? "· مفعّل ✓" : "· متوقف"}</h3><p style="font-size:calc(14px*var(--ts,1))">تجربة أهدأ وأقل تشتيتاً: حركة أقل، وتخطيط أبسط، ومسافات أوسع، وقراءة أوضح.</p></div><div class="sw ${S.a11y.cm ? "on" : ""}" role="switch" aria-checked="${!!S.a11y.cm}" aria-label="وضع الراحة" tabindex="0" onclick="tA('cm')"></div></div></div>
<h2>الراحة وإمكانية الوصول</h2><div class="card"><p>كل الخيارات متوقفة افتراضياً، وتُطبَّق فوراً وتُحفظ.</p><div style="padding:8px 0"><h3 style="font-size:15px">حجم النص</h3><div>${[1, 1.25, 1.5, 2].map((v) => `<span class="chip ${(S.ts || 1) == v ? "on" : ""}" onclick="S.ts=${v};save();rr()">${v * 100}%</span>`).join("")}</div></div>${A11Y.map(
    (a) => {
      const on = !!S.a11y[a[0]];
      return `<div class="row sp" style="padding:10px 0"><div><h3>${a[1]}</h3><p style="font-size:calc(14px*var(--ts,1))">${a[2]} · ${on ? "مفعّل ✓" : "متوقف"}</p></div><div class="sw ${on ? "on" : ""}" role="switch" aria-checked="${on}" aria-label="${a[1]}" tabindex="0" onclick="tA('${a[0]}')"></div></div>`;
    },
  ).join("")}<button class="btn gh" onclick="S.a11y={};S.ts=1;save();render()">إعادة الضبط</button></div>
<h2>تذكيرات لطيفة</h2><div class="card"><div class="row sp"><div><h3>تذكير يومي لطيف ${S.rem ? "· مفعّل ✓" : "· متوقف"}</h3><p style="font-size:calc(14px*var(--ts,1))">تذكير واحد بالأكثر في اليوم، بصيغة تشجيعية، وتوقفه متى ما بغيت.</p></div><div class="sw ${S.rem ? "on" : ""}" role="switch" aria-checked="${S.rem}" aria-label="تذكير لطيف" tabindex="0" onclick="tg('rem')"></div></div>${S.rem ? `<div style="margin:10px 0 4px">${["صباحاً", "عصراً", "مساءً"].map((x) => `<span class="chip ${S.remT == x ? "on" : ""}" onclick="S.remT='${x}';save();rr()">${x}</span>`).join("")}</div><p style="font-size:calc(14px*var(--ts,1))">مثال: "عندك وقت فاضي اليوم؟ مشوار 10 دقايق يرتّب يومك."</p>` : ""}</div>
<div class="card"><h3>مبادئنا</h3>${["بدون تمرير لا نهائي", "تذكير واحد بالأكثر يومياً وباختيارك", "بدون لوم أو تخويف أو ضغط", "أنت المتحكم، وتقدر توقف أي ميزة"].map((t) => `<p style="padding:3px 0;color:var(--tx)"><span style="color:var(--pd)">${ic("check")}</span>${t}</p>`).join("")}</div>
<h2>المظهر</h2><div class="card"><p style="margin:0 0 16px">اختر مظهر التطبيق، وسيُحفظ اختيارك.</p><div>${[
    ["light", "فاتح"],
    ["dark", "داكن"],
    ["system", "حسب النظام"],
  ]
    .map(
      ([k, l]) =>
        `<span class="chip ${(S.theme || "system") == k ? "on" : ""}" onclick="S.theme='${k}';save();rr()">${l}</span>`,
    )
    .join("")}</div></div>
<h2>الخصوصية والإعدادات</h2><div class="card">${sw("loc", "السماح بالموقع")}${sw("share", "مشاركة بياناتي للتحسين")}</div>
${
  S.hist.length
    ? `<h2>آخر الإنجازات</h2>${S.hist
        .slice(0, 4)
        .map((h) => `<div class="card"><h3>${h.t}</h3></div>`)
        .join("")}`
    : ""
}
<h2>إدارة الحساب</h2><div class="card"><p style="margin:0 0 16px">حذف الحساب يزيل بياناتك واهتماماتك وتقدمك نهائياً.</p><button class="btn sec dz" onclick="askDel()">حذف الحساب</button></div><button class="btn gh" onclick="S.ob=0;go('ob')">إعادة شاشات التعريف</button><button class="btn gh" onclick="go('ds')">نظام التصميم</button><button class="btn gh" onclick="clearInterval(tm);AUTH.signOut&&AUTH.signOut();S.sess=null;S.user=null;S.guest=false;S.ob=0;S.tmp={mode:'login'};save();go('ob')">تسجيل الخروج</button></div>`;
}

function ds() {
  const sw = (n, h, u) =>
    `<div class="card row" style="padding:10px"><div style="flex:none;width:48px;height:48px;border-radius:14px;background:${h};border:1px solid var(--ln)"></div><div><h3>${n}</h3><p>${u} · <span dir="ltr">${h}</span></p></div></div>`;
  const icg = ICO.map(
    (x, i) =>
      `<div style="text-align:center;font-size:calc(11px*var(--ts,1))"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#263238" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${x}</svg><br>${["الرئيسية", "اكتشف", "الأنشطة", "التحديات", "حسابي"][i]}</div>`,
  ).join("");
  return `<div class="scr fade"><button class="chip" onclick="go('main')">→ رجوع</button><h1 style="margin-top:10px">نظام التصميم</h1><p>هادئ، واضح، ومناسب لكل الأعمار.</p>
<h2>الألوان</h2>${sw("بنفسجي الوفاء (الرئيسي)", "#7E4298", "الأزرار والعناصر النشطة والعلامة")}${sw("بنفسجي داكن", "#6B3682", "الحالات الضاغطة")}${sw("تركوازي", "#35BDBB", "التقدّم والتمييز")}${sw("بنفسجي فاتح", "#EEE4F3", "الخلفيات الناعمة والتحديد")}${sw("رملي", "#FAF9F6", "خلفية التطبيق")}${sw("حبر", "#263238", "النصوص والعناوين")}${sw("رمادي", "#68777B", "الأيقونات الثانوية")}
<h2>الخطوط</h2><div class="card"><h1>اتزان – Tajawal</h1><h3>عنوان فرعي</h3><p>نص أساسي بتباين عالٍ وحجم مريح للقراءة.</p><p dir="ltr" style="font-family:Inter;text-align:start">Inter – English text</p></div>
<h2>الأزرار والحقول</h2><div class="card"><button class="btn">أساسي</button><br><br><button class="btn sec">ثانوي</button><br><br><button class="btn gh">نصّي</button><br><br><input placeholder="حقل إدخال"><span class="chip on">مختار</span><span class="chip">غير مختار</span></div>
<h2>بطاقة نشاط</h2><div class="card"><span class="tag d">20 دقيقة · مشي</span><h3 style="margin:8px 0">امشِ في ممشى قريب</h3><p>استنشق هواءً نقياً وخذ استراحة من الشاشة.</p><br><button class="btn sec">ابدأ النشاط</button></div>
<h2>بطاقة تحدٍّ</h2><div class="card"><div class="row sp"><div style="flex:none;font-size:28px;color:var(--pd);width:54px;height:54px;border-radius:18px;background:var(--tint);display:grid;place-items:center">${ic("utensils")}</div><div><h3>وجبة عائلية بدون جوالات</h3><p>تحدٍّ عائلي</p></div></div><div class="bar"><i style="width:50%;background:var(--pd)"></i></div></div>
<h2>بطاقة موقع</h2><div class="card row sp"><div><h3>ممشى الواجهة</h3><p>مشي · 1.2 كم · مناسب للعائلة</p></div><span class="chip" style="flex:none;margin:0">${ic("heart")}</span></div>
<h2>حالة فارغة</h2><div class="card">${empty(ic("leaf"), "لا محفوظات بعد", "احفظ اقتراحاتك المفضلة لتجدها هنا.")}</div>
<h2>الأيقونات</h2><div class="card" style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px">${icg}</div>
<p>الزوايا 16–24px، وأهداف اللمس 44px فأكثر، ونص داكن فوق الألوان الفاتحة لتباين أعلى.</p></div>`;
}
const CAT = { ind: "فردية", soc: "اجتماعية", fam: "عائلية" };
const catOf = (a) => {
  const g = (ADX[a.id] || {}).g;
  if (g == "group") return a.i == "family" ? "fam" : "soc";
  return ["family", "outdoor"].includes(a.i)
    ? "fam"
    : ["social", "coffee", "volunteering", "games"].includes(a.i)
      ? "soc"
      : "ind";
};
function wk() {
  const D = ["أحد", "إثنين", "ثلاثاء", "أربعاء", "خميس", "جمعة", "سبت"],
    now = new Date(),
    days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    days.push(d);
  }
  const cnt = days.map((d) => S.hist.filter((h) => new Date(h.at).toDateString() == d.toDateString()).length),
    tot = cnt.reduce((a, b) => a + b, 0),
    pc = Math.min(1, tot / 5),
    C = 2 * Math.PI * 34;
  return `<div class="card"><div class="row sp"><div style="flex:none;position:relative;width:84px;height:84px"><svg width="84" height="84" style="transform:rotate(-90deg)"><circle cx="42" cy="42" r="34" fill="none" stroke="var(--tint)" stroke-width="9"/><circle cx="42" cy="42" r="34" fill="none" stroke="var(--pd)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pc)}" style="transition:stroke-dashoffset .8s"/></svg><b style="position:absolute;inset:0;display:grid;place-items:center;font:800 calc(20px*var(--ts,1)) Inter">${tot}/5</b></div><div><h3>تقدّمك هذا الأسبوع</h3><p>${tot >= 5 ? "أنجزت هدفك، رائع!" : "باقي " + (5 - tot) + " أنشطة لهدفك الأسبوعي"}</p></div></div>
<div style="display:flex;gap:8px;align-items:flex-end;height:110px;margin-top:14px">${cnt.map((c, i) => `<div style="flex:1;text-align:center;font-size:calc(10px*var(--ts,1));color:var(--mu)"><div style="height:${10 + c * 18}px;border-radius:10px;background:${i == 6 ? "linear-gradient(180deg,var(--p),var(--p2))" : "var(--tint)"};margin-bottom:4px;transition:height .6s"></div>${D[days[i].getDay()]}</div>`).join("")}</div></div>`;
}
const A11Y = [
  ["hc", "تباين عالٍ", "ألوان أوضح وحدود ظاهرة"],
  ["lt", "نص أكبر", "تكبير الخطوط"],
  ["rm", "تقليل الحركة", "إيقاف الحركات والانتقالات"],
  ["si", "واجهة مبسّطة", "عناصر أقل وتصميم أهدأ"],
  ["lb", "أهداف لمس أكبر", "أزرار ومفاتيح أكبر"],
  ["fx", "مؤشر تركيز معزَّز", "إطار واضح عند التنقل بلوحة المفاتيح"],
  ["sr", "تحسين قارئ الشاشة", "أدوار وتسميات إضافية"],
];
function tA(k) {
  const y = $(".scr").scrollTop;
  S.a11y[k] = !S.a11y[k];
  save();
  render();
  $(".scr").scrollTop = y;
}
function enh() {
  document.querySelectorAll("#view [onclick]:not(button):not([role])").forEach((e) => {
    e.setAttribute("role", "button");
    e.tabIndex = 0;
    if (e.classList.contains("chip") || e.classList.contains("mood"))
      e.setAttribute("aria-pressed", e.classList.contains("on"));
  });
  document
    .querySelectorAll("#view .mood b,#view .ill,#view .big")
    .forEach((e) => e.setAttribute("aria-hidden", "true"));
}
document.addEventListener("keydown", (e) => {
  const t = e.target;
  if ((e.key == "Enter" || e.key == " ") && t.matches && t.matches("[role=button],[role=switch]")) {
    e.preventDefault();
    t.click();
  }
});
const QG = [
  (n) => `خطوة صغيرة اليوم تسوي فرق كبير يا ${n}.`,
  (n) => `الدنيا برا تنتظرك يا ${n}، والجوال بيظل مكانه.`,
  (n) => `اليوم جرّب شي جديد، يمكن يصير أحلى يوم.`,
  (n) => `خذ لك دقيقة هدوء، تستاهل.`,
  (n) => `مكالمة من القلب أحلى من ألف إشعار.`,
  (n) => `وقتك غالي يا ${n}، صرّفه على اللي يفرّحك.`,
  (n) => `خذ نفس عميق وطلّع لك مشوار صغير.`,
  (n) => `التوازن يبدأ بقرار بسيط، وأنت تقدر عليه.`,
  (n) => `لا تنتظر الوقت المناسب، ابدأ باللي بيدك.`,
  (n) => `أحلى اللحظات اللي تعيشها بعيد عن الشاشة.`,
];
const QI = {
  sports: "جسمك بيشكرك على كل حركة، حتى لو شوية.",
  walking: "مشية خفيفة اليوم تصفّي ذهنك وتجيب لك أفكار جديدة.",
  reading: "صفحة وحدة اليوم تكفي تبدأ فيها.",
  volunteering: "خيرك اليوم ممكن يغيّر يوم أحد غيرك.",
  art: "خلّ الألوان تقول اللي ما تقدر تقوله بالكلام.",
  photography: "في حيّك لقطة حلوة تنتظرك تلاحظها.",
  coffee: "فنجان قهوة هادي مع اللي تحبهم يستاهل وقتك.",
  family: "جلسة مع أهلك أحلى استثمار.",
  outdoor: "الجو برا يرتّب لك أفكارك.",
  social: "سلّم على اللي تحبهم، يفرحهم ويفرحك.",
  learning: "كل يوم تتعلم فيه شي جديد هو يوم رابح.",
  religious: "لحظة سكينة هادية تغذّي الروح.",
  culture: "ورا كل مكان قصة تستاهل تكتشفها.",
  travel: "مشاوير صغيرة تفتح لك آفاق كبيرة.",
  wellness: "خذ نفس عميق، الهدوء قريب منك.",
};
function quote(n) {
  const day = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
  let h = 0;
  for (const c of n) h = (h * 31 + c.charCodeAt(0)) % 1000;
  const pool = [...QG.map((f) => f(n)), ...S.interests.map((k) => QI[k]).filter(Boolean)];
  if (S.qd !== day)
    return `<button class="qt qb fade" aria-label="اكتشف عبارة اليوم" onclick="S.qd=${day};save();render()"><span class="spk">${ic("sparkles")}</span><b>عبارة اليوم جاهزة لك</b><span class="chev">${ic("chev")}</span></button>`;
  return `<div class="qt rv"><span class="tag d">عبارة اليوم</span><p style="margin-top:8px;font-size:calc(16px*var(--ts,1));font-weight:700;color:var(--tx)">${pool[(day + h) % pool.length]}</p></div>`;
}
ICN.check = '<path d="M5 12.5l4.5 4.5L19 7.5"/>';
const MN = {
  walking: "امشِ 10 دقايق بس",
  sports: "تمرين خفيف 10 دقايق",
  reading: "اقرأ 5 صفحات بس",
  volunteering: "دوّر على مبادرة وحدة قريبة",
  art: "ارسم 5 دقايق",
  photography: "التقط صورة وحدة حلوة",
  coffee: "أرسل لصديق تدعوه على قهوة",
  family: "اجلس مع أهلك 10 دقايق",
  outdoor: "اطلع برا 10 دقايق",
  social: "اتصل 5 دقايق",
  learning: "تعلّم شي جديد 5 دقايق",
  religious: "ورد هادي 5 دقايق",
  culture: "دوّر على معلم ثقافي قريب",
  travel: "احفظ مكان تبي تزوره",
};
const PR = [
  "أحسنت! خطوة حلوة نحو توازنك.",
  "فخورين فيك، أنت تبني عادات أصحّ.",
  "كمّل، أنت ماشي صح!",
  "وقتك الحقيقي يستاهل، وأنت سويتها.",
];
const BD = [
  { id: "b1", t: "أول نشاط", i: "star", ok: () => S.done >= 1 },
  { id: "b2", t: "أول تحدٍّ", i: "target", ok: () => S.chDone.length >= 1 },
  { id: "b3", t: "5 أنشطة", i: "activity", ok: () => S.done >= 5 },
  { id: "b4", t: "7 أيام متتالية", i: "flame", ok: () => S.streak >= 7 },
  {
    id: "b5",
    t: "بطل العائلة",
    i: "users",
    ok: () => S.chDone.filter((c) => (chAll().find((x) => x.id == c) || {}).f).length >= 3,
  },
  { id: "b6", t: "10 أنشطة", i: "trophy", ok: () => S.done >= 10 },
  { id: "b7", t: "أول جلسة تركيز", i: "leaf", ok: () => S.hist.some((h) => h.type == "focus") },
];
let G = null;
const M = (h) => {
  const m = $("#modal");
  m.innerHTML = h ? `<div class="sheet" role="dialog" aria-modal="true">${h}</div>` : "";
  m.classList.toggle("on", !!h);
};
const why = (a) =>
  (S.interests.includes(a.i) ? "اقترحناه لأنه يناسب اهتمامك" : "جرّبه لتغيير بسيط") +
  (a.m <= S.time ? "، ويناسب وقتك" : "") +
  (S.hist.some((h) => h.i == a.i) ? "، وسبق أنجزت مثله" : "");
const sp = (id) => 140 + ((id.charCodeAt(1) * 57 + new Date().getDate() * 23) % 260) + (S.chDone.includes(id) ? 1 : 0);
const rr = () => {
  const y = $(".scr").scrollTop;
  render();
  $(".scr").scrollTop = y;
};
const tg = (k) => {
  S[k] = !S[k];
  save();
  rr();
};
function inv(t) {
  const m = 'تعال نسوي تحدي "' + t + '" مع بعض على تطبيق اتزان!';
  try {
    if (navigator.share) navigator.share({ text: m }).catch(() => {});
    else {
      navigator.clipboard.writeText(m);
      toast("تم نسخ الدعوة");
    }
  } catch (e) {
    toast("تعذّر النسخ");
  }
}
function startA(id, sm, src) {
  openD("act", id, src, sm);
}
function gv() {
  const { a, sm, st } = G,
    T = [
      ["جهّز نفسك", "حط الجوال جنبك وخذ نفس عميق."],
      [
        sm ? MN[a.i] : a.t,
        sm ? "خطوة صغيرة تكفي اليوم، وتقدر تكمل لو حبيت." : "ابدأ الحين على راحتك، وما فيه استعجال.",
      ],
      ["خلّصت؟", "اضغط تم وبنسجّل إنجازك."],
    ],
    t = T[st];
  M(
    `<div class="dots">${T.map((_, i) => `<i class="${i <= st ? "on" : ""}"></i>`).join("")}</div><span class="tag d">الخطوة ${st + 1} من 3</span><h2 style="margin:10px 0 6px">${t[0]}</h2><p>${t[1]}</p><br><button class="btn" onclick="${st < 2 ? "G.st++;gv()" : "doneA()"}">${st < 2 ? "التالي" : "تم"}</button>${st == 0 && !sm ? '<button class="btn sec" onclick="G.sm=1;G.st=1;gv()">ابدأ بخطوة أصغر</button>' : ""}<button class="btn gh" style="margin-top:8px" onclick="G=null;M()">مو الحين</button>`,
  );
}
function doneA() {
  finish(G.a.t, "activity", G.src);
  G = null;
  render();
  cel();
}
/* One action can earn several badges at once (a first focus session is also a first activity):
   all of them are shown together, the one about this action (pref) first. */
function cel(pref) {
  const nbs = BD.filter((b) => b.ok() && !S.bd.includes(b.id)).sort((a, b) => (b.id == pref) - (a.id == pref)),
    nb = nbs[0];
  if (nbs.length) {
    S.bd.push(...nbs.map((b) => b.id));
    save();
  }
  M(
    `<div style="text-align:center"><div class="eb" style="background:var(--a);box-shadow:0 0 0 10px rgba(126,66,152,.4)">${ic(nb ? nb.i : "sparkles")}</div><h2 style="margin:0 0 6px">${nbs.length > 1 ? "شارات جديدة: " + nbs.map((b) => b.t).join(" و") : nb ? "شارة جديدة: " + nb.t : "أحسنت!"}</h2><p>${PR[S.done % PR.length]}</p><p>أنجزت ${S.done} لين الحين.</p><br><button class="btn" onclick="M()">كمّل</button></div>`,
  );
}
function sug() {
  const d = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5),
    h = new Date().getHours();
  if (S.sg === d || !S.rec) return "";
  const t =
    h < 12
      ? "صباح الخير! تبي مشوار خفيف يفتح لك اليوم؟"
      : h < 17
        ? `عندك ${S.time} دقيقة؟ جرّب شي بسيط يريّحك.`
        : "مساء الخير، تبي تختم يومك بشي هادي؟";
  return `<div class="card fade"><span class="tag d">اقتراح لك</span><h3 style="margin:8px 0 4px">${t}</h3><p>${S.rec.t}</p><br><div class="row"><button class="btn sec" onclick="startA(${S.rec.id},1)">أبشر، خطوة صغيرة</button><button class="btn gh" onclick="S.sg=${d};save();render()">مو الحين</button></div></div>`;
}
ICN.chev = '<path d="M15 6l-6 6 6 6"/>';
ICN.thumb =
  '<path d="M7 11v10H4a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1zM7 11l4-8c1.5 0 2.5 1 2.2 2.6L12.700 9H19a2 2 0 0 1 2 2.300l-1.200 7A2 2 0 0 1 17.800 20H7"/>';
ICN.send = '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>';
MN.wellness = "خذ 5 أنفاس عميقة";
const TG = {
  1: "calm outdoor alone focus",
  2: "outdoor friends active",
  3: "calm indoor alone focus quiet",
  4: "outdoor alone calm creative",
  5: "indoor friends calm",
  6: "calm indoor alone creative",
  7: "family indoor",
  8: "outdoor family friends",
  9: "outdoor friends",
  10: "indoor alone focus creative",
  11: "indoor family friends quick",
  12: "family outdoor",
  13: "calm indoor alone quick quiet",
  14: "indoor alone creative",
  15: "calm indoor alone quick quiet",
  16: "calm indoor alone focus quiet",
  17: "family indoor",
  18: "family outdoor",
  19: "creative indoor alone",
  20: "focus indoor alone",
  21: "family outdoor",
  22: "calm quiet alone focus",
};
const TW = {
  calm: "يهدّي أعصابك",
  focus: "يساعدك تركّز",
  family: "مناسب مع أهلك",
  friends: "حلو مع الربع",
  alone: "تسويه على راحتك",
  indoor: "تسويه بالبيت",
  outdoor: "فيه هوا وتغيير جو",
  quiet: "هادي",
  creative: "يطلّع إبداعك",
  quick: "سريع",
};
const MSG = {
  active: "تبي تتحرك؟ هذي اقتراحات تنشّط جسمك.",
  bored: "فهمت إنك [[طفشان|طفشانة|ملّيت]]، لا تشيل هم. جهّزت لك أفكار تغيّر جوّك.",
  stress: "أحس فيك، الضغط يعدّي. هذي أفكار هادية تريّحك وترجّع لك تركيزك.",
  focus: "تبي تركّز؟ هذي خطوات بسيطة تساعدك.",
  change: "تبي تغيّر جو؟ أبشر، هذي أفكار تنعش يومك.",
  out: "يلا نطلع! هذي اقتراحات تناسبك.",
  free: "وقتك فاضي؟ خلّنا نستفيد منه بشي يفرّحك.",
  calm: "تبي هدوء؟ هذي اقتراحات تريّح بالك.",
};
const QK = ["أشعر بالملل", "أريد الخروج", "أحتاج إلى الحركة", "أريد الاسترخاء", "أحتاج إلى التركيز", "لدي وقت فراغ"],
  EX = ["طفشان بالبيت", "عندي ساعتين فاضية", "أبغى نشاط مع أهلي"];
const nz = (t) =>
  t
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d));
const esc = (v) =>
  String(v == null ? "" : v).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const fm = (m) => (m >= 60 ? (m == 60 ? "ساعة" : m == 120 ? "ساعتين" : m / 60 + " ساعات") : m + " دقيقة");
function analyze(t) {
  const x = nz(t),
    h = (r) => r.test(x),
    o = { tags: [] };
  let m;
  o.mood = h(/طفش|زهق|ملل|مليت|مضايق/)
    ? "bored"
    : h(/حرك|رياض|تمرين/)
      ? "active"
      : h(/متوتر|توتر|قلق|ضغط|مضغوط|اختبار|امتحان|خايف|مرهق|تعبان/)
        ? "stress"
        : h(/تركيز|اركز|ذاكر|مذاكر|دراس/)
          ? "focus"
          : h(/اغير|تغيير|جو جديد|روتين/)
            ? "change"
            : h(/هاد|هدوء|رواق|استرخ|ارتاح/)
              ? "calm"
              : h(/اطلع|اخرج|خروج|برا|مشوار/)
                ? "out"
                : h(/فراغ|فاضي|وقت/)
                  ? "free"
                  : null;
  if ((m = x.match(/(\d+)\s*(دقيق|دقايق)/))) o.time = +m[1];
  else if ((m = x.match(/(\d+)\s*ساع/))) o.time = 60 * m[1];
  else if (/ساعتين/.test(x)) o.time = 120;
  else if (/نص ساع|نصف ساع/.test(x)) o.time = 30;
  else if (/ربع ساع/.test(x)) o.time = 15;
  else if (/ساعه/.test(x)) o.time = 60;
  o.social = h(/اهل|عايل|عائل|عيال|اولاد|امي|ابوي|اخوي|زوج|بنات|ولاد/)
    ? "family"
    : h(/صديق|ربع|اصحاب|شباب|صحب|خوي/)
      ? "friends"
      : h(/وحد|لحال|بروحي/)
        ? "alone"
        : null;
  o.place = h(/بيت|داخل|غرف|منزل/) ? "indoor" : h(/برا|اطلع|حديق|هوا|مفتوح|كورنيش|ممشي|بحر|اخرج/) ? "outdoor" : null;
  const q = h(/هاد|هدوء|رواق/);
  o.budget = h(/ما يكلف|مايكلف|رخيص|مجان|ببلاش|بدون تكلف|ميزاني|قليل التكلف/) ? "low" : null;
  o.unusual = h(/مو معتاد|غير معتاد|مختلف|غريب|شيء جديد|شي جديد|جديد/);
  o.exc = [...x.matchAll(/(?:بدون|ما ابغى|ما ابي|مابي|مابغى)\s+(\S{3,})/g)].map((m) => m[1]);
  if (o.unusual) o.tags.push("unusual", "new");
  (
    ({
      stress: ["calm"],
      calm: ["calm", "quiet"],
      focus: ["focus"],
      bored: ["creative"],
      change: ["outdoor"],
      out: ["outdoor"],
      active: ["outdoor", "active"],
    })[o.mood] || []
  ).forEach((t) => o.tags.push(t));
  if (o.social) o.tags.push(o.social);
  if (o.place) o.tags.push(o.place);
  if (q) o.tags.push("quiet");
  return o;
}
function build(o, off) {
  const tt = o.time || S.time;
  const L = ACTS.filter((a) => !S.dis.includes(a.id))
    .map((a) => {
      const g = TG[a.id] || "";
      let sc = 0;
      o.tags.forEach((t) => {
        if (g.includes(t)) sc += 3;
      });
      if (o.social == "family" && !g.includes("family")) sc -= 3;
      if (o.place == "indoor" && a.o) sc -= 2;
      if (o.place == "outdoor" && !a.o) sc -= 1;
      sc += a.m <= tt ? 2 : -3;
      if (o.budget == "low") {
        if (g.includes("free")) sc += 3;
      }
      if (o.exc && o.exc.length) {
        const hay = nz(a.t + " " + (INTERESTS[a.i] || "").replace(/<[^>]*>/g, ""));
        if (o.exc.some((w) => hay.includes(w))) sc -= 8;
      }
      if (S.interests.includes(a.i)) sc += 1.5;
      sc += Math.min(1, S.hist.filter((x) => x.i == a.i).length * 0.3) + fbB(a);
      return { a, sc: sc + (a.id % 5) * 0.01 };
    })
    .sort((x, y) => y.sc - x.sc)
    .map((x) => x.a);
  const st = L.length > off + 3 ? off : 0,
    top = L.slice(st, st + 4),
    why = {};
  top.forEach((a) => {
    const g = TG[a.id] || "",
      t = o.tags.find((t) => g.includes(t) && TW[t]);
    why[a.id] = (t ? TW[t] : "يناسب اهتماماتك") + (a.m <= tt ? "، ويناسب وقتك" : "");
  });
  let msg = gx(MSG[o.mood]) || gx("ما قدرت أحدد بالضبط، بس هذي أفكار تناسبك اليوم.");
  if (o.time) msg += " حسبت لك على وقتك (" + fm(o.time) + ").";
  if (o.social == "family") msg += " وخليتها مع أهلك.";
  return { msg, ids: top.map((a) => a.id), why };
}
let F = null,
  FI = null,
  AC = null,
  SN = null;
const SO = [
  ["none", "بدون صوت"],
  ["rain", "مطر"],
  ["nature", "طبيعة"],
  ["white", "ضوضاء بيضاء"],
];
const FMS = [
  ["ابدأنا بهدوء، خذ نفس عميق.", "لا تستعجل، أنت في المكان الصح."],
  ["تركيزك ينمو خطوة خطوة.", "كل دقيقة هنا هدية لنفسك."],
  ["أنت في منتصف الطريق، شغل ممتاز.", "هدوءك يصنع فرق، كمّل بخفة."],
  ["قربنا، فخورين فيك.", "لمسة أخيرة من الهدوء، أنت قدّها."],
];
const fmsg = (pc) => FMS[Math.min(3, Math.floor(pc * 4))][Math.floor(F.el / 45) % 2];
function sndStop() {
  if (SN) {
    const o = SN;
    SN = null;
    clearInterval(o.iv);
    try {
      o.g.gain.linearRampToValueAtTime(0, AC.currentTime + 0.6);
      setTimeout(() => {
        try {
          o.src.stop();
        } catch (e) {}
      }, 700);
    } catch (e) {}
  }
}
function snd(k) {
  sndStop();
  if (!k || k == "none") return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    AC.resume();
    const n = AC.sampleRate * 2,
      b = AC.createBuffer(1, n, AC.sampleRate),
      d = b.getChannelData(0);
    let l = 0;
    for (let i = 0; i < n; i++) {
      const w = Math.random() * 2 - 1;
      d[i] = k == "nature" ? (l = (l + 0.02 * w) / 1.02) * 3.5 : w;
    }
    const src = AC.createBufferSource();
    src.buffer = b;
    src.loop = true;
    const g = AC.createGain(),
      f = AC.createBiquadFilter();
    g.gain.value = 0;
    if (k == "rain") {
      f.type = "bandpass";
      f.frequency.value = 2200;
      f.Q.value = 0.35;
    } else if (k == "nature") {
      f.type = "lowpass";
      f.frequency.value = 700;
    } else {
      f.type = "lowpass";
      f.frequency.value = 4500;
    }
    src.connect(f);
    f.connect(g);
    g.connect(AC.destination);
    src.start();
    g.gain.linearRampToValueAtTime(k == "white" ? 0.06 : 0.12, AC.currentTime + 2);
    let iv = null;
    if (k == "nature")
      iv = setInterval(() => {
        if (Math.random() < 0.6 || !AC || AC.state != "running") return;
        const t = AC.currentTime,
          fr = 2000 + Math.random() * 900;
        [0, 0.18].forEach((o, j) => {
          const os = AC.createOscillator(),
            gg = AC.createGain();
          os.frequency.value = fr + j * 250;
          gg.gain.setValueAtTime(0, t + o);
          gg.gain.linearRampToValueAtTime(0.025, t + o + 0.04);
          gg.gain.linearRampToValueAtTime(0, t + o + 0.2);
          os.connect(gg);
          gg.connect(AC.destination);
          os.start(t + o);
          os.stop(t + o + 0.25);
        });
      }, 3500);
    SN = { src, g, iv };
  } catch (e) {}
}
function ring(pc) {
  const C = 2 * Math.PI * 88;
  return `<div class="fr" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pc * 100)}" aria-label="تقدّم جلسة التركيز"><svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="fg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E4D3EC"/><stop offset="1" stop-color="#7E4298"/></linearGradient></defs><circle class="glow" cx="100" cy="100" r="96"/><g transform="rotate(-90 100 100)"><circle cx="100" cy="100" r="88" fill="none" style="stroke:var(--tint)" stroke-width="12"/><circle id="fp" cx="100" cy="100" r="88" fill="none" stroke="url(#fg)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pc)}"/></g><g id="fl" transform="translate(100 134) scale(${0.55 + 0.45 * pc})"><path d="M-18 0h36l-5 14h-26z" class="pot"/><path d="M0 0V-40" class="stem" stroke-width="4" stroke-linecap="round" fill="none"/><path d="M0 -16C-22 -18 -26 -36 -24 -44 -6 -42 0 -30 0 -16z" class="pl1"/><path d="M0 -26C22 -28 26 -46 24 -54 6 -52 0 -40 0 -26z" class="pl2"/><circle cy="-42" r="6" class="bud"/></g></svg></div>`;
}
function openF() {
  F = { ph: "setup", dur: 30, cu: false, snd: "none", el: 0, run: false };
  go("fs");
}
function exitF() {
  clearInterval(FI);
  sndStop();
  F = null;
  go("main");
}
function startF() {
  if (F.dur < 5) F.dur = 5;
  F.ph = "run";
  F.el = 0;
  F.run = true;
  F.last = Date.now();
  clearInterval(FI);
  FI = setInterval(ftick, 1000);
  snd(F.snd);
  render();
}
function ftick() {
  if (!F || F.ph != "run") return;
  const n = Date.now();
  if (F.run) F.el += (n - F.last) / 1000;
  F.last = n;
  const T = F.dur * 60,
    pc = Math.min(1, F.el / T);
  const a = $("#fp");
  if (a) a.style.strokeDashoffset = 2 * Math.PI * 88 * (1 - pc);
  const p = $("#fl");
  if (p) p.setAttribute("transform", `translate(100 134) scale(${0.55 + 0.45 * pc})`);
  const e = $("#fe");
  if (e) e.textContent = `مرّت ${Math.floor(F.el / 60)} دقيقة · ${Math.round(pc * 100)}% من رحلتك`;
  const m = $("#fm"),
    t = fmsg(pc);
  if (m && m.textContent != t) m.textContent = t;
  const r = $(".fr");
  if (r) r.setAttribute("aria-valuenow", Math.round(pc * 100));
  if (pc >= 1) doneF();
}
function pauseF() {
  ftick();
  F.run = !F.run;
  F.last = Date.now();
  try {
    F.run ? AC && AC.resume() : AC && AC.suspend();
  } catch (e) {}
  render();
}
function chS(k) {
  F.snd = k;
  if (F.ph == "run" && F.run) snd(k);
  render();
}
function doneF() {
  clearInterval(FI);
  sndStop();
  F.el = F.dur * 60;
  F.ph = "done";
  F.full = true;
  S.mins = (S.mins || 0) + F.dur;
  finish("جلسة تركيز " + F.dur + " دقيقة", "focus");
  DB.addFocus(F.dur);
  render();
  cel("b7");
}
function endF() {
  ftick();
  clearInterval(FI);
  sndStop();
  F.ph = "done";
  F.full = false;
  const m = Math.round(F.el / 60);
  if (F.el >= 300) {
    S.mins = (S.mins || 0) + m;
    finish("جلسة تركيز " + m + " دقيقة", "focus");
    DB.addFocus(m);
  }
  F.rec = F.el >= 300;
  render();
  if (F.rec && BD.some((b) => b.ok() && !S.bd.includes(b.id))) cel("b7");
}
function fview() {
  if (!F) return "";
  if (F.ph == "setup")
    return `<div class="scr fade"><button class="chip" onclick="exitF()">→ رجوع</button><h1 style="margin-top:10px">جلسة تركيز هادئة</h1><p>بدون عدّاد ضاغط، نتابع نموّ تركيزك بهدوء.</p>
<h2>كم وقتك؟</h2><div>${[15, 30, 45, 60].map((m) => `<span class="chip ${!F.cu && F.dur == m ? "on" : ""}" onclick="F.cu=false;F.dur=${m};render()">${m} دقيقة</span>`).join("")}<span class="chip ${F.cu ? "on" : ""}" onclick="F.cu=true;render()">مخصص</span></div>
${F.cu ? `<input id="cd" type="number" min="5" max="180" inputmode="numeric" aria-label="عدد الدقائق" placeholder="عدد الدقائق (5 - 180)" value="${F.dur}" oninput="F.dur=Math.max(5,Math.min(180,+this.value||0))">` : ""}
<h2>صوت هادي (اختياري)</h2><div>${SO.map(([k, l]) => `<span class="chip ${F.snd == k ? "on" : ""}" onclick="F.snd='${k}';render()">${l}</span>`).join("")}</div><br><button class="btn" onclick="startF()">ابدأ جلستي</button></div>`;
  const pc = Math.min(1, F.el / (F.dur * 60));
  if (F.ph == "done")
    return `<div class="scr fsw fade" style="text-align:center"><h1>${F.full ? "أنجزت جلستك كاملة" : F.rec ? "جلسة جميلة" : "لا بأس، وقتك لك"}</h1>${ring(F.full ? 1 : pc)}<p>${F.full ? "تركيزك نما اليوم، وهذا شي تفتخر فيه." : F.rec ? "كل دقيقة تركيز تُحسب، وأنت تعتني بنفسك." : "ما فيه ضغط ولا حساب. جرّب مرة ثانية متى ما حبيت."}</p><br><div class="row"><button class="btn" onclick="openF()">جلسة أخرى</button><button class="btn gh" onclick="exitF()">رجوع</button></div></div>`;
  return `<div class="scr fsw fade" style="text-align:center"><div class="row sp"><button class="chip" style="margin:0" onclick="endF()">إنهاء بلطف</button><span class="tag d" style="flex:none">${F.dur} دقيقة</span></div>${ring(pc)}
<h2 id="fm" style="margin-top:0">${fmsg(pc)}</h2><p id="fe">مرّت ${Math.floor(F.el / 60)} دقيقة · ${Math.round(pc * 100)}% من رحلتك</p><br>
<div class="row" style="justify-content:center"><button class="btn" onclick="pauseF()">${F.run ? "إيقاف مؤقت" : "متابعة"}</button></div>
<div style="margin-top:14px">${SO.map(([k, l]) => `<span class="chip ${F.snd == k ? "on" : ""}" onclick="chS('${k}')">${l}</span>`).join("")}</div></div>`;
}
const hero = (n, t, d) => `<div class="hero2"><div class="hn">${n}</div><div><h3>${t}</h3><p>${d}</p></div></div>`;
const greet = () => {
  const h = new Date().getHours();
  return h < 5 ? "ليلة هادئة" : h < 12 ? "صباح الخير" : h < 17 ? "نهارك سعيد" : h < 21 ? "مساء الخير" : "مساء هادئ";
};
function secOf() {
  return S.step == "main"
    ? ["g", "g", "n"][S.tab]
    : S.step == "fs"
      ? "l"
      : S.step == "ob"
        ? ["g", "b", "p", "l"][S.ob]
        : "g";
}
ICN.pause = '<path d="M8 5v14M16 5v14"/>';
ICN.play = '<path d="M7 4l12 8-12 8z"/>';
ICN.stop = '<rect x="6" y="6" width="12" height="12" rx="2"/>';
const NEED = { c1: 20, c2: 15, c3: 30, c4: 20, c5: 10, c6: 30 },
  CI = { c1: "walking", c2: "reading", c3: "family", c4: "art", c5: "social", c6: "family" },
  QD = [5, 10, 15, 20, 30];
const DT = {
  walking: {
    d: "مشي هادي في الخارج يغيّر جوّك ويصفّي ذهنك.",
    s: ["البس حذاء مريح واختر طريقاً قريباً.", "امشِ بإيقاع مريح بدون استعجال.", "لاحظ الهواء والأصوات من حولك."],
    b: ["ينشّط الجسم والدورة الدموية.", "يخفف التوتر ويرفع المزاج."],
    m: "حذاء مريح وماء",
  },
  reading: {
    d: "وقت هادي مع كتاب بعيداً عن الشاشات.",
    s: ["اختر كتاباً أو مقالاً يعجبك.", "اجلس في مكان مريح وأبعد الجوال.", "اقرأ بالسرعة اللي تناسبك."],
    b: ["يهدّي الذهن ويحسّن التركيز.", "يوسّع معرفتك."],
    m: "كتاب أو مقال مطبوع",
  },
  sports: {
    d: "حركة خفيفة تنشّط جسمك وتفرّغ طاقتك.",
    s: ["سخّن جسمك دقيقتين.", "ابدأ بتمرين أو لعبة تحبها.", "خفّف الحركة تدريجياً في الآخر."],
    b: ["يقوّي اللياقة.", "يحسّن النوم والمزاج."],
    m: "ملابس رياضية وماء",
  },
  volunteering: {
    d: "عطاء بسيط يترك أثراً حقيقياً في مجتمعك.",
    s: ["اختر مبادرة قريبة تناسب وقتك.", "شارك بما تقدر عليه.", "لاحظ أثر عطائك."],
    b: ["شعور بالمعنى والانتماء.", "علاقات جديدة."],
    m: "",
  },
  art: {
    d: "مساحة حرة للتعبير والإبداع بدون أحكام.",
    s: ["جهّز أدواتك.", "ابدأ بأي فكرة ولا تقلق من النتيجة.", "استمتع بالعملية نفسها."],
    b: ["يخفف التوتر.", "ينمّي الإبداع."],
    m: "ورق وألوان أو أي أدوات تحبها",
  },
  photography: {
    d: "انتبه لجمال التفاصيل حولك.",
    s: ["اختر مكاناً قريباً.", "التقط عدة زوايا لشي واحد.", "اختر أحلى لقطة."],
    b: ["يزيد انتباهك للحاضر.", "ينمّي الملاحظة."],
    m: "جوالك أو كاميرا",
  },
  coffee: {
    d: "جلسة هادية مع قهوة وشخص تحبه.",
    s: ["اختر مكاناً هادياً.", "خلّ الجوال بعيد.", "اسمع واستمتع بالحديث."],
    b: ["يقوّي العلاقات.", "استراحة ذهنية."],
    m: "",
  },
  family: {
    d: "وقت جميل مع أهلك بدون شاشات.",
    s: ["اتفقوا على وقت يناسب الجميع.", "ضعوا الجوالات بعيد.", "شاركوا في لعبة أو حديث ممتع."],
    b: ["يقوّي الروابط العائلية.", "يصنع ذكريات."],
    m: "مكان مريح للجميع",
  },
  outdoor: {
    d: "اطلع واستمتع بالهواء الطلق.",
    s: ["اختر مكاناً مفتوحاً قريباً.", "تحرّك ببطء واستمتع.", "تنفّس بعمق."],
    b: ["ينعش الذهن.", "يحسّن المزاج."],
    m: "ماء وملابس مناسبة للجو",
  },
  social: {
    d: "تواصل صادق مع من تحب.",
    s: ["اختر شخصاً تشتاق له.", "اتصل أو زره.", "اسأله عن حاله واسمع."],
    b: ["يقلل الشعور بالوحدة.", "يقوّي العلاقة."],
    m: "",
  },
  learning: {
    d: "تعلّم شي جديد بتركيز وهدوء.",
    s: ["حدد موضوعاً واحداً.", "أبعد المشتتات.", "دوّن أهم ما تعلمته."],
    b: ["ينمّي المهارات.", "يقوّي التركيز."],
    m: "دفتر وقلم",
  },
  religious: {
    d: "لحظة سكينة وطمأنينة.",
    s: ["اختر مكاناً هادياً.", "ابدأ بنية صافية.", "خذ وقتك بدون استعجال."],
    b: ["يمنح السكينة.", "يخفف القلق."],
    m: "مكان هادي",
  },
  culture: {
    d: "اكتشف حكاية مكان أو ثقافة.",
    s: ["اختر معلماً أو مكاناً قريباً.", "اقرأ عنه أو اسأل.", "تأمّل التفاصيل."],
    b: ["يوسّع الأفق.", "يعمّق الانتماء."],
    m: "",
  },
  travel: {
    d: "تخطيط رحلة صغيرة يعطيك شي تتطلع له.",
    s: ["حدد وجهة قريبة.", "اختر يوماً مناسباً.", "دوّن ما تحتاجه."],
    b: ["يحفّز على التغيير.", "يمنحك ترقّباً جميلاً."],
    m: "جوال أو ورقة للتخطيط",
  },
  wellness: {
    d: "لحظات هدوء ترجّع لك توازنك.",
    s: ["اجلس بوضع مريح.", "تنفّس ببطء: شهيق ثم زفير أطول.", "لاحظ جسمك وأفكارك بدون حكم."],
    b: ["يهدّي الأعصاب.", "يخفف التوتر."],
    m: "مكان هادي",
  },
};
const MX = {
  walking: ["خذ وقتك، واستمتع بالحركة والهواء.", "كل خطوة تمنحك فرصة لتغيير جوك."],
  reading: ["استمتع بصفحاتك، ولا تستعجل.", "التقدم البسيط يستحق التقدير."],
  learning: ["ركّز على ما أمامك، وخذ الأمور بهدوء.", "تقدّمك أهم من السرعة."],
  family: ["استمتعوا بالوقت معاً، فالتفاصيل الصغيرة تصنع ذكريات جميلة.", "وجودكم مع بعض هو أحلى جزء."],
  art: ["امنح نفسك مساحة للتجربة والإبداع.", "ما فيه صح وغلط، فقط جرّب."],
  wellness: ["خذ نفساً عميقاً، وخلّ الهدوء يأخذ مكانه.", "أنت تعتني بنفسك الحين."],
  social: ["اللحظات مع من تحب لها طعم خاص.", "خذ راحتك، والحديث الطيب يكفي."],
  sports: ["جسمك يشكرك على كل حركة.", "الاستمرار أهم من القوة."],
  def: ["استمتع باللحظة، أنت في المكان الصح.", "كل دقيقة هنا هدية لنفسك."],
};
const TP = {
  walking: "جرّب المشي بدون سماعات لتسمع محيطك.",
  reading: "أبعد الجوال عن متناول يدك أثناء القراءة.",
  learning: "دوّن فكرة واحدة تتعلمها كل فترة.",
  family: "اجعلوا الجوالات في مكان واحد بعيد.",
  art: "ابدأ بدون خطة، وخلّ يدك تقود.",
  wellness: "أغمض عينيك إن كان ذلك مريحاً لك.",
  def: "خلّ الجوال بعيد قليلاً لتستمتع أكثر.",
};
let X = null,
  XI = null;
const XEL = () => X.acc + (X.run ? (Date.now() - X.t0) / 1000 : 0);
const px = () => {
  S.xs =
    X && X.ph == "run"
      ? {
          kind: X.kind,
          id: X.id,
          src: X.src,
          ph: "run",
          dur: X.dur,
          acc: X.acc,
          run: X.run,
          t0: X.t0,
          sug: X.sug,
          sid: X.sid,
          uaid: X.uaid,
        }
      : null;
  save();
};
const xmsg = (el) => {
  const L = MX[X.i] || MX.def;
  return L[Math.floor(el / 60) % L.length];
};
function openD(kind, id, src, sm, sid) {
  const it = itOf(kind, id),
    i = kind == "ch" ? CI[id] : it.i;
  const sug = kind == "ch" ? Math.max(1, Math.min(30, NEED[id] - ((S.cp || {})[id] || 0))) : it.m,
    d = sm ? 5 : QD.includes(sug) ? sug : null;
  X = {
    from: S.step,
    sid,
    kind,
    id,
    src,
    it,
    i,
    sug,
    ph: "detail",
    dur: d,
    nt: false,
    cu: d == null,
    cv: String(Math.min(sug, 240)),
    err: "",
    acc: 0,
    run: false,
  };
  go("ex");
}
function restoreX() {
  const x = S.xs;
  if (!x) return false;
  const it = itOf(x.kind, x.id);
  if (!it) {
    S.xs = null;
    return false;
  }
  X = { ...x, it, i: x.kind == "ch" ? CI[x.id] : it.i };
  clearInterval(XI);
  XI = setInterval(xtick, 1000);
  return true;
}
function backX() {
  const f = X && X.from;
  clearInterval(XI);
  X = null;
  S.xs = null;
  save();
  go(["fav", "sl", "sv", "cv"].includes(f) ? f : "main");
}
function exitX() {
  clearInterval(XI);
  X = null;
  S.xs = null;
  save();
  go("main");
}
/* a custom-activity session can be opened from the activity itself or from a scheduled item that points to it */
const cuOf = (id) => {
  const z = S.sched.find((x) => x.id == id);
  return z && z.cuid ? z.cuid : id;
};
function startX() {
  let d = null;
  if (!X.nt) {
    if (X.cu) {
      const v = Number(X.cv);
      if (X.cv === "" || !Number.isInteger(v) || v < 1 || v > 240) {
        X.err = "أدخل عدد دقائق صحيح بين 1 و240.";
        return rr();
      }
      d = v;
    } else d = X.dur;
  }
  X.err = "";
  X.dur = d;
  X.ph = "run";
  X.acc = 0;
  X.run = true;
  X.t0 = Date.now();
  if (X.kind == "ch" && !S.chJoin.includes(X.id)) {
    S.chJoin.push(X.id);
    DB.joinChallenge(X.id);
  }
  if ((X.kind == "act" || X.kind == "cu") && !X.uaid) {
    const xr = X;
    DB.startActivity(X.kind == "cu" ? cuOf(X.id) : X.id, X.kind == "cu").then((id) => {
      if (!id) return;
      xr.uaid = id;
      if (X === xr) px();
    });
  }
  px();
  clearInterval(XI);
  XI = setInterval(xtick, 1000);
  render();
}
function pauseX() {
  X.acc = XEL();
  X.run = false;
  px();
  rr();
}
function resumeX() {
  X.run = true;
  X.t0 = Date.now();
  px();
  rr();
}
function askEnd() {
  M(
    '<h2 style="margin-top:0">هل تريد إنهاء الجلسة؟</h2><p>سيتم تسجيل الوقت الذي أنجزته حتى الآن.</p><button class="btn" style="margin-top:16px" onclick="M()">متابعة الجلسة</button><button class="btn sec" style="margin-top:8px" onclick="M();finishX(false)">إنهاء الجلسة</button>',
  );
}
function finishX(r) {
  if (!X || X.ph != "run") return;
  X.acc = XEL();
  X.run = false;
  clearInterval(XI);
  X.el = X.acc;
  // a challenge step counts only after its full minutes, whatever timer was chosen
  X.full = X.kind == "cs" ? X.el >= X.it.m * 60 : X.dur ? r || X.el >= X.dur * 60 : true;
  X.ph = "done";
  S.xs = null;
  save();
  render();
}
function xtick() {
  if (!X || X.ph != "run") return;
  const el = XEL(),
    T = X.dur ? X.dur * 60 : 0;
  if (T && el >= T) return finishX(true);
  const pc = T ? el / T : Math.min(1, el / 1800),
    a = $("#xp");
  if (a) a.style.strokeDashoffset = 2 * Math.PI * 88 * (1 - pc);
  const t = $("#xt");
  if (t) t.textContent = fmt(Math.floor(el));
  const r = $("#xr");
  if (r && T) r.textContent = "المتبقي " + fmt(Math.max(0, Math.ceil(T - el)));
  const m = $("#xm"),
    g = xmsg(el);
  if (m && m.textContent != g) m.textContent = g;
  const b = $(".xr");
  if (b) b.setAttribute("aria-valuenow", Math.round(pc * 100));
}
function saveX(next) {
  if (!X || X.saved) return;
  X.saved = true;
  const m = Math.max(1, Math.round(X.el / 60)),
    it = X.it;
  S.mins = (S.mins || 0) + m;
  if (X.kind == "cs") csDone();
  else if (X.kind == "ch") {
    const cp = Math.min(NEED[X.id], ((S.cp || {})[X.id] || 0) + m);
    S.cp[X.id] = cp;
    DB.logChallenge(X.id, { source: "session", m });
    if (cp >= NEED[X.id] && !S.chDone.includes(X.id)) {
      S.chDone.push(X.id);
      DB.completeChallenge(X.id);
      finish(it.t, "challenge");
    } else S.hist.unshift({ t: it.t, at: Date.now(), type: "session" });
  } else if (X.full) {
    finish(it.t, "activity", X.src);
    if (X.src == "smart" && X.uaid) S.smIds = [...(S.smIds || []), X.uaid];
    if (X.kind == "act" || X.kind == "cu") DB.completeActivity(X.uaid, X.kind == "cu" ? cuOf(X.id) : X.id, m, X.kind == "cu");
  } else {
    S.hist.unshift({ t: it.t, at: Date.now(), type: "activity", part: true, i: it.i, src: X.src });
    if (X.kind == "act" || X.kind == "cu") DB.partialActivity(X.uaid, X.kind == "cu" ? cuOf(X.id) : X.id, m, X.kind == "cu");
  }
  S.hist[0].min = m;
  if (X.kind == "cu") {
    S.hist[0].i = X.i;
    S.hist[0].k = "cu"; // custom activities are kept locally until they are stored in the database
  }
  if (X.full && (X.kind == "act" || X.kind == "cu")) {
    const cn = chContrib(X.i, m, X.part || "solo", X.kind + X.id);
    if (cn.length) S.tmp.cnote = cn.join(" · ");
    S.hist[0].part2 = X.part || "solo";
  }
  if (X.sid && X.full) {
    const z = S.sched.find((q) => q.id == X.sid);
    if (z) {
      z.status = "done";
      z.actual = m;
      z.doneAt = Date.now();
      DB.saveSched(z);
    }
  }
  const k = X.kind;
  X = null;
  save();
  if (next == "home") S.tab = 0;
  else {
    S.tab = 1;
    S.as = k == "ch" || k == "cs" ? "ch" : "disc";
  }
  go("main");
  if (BD.find((b) => b.ok() && !S.bd.includes(b.id))) cel();
  else toast(S.tmp.cnote || "تم حفظ تقدّمك");
  S.tmp.cnote = "";
}
function doneNext() {
  const a = ACTS.find((x) => x.id == X.id);
  if (!a) return "";
  const n = ACTS.filter(
    (b) =>
      b.id != a.id &&
      b.i != a.i &&
      !S.dis.includes(b.id) &&
      b.m <= 20 &&
      (S.interests.includes(b.i) || !S.interests.length),
  ).sort(
    (x, y) =>
      ((TG[y.id] || "").includes("creative") ? 1 : 0) - ((TG[x.id] || "").includes("creative") ? 1 : 0) || x.id - y.id,
  )[0];
  return `<div class="card" role="status"><h3>${["شغل جميل", "استمتعت بوقتك؟", "خطوة حقيقية بعيداً عن الشاشة"][a.id % 3]}</h3><p style="margin:4px 0 0">ما في أي التزام بعد هذا. لو حبيت تجرّب شيئاً مختلفاً بوقت قصير، هذا اقتراح اختياري.</p>${n ? `<button class="btn sec sm" style="margin-top:12px" onclick="saveX('home');startA(${n.id},0)">${n.t} · ${n.m} دقيقة</button>` : ""}</div>`;
}
function xview() {
  if (!X) return "";
  const it = X.it,
    D =
      X.kind == "cu"
        ? {
            d: X.it.desc || "نشاط من اختيارك.",
            s: ["ابدأ في الوقت الذي حددته.", "ركّز على ما تريد فعله.", "سجّل إنجازك عند الانتهاء."],
            b: ["نشاط اخترته بنفسك، وهذا يزيد التزامك."],
            m: "",
          }
        : X.it.d
          ? { d: X.it.d, s: X.it.s || [], b: X.it.b || ["تجربة قصيرة تغيّر مزاجك."], m: X.it.mt || "" }
          : dOf(),
    c = X.kind == "ch",
    cp = (S.cp || {})[X.id] || 0,
    nd = NEED[X.id];
  if (X.ph == "detail")
    return `<div class="scr fade xsc"><div class="row sp"><button class="chip" style="flex:none;margin:0" onclick="backX()">→ رجوع</button>${["cu", "cs"].includes(X.kind) ? "" : fav((c ? "c" : "a") + X.id)}</div><h1 style="margin-top:16px">${it.t}</h1><p>${D.d}</p>
${c ? `<div class="card"><h3>تقدّمك في التحدي</h3><p>${cp} من ${nd} دقيقة · يمكنك تقسيمها على عدة جلسات</p><div class="bar"><i style="width:${Math.min(100, (cp / nd) * 100)}%"></i></div></div>` : ""}
${D.s.length ? `<h2>كيف تنفّذه</h2><div class="card">${D.s.map((t, i) => `<div class="row" style="gap:16px;align-items:flex-start;padding:8px 0"><span class="tag" style="flex:none">${i + 1}</span><p style="margin:0;color:var(--tx)">${t}</p></div>`).join("")}</div>` : ""}
${D.b.length ? `<h2>فوائده</h2><div class="card">${D.b.map((t) => `<p style="margin:0;padding:4px 0;color:var(--tx)">${ic("check")}${t}</p>`).join("")}</div>` : ""}${D.m ? `<h2>التحضير</h2><div class="card"><p style="margin:0;color:var(--tx)">${D.m}</p></div>` : ""}
${X.kind == "act" ? journey() : ""}${X.kind == "cu" ? `<div class="row" style="margin:16px 0 0"><button class="btn gh" onclick="openSC('cuedit','${X.id}')">تعديل النشاط</button><button class="btn gh" onclick="askDelCu('${X.id}')">حذف النشاط</button></div>` : ""}<h2>كم تبي تقضي؟</h2><p>${X.kind == "cs" ? "تُحتسب الخطوة بعد " + X.it.m + " دقيقة كاملة، وأي وقت أقل يُحفظ في سجلك." : "المدة المقترحة " + X.sug + " دقيقة، لكن الاختيار لك."}</p><div style="margin-top:16px">${QD.map((m) => `<span class="chip ${!X.nt && !X.cu && X.dur == m ? "on" : ""}" onclick="X.nt=false;X.cu=false;X.dur=${m};X.err='';rr()">${m} دقيقة</span>`).join("")}<span class="chip ${!X.nt && X.cu ? "on" : ""}" onclick="X.nt=false;X.cu=true;rr()">مخصص</span><span class="chip ${X.nt ? "on" : ""}" onclick="X.nt=true;X.err='';rr()">بدون مؤقت</span></div>
${X.cu && !X.nt ? `<input id="xc" type="number" min="1" max="240" step="1" inputmode="numeric" aria-label="عدد الدقائق" placeholder="عدد الدقائق" value="${esc(X.cv || "")}" oninput="X.cv=this.value;X.err=''">` : ""}${X.err ? `<p role="alert" style="color:var(--tx);font-weight:600">${X.err}</p>` : ""}
<div class="xf">${X.kind == "ch" && X.it.f && !S.chDone.includes(X.id) ? `<button class="btn gh" onclick="inv('${esc(X.it.t)}')">ادعُ فرداً من عائلتك</button>` : ""}${X.kind == "act" ? `<button class="btn gh" onclick="toggleSave('a'+X.id)">${S.saved.includes("a" + X.id) ? "محفوظ في المفضلة" : "احفظه لوقت لاحق"}</button>` : ""}${X.kind == "act" && X.part == "group" ? `<button class="btn" onclick="schedFromX()">جدولة ودعوة</button><button class="btn sec" style="margin-top:8px" onclick="startX()">ابدأ النشاط الآن</button>` : `<button class="btn" onclick="startX()">${X.kind == "cs" ? "ابدأ الخطوة" : c ? "ابدأ التحدي" : "ابدأ النشاط"}</button>${X.kind == "cu" ? "" : `<button class="btn sec" style="margin-top:8px" onclick="schedFromX()">جدولة النشاط</button>`}`}</div></div>`;
  if (X.ph == "run") {
    const el = XEL(),
      T = X.dur ? X.dur * 60 : 0,
      pc = T ? Math.min(1, el / T) : Math.min(1, el / 1800),
      C = 2 * Math.PI * 88;
    return `<div class="scr fade xsc" style="text-align:center"><div class="row sp"><span class="tag" style="flex:none">${c ? "تحدٍّ" : "نشاط"}</span><span class="tag" style="flex:none">${T ? X.dur + " دقيقة" : "بدون مؤقت"}</span></div><h2 style="margin:16px 0 0">${it.t}</h2>
<div class="fr xr" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pc * 100)}" aria-label="تقدّم الجلسة"><svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="xg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--green-100)"/><stop offset="1" style="stop-color:var(--green-600)"/></linearGradient></defs><circle class="glow ${X.run ? "" : "still"}" cx="100" cy="100" r="96"/><g transform="rotate(-90 100 100)"><circle cx="100" cy="100" r="88" fill="none" style="stroke:var(--tint)" stroke-width="12"/><circle id="xp" cx="100" cy="100" r="88" fill="none" stroke="url(#xg)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - pc)}"/></g></svg><div class="xc"><b id="xt">${fmt(Math.floor(el))}</b><span>${X.run ? "مرّ من وقتك" : "متوقفة مؤقتاً"}</span></div></div>
<p id="xr" style="margin:0">${T ? "المتبقي " + fmt(Math.max(0, Math.ceil(T - el))) : ""}</p><p id="xm" class="xm" style="margin-top:16px">${xmsg(el)}</p>
<div class="card" style="text-align:start"><p style="margin:0">${ic("sparkles")}${TP[X.i] || TP.def}</p></div>
<div class="xf"><button class="btn" onclick="${X.run ? "pauseX()" : "resumeX()"}">${ic(X.run ? "pause" : "play")}${X.run ? "إيقاف مؤقت" : "متابعة"}</button><button class="btn sec" style="margin-top:8px" onclick="askEnd()">${ic("stop")}إنهاء الجلسة</button></div></div>`;
  }
  const el = X.el,
    mn = Math.floor(el / 60),
    ok = el >= 60,
    after = c ? Math.min(nd, cp + Math.max(1, Math.round(el / 60))) : 0,
    st = X.full ? (X.dur ? "اكتملت الجلسة" : "جلسة مفتوحة منجزة") : "جلسة جزئية";
  return `<div class="scr fade xsc"><h1>${X.full ? "أحسنت!" : "خطوة تُحسب لك"}</h1><p>${X.full ? "أنهيت " + it.t + " بهدوء." : "وقتك مهم، والدقائق اللي قضيتها تُحسب لك."}</p>
<div class="card"><h3>${it.t}</h3><div class="row sp" style="padding-top:16px"><p style="margin:0;flex:none">الوقت الفعلي</p><b>${fmt(Math.floor(el))}</b></div><div class="row sp" style="padding-top:8px"><p style="margin:0;flex:none">الهدف</p><b>${X.dur ? X.dur + " دقيقة" : "بدون مؤقت"}</b></div><div class="row sp" style="padding-top:8px"><p style="margin:0;flex:none">الحالة</p><b>${st}</b></div></div>
${c && ok ? `<div class="card"><h3>${after >= nd ? "اكتمل التحدي بهذه الجلسة" : "جلسة من التحدي"}</h3><p>${after} من ${nd} دقيقة${after >= nd ? "" : " · التحدي لم يكتمل بعد، كمّله في أي وقت"}</p></div>` : ""}
${X.full && X.kind == "act" ? doneNext() : ""}${X.kind == "cs" && ok ? `<div class="card"><h3>${X.full ? "اكتملت الخطوة" : "لم تُحتسب الخطوة بعد"}</h3><p style="margin:4px 0 0">${X.full ? "تقدّمك في التحدي تحدّث." : "تُحتسب الخطوة عند إكمال مدتها كاملة، ووقتك محفوظ في سجلك."}</p></div>` : ""}<div class="xf">${ok ? `<button class="btn" onclick="saveX('home')">حفظ والعودة للرئيسية</button><button class="btn sec" style="margin-top:8px" onclick="saveX('more')">حفظ واستكشاف نشاط آخر</button><button class="btn gh" onclick="exitX()">تجاهل بدون حفظ</button>` : `<p>الجلسة قصيرة جداً (أقل من دقيقة) فلن تُسجَّل.</p><button class="btn" onclick="exitX()">رجوع</button>`}</div></div>`;
}
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && X && X.ph == "run") xtick();
});
try {
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    if ((S.theme || "system") == "system") render();
  });
} catch (e) {}
const fav = (k) => {
  const on = S.saved.includes(k);
  return `<button class="xb" style="flex:none" aria-pressed="${on}" title="${on ? "إزالة من المفضلة" : "إضافة إلى المفضلة"}" aria-label="${on ? "إزالة من المفضلة" : "إضافة إلى المفضلة"}" onclick="event.stopPropagation();toggleSave('${k}')">${ic("heart", on)}</button>`;
};
let PL = null,
  PLB = "main";
function openFav() {
  S.ff = "all";
  go("fav");
}
function openP(n, from) {
  PL = n;
  PLB = from || "main";
  go("pl");
}
function exitP() {
  go(PLB == "fav" ? "fav" : "main");
}
function favItem(k) {
  const id = k.slice(1);
  if (k[0] == "a") {
    const a = ACTS.find((x) => x.id == id);
    return (
      a && {
        k,
        t: "act",
        ic: "activity",
        tt: a.t,
        d: adesc(a),
        cat: "نشاط",
        meta: a.m + " دقيقة",
        open: `openD('act',${a.id})`,
      }
    );
  }
  if (k[0] == "c") {
    const m = CHM.find((x) => x.id == id);
    if (m)
      return {
        k,
        t: "ch",
        ic: "trophy",
        tt: m.t,
        d: m.g,
        cat: "تحدٍّ",
        meta: m.st.length + " خطوات",
        open: `openCV('${m.id}','fav')`,
      };
    const c = CHAL.find((x) => x.id == id);
    return (
      c && {
        k,
        t: "ch",
        ic: "trophy",
        tt: c.t,
        d: (DT[CI[c.id]] || DT.wellness).d,
        cat: "تحدٍّ",
        meta: NEED[c.id] + " دقيقة",
        open: `openD('ch','${c.id}')`,
      }
    );
  }

  if (k[0] == "p") {
    const p = PLACES.find((x) => x.n == id);
    return p && { k, t: "pl", ic: "pin", tt: p.n, d: p.d, cat: "مكان", meta: p.c, open: `openP('${p.n}','fav')` };
  }
}
function favview() {
  const items = S.saved.slice().reverse().map(favItem).filter(Boolean),
    ff = S.ff || "all",
    L = items.filter((x) => ff == "all" || x.t == ff);
  return `<div class="scr fade"><button class="chip" onclick="S.tab=2;go('main')">→ رجوع</button><h1 style="margin-top:16px">المفضلة</h1><p>${items.length ? items.length + " عنصر محفوظ" : "احفظ ما يعجبك لتعود إليه بسهولة."}</p>
${
  items.length
    ? `<div style="margin:16px 0">${[
        ["all", "الكل"],
        ["act", "الأنشطة"],
        ["ch", "التحديات"],
        ["pl", "الأماكن"],
      ]
        .map(([k, l]) => `<span class="chip ${ff == k ? "on" : ""}" onclick="S.ff='${k}';rr()">${l}</span>`)
        .join("")}</div>`
    : ""
}
${!items.length ? `<div class="empty"><div class="eb">${ic("heart")}</div><h3>قائمتك المفضلة بانتظارك</h3><p>احفظ الأنشطة والأماكن التي تعجبك لتعود إليها متى أردت.</p><button class="btn" style="margin-top:24px" onclick="S.tab=1;S.as='disc';go('main')">استكشف الأنشطة</button></div>` : !L.length ? `<div class="empty"><h3>لا يوجد شيء هنا بعد</h3><p>لم تحفظ عناصر من هذا القسم.</p><button class="btn sec sm" style="margin-top:16px" onclick="S.ff='all';rr()">عرض الكل</button></div>` : L.map((x) => `<div class="card fade"><div class="row" style="gap:16px;align-items:flex-start"><div class="ib" style="flex:none">${ic(x.ic)}</div><div style="flex:1"><span class="tag">${x.cat}</span><h3 style="margin:8px 0 4px">${x.tt}</h3><p style="font-size:calc(14px*var(--ts,1));margin:0">${x.d}</p><p style="font-size:calc(14px*var(--ts,1));margin:8px 0 0">${ic(x.t == "pl" ? "pin" : "clock")}${x.meta}</p></div>${fav(x.k)}</div><button class="btn sec sm" style="margin-top:16px" onclick="${x.open}">عرض التفاصيل</button></div>`).join("")}</div>`;
}
/* ===== JOURNEY: recommendation, custom activities, scheduling, reminders, invitations ===== */
let Z = null,
  SVID = null;
const itOf = (k, id) => {
  if (k == "cs") {
    const [c, i] = id.split(":"),
      ch = CHM.find((x) => x.id == c),
      st = ch && ch.st[+i];
    return st && { t: ch.t + " · " + st.t, m: st.m, desc: st.d, i: CI[c] };
  }
  if (k == "ch") return CHAL.find((c) => c.id == id);
  if (k == "cu") {
    const z = S.sched.find((x) => x.id == id) || S.cust.find((x) => x.id == id);
    return z && { t: z.title, m: z.dur || 15, desc: z.desc, i: z.i || "wellness", cat: z.cat };
  }
  return ACTS.find((a) => a.id == id);
};
const pad = (n) => String(n).padStart(2, "0"),
  dstr = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const fDT = (ts) =>
  new Date(ts).toLocaleString("ar-SA-u-ca-gregory-nu-latn", {
    weekday: "long",
    day: "numeric",
    month: "long",
    hour: "numeric",
    minute: "2-digit",
  });
const remTxt = (v) =>
  v === null ? "بدون تذكير" : v === 0 ? "عند الموعد" : v == 60 ? "قبلها بساعة" : "قبلها بـ " + v + " دقيقة";
const endTs = (z) => z.ts + Math.max(z.dur || 30, 30) * 6e4,
  upc = () => S.sched.filter((z) => z.status == "upcoming" && Date.now() < endTs(z) + 72e5).sort((a, b) => a.ts - b.ts),
  pst = () => {
    const u = upc();
    return S.sched.filter((z) => !u.includes(z)).sort((a, b) => b.ts - a.ts);
  };
const locTxt = (z) =>
  !z.loc || z.loc.t == "none"
    ? ""
    : z.loc.t == "near"
      ? "قريب من موقعي" + (z.loc.txt ? " · " + z.loc.txt : "")
      : z.loc.txt || "مكان آخر";
/* Without notification permission a reminder still works: remShow opens a window inside the app
   while it is open. So a refused permission keeps the reminder and only explains the limit. */
const remNoteOf = (r) =>
  r == "ok"
    ? ""
    : r == "denied"
      ? "الإشعارات غير مسموحة لهذا الموقع، فسيظهر التذكير داخل التطبيق فقط عندما يكون مفتوحاً. للسماح بها افتح إعدادات الموقع في المتصفح (رمز القفل بجانب العنوان)."
      : "المتصفح لا يدعم الإشعارات، فسيظهر التذكير داخل التطبيق فقط عندما يكون مفتوحاً.";
async function remPerm() {
  if (!("Notification" in window)) return "unsupported";
  if (Notification.permission == "granted") return "ok";
  if (Notification.permission == "denied") return "denied";
  try {
    return (await Notification.requestPermission()) == "granted" ? "ok" : "denied";
  } catch (e) {
    return "unsupported";
  }
}
function remShow(z) {
  const m = "حان وقت نشاطك: " + z.title + ". تبي تبدأ؟";
  try {
    if ("Notification" in window && Notification.permission == "granted") {
      const t = new Notification("اتزان", { body: m, tag: z.id });
      t.onclick = () => {
        window.focus();
        SVID = z.id;
        go("sv");
      };
    }
  } catch (e) {}
  if (X && X.ph == "run") {
    toast(m);
    return;
  }
  M(
    `<h2 style="margin-top:0">حان وقت نشاطك</h2><p>${esc(z.title)} · ${z.dur} دقيقة</p><button class="btn" onclick="M();startSched('${z.id}')">ابدأ الآن</button>${(z.snz || 0) < 2 ? `<button class="btn sec" style="margin-top:8px" onclick="remSnooze('${z.id}')">أجّل 15 دقيقة</button>` : ""}<div class="row" style="margin-top:8px"><button class="btn gh" onclick="M();SVID='${z.id}';go('sv')">التفاصيل</button><button class="btn gh" onclick="remOff('${z.id}')">إيقاف التذكير</button></div>`,
  );
}
function remSnooze(id) {
  const z = S.sched.find((x) => x.id == id);
  if (!z) return;
  z.snz = (z.snz || 0) + 1;
  z.snoozeTs = Date.now() + 15 * 6e4;
  DB.saveSched(z);
  save();
  M();
  toast("سنذكّرك بعد 15 دقيقة");
}
function remOff(id) {
  const z = S.sched.find((x) => x.id == id);
  if (!z) return;
  z.remind = null;
  z.snoozeTs = 0;
  DB.saveSched(z);
  save();
  M();
  toast("أوقفنا التذكير لهذا الموعد");
}
function remTick() {
  const n = Date.now();
  let ch = 0;
  S.sched.forEach((z) => {
    if (z.status != "upcoming" || z.remind == null) return;
    if (z.fired && !z.snoozeTs) return;
    const due = z.snoozeTs || z.ts - z.remind * 6e4;
    if (n >= due && n < endTs(z)) {
      z.fired = true;
      z.snoozeTs = 0;
      ch = 1;
      DB.saveSched(z);
      remShow(z);
    }
  });
  if (ch) save();
}
setInterval(remTick, 20000);
setTimeout(remTick, 3000);
/* home: recommendation */
function similar(r) {
  const g = (TG[r.id] || "").split(" "),
    pre = S.ir ? S.ir.ids : [];
  return ACTS.filter((a) => a.id != r.id && !S.dis.includes(a.id))
    .map((a) => ({
      a,
      sc:
        (a.i == r.i ? 3 : 0) +
        (TG[a.id] || "").split(" ").filter((t) => g.includes(t)).length +
        (pre.includes(a.id) ? 2 : 0),
    }))
    .sort((x, y) => y.sc - x.sc)
    .slice(0, 3)
    .map((x) => x.a);
}
function nextRec() {
  if (S.ia) {
    S.ir = build(S.ia, 0);
    const t = ACTS.find((a) => a.id == S.ir.ids[0]);
    if (t) S.rec = t;
    else pick();
  } else pick();
}
function selRec(id) {
  S.rec = ACTS.find((a) => a.id == id);
  S.rj = 0;
  rr();
  $(".scr").scrollTop = 0;
}
function recSec() {
  const r = S.rec,
    up = S.fb[r.id] == "up",
    sim = similar(r);
  return `<h2>اقتراح لك اليوم</h2><div class="rec fade"><div class="ct"><h3>${r.t}</h3>${fav("a" + r.id)}</div><p class="cd" style="-webkit-line-clamp:3">${adesc(r)}</p><p class="cm">${r.m} دقيقة · ${actFit(r)}</p><p class="cw">${why(r)}</p>
<button class="btn rprim" onclick="startA(${r.id},0)">عرض التفاصيل</button><p class="fbq" id="fbq${r.id}">هل هذا الاقتراح مناسب لك؟</p>${fbrow(r.id, 1)}
${up ? `<div role="status" style="margin-top:16px"><p style="margin:0 0 8px;font-weight:600">يسعدنا أنه يناسبك! تحب تجدوله؟</p><button class="btn sec" onclick="openSC('a',${r.id})">جدولته</button></div>` : ""}
${S.rj >= 3 ? `<div role="status" style="margin-top:16px"><p style="margin:0 0 8px;font-weight:600">يبدو أن هذه الاقتراحات لا تناسبك. تحب نضبط تفضيلاتك؟</p><div class="row"><button class="btn sec" onclick="go('int')">عدّل اهتماماتك</button><button class="btn sec" onclick="S.tab=1;S.as='disc';go('main')">تصفّح كل الأنشطة</button></div></div>` : ""}</div>
${sim.length ? `<div class="row sp" style="margin-top:8px"><h2 style="margin:0">بدائل بعيدة عن الجوال</h2><button class="lnk" onclick="S.tab=1;S.as='disc';go('main')">عرض الكل</button></div>${sim.map((a) => `<div class="card row sp" onclick="selRec(${a.id})"><div style="flex:1"><h3>${a.t}</h3><p class="cm" style="margin:4px 0 0">${a.m} دقيقة</p></div><span class="chev">${ic("chev")}</span></div>`).join("")}` : ""}`;
}
function smart() {
  const r = S.ir;
  return `<div class="card sm"><h2 style="margin:0 0 16px">كيف حالك اليوم؟</h2><div class="smi"><textarea id="mi" rows="2" aria-label="صف شعورك أو ما تريد فعله" placeholder="اكتب كيف تشعر أو ماذا تبحث عنه..." oninput="S.tt=this.value">${esc(S.tt || "")}</textarea></div>
<div class="chs">${QK.map((x) => `<span class="chip ${S.mc == x ? "on" : ""}" onclick="S.mc=S.mc=='${x}'?'':'${x}';rr()">${x}</span>`).join("")}</div>
${S.ty ? '<div class="bub2"><span class="ty"><i></i><i></i><i></i></span></div>' : r && S.q ? `<div class="bub2 fade">${r.msg}</div>` : ""}
<button class="btn" style="margin-top:16px" onclick="disc()">اكتشف أنشطة مناسبة</button><button class="btn gh" style="margin-top:8px" onclick="openSC('cu')">أضيف نشاطًا من اختياري</button></div>`;
}
function nextCard() {
  const u = upc().find((z) => z.ts - Date.now() < 48 * 36e5);
  if (!u) return "";
  return `<div class="card"><span class="tag">نشاطك القادم</span><h3 style="margin:8px 0 4px">${u.title}</h3><p style="margin:0">${fDT(u.ts)}</p><button class="btn sec sm" style="margin-top:16px" onclick="SVID='${u.id}';go('sv')">التفاصيل</button></div>`;
}
/* schedule form (custom + system activities) */
function openSC(kind, aid, eid, pre) {
  let z,
    d = new Date(Date.now() + 36e5);
  if (eid) {
    const o = S.sched.find((x) => x.id == eid),
      od = new Date(o.ts);
    z = {
      ...structuredClone(o),
      editId: eid,
      date: dstr(od),
      time: pad(od.getHours()) + ":" + pad(od.getMinutes()),
      needLoc: o.kind != "ch",
    };
  } else if (kind == "cu")
    z = {
      kind: "cu",
      title: "",
      desc: "",
      cat: "ind",
      ints: [],
      dur: 30,
      loc: { t: "none", txt: "" },
      remind: null,
      part: "solo",
      needLoc: true,
      when: "later",
    };
  else if (kind == "cs") {
    const [cid, ix] = aid.split(":"),
      ch = CHM.find((x) => x.id == cid),
      st = ch.st[+ix];
    z = {
      kind: "cs",
      cid,
      sidx: +ix,
      title: ch.t + " · " + st.t,
      desc: st.d,
      i: CI[cid],
      cat: ch.f ? "fam" : "ind",
      dur: st.m,
      loc: { t: "none", txt: "" },
      remind: null,
      part: "solo",
      needLoc: false,
    };
  } else if (kind == "u" || kind == "cuedit") {
    const c = S.cust.find((x) => x.id == aid);
    z = {
      ...structuredClone(c),
      kind: "cu",
      cuid: c.id,
      needLoc: true,
      remind: null,
      when: kind == "cuedit" ? "later" : "now",
      edit: kind == "cuedit",
    };
  } else if (kind == "c") {
    const c = CHAL.find((x) => x.id == aid);
    z = {
      kind: "ch",
      cid: aid,
      title: c.t,
      desc: DT[CI[aid]].d,
      i: CI[aid],
      cat: c.f ? "fam" : "ind",
      dur: Math.min(30, NEED[aid]),
      loc: { t: "none", txt: "" },
      remind: null,
      part: "solo",
      needLoc: false,
    };
  } else {
    const a = ACTS.find((x) => x.id == aid);
    z = {
      kind: "act",
      aid: +aid,
      title: a.t,
      desc: adesc(a),
      i: a.i,
      cat: catOf(a),
      dur: Math.min(a.m, 240),
      loc: { t: "none", txt: "" },
      remind: null,
      part: "solo",
      needLoc: !!a.o,
    };
  }
  if (!eid) {
    z.date = dstr(d);
    z.time = pad(d.getHours()) + ":00";
  }
  z.err = {};
  z.from = S.step;
  if (pre) Object.assign(z, pre);
  Z = z;
  go("sc");
}
const ER = (k) => (Z.err[k] ? `<p role="alert" class="er" style="margin:8px 0 0">${Z.err[k]}</p>` : "");
const optB = (on, ic_, t, d, fn) =>
  `<button class="opt" aria-pressed="${on}" onclick="${fn}"><span class="ib" style="flex:none">${ic(ic_)}</span><span><b style="display:block">${t}</b><span class="mu">${d}</span></span></button>`;
function qTime(k) {
  const d = new Date(),
    p2 = (n) => String(n).padStart(2, "0");
  let t = new Date(d);
  if (k == "tn") {
    t.setHours(19, 0, 0, 0);
    if (t <= d) t.setDate(t.getDate() + 1);
  } else if (k == "tm") {
    t.setDate(t.getDate() + 1);
    t.setHours(9, 0, 0, 0);
  } else {
    const add = (5 - d.getDay() + 7) % 7 || 7;
    t.setDate(t.getDate() + add);
    t.setHours(17, 0, 0, 0);
  }
  Z.date = t.getFullYear() + "-" + p2(t.getMonth() + 1) + "-" + p2(t.getDate());
  Z.time = p2(t.getHours()) + ":00";
  Z.err.date = "";
  rr();
}
function scview() {
  const z = Z,
    cu = z.kind == "cu",
    td = dstr(new Date());
  return `<div class="scr fade xsc"><button class="chip" onclick="go(Z.from=='sc'?'main':Z.from)">→ رجوع</button>${z.kind == "act" && (z.pl || z.part == "group") ? `<div class="mrow" aria-label="خطوات التخطيط"><span>${ic("check")}النشاط</span><span>${ic("check")}${z.part == "group" ? "المشاركة" : "المكان"}</span><span><b>الموعد</b></span></div>` : ""}<h1 style="margin-top:16px">${z.editId ? "تعديل الموعد" : z.edit ? "تعديل النشاط" : cu ? "نشاط من اختياري" : "جدولة النشاط"}</h1>
${
  cu
    ? `<label class="lb" for="zn">اسم النشاط *</label><input id="zn" maxlength="60" placeholder="مثال: مشي بعد العصر" value="${esc(z.title)}" oninput="Z.title=this.value;Z.err.title=''">${ER("title")}
<label class="lb" for="zd2">وصف (اختياري)</label><textarea id="zd2" rows="2" maxlength="200" placeholder="تفاصيل تهمّك" oninput="Z.desc=this.value">${esc(z.desc)}</textarea>
<span class="lb">نوع النشاط</span><div>${Object.entries(CAT)
        .map(([k, v]) => `<span class="chip ${z.cat == k ? "on" : ""}" onclick="Z.cat='${k}';rr()">${v}</span>`)
        .join("")}</div>
<span class="lb">اهتمامات مرتبطة (اختياري)</span><div>${Object.keys(INTERESTS)
        .map(
          (k) =>
            `<span class="chip ${z.ints.includes(k) ? "on" : ""}" onclick="Z.ints=Z.ints.includes('${k}')?Z.ints.filter(x=>x!='${k}'):[...Z.ints,'${k}'];rr()">${INTERESTS[k]}</span>`,
        )
        .join("")}</div>`
    : `<div class="card" style="margin-top:16px"><h3>${z.title}</h3><p style="margin:4px 0 0">${z.desc}</p></div>${plLine(z)}`
}
<span class="lb">كيف تحب تشارك؟</span><div style="display:grid;gap:8px">${optB(z.part == "solo", "route", "فردي", "تخطط له وتنفذه بنفسك", "Z.part='solo';rr()")}${optB(z.part == "group", "users", "مع آخرين", "تدعو من تحب للمشاركة", "Z.part='group';rr()")}</div>
${
  z.part == "group"
    ? `<div class="card" style="margin-top:16px"><div>${[
        ["in", "من محيطي"],
        ["out", "من خارج محيطي"],
      ]
        .map(
          ([k, l]) =>
            `<span class="chip ${(z.circ || "out") == k ? "on" : ""}" onclick="Z.circ='${k}';rr()">${l}</span>`,
        )
        .join(
          "",
        )}</div>${(z.circ || "out") == "in" ? '<p style="margin:8px 0 0">لا يوجد أشخاص مرتبطون بك في إتزان بعد. ربط الأصدقاء يحتاج حسابات حقيقية وخادماً، ولم يُفعَّل في هذه النسخة. يمكنك الدعوة من خارج محيطك.</p>' : '<p style="margin:8px 0 0">بعد الحفظ تقدر تشارك نص الدعوة مع من تريد. لا نرسل شيئاً لأحد تلقائياً.</p>'}</div>`
    : ""
}
<span class="lb">المدة (دقيقة)</span><div>${[5, 10, 15, 20, 30, 45, 60].map((m) => `<span class="chip ${!z.cuD && z.dur == m ? "on" : ""}" onclick="Z.dur=${m};Z.cuD=false;Z.err.dur='';rr()">${m}</span>`).join("")}<span class="chip ${z.cuD ? "on" : ""}" onclick="Z.cuD=true;rr()">مخصص</span></div>
${z.cuD ? `<input type="number" min="1" max="480" step="1" inputmode="numeric" aria-label="المدة بالدقائق" value="${z.dur || ""}" oninput="Z.dur=this.value===''?0:+this.value;Z.err.dur=''">` : ""}${ER("dur")}
${
  z.needLoc
    ? `<span class="lb">المكان</span><div>${[
        ["near", "قريب مني"],
        ["other", "في مكان آخر"],
        ["none", "بدون تحديد"],
      ]
        .map(
          ([k, l]) =>
            `<span class="chip ${z.loc.t == k ? "on" : ""}" onclick="${k == "near" ? "locNear()" : `Z.loc={t:'${k}',txt:''};rr()`}">${l}</span>`,
        )
        .join("")}</div>
${z.loc.t == "near" ? `<p role="status" style="margin:8px 0 0">${{ ok: "حددنا موقعك التقريبي على جهازك فقط. لا يوجد مصدر أماكن متصل بعد، فلن نعرض أماكن قريبة. يمكنك كتابة اسم المكان إن أردت.", wait: "جارٍ تحديد الموقع...", denied: 'لم يُمنح إذن الموقع، تابع بدونه أو اختر "في مكان آخر".', unsupported: 'جهازك لا يدعم تحديد الموقع، اختر "في مكان آخر".' }[z.loc.st] || ""}</p>` : ""}
${z.loc.t == "other" || (z.loc.t == "near" && z.loc.st == "ok") ? `<input aria-label="اسم المكان أو الحي" maxlength="80" placeholder="اكتب الحي أو اسم المكان" value="${esc(z.loc.txt || "")}" oninput="Z.loc.txt=this.value" style="margin-top:8px">` : ""}${ER("loc")}`
    : ""
}
${z.kind == "cu" && !z.editId && !z.edit ? `<span class="lb">متى تريد تنفيذه؟</span><div><span class="chip ${z.when == "later" ? "on" : ""}" onclick="Z.when='later';rr()">أحدد الموعد لاحقاً</span><span class="chip ${z.when != "later" ? "on" : ""}" onclick="Z.when='now';rr()">أجدوله الآن</span></div>` : ""}${
    z.when == "later"
      ? ""
      : `<span class="lb">اختيار سريع</span><div>${[
          ["tn", "اليوم مساءً"],
          ["tm", "غداً صباحاً"],
          ["wk", "نهاية الأسبوع"],
        ]
          .map(([k, l]) => `<span class="chip" onclick="qTime('${k}')">${l}</span>`)
          .join(
            "",
          )}</div><span class="lb">التاريخ</span><input type="date" id="zdt" min="${td}" value="${z.date || ""}" onchange="Z.date=this.value;Z.err.date='';rr()" aria-label="التاريخ">${ER("date")}
<span class="lb">وقت البداية</span><input type="time" id="ztm" value="${z.time || ""}" onchange="Z.time=this.value;Z.err.date='';rr()" aria-label="وقت البداية">${ER("time")}
<span class="lb">التذكير (اختياري)</span><div>${[null, 0, 10, 30, 60].map((v) => `<span class="chip ${z.remind === v ? "on" : ""}" onclick="Z.remind=${v};rr()">${remTxt(v)}</span>`).join("")}</div><p style="margin:8px 0 0;font-size:calc(14px*var(--ts,1))">التذكير يظهر أثناء فتح التطبيق. الإشعارات والتطبيق مغلق تحتاج خادماً.</p>`
  }
${z.when == "later" ? "" : `<div class="card" style="margin-top:24px"><h3>ملخص</h3><p style="margin:8px 0 0;color:var(--tx)">${esc(z.title || "نشاط بدون اسم")}<br>${z.date && z.time ? fDT(new Date(z.date + "T" + z.time).getTime()) : "اختر الموعد"} · ${z.dur || "؟"} دقيقة<br>${z.part == "group" ? "مع آخرين" : "فردي"} · ${remTxt(z.remind)}</p></div>`}
<div class="xf"><button class="btn" ${z.busy ? "disabled" : ""} onclick="saveSC()">${z.busy ? "جارٍ الحفظ..." : z.editId ? "حفظ التعديلات" : z.when == "later" ? "حفظ النشاط" : "حفظ الموعد"}</button></div></div>`;
}
function locNear() {
  if (S.geo && Z.loc.st == "ok") {
    Z.loc = { t: "near", txt: Z.loc.txt || "", st: "ok" };
    return rr();
  }
  M(
    '<h2 style="margin-top:0">نحتاج موقعك التقريبي</h2><p>نستخدمه فقط لتحديد "قريب مني" في هذا النشاط، ولا نشاركه مع أحد. يمكنك المتابعة بدونه واختيار مكان آخر يدوياً.</p><button class="btn" style="margin-top:16px" onclick="getGeo()">السماح بالموقع</button><button class="btn gh" onclick="M()">ليس الآن</button>',
  );
}
function getGeo() {
  M();
  if (!navigator.geolocation) {
    Z.loc = { t: "near", txt: "", st: "unsupported" };
    return rr();
  }
  Z.loc = { t: "near", txt: "", st: "wait" };
  rr();
  navigator.geolocation.getCurrentPosition(
    (p) => {
      S.geo = { lat: +p.coords.latitude.toFixed(2), lng: +p.coords.longitude.toFixed(2), ts: Date.now() };
      Z.loc = { t: "near", txt: "", st: "ok" };
      save();
      rr();
    },
    () => {
      Z.loc = { t: "near", txt: "", st: "denied" };
      rr();
    },
    { timeout: 8000, maximumAge: 6e5 },
  );
}
async function saveSC() {
  const z = Z;
  if (z.busy) return;
  const e = {},
    ts = z.date && z.time ? new Date(z.date + "T" + z.time).getTime() : NaN;
  if (z.kind == "cu" && !z.title.trim()) e.title = "اكتب اسم النشاط.";
  if (z.when != "later") {
    if (!z.date) e.date = "اختر التاريخ.";
    else if (!z.time) e.time = "اختر وقت البداية.";
    else if (ts < Date.now() - 6e4) e.date = "اختر تاريخاً ووقتاً قادمين.";
  }
  if (!(Number.isInteger(+z.dur) && z.dur >= 1 && z.dur <= 480)) e.dur = "المدة من 1 إلى 480 دقيقة.";
  if (z.loc && z.loc.txt && z.loc.txt.length > 80) e.loc = "اسم المكان طويل جداً.";
  z.err = e;
  if (Object.keys(e).length) return rr();
  if (z.kind == "cu") {
    const id = z.cuid || crypto.randomUUID(),
      c = {
        id,
        title: z.title.trim(),
        desc: (z.desc || "").trim(),
        cat: z.cat,
        ints: z.ints || [],
        i: (z.ints && z.ints[0]) || "wellness",
        dur: +z.dur,
        loc: z.loc,
        part: z.part,
        created: z.created || Date.now(),
      },
      k = S.cust.findIndex((x) => x.id == id);
    if (k >= 0) S.cust[k] = c;
    else S.cust.push(c);
    DB.saveCustom(c);
    z.cuid = id;
    z.i = c.i;
    if (z.when == "later") {
      save();
      Z = null;
      toast("تم حفظ النشاط");
      return goAct("cust");
    }
  }
  let rem = z.remind,
    rs = "ok";
  if (rem !== null) {
    z.busy = true;
    rr();
    rs = await remPerm();
    z.busy = false;
  }
  const it = {
    id: z.editId || crypto.randomUUID(),
    cuid: z.cuid,
    kind: z.kind,
    aid: z.aid,
    cid: z.cid,
    sidx: z.sidx,
    title: z.title.trim(),
    desc: (z.desc || "").trim(),
    i: z.i || (z.ints && z.ints[0]) || "wellness",
    cat: z.cat,
    ints: z.ints || [],
    dur: +z.dur,
    loc: z.loc,
    ts,
    remind: rem,
    remNote: rem === null ? "" : remNoteOf(rs),
    part: z.part,
    pl: z.pl || null,
    pv: z.pv || null,
    status: "upcoming",
    invites: z.invites || [],
    fired: false,
    created: z.created || Date.now(),
  };
  if (z.editId) {
    const k = S.sched.findIndex((x) => x.id == z.editId);
    if (k >= 0) S.sched[k] = it;
  } else S.sched.push(it);
  DB.saveSched(it);
  save();
  SVID = it.id;
  Z = null;
  go("sd");
}
const plLine = (z) => {
  const p = z.pl && PLACES.find((x) => x.id == z.pl);
  return p
    ? `<div class="card" style="margin-top:8px"><p style="margin:0;color:var(--tx)">${ic("pin")}نوع المكان: <b>${p.n}</b></p>${z.pv ? `<p style="margin:4px 0 0;color:var(--tx)">المكان المختار: <b>${esc(z.pv.n)}</b></p><a class="btn sec sm" style="margin-top:8px" href="${dirUrl(z.pv)}" target="_blank" rel="noopener">اتجاهات</a>` : `<a class="btn sec sm" style="margin-top:8px" href="${mapsUrlX(p, z.loc && z.loc.t, z.loc && z.loc.txt)}" target="_blank" rel="noopener">ابحث في خرائط جوجل</a>`}</div>`
    : "";
};
function infoCard(z) {
  return `<div class="card"><h3>${esc(z.title)}</h3>${z.desc ? `<p style="margin:4px 0 0">${esc(z.desc)}</p>` : ""}<p style="margin:16px 0 0;color:var(--tx)">${ic("clock")}${fDT(z.ts)}</p><p style="margin:8px 0 0;color:var(--tx)">${ic("activity")}مدة النشاط ${z.dur} دقيقة · ${z.part == "group" ? "مع آخرين" : "فردي"}</p>${z.pl ? plLine(z).replace(/<div class="card"[^>]*>/, "<div>") : ""}${locTxt(z) ? `<p style="margin:8px 0 0;color:var(--tx)">${ic("pin")}${esc(locTxt(z))}</p>` : ""}<p style="margin:8px 0 0;color:var(--tx)">${ic("sparkles")}${z.remind == null ? "بدون تذكير" : remTxt(z.remind) + " (أثناء فتح التطبيق)"}</p>${z.remNote ? `<p role="status" class="er" style="margin:8px 0 0">${z.remNote}</p>` : ""}</div>`;
}
function invBox(z) {
  if (z.part != "group") return "";
  const L = z.invites || [];
  const ST = { pending: "بانتظار الرد", accepted: "قبِل الدعوة", declined: "اعتذر", cancelled: "ملغاة" };
  return `<h2>الدعوات</h2><div class="card">${L.length ? L.map((v) => `<div class="row sp" style="padding:4px 0"><p style="margin:0;color:var(--tx)">${v.name ? esc(v.name) : "دعوة مُشارَكة"}</p><span class="tag" style="flex:none">${ST[v.status] || ST.pending}</span>${v.status == "pending" || v.status == "accepted" ? `<button class="btn gh sm" style="flex:none" onclick="cancelInv('${z.id}','${v.id}')">إلغاء</button>` : ""}</div>`).join("") : '<p style="margin:0">لم تشارك أي دعوة بعد.</p>'}<p style="margin:16px 0;font-size:calc(14px*var(--ts,1))">كل دعوة لها رابط خاص. يفتحه المدعو بدون حساب ويقبل أو يعتذر، ويظهر رده هنا.</p><button class="btn sec" onclick="shareInv('${z.id}')">مشاركة الدعوة</button>${L.length ? `<button class="btn gh" style="margin-top:8px" onclick="refreshInv()">تحديث الردود</button>` : ""}</div>`;
}
async function shareInv(id) {
  const z = S.sched.find((x) => x.id == id);
  if (!z) return;
  const iid = crypto.randomUUID(),
    link = location.origin + location.pathname + "?invite=" + iid;
  const t =
    "دعوة إلى نشاط في اتزان\n" +
    z.title +
    "\n" +
    fDT(z.ts) +
    (z.loc && z.loc.t == "other" && z.loc.txt ? "\nالمكان: " + z.loc.txt : "") +
    "\nللرد على الدعوة: " +
    link;
  try {
    if (navigator.share) await navigator.share({ title: z.title, text: t });
    else {
      await navigator.clipboard.writeText(t);
      toast("تم نسخ نص الدعوة");
    }
  } catch (e) {
    if (e && e.name == "AbortError") return;
    return toast("تعذّرت المشاركة");
  }
  z.invites = (z.invites || []).concat([{ id: iid, at: Date.now(), status: "pending", name: "" }]);
  save();
  rr();
  if (REAL && !(await DB.createInvite(z, iid))) toast("تعذّر حفظ الدعوة، شاركها مرة ثانية");
}
async function refreshInv() {
  if (await DB.loadProgress()) {
    rr();
    toast("تم تحديث الردود");
  } else toast(MSGE.net || "تعذّر الاتصال");
}
function cancelInv(id, iid) {
  const z = S.sched.find((x) => x.id == id),
    v = z && (z.invites || []).find((q) => q.id == iid);
  if (v) {
    v.status = "cancelled";
    DB.cancelInvite(iid);
    save();
    rr();
  }
}
function sdview() {
  const z = S.sched.find((x) => x.id == SVID);
  if (!z) return "";
  return `<div class="scr fade"><div class="eb">${ic("check")}</div><h1 style="text-align:center">تم حفظ موعد النشاط</h1><p style="text-align:center">أضفناه إلى أنشطتك المجدولة، وتجده في الأنشطة ثم «أنشطتي المجدولة».</p>${infoCard(z)}${invBox(z)}
<button class="btn" style="margin-top:24px" onclick="goAct('sched')">عرض أنشطتي المجدولة</button><button class="btn gh" onclick="S.tab=0;go('main')">العودة للرئيسية</button></div>`;
}
function slview() {
  const u = upc(),
    p = pst();
  const card = (
    z,
    past,
  ) => `<div class="card fade"><div class="row sp"><span class="tag" style="flex:none">${z.kind == "cu" ? "من اختياري" : "مقترح"}</span><span class="tag" style="flex:none">${past ? (z.status == "done" ? "مكتمل" : z.status == "cancelled" ? "ملغى" : "فائت") : z.part == "group" ? "مع آخرين" : "فردي"}</span></div><h3 style="margin:8px 0 4px">${esc(z.title)}</h3><p style="margin:0">${fDT(z.ts)} · ${z.dur} دقيقة</p>${locTxt(z) ? `<p style="margin:4px 0 0">${ic("pin")}${esc(locTxt(z))}</p>` : ""}<p style="margin:4px 0 0">${ic("sparkles")}${z.remind == null ? "بدون تذكير" : remTxt(z.remind)}</p>
<div class="row" style="margin-top:16px;justify-content:space-between"><button class="btn sec sm" onclick="SVID='${z.id}';go('sv')">التفاصيل</button>${!past ? (Date.now() >= z.ts - 9e5 ? `<button class="btn sm" onclick="startSched('${z.id}')">ابدأ</button>` : `<span class="mu" style="font-size:calc(14px*var(--ts,1))">يبدأ لاحقاً</span>`) : ""}</div></div>`;
  return `<div class="scr fade"><button class="chip" onclick="S.tab=2;go('main')">→ رجوع</button><h1 style="margin-top:16px">أنشطتي المجدولة</h1>
${u.length ? `<h2>القادمة</h2>${u.map((z) => card(z, false)).join("")}` : `<div class="empty"><div class="eb">${ic("clock")}</div><h3>لا توجد أنشطة قادمة</h3><p>جدول نشاطاً مقترحاً أو أضف نشاطاً من اختيارك.</p></div>`}
<button class="btn" style="margin:8px 0 0" onclick="openSC('cu')">أضيف نشاطًا من اختياري</button>${p.length ? `<h2>السابقة</h2>${p.map((z) => card(z, true)).join("")}` : ""}</div>`;
}
function startSched(id) {
  const z = S.sched.find((x) => x.id == id);
  if (!z) return;
  if (z.kind == "act") openD("act", z.aid, "sched", 0, id);
  else if (z.kind == "ch") openD("ch", z.cid, "sched", 0, id);
  else if (z.kind == "cs") openD("cs", z.cid + ":" + z.sidx, "sched", 0, id);
  else openD("cu", id, "sched", 0, id);
}
async function setRem(id, v) {
  const z = S.sched.find((x) => x.id == id);
  if (!z) return;
  const r = v === null ? "ok" : await remPerm();
  z.remind = v;
  z.fired = false;
  z.remNote = remNoteOf(r);
  DB.saveSched(z);
  save();
  rr();
  toast(v === null ? "تم إيقاف التذكير" : "تم ضبط التذكير");
}
function askCancel(id) {
  M(
    `<h2 style="margin-top:0">إلغاء هذا الموعد؟</h2><p>سيُنقل النشاط إلى القائمة السابقة كملغى.</p><div class="row" style="margin-top:16px"><button class="btn sec" onclick="M()">الاحتفاظ به</button><button class="btn dng" onclick="doCancel('${id}')">إلغاء الموعد</button></div>`,
  );
}
function doCancel(id) {
  const z = S.sched.find((x) => x.id == id);
  if (z) {
    z.status = "cancelled";
    DB.saveSched(z);
    save();
  }
  M();
  toast("تم إلغاء الموعد");
  goAct("sched");
}
function svview() {
  const z = S.sched.find((x) => x.id == SVID);
  if (!z) return '<div class="scr"><button class="chip" onclick="go(\'sl\')">→ رجوع</button></div>';
  const up = upc().includes(z);
  return `<div class="scr fade"><button class="chip" onclick="goAct('sched')">→ رجوع</button><h1 style="margin-top:16px">تفاصيل النشاط</h1><span class="tag">${z.kind == "cu" ? "من اختياري" : "مقترح"}</span>${infoCard(z)}
${up ? `<h2>التذكير</h2><div>${[null, 0, 10, 30, 60].map((v) => `<span class="chip ${z.remind === v ? "on" : ""}" onclick="setRem('${z.id}',${v})">${remTxt(v)}</span>`).join("")}</div>${z.remNote && z.remind != null ? `<p role="status" style="margin:8px 0 0;font-size:calc(14px*var(--ts,1))">${z.remNote}</p>` : ""}` : ""}${invBox(z)}
${up ? `<div style="margin-top:24px">${Date.now() >= z.ts - 9e5 ? `<button class="btn" onclick="startSched('${z.id}')">ابدأ النشاط</button>` : `<p>يمكن البدء قبل الموعد بـ 15 دقيقة.</p>`}<button class="btn sec" style="margin-top:8px" onclick="openSC('',0,'${z.id}')">تعديل الموعد</button><button class="btn gh" onclick="askCancel('${z.id}')">إلغاء الموعد</button></div>` : `<p style="margin-top:16px">${z.status == "done" ? "أنجزت هذا النشاط" + (z.actual ? " لمدة " + z.actual + " دقيقة" : "") : z.status == "cancelled" ? "تم إلغاء هذا الموعد" : "فات موعد هذا النشاط"}.</p>`}</div>`;
}

/* ===== Activities hub (Discover / Challenges / Scheduled / Custom) ===== */
const ATABS = [
  ["disc", "اكتشف الأنشطة"],
  ["ch", "التحديات"],
  ["pl", "الأماكن"],
  ["foc", "جلسة التركيز"],
  ["sched", "أنشطتي المجدولة"],
  ["cust", "أنشطتي الخاصة"],
];
function goAct(sub) {
  S.tab = 1;
  S.as = sub;
  go("main");
}
const focTab = () =>
  `<h2>جلسة التركيز</h2><div class="card"><p style="margin:0">ضع الجوال جانبًا واختر مدة هادئة بدون عدّاد ضاغط.</p></div>${S.guest ? "" : `<button class="btn" style="margin-top:8px" onclick="openF()">ابدأ جلسة تركيز</button>`}`;
function setAs(k) {
  S.as = k;
  rr();
  $(".scr").scrollTop = 0;
}
const schCard = (z, past) => {
  const iv = (z.invites || []).filter((v) => v.status == "pending").length,
    due = !past && Date.now() >= z.ts - 9e5,
    st = past
      ? z.status == "done"
        ? "مكتمل"
        : z.status == "cancelled"
          ? "ملغى"
          : "فائت"
      : z.part == "group"
        ? "مع آخرين"
        : "فردي";
  return `<div class="card fade" onclick="SVID='${z.id}';go('sv')" style="cursor:pointer"><div class="ct"><h3>${esc(z.title)}</h3></div><p class="cd" style="-webkit-line-clamp:none;color:var(--tx)">${fDT(z.ts)}</p><p class="cm">${z.dur} دقيقة · ${st}${z.part == "group" && !past ? " · " + (iv ? iv + " دعوة بانتظار الرد" : "بدون دعوات") : ""}</p>
<div class="row cb" style="gap:8px"><button class="btn sm ${due ? "sec" : ""}" onclick="event.stopPropagation();SVID='${z.id}';go('sv')">التفاصيل</button>${due ? `<button class="btn sm" onclick="event.stopPropagation();startSched('${z.id}')">ابدأ</button>` : ""}</div></div>`;
};
function planPick() {
  const r = S.rec,
    sim = r ? similar(r) : [],
    L = [r, ...sim].filter(Boolean);
  M(
    `<h2 style="margin-top:0">ماذا تريد أن تخطط؟</h2><p>اختر نشاطًا ثم حدّد موعده.</p>${L.map((a) => `<button class="btn sec" style="margin-top:8px;text-align:start" onclick="M();openSC('a',${a.id})">${a.t} · ${a.m} دقيقة</button>`).join("")}<button class="btn sec" style="margin-top:8px" onclick="M();openSC('cu',null,null,{when:'now'})">نشاط من اختياري</button><button class="btn gh" onclick="M();S.as='disc';go('main');S.tab=1;rr()">تصفّح كل الأنشطة</button>`,
  );
}
function schTab() {
  const u = upc(),
    p = pst();
  return `${u.length ? `<div class="row sp" style="margin-top:8px"><h2 style="margin:0">القادمة</h2><button class="btn sec sm" style="flex:none;width:auto;padding:0 16px" onclick="planPick()">+ خطّط نشاطًا</button></div>${u.map((z) => schCard(z, false)).join("")}` : `<div class="empty"><div class="eb">${ic("clock")}</div><h3>لا توجد أنشطة قادمة</h3><p>اختر نشاطًا وحدّد موعده ليظهر هنا.</p><button class="btn" style="margin-top:16px" onclick="planPick()">خطّط نشاطًا</button></div>`}${p.length ? `<h2>السجل</h2>${p.map((z) => schCard(z, true)).join("")}` : ""}`;
}
function custTab() {
  const L = S.cust.slice().reverse();
  return `${L.length ? `<div class="row sp" style="margin:8px 0 12px"><h2 style="margin:0">أنشطتي الخاصة</h2><button class="btn sec sm" style="flex:none;width:auto;padding:0 16px" onclick="openSC('cu')">+ أضيف نشاطًا</button></div>` : ""}${L.length ? L.map((c) => `<div class="card fade ca"><div class="ct" onclick="openD('cu','${c.id}')" style="cursor:pointer"><h3>${esc(c.title)}</h3></div>${c.desc ? `<p class="cd">${esc(c.desc)}</p>` : ""}<p class="cm">${c.dur} دقيقة · ${c.part == "group" ? "مع آخرين" : "فردي"}</p><div class="row cb" style="gap:8px"><button class="btn sm" onclick="openD('cu','${c.id}')">ابدأ الآن</button><button class="btn sec sm" onclick="openSC('u','${c.id}')">جدولة</button></div></div>`).join("") : `<div class="empty"><div class="eb">${ic("palette")}</div><h3>لم تضف أنشطة بعد</h3><p>أنشئ نشاطاً يخصّك، واحفظه للعودة إليه وجدولته.</p><button class="btn" style="margin-top:16px" onclick="openSC('cu')">أضيف نشاطًا من اختياري</button></div>`}`;
}
function askDelCu(id) {
  M(
    `<h2 style="margin-top:0">حذف هذا النشاط؟</h2><p>تبقى مواعيده المجدولة كما هي.</p><div class="row" style="margin-top:16px"><button class="btn sec" onclick="M()">إلغاء</button><button class="btn dng" onclick="S.cust=S.cust.filter(c=>c.id!='${id}');DB.deleteCustom('${id}');save();M();toast('تم حذف النشاط');if(X&&X.kind=='cu')exitX();else rr()">حذف</button></div>`,
  );
}
/* ===== CONTENT MODEL: activities / challenges / places ===== */
INTERESTS.crafts = ic("palette") + "حرف يدوية";
INTERESTS.food = ic("coffee") + "طعام ومشروبات";
INTERESTS.games = ic("dice") + "ألعاب وتحديات";
DT.crafts = {
  d: "اصنع شيئاً بيدك من أدوات بسيطة.",
  s: ["جهّز الأدوات.", "ابدأ بشكل بسيط ولا تقلق من الإتقان.", "احتفظ بما صنعته أو أهده."],
  b: ["ينمّي الإبداع.", "يهدّئ الذهن."],
  m: "أدوات بسيطة",
};
DT.food = {
  d: "جرّب نكهة أو وصفة جديدة بهدوء.",
  s: ["اختر المكونات.", "حضّر خطوة بخطوة.", "تذوّق واستمتع بما صنعت."],
  b: ["تجربة حسية ممتعة.", "إنجاز صغير ملموس."],
  m: "مكونات من مطبخك",
};
DT.games = {
  d: "وقت لعب ممتع بعيداً عن الشاشات.",
  s: ["اختر لعبة يعرفها الجميع.", "أغلقوا الإشعارات.", "العبوا بروح مرحة."],
  b: ["يقوّي الروابط.", "يجلب المرح."],
  m: "لعبة ورق أو لوحية",
};
MN.crafts = "ابدأ بشكل ورقي بسيط";
MN.food = "جهّز مكوناً واحداً فقط";
MN.games = "افتح لعبة وجرّب جولة";
const ADX = {};
[
  [
    23,
    "اصنع مشروباً جديداً من مكونات البيت",
    "food",
    15,
    0,
    "اخلط مكونات متوفرة عندك لتبتكر مشروباً بنكهة لم تجربها، وسمّه باسم من اختيارك.",
    "كاسات ومكونات من مطبخك",
    "both",
    "new home quick free",
  ],
  [
    24,
    "مهمة تصوير: ثلاث أشياء غير متوقعة",
    "photography",
    20,
    1,
    "اخرج وصوّر ثلاثة أشياء تلفت انتباهك ولم تلاحظها من قبل.",
    "جوالك",
    "both",
    "new unusual free",
  ],
  [
    25,
    "خربشة بكلمة عشوائية",
    "art",
    10,
    0,
    "اختر كلمة عشوائية وارسم أول ما يخطر في بالك بدون تقييم.",
    "ورقة وقلم",
    "solo",
    "new quick free",
  ],
  [
    26,
    "رسالة شكر بخط اليد",
    "social",
    10,
    0,
    "اكتب بخط يدك رسالة قصيرة لشخص أثّر فيك، واحتفظ بها أو سلّمها له.",
    "ورقة وقلم",
    "solo",
    "new quick free",
  ],
  [
    27,
    "اصنع علامة كتاب أو بطاقة",
    "crafts",
    20,
    0,
    "حوّل ورقاً وألواناً إلى علامة كتاب أو بطاقة تهدي بها أحداً.",
    "ورق ملوّن ومقص",
    "both",
    "free",
  ],
  [
    28,
    "جرّب وصفة بدون جوال",
    "food",
    30,
    0,
    "اختر وصفة بسيطة ونفّذها خطوة بخطوة مع إبعاد الجوال.",
    "مكونات الوصفة",
    "both",
    "new",
  ],
  [
    29,
    "جلسة ورق أو ألعاب لوحية",
    "games",
    45,
    0,
    "اجمع أصدقاءك أو أهلك على لعبة تحبونها وأغلقوا الإشعارات.",
    "لعبة ورق أو لوحية",
    "group",
    "unusual free",
  ],
  [
    30,
    "ألوان مائية لعشرين دقيقة",
    "art",
    20,
    0,
    "جرّب الألوان المائية بحرية، ودعها تمتزج وتفاجئك.",
    "ألوان مائية وورق مناسب",
    "solo",
    "unusual",
  ],
  [
    31,
    "مسابقة معلومات عائلية",
    "family",
    25,
    0,
    "جهّزوا أسئلة قصيرة وتنافسوا بروح مرحة.",
    "ورقة وقلم",
    "group",
    "free",
  ],
  [
    32,
    "طبخ مع العائلة",
    "family",
    40,
    0,
    "وزّعوا الأدوار في تحضير وجبة بسيطة بدون جوالات.",
    "مكونات الوجبة",
    "group",
    "new",
  ],
  [
    33,
    "نزهة غروب مع قهوة",
    "outdoor",
    40,
    1,
    "احمل قهوتك واخرج لمكان مفتوح قريب لتشاهد الغروب بهدوء.",
    "قهوة وكرسي أو سجادة",
    "both",
    "unusual",
  ],
  [
    34,
    "اكتشف شارعاً لم تمشِ فيه من قبل",
    "walking",
    30,
    1,
    "اختر اتجاهاً جديداً قريباً وامشِ فيه، وانتبه للتفاصيل الجديدة.",
    "حذاء مريح",
    "both",
    "new unusual free",
  ],
  [
    35,
    "قصة بخمس لقطات",
    "photography",
    25,
    1,
    "احكِ قصة صغيرة عبر خمس صور متتابعة من محيطك.",
    "جوالك",
    "solo",
    "unusual free",
  ],
  [
    36,
    "مبادئ الخط العربي لـ 15 دقيقة",
    "art",
    15,
    0,
    "تدرّب على كتابة حرف واحد بخطوط مختلفة لتتعرّف على جمال الخط.",
    "قلم وورقة",
    "solo",
    "new unusual",
  ],
  [
    37,
    "أوريغامي بسيط",
    "crafts",
    15,
    0,
    "اطوِ ورقة لتصنع شكلاً بسيطاً بإرشاد خطوات مكتوبة أو مقطع.",
    "ورق مربع",
    "both",
    "new quick free",
  ],
  [
    38,
    "مغامرة مشي عشوائية",
    "walking",
    20,
    1,
    "عند كل تقاطع اقلب عملة: الرأس يميناً والكتابة يساراً، واكتشف أين تصل.",
    "حذاء مريح",
    "both",
    "unusual free",
  ],
].forEach((r) => {
  ACTS.push({ id: r[0], t: r[1], i: r[2], m: r[3], o: r[4] });
  ADX[r[0]] = { d: r[5], mat: r[6], g: r[7], c: r[8] };
  TG[r[0]] =
    (r[4] ? "outdoor" : "indoor") +
    (r[7] != "group" ? " alone" : "") +
    (r[7] != "solo" ? " friends" : "") +
    (r[3] <= 15 ? " quick" : "") +
    (/creative|art|crafts|photography/.test(r[2]) ? " creative" : "");
});
[
  [
    39,
    "مهمة اللون الواحد",
    "photography",
    15,
    1,
    "اختر لونًا وصوّر عشرة أشياء منه تقابلها اليوم.",
    "جوال أو كاميرا",
    "both",
    "creative new quick free",
  ],
  [
    40,
    "رسالة صوتية لمن تحب",
    "social",
    10,
    0,
    "سجّل رسالة صوتية قصيرة لشخص تقدّره، وأرسلها له.",
    "جوال",
    "solo",
    "social quick free",
  ],
  [
    41,
    "بطاقة مفاجأة: ارسم بعينين مغمضتين",
    "art",
    10,
    0,
    "ارسم شيئًا بسيطًا وعيناك مغمضتان، ثم افتحهما واضحك على النتيجة.",
    "ورقة وقلم",
    "both",
    "creative unusual quick free",
  ],
  [
    42,
    "طبخة من بلد جديد",
    "food",
    45,
    0,
    "اختر وصفة من بلد لم تجرّب أكله، وحضّروها معًا.",
    "مكونات الوصفة",
    "both",
    "family creative new",
  ],
  [
    43,
    "مشي الغروب وصيد الظلال",
    "walking",
    25,
    1,
    "امشِ وقت الغروب وصوّر ظلالًا تعجبك.",
    "حذاء مريح",
    "both",
    "outdoor calm creative free",
  ],
  [
    44,
    "ليلة ألعاب لوحية",
    "games",
    40,
    0,
    "اختاروا لعبة جماعية واجعلوا الجوالات بعيدًا.",
    "لعبة لوحية",
    "group",
    "social family friends",
  ],
  [
    45,
    "جرّب ورشة اليوم",
    "crafts",
    60,
    1,
    "احجز أو زُر ورشة حرفية جرّب فيها شيئًا بيدك لأول مرة.",
    "حسب الورشة",
    "both",
    "creative new",
  ],
  [
    46,
    "رسالة لنفسك بعد سنة",
    "learning",
    15,
    0,
    "اكتب لنفسك رسالة تُقرأ بعد عام: ماذا تتمنى، وماذا تشكر.",
    "ورقة وقلم",
    "solo",
    "calm creative quick free",
  ],
  [
    47,
    "اكتشاف حيّ جديد",
    "travel",
    60,
    1,
    "اختر حيًّا لم تزره، وامشِ فيه وصوّر ثلاثة أشياء لفتت نظرك.",
    "حذاء مريح",
    "both",
    "outdoor new unusual",
  ],
  [
    48,
    "ركن هدوء بأصوات الطبيعة",
    "wellness",
    10,
    0,
    "اجلس عشر دقائق مع أصوات الطبيعة بلا جوال.",
    "سماعة",
    "solo",
    "calm quiet quick free",
  ],
].forEach((r) => {
  ACTS.push({ id: r[0], t: r[1], i: r[2], m: r[3], o: r[4] });
  ADX[r[0]] = { d: r[5], mat: r[6], g: r[7], c: r[8] };
  TG[r[0]] =
    r[8] + " " + (r[4] ? "outdoor" : "indoor") + (r[7] != "group" ? " alone" : "") + (r[7] != "solo" ? " friends" : "");
});
/* ===== activity-specific how-to and benefits (each activity and challenge step explains itself, never a generic category blurb) ===== */
const AHX = {
  1: [
    "امشِ بإيقاع مريح في ممشى أو شارع هادئ قريب منك.",
    [
      "اختر ممشى أو شارعاً قريباً وانطلق بدون استعجال.",
      "اترك الجوال في جيبك واستمتع بالمشي.",
      "في آخر المشي خفّف خطواتك تدريجياً.",
    ],
    ["ينشّط الجسم والدورة الدموية.", "يصفّي الذهن ويرفع المزاج."],
  ],
  2: [
    "جرّب البادل مع صديق لتحرّك جسمك وتغيّر جوّك.",
    [
      "اختر ملعباً قريباً منك وتأكد من موعد الحجز بنفسك.",
      "سخّن جسمك بدقائق قبل اللعب.",
      "العبوا بروح رياضية بدون ضغط على النتيجة.",
    ],
    ["حركة ممتعة ترفع اللياقة.", "وقت مرح مع الآخرين."],
  ],
  3: [
    "عشر صفحات من كتاب تحبه بعيداً عن الشاشات.",
    [
      "اختر كتاباً يشدّك واجلس في مكان مريح.",
      "أبعد الجوال عن متناول يدك.",
      "اقرأ عشر صفحات، ثم دوّن فكرة واحدة أعجبتك.",
    ],
    ["يهدّي الذهن ويحسّن التركيز.", "يوسّع معرفتك."],
  ],
  4: [
    "التقط خمس صور لشيء جميل تمر عليه في حيّك ولم تنتبه له.",
    [
      "اخرج في حيّك وابحث عن مشهد أو تفصيل لافت.",
      "التقط كل مشهد من زاويتين مختلفتين.",
      "اختر الأفضل من كل مشهد واحتفظ بخمس صور.",
    ],
    ["يزيد انتباهك للحاضر.", "ينمّي حسّ الملاحظة."],
  ],
  5: [
    "اجلس مع صديق على فنجان قهوة وتحدثوا بدون جوالات.",
    [
      "اتفق مع صديق على وقت ومكان يناسبكما.",
      "ضعوا الجوالات بعيداً عن الطاولة.",
      "تذوقوا القهوة ببطء وتحدثوا عن شي غير الدوام.",
    ],
    ["يقوّي الصداقة.", "استراحة ذهنية ممتعة."],
  ],
  6: [
    "ارسم أو لوّن بحرية لمدة 20 دقيقة بدون أحكام.",
    [
      "جهّز ورقة وألواناً أو أقلاماً.",
      "ابدأ بأي خط أو شكل ولا تقلق من النتيجة.",
      "توقف بعد 20 دقيقة وانظر إلى ما رسمته.",
    ],
    ["يخفف التوتر.", "ينمّي الإبداع."],
  ],
  7: [
    "وجبة مع أهلك تتحدثون فيها بدل النظر للشاشات.",
    ["اتفقوا على وقت الوجبة وضعوا الجوالات بعيداً.", "شاركوا في تجهيز السفرة.", "اسألوا بعض: وش أحلى شي صار اليوم؟"],
    ["حديث حقيقي بين أفراد الأسرة.", "يصنع ذكريات مشتركة."],
  ],
  8: [
    "زر معلماً ثقافياً أو متحفاً قريباً واكتشف حكايته.",
    [
      "اختر معلماً أو متحفاً قريباً وتأكد من مواعيد زيارته بنفسك.",
      "تجوّل بدون استعجال وتوقف عند ما يشدّك.",
      "دوّن أو صوّر شيئاً تعلمته لتتذكره.",
    ],
    ["يوسّع الأفق.", "يعمّق الانتماء للمكان."],
  ],
  9: [
    "شارك بوقتك في مبادرة تطوعية تخدم مجتمعك.",
    [
      "اختر مبادرة أو جهة تطوعية قريبة وتأكد من مواعيدها.",
      "سجّل وحدد ما تقدر على تقديمه.",
      "بعد المشاركة دوّن ما شعرت به.",
    ],
    ["شعور بالمعنى والانتماء.", "تعرّف على أشخاص جدد."],
  ],
  10: [
    "تعلّم مهارة صغيرة جديدة في 15 دقيقة.",
    [
      "اختر مهارة صغيرة: كلمات في لغة جديدة أو حركة أو فكرة.",
      "أبعد المشتتات وركّز عليها فقط.",
      "طبّقها مرة واحدة قبل أن تنتهي.",
    ],
    ["ينمّي مهاراتك.", "يقوّي التركيز."],
  ],
  11: [
    "مكالمة قصيرة تسلّم فيها على شخص تحبه.",
    ["اختر شخصاً تحبه ولم تكلمه من فترة.", "اتصل به واسأله عن حاله.", "اسمع أكثر مما تتكلم."],
    ["تقلل الشعور بالوحدة.", "تقوّي العلاقة."],
  ],
  12: [
    "نزهة مع أهلك على الواجهة البحرية.",
    [
      "اتفقوا على وقت مناسب للجميع وتحققوا من حالة الجو.",
      "خذوا معكم ماءً وأغراضاً خفيفة.",
      "امشوا وتحدثوا، واتركوا الجوالات لوقت الصور فقط.",
    ],
    ["هواء طلق وحركة للجميع.", "وقت جميل مع الأهل."],
  ],
  13: [
    "وقت هادئ للتلاوة أو الورد بعيداً عن الاستعجال.",
    ["اختر مكاناً هادئاً ووقتاً مناسباً.", "ابدأ بنية صافية وقراءة هادئة.", "خذ وقتك بدون استعجال."],
    ["يمنح السكينة.", "يخفف القلق."],
  ],
  14: [
    "اكتب خطة بسيطة لرحلة قريبة في نهاية الأسبوع.",
    ["حدد وجهة قريبة ويوماً مناسباً.", "اكتب ما تحتاجه من أغراض وميزانية تقريبية.", "شارك الخطة مع من سيرافقك."],
    ["يمنحك شيئاً تتطلع له.", "يحفّزك على التغيير."],
  ],
  15: [
    "خمس دقائق من التنفس العميق لتهدئة جسمك.",
    [
      "اجلس بوضع مريح وأغمض عينيك.",
      "شهيق من الأنف أربع ثوانٍ ثم زفير أطول من الفم.",
      "كرر لخمس دقائق مع التركيز على تنفسك.",
    ],
    ["يهدّي الأعصاب.", "يخفف التوتر."],
  ],
  16: [
    "خمس عشرة دقيقة هدوء بدون جوال.",
    ["اختر ركناً هادئاً وأبعد الجوال.", "اجلس بدون مهمة محددة.", "إذا شرد ذهنك، رجّعه إلى تنفسك بلطف."],
    ["استراحة حقيقية للذهن.", "تساعد على استعادة التوازن."],
  ],
  17: [
    "لعبة جماعية تجمع العائلة بدون شاشات.",
    ["اختاروا لعبة يعرفها الجميع.", "أغلقوا الإشعارات.", "العبوا بروح مرحة بدون جدية زايدة."],
    ["يقوّي الروابط العائلية.", "يجلب المرح."],
  ],
  18: [
    "وقت في حديقة قريبة مع أهلك.",
    [
      "اختاروا حديقة قريبة ووقتاً مناسباً.",
      "خذوا ماءً وأغراضاً للعب أو الجلوس.",
      "اقضوا الوقت في اللعب أو الحديث بدون جوالات.",
    ],
    ["هواء طلق للجميع.", "وقت جميل مع الأهل."],
  ],
  19: [
    "اصنع شيئاً بسيطاً بيدك من أدوات متوفرة عندك.",
    [
      "اختر شيئاً بسيطاً: رسمة أو مجسماً أو ورقة مطوية.",
      "استخدم ما هو متوفر عندك ولا تهتم بالإتقان.",
      "احتفظ بما صنعته أو أهده لأحد.",
    ],
    ["إنجاز ملموس.", "يهدّئ الذهن."],
  ],
  20: [
    "جلسة مذاكرة مركّزة بدون جوال.",
    [
      "حدد موضوعاً واحداً للمذاكرة.",
      "ضع الجوال في غرفة أخرى أو على وضع الطيران.",
      "ذاكر 25 دقيقة متواصلة ثم استرح قليلاً.",
    ],
    ["يقوّي التركيز.", "يزيد الإنجاز."],
  ],
  21: [
    "فعالية قريبة تذهبون إليها معاً كعائلة.",
    [
      "اختاروا فعالية قريبة تناسب الجميع وتأكدوا من موعدها بأنفسكم.",
      "اذهبوا معاً وضعوا الجوالات بعيداً.",
      "بعدها تحدثوا عن أكثر شي أعجبكم.",
    ],
    ["ذكريات مشتركة.", "وقت جميل للأسرة."],
  ],
  22: [
    "اجلس في مكان هادئ تقرأ أو تدوّن بدون جوال.",
    ["اختر مكتبة أو مقهى هادئاً قريباً.", "خذ كتاباً أو دفتراً واجلس بدون جوال.", "اقرأ أو دوّن لمدة 45 دقيقة."],
    ["بيئة تساعد على التركيز.", "تغيير المكان يجدّد الذهن."],
  ],
  23: [
    0,
    [
      "اجمع المكونات المتوفرة عندك: عصير أو ماء فوار أو نعناع أو فواكه.",
      "اخلطها بنسب جديدة وتذوّق النكهة.",
      "سمّه باسم من اختيارك وقدّمه لنفسك أو لأحد.",
    ],
    ["تجربة حسية جديدة.", "إنجاز صغير ملموس."],
  ],
  24: [
    0,
    ["اخرج في حيّك أو أي مكان قريب.", "ابحث عن ثلاثة أشياء لم تلاحظها قبل وصوّرها.", "اختر أغربها واحتفظ بها."],
    ["يزيد انتباهك.", "يكسر الروتين."],
  ],
  25: [
    0,
    [
      "اختر كلمة عشوائية من كتاب أو من شخص بجانبك.",
      "ارسم أول ما يخطر في بالك لعشر دقائق.",
      "لا تمسح ولا تقيّم، فقط ارسم.",
    ],
    ["يحرّرك من الخوف من الخطأ.", "يخفف التوتر."],
  ],
  26: [
    0,
    ["اختر شخصاً أثّر فيك أو ساعدك.", "اكتب له بخط يدك ما تقدّره فيه.", "سلّمها له أو احتفظ بها إن أردت."],
    ["تقوّي العلاقة.", "شعور جميل لك وله."],
  ],
  27: [
    0,
    ["قصّ ورقة بحجم علامة كتاب أو بطاقة.", "لوّنها أو زخرفها بما يعجبك.", "أهدها لأحد أو استخدمها في كتابك."],
    ["إنجاز يدوي صغير.", "يهدّئ الذهن."],
  ],
  28: [
    0,
    ["اختر وصفة بسيطة وتأكد من توفر المكونات.", "نفّذ الخطوات واحدة واحدة وجوالك بعيد.", "تذوّق وقيّم النتيجة."],
    ["إنجاز ملموس.", "ينشغل ذهنك بنشاط ممتع."],
  ],
  29: [
    0,
    ["اجمع أصدقاءك أو أهلك واختاروا لعبة.", "أغلقوا الإشعارات.", "العبوا وتبادلوا التحدي بروح مرحة."],
    ["يقوّي الروابط.", "يجلب الضحك."],
  ],
  30: [
    0,
    [
      "جهّز ألواناً مائية وورقاً مناسباً وماءً.",
      "اترك الألوان تمتزج على الورقة بحرية.",
      "اترك الرسمة تجف وانظر ماذا ظهر.",
    ],
    ["يخفف التوتر.", "يعلّمك تقبّل المفاجآت."],
  ],
  31: [
    0,
    [
      "جهّزوا عشرة أسئلة بسيطة في موضوع يعرفه الجميع.",
      "قسّموا الأسرة لفريقين أو العبوا فرادى.",
      "احسبوا النقاط واحتفلوا بالفائز.",
    ],
    ["مرح مشترك.", "يتعلم الجميع شيئاً جديداً."],
  ],
  32: [
    0,
    ["اختاروا وجبة بسيطة ووزّعوا الأدوار.", "اطبخوا معاً والجوالات بعيدة.", "اجلسوا لتأكلوا ما صنعتموه."],
    ["تعاون ممتع.", "ذكريات مشتركة."],
  ],
  33: [
    0,
    ["اختر مكاناً مفتوحاً قريباً وتأكد من وقت الغروب.", "خذ قهوتك وكرسياً أو سجادة.", "اجلس وشاهد الغروب بدون جوال."],
    ["يهدّي الذهن.", "يربطك بالطبيعة."],
  ],
  34: [
    0,
    ["اختر اتجاهاً جديداً قريباً منك.", "امشِ بدون سماعات ولاحظ التفاصيل.", "ارجع إلى نقطة البداية أو أكمل إن أردت."],
    ["ترى مكانك بعين جديدة.", "يحرّك جسمك."],
  ],
  35: [
    0,
    [
      "اختر فكرة قصة صغيرة، مثل طريقك إلى القهوة.",
      "صوّر خمس لقطات متتابعة تحكي بدايتها ونهايتها.",
      "رتّبها وانظر هل تحكي القصة.",
    ],
    ["ينمّي الإبداع.", "يعلّمك السرد بالصور."],
  ],
  36: [
    0,
    ["اختر حرفاً واحداً وقلماً مناسباً.", "اكتبه عدة مرات بأحجام وأشكال مختلفة.", "اختر أجمل نسخة واحتفظ بها."],
    ["يهدّئ الذهن.", "يقرّبك من جمال الخط."],
  ],
  37: [
    0,
    [
      "اختر شكلاً بسيطاً من مقطع أو إرشادات مكتوبة.",
      "اطوِ الورقة خطوة بخطوة بدون استعجال.",
      "جرّب مرة ثانية بشكل مختلف.",
    ],
    ["يركّز الانتباه.", "إنجاز صغير ممتع."],
  ],
  38: [
    0,
    [
      "ابدأ من باب بيتك ومعك عملة.",
      "عند كل تقاطع اقلب العملة: الرأس يميناً والكتابة يساراً.",
      "توقف بعد 20 دقيقة وارجع وانتبه لما رأيت.",
    ],
    ["مغامرة صغيرة بدون تخطيط.", "تحرّك جسمك."],
  ],
  39: [
    0,
    [
      "اختر لوناً واحداً اليوم.",
      "صوّر عشرة أشياء من هذا اللون تقابلك.",
      "اعرض الصور بجانب بعض وانظر كم درجة مختلفة وجدت.",
    ],
    ["ينمّي الملاحظة.", "يحوّل المشي العادي إلى لعبة."],
  ],
  40: [
    0,
    ["اختر شخصاً تقدّره.", "سجّل رسالة صوتية قصيرة تقول له شيئاً صادقاً.", "أرسلها بدون انتظار رد."],
    ["تقوّي العلاقة.", "أدفأ من رسالة مكتوبة سريعة."],
  ],
  41: [
    0,
    [
      "اختر شيئاً بسيطاً: بيتاً أو وجهاً أو شجرة.",
      "أغمض عينيك وارسمه بدون رفع القلم.",
      "افتح عينيك وانظر النتيجة واضحك.",
    ],
    ["يكسر الخوف من الخطأ.", "يمنحك ضحكة صغيرة."],
  ],
  42: [
    0,
    [
      "اختر بلداً لم تجرّب أكله وابحث عن وصفة بسيطة منه.",
      "اجمعوا المكونات واطبخوها معاً.",
      "تذوّقوها وتحدثوا عن البلد.",
    ],
    ["اكتشاف ثقافة جديدة.", "نشاط مشترك ممتع."],
  ],
  43: [
    0,
    ["اخرج قبل الغروب بقليل بحذاء مريح.", "امشِ وانتبه للظلال الطويلة.", "صوّر الظلال التي تعجبك."],
    ["مشي هادئ بإضاءة جميلة.", "ينمّي حسّ التصوير."],
  ],
  44: [
    0,
    ["اختاروا لعبة جماعية مناسبة لعدد الحاضرين.", "ضعوا الجوالات في سلة بعيدة.", "العبوا جولات وتبادلوا التحدي."],
    ["يقوّي الروابط.", "وقت ممتع بدون شاشات."],
  ],
  45: [
    0,
    ["ابحث عن ورشة حرفية وتأكد من موعدها وسعرها بنفسك.", "احجز أو توجّه إليها.", "جرّب بيدك واحتفظ بما صنعته."],
    ["تجربة جديدة بيدك.", "تتعرف على أشخاص يشاركونك الاهتمام."],
  ],
  46: [
    0,
    ["اجلس في مكان هادئ بورقة وقلم.", "اكتب ماذا تتمنى وما الذي تشكره اليوم.", "اطوِ الرسالة واكتب عليها موعد فتحها."],
    ["تأمّل فيما يهمك.", "هدية لنفسك بعد سنة."],
  ],
  47: [
    0,
    ["اختر حياً قريباً لم تزره.", "امشِ فيه بدون خطة محددة.", "صوّر ثلاثة أشياء لفتت نظرك."],
    ["تكتشف مدينتك من جديد.", "حركة وهواء."],
  ],
  48: [
    0,
    ["اختر ركناً هادئاً وضع سماعتك.", "شغّل أصوات الطبيعة واجلس بدون جوال.", "كلما شرد ذهنك رجّعه إلى الأصوات."],
    ["يهدّي الأعصاب.", "استراحة قصيرة للذهن."],
  ],
};
Object.entries(AHX).forEach(([id, [d, h, w]]) => {
  const e = (ADX[id] = ADX[id] || {});
  if (d && !e.d) e.d = d;
  e.h = h;
  e.w = w;
});
const CHX = {
  c4: {
    h: [
      "اختر هواية لم تجرّبها: رسم أو طبخ أو تصوير أو حرفة أو أي شي يلفتك.",
      "ابدأ بأبسط خطوة ولا تهتم بالإتقان.",
      "اسأل نفسك بعدها: هل أحببت التجربة؟",
    ],
    w: ["تكتشف ما تحب.", "تكسر الروتين."],
    mat: "حسب الهواية",
  },
  k1: {
    st: [
      {
        h: [
          "اختر مشروباً لم تجرّبه من قبل: قهوة بنكهة مختلفة أو شاي أو عصير.",
          "حضّره أو اطلبه وخذ أول رشفة ببطء.",
          "لاحظ النكهة وقرّر هل تكرّره.",
        ],
        w: ["تجربة حسية جديدة بدون شاشة.", "خطوة صغيرة تكسر الروتين."],
        mat: "مشروب جديد عليك",
      },
      {
        h: [
          "اختر شارعاً أو ممشى لم تمشِ فيه من قبل.",
          "امشِ بدون وجهة محددة وبدون سماعات.",
          "لاحظ ثلاثة أشياء لم تلاحظها قبل.",
        ],
        w: ["ينشّط الجسم.", "ترى مكانك بعين جديدة."],
        mat: "حذاء مريح",
      },
      {
        h: [
          "اختر شيئاً بسيطاً: رسمة أو ورقة مطوية أو تركيبة صغيرة.",
          "ابدأ بأدوات متوفرة عندك ولا تهتم بالإتقان.",
          "احتفظ بما صنعته أو أهده لأحد.",
        ],
        w: ["إنجاز ملموس.", "يهدّئ الذهن."],
        mat: "أدوات بسيطة من البيت",
      },
      {
        h: ["ابحث عن شيء عادي تراه كل يوم وصوّره من زاوية مختلفة.", "التقط عدة لقطات منه.", "اختر أحلاها واحتفظ بها."],
        w: ["يزيد انتباهك.", "ينمّي الملاحظة."],
        mat: "جوالك أو كاميرا",
      },
      {
        h: [
          "اختر أكثر تجربة أعجبتك من الأيام الماضية.",
          "أرسلها لشخص تحبه أو اكتبها في سطرين.",
          "اذكر ما الذي أعجبك فيها.",
        ],
        w: ["تثبّت التجربة في ذاكرتك.", "تقرّبك ممن تحب."],
        mat: "",
      },
    ],
  },
  k2: {
    h: [
      "اختر هوايتك لهذه الجلسة وجهّز أدواتها.",
      "ابدأ بدون جوال وبدون هدف نتيجة محدد.",
      "دوّن بسطر واحد ما فعلته أو تعلمته.",
    ],
    w: ["الاستمرار على هواية يبني مهارة وراحة.", "جلسات قصيرة أسهل في الالتزام."],
    mat: "أدوات هوايتك",
  },
  k3: {
    st: [
      {
        h: [
          "اتفقوا على وقت الوجبة وضعوا الجوالات بعيداً.",
          "شاركوا في تجهيز الوجبة أو السفرة.",
          "اسألوا بعض: وش أحلى شي صار اليوم؟",
        ],
        w: ["حديث حقيقي بين أفراد الأسرة.", "ذكريات مشتركة."],
        mat: "وجبة تناسب الجميع",
      },
      {
        h: [
          "اختاروا لعبة يعرفها الجميع أو مسابقة أسئلة بسيطة.",
          "أغلقوا الإشعارات واتفقوا على القواعد.",
          "العبوا بروح مرحة.",
        ],
        w: ["مرح مشترك.", "يقوّي الروابط."],
        mat: "لعبة ورق أو لوحية",
      },
      {
        h: ["اختاروا مكاناً مفتوحاً قريباً.", "امشوا معاً بدون وجهة معقدة.", "توقفوا عند شي يعجبكم وتحدثوا عنه."],
        w: ["حركة خفيفة للجميع.", "وقت جميل مع الأهل."],
        mat: "ماء وملابس مناسبة للجو",
      },
    ],
  },
  k4: {
    h: [
      "اختر موضوعاً تجمع حوله الصور الخمس: ظلال أو ألوان أو أبواب.",
      "التقط صورة واحدة تناسب الموضوع.",
      "احتفظ بها في ألبوم واحد مع باقي الصور.",
    ],
    w: ["ينمّي الملاحظة.", "يحوّل التجوال إلى مهمة ممتعة."],
    mat: "جوالك أو كاميرا",
  },
  k5: {
    st: [
      {
        h: ["اختر شخصاً تشتاق له ولم تكلمه من فترة.", "اكتب له رسالة صادقة قصيرة.", "أرسلها بدون انتظار رد."],
        w: ["تقلل الشعور بالوحدة.", "تجدّد العلاقة."],
        mat: "",
      },
      {
        h: ["اختر شخصاً وكلّمه بالاتصال بدل الرسائل.", "اسأله عن حاله واسمع باهتمام.", "أنهِ المكالمة بكلمة لطيفة."],
        w: ["الصوت أقرب من الكتابة.", "يقوّي العلاقة."],
        mat: "",
      },
      {
        h: ["اتفق مع شخص على لقاء قصير: قهوة أو مشي.", "اترك الجوال بعيداً.", "اسمع أكثر مما تتكلم."],
        w: ["حضور حقيقي مع من تحب.", "يقوّي العلاقة."],
        mat: "",
      },
    ],
  },
  k6: {
    st: [
      {
        h: [
          "اجلس بوضع مريح وأغمض عينيك.",
          "شهيق من الأنف أربع ثوانٍ ثم زفير أطول من الفم.",
          "كرر دقيقتين وركّز على تنفسك.",
        ],
        w: ["يهدّي الأعصاب.", "يخفف التوتر."],
        mat: "مكان هادئ",
      },
      {
        h: ["اختر ركناً هادئاً وأبعد الجوال.", "اجلس بدون مهمة محددة.", "إذا شرد ذهنك، رجّعه إلى تنفسك بلطف."],
        w: ["استراحة حقيقية للذهن.", "تساعد على استعادة التوازن."],
        mat: "مكان هادئ",
      },
      {
        h: ["اختر طريقاً هادئاً قريباً.", "امشِ ببطء بدون سماعات.", "لاحظ الأصوات والهواء من حولك."],
        w: ["حركة لطيفة للجسم.", "تهدّئ الذهن."],
        mat: "حذاء مريح",
      },
      {
        h: ["خذ ورقة أو دفتراً.", "اكتب ثلاثة أشياء مرّت بك اليوم وكنت ممتناً لها.", "اقرأها بهدوء."],
        w: ["يركّز على الإيجابي.", "يختم يومك بهدوء."],
        mat: "ورقة وقلم",
      },
    ],
  },
  k10: {
    st: [
      {
        h: [
          "اكتب ثلاث أفكار لمشروع إبداعي صغير: رسمة أو قصة قصيرة أو تصميم.",
          "اختر الفكرة الأقرب لك.",
          "حدد ما تريد إنجازه في المحطات الأربع.",
        ],
        w: ["وضوح يسهّل البداية.", "يقلل التردد."],
        mat: "ورقة وقلم",
      },
      {
        h: ["ابدأ بأبسط نسخة من فكرتك.", "لا تحذف ولا تعدّل، فقط أنجز.", "احفظ المسودة."],
        w: ["البداية أصعب خطوة وقد أنجزتها.", "تقلل الكمالية."],
        mat: "",
      },
      {
        h: ["ارجع إلى المسودة بعين لطيفة وناقدة.", "أضف أو غيّر ما يحسّنها.", "جرّب فكرة واحدة جريئة."],
        w: ["يتطور المشروع.", "تتدرّب على التحسين."],
        mat: "",
      },
      {
        h: ["أضف اللمسات الأخيرة.", "اختر شخصاً تشاركه المشروع.", "احتفل بإنجازك."],
        w: ["تكتمل التجربة.", "مشاركة تمنحك دعماً."],
        mat: "",
      },
    ],
  },
};
CHX.k7 = CHX.k2;

const adesc = (a) => (ADX[a.id] || {}).d || (DT[a.i] || DT.wellness).d;
const dOf = () => {
  const b = DT[X.i] || DT.wellness;
  if (X.kind == "cs") {
    const [c, i] = X.id.split(":"),
      x = CHX[c] || {},
      sx = (x.st || [])[+i] || {};
    return { d: X.it.desc, s: sx.h || x.h || [], b: sx.w || x.w || [], m: sx.mat !== undefined ? sx.mat : x.mat || "" };
  }
  if (X.kind == "ch" && CHX[X.id]) {
    const x = CHX[X.id];
    return { ...b, s: x.h, b: x.w, m: x.mat };
  }
  const e = X.kind == "act" && ADX[X.id];
  return e ? { ...b, d: e.d || b.d, m: e.mat || b.m, s: e.h || b.s, b: e.w || b.b } : b;
};
CHM.length = 0;
[
  [
    "k1",
    "مغامرة الأيام الخمسة",
    "sparkles",
    0,
    "wellness",
    "اكتشف خمس تجارب جديدة في خمسة أيام، تجربة واحدة كل يوم.",
    [
      ["جرّب مشروباً جديداً", "اصنع مشروباً بنكهة لم تجربها.", 15],
      ["امشِ في شارع جديد", "اختر اتجاهاً لم تمشِ فيه من قبل.", 20],
      ["اصنع شيئاً بيدك", "أي حرفة بسيطة بأدوات متوفرة.", 20],
      ["صوّر شيئاً غير متوقع", "ابحث عن لقطة لا يلاحظها غيرك.", 15],
      ["شارك تجربتك", "احكِ لشخص تحبه أجمل ما اكتشفته.", 10],
    ],
  ],
  [
    "k2",
    "أسبوع الهواية",
    "palette",
    0,
    "art",
    "خصّص سبع جلسات لهواية تختارها، وتابع تقدّمك بمرونة.",
    [1, 2, 3, 4, 5, 6, 7].map((i) => ["جلسة هواية " + i, "اقضِ وقتك مع هوايتك بدون جوال.", 15]),
  ],
  [
    "k3",
    "أسبوع العائلة",
    "users",
    1,
    "family",
    "أنجز ثلاث تجارب مشتركة مع عائلتك خلال الأسبوع.",
    [
      ["وجبة بدون جوالات", "اجلسوا معاً وتحدثوا بدون شاشات.", 30],
      ["لعبة أو مسابقة معاً", "اختاروا لعبة يحبها الجميع.", 25],
      ["نزهة قصيرة معاً", "امشوا أو اجلسوا في مكان مفتوح.", 30],
    ],
  ],
  [
    "k4",
    "مهمة الصور الخمس",
    "camera",
    0,
    "photography",
    "اجمع خمس صور حول موضوع واحد تختاره، مثل الظلال أو الألوان.",
    [1, 2, 3, 4, 5].map((i) => ["الصورة " + i, "التقط صورة تناسب موضوعك.", 10]),
  ],
  [
    "k5",
    "أسبوع التواصل",
    "chat",
    0,
    "social",
    "تواصل مع ثلاثة أشخاص تقدّرهم بطرق مختلفة.",
    [
      ["رسالة لشخص اشتقت له", "اكتب رسالة صادقة وقصيرة.", 10],
      ["مكالمة قصيرة", "اتصل واسأل عن حاله.", 10],
      ["لقاء قصير", "قهوة أو مشوار قصير معاً.", 30],
    ],
  ],
  [
    "k6",
    "رحلة الهدوء",
    "leaf",
    0,
    "wellness",
    "أربع جلسات هادئة بأساليب مختلفة تعيد لك التوازن.",
    [
      ["تنفّس عميق", "خمس دقائق من التنفس البطيء.", 5],
      ["جلسة هدوء", "اجلس بدون جوال وراقب أفكارك.", 15],
      ["مشي هادئ", "امشِ ببطء وانتبه لخطواتك.", 20],
      ["تأمّل اليوم", "دوّن ثلاثة أشياء ممتن لها.", 10],
    ],
  ],
].forEach((r) => {
  CHM.push({ id: r[0], t: r[1], e: ic(r[2]), f: r[3], g: r[5], st: r[6].map((x) => ({ t: x[0], d: x[1], m: x[2] })) });
  CI[r[0]] = r[4];
  NEED[r[0]] = r[6].reduce((a, x) => a + x[2], 0);
});
S.cs = S.cs || {};
CHM.forEach((c) => {
  if (S.chDone.includes(c.id) && !((S.cs[c.id] || []).length >= c.st.length)) S.cs[c.id] = c.st.map((_, i) => i);
});
PLACES.length = 0;
[
  ["pl1", "ورشة فخار وسيراميك", "تجربة فنية", "ابتكر قطعة بيدك في ورشة متخصصة.", "ورشة فخار", [27, 30]],
  ["pl2", "مسار مشي", "حركة وطبيعة", "مسارات مفتوحة للمشي والاستكشاف.", "مسار مشي", [1, 34, 38]],
  ["pl3", "مكان تصوير", "إبداع", "زوايا وأماكن تستحق الصور.", "مكان تصوير", [4, 24, 35]],
  ["pl4", "مقهى ألعاب لوحية", "اجتماعي", "مكان للعب مع الأصدقاء والعائلة.", "مقهى ألعاب لوحية", [29]],
  ["pl5", "ورشة حرف يدوية", "تجربة فنية", "جلسات لتعلّم حرفة جديدة.", "ورشة حرف يدوية", [27, 37]],
  ["pl6", "فعاليات وتجارب قريبة", "فعاليات", "عروض وفعاليات مؤقتة في مدينتك.", "فعاليات", []],
  ["pl7", "حديقة عامة", "طبيعة", "حدائق ومساحات عامة مفتوحة.", "حديقة", [12, 33]],
  ["pl8", "مكتبة عامة", "هدوء وتعلّم", "مكان هادئ للقراءة والتركيز.", "مكتبة", [3, 22]],
  ["pl9", "معرض فني", "ثقافة", "أعمال فنية تلهمك.", "معرض فني", [8]],
].forEach((r) => PLACES.push({ id: r[0], n: r[1], c: r[2], d: r[3], q: r[4], rel: r[5], f: 1, o: 1 }));
[
  ["pl10", "ملعب بادل", "رياضة", "ملاعب مخصصة للعب البادل.", "ملعب بادل", 1],
  ["pl11", "مسبح", "رياضة", "مسابح عامة أو داخل مراكز رياضية.", "مسبح", 0],
  ["pl12", "مسار دراجات", "رياضة", "مسارات مخصصة لركوب الدراجة.", "مسار دراجات", 1],
  ["pl13", "مقهى", "اجتماعي", "مقاهٍ للجلوس مع صديق أو بمفردك.", "مقهى", 0],
  ["pl14", "محل كتب", "هدوء وتعلّم", "محلات تبيع الكتب.", "مكتبة بيع كتب", 0],
  ["pl15", "استوديو فن ورسم", "تجربة فنية", "مراكز واستوديوهات للفنون والرسم.", "استوديو رسم", 0],
  ["pl16", "واجهة بحرية وشاطئ", "طبيعة", "أماكن على البحر للنزهة.", "واجهة بحرية", 1],
].forEach((r) => PLACES.push({ id: r[0], n: r[1], c: r[2], d: r[3], q: r[4], rel: [], f: 1, o: r[5] }));
/* ===== places: real Google Maps search, nothing invented ===== */
const mapsUrl = (p) =>
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent(p.q + (S.ploc && S.ploc.t == "other" && S.ploc.txt ? " " + S.ploc.txt : ""));
const mapsBtn = (p, cls) =>
  `<a class="btn ${cls || "sm"}" href="${mapsUrl(p)}" target="_blank" rel="noopener">${ic("pin")}ابحث في الخرائط</a>`;
function plCard(p, why) {
  return `<div class="card fade cp"><div class="ct"><div><p class="cm" style="margin:0 0 4px">${p.c}</p><h3>${p.n}</h3></div>${fav("p" + p.n)}</div><p class="cd">${p.d}</p>${
    (p.rel || []).length
      ? `<p class="cm">يناسب: ${(p.rel || [])
          .slice(0, 3)
          .map((i) => (ACTS.find((a) => a.id == i) || {}).t)
          .filter(Boolean)
          .join("، ")}</p>`
      : ""
  }<button class="btn sec sm cb" onclick="openP('${p.n}')">عرض المكان والأماكن القريبة</button></div>`;
}
function placesTab() {
  const lo = S.ploc || { t: "near", txt: "" };
  return `<h2>اكتشف مكانًا تعيش فيه التجربة</h2><div class="chs" style="margin:0 0 12px">${["بادل", "مسبح", "مسار مشي", "تصوير", "ألعاب لوحية"].map((t) => `<button class="chip" onclick="runSearch('${t}')">${t}</button>`).join("")}</div><div class="card"><p style="margin:0 0 16px;color:var(--tx)">هذه أنواع أماكن عامة. افتح أي نوع لتبحث عن أماكن حقيقية قريبة منك.</p><span class="lb" style="margin-top:0">أين تبحث؟</span><div>${[
    ["near", "قريب مني"],
    ["other", "في مكان آخر"],
  ]
    .map(
      ([k, l]) =>
        `<span class="chip ${lo.t == k ? "on" : ""}" onclick="S.ploc={t:'${k}',txt:S.ploc&&S.ploc.txt||''};save();rr()">${l}</span>`,
    )
    .join(
      "",
    )}</div>${lo.t == "other" ? `<input aria-label="المدينة أو الحي" maxlength="60" placeholder="اكتب المدينة أو الحي" value="${esc(lo.txt || "")}" oninput="S.ploc.txt=this.value;save()" style="margin-top:8px">` : '<p style="margin:8px 0 0;font-size:calc(14px*var(--ts,1))">لا نطلب موقعك إلا عندما تضغط «استخدم موقعي» بعد اختيار نوع المكان، ولا نحفظه ولا نشاركه.</p>'}</div>${PLACES.map((p) => plCard(p)).join("")}`;
}
function plview() {
  const p = PLACES.find((x) => x.n == PL);
  if (!p) return "";
  const rel = (p.rel || []).map((i) => ACTS.find((a) => a.id == i)).filter(Boolean);
  return `<div class="scr fade xsc"><div class="row sp"><button class="chip" style="flex:none;margin:0" onclick="exitP()">→ رجوع</button>${fav("p" + p.n)}</div><span class="tag" style="margin-top:16px">${p.c}</span><h1 style="margin-top:8px">${p.n}</h1><p>${p.d}</p>
${rel.length ? `<h2>أنشطة تناسب هذا المكان</h2>${rel.map((a) => `<div class="card row sp" onclick="startAP(${a.id},'${p.id}')"><div style="flex:1"><h3>${a.t}</h3><p style="margin:4px 0 0">${a.m} دقيقة</p></div><span class="chev">${ic("chev")}</span></div>`).join("")}` : ""}
${
  (p.rel || []).length
    ? `<p style="margin-top:16px">تناسبه أنشطة مثل: ${(p.rel || [])
        .map((i) => (ACTS.find((a) => a.id == i) || {}).t)
        .filter(Boolean)
        .join("، ")}.</p>`
    : ""
}<h2>أين تبحث؟</h2><div>${[
    ["near", "قريب مني"],
    ["other", "في منطقة أخرى"],
  ]
    .map(
      ([k, l]) =>
        `<span class="chip ${((S.ploc || {}).t || "near") == k ? "on" : ""}" onclick="S.ploc={t:'${k}',txt:S.ploc&&S.ploc.txt||''};save();rr()">${l}</span>`,
    )
    .join(
      "",
    )}</div>${(S.ploc || {}).t == "other" ? `<input aria-label="المدينة أو الحي" maxlength="60" placeholder="اكتب المدينة أو الحي" value="${esc((S.ploc || {}).txt || "")}" oninput="S.ploc.txt=this.value;save()" style="margin-top:8px">` : ""}${liveBlock("p", p.t ? p : Object.assign({}, p))}
<div class="card" style="margin-top:16px"><p style="margin:0">مدة النشاط هي وقت التجربة نفسها، ووقت الوصول وساعات العمل منفصلان عنها. لا نملك بيانات توجيه، فنعرض المسافة المباشرة فقط، وساعات العمل فقط إن وُجدت في المصدر.</p></div><div class="xf">${mapsBtn(p, "")}</div></div>`;
}
/* ===== challenges: goals + steps + progress ===== */
let CVID = null,
  CVB = "ch";
function openCV(id, from) {
  CVID = id;
  CVB = from || "ch";
  go("cv");
}
/* ===== CHALLENGE ENGINE: goals, join/pause/leave, rule-based progress (activities count only when they satisfy the rules) ===== */
const HOB = ["art", "crafts", "photography", "reading", "games", "learning", "culture"];
(() => {
  const X_ = {
    k1: {
      fmt: "short",
      days: 5,
      kind: "steps",
      obj: "جرّب خمس تجارب جديدة في خمسة أيام، تجربة واحدة كل يوم.",
      req: "أكمل كل خطوة بمدتها كاملة. الترتيب مرن.",
    },
    k2: {
      fmt: "short",
      days: 7,
      kind: "steps",
      gen: 1,
      rule: { ints: HOB, min: 10, perDay: 1 },
      obj: "خصّص سبع جلسات لهواية تختارها خلال أسبوع.",
      req: "تُحتسب أي جلسة مكتملة من أنشطة الهوايات (فن، حرف، تصوير، قراءة، ألعاب…) مدتها 10 دقائق فأكثر، وجلسة واحدة في اليوم.",
    },
    k3: {
      fmt: "short",
      days: 7,
      kind: "steps",
      obj: "أنجز ثلاث تجارب مشتركة مع عائلتك خلال أسبوع.",
      req: "أكمل كل خطوة بمدتها كاملة، ويفضّل أن تكون مع عائلتك.",
    },
    k4: {
      fmt: "short",
      days: 5,
      kind: "steps",
      gen: 1,
      rule: { ints: ["photography"], min: 5 },
      obj: "اجمع خمس صور حول موضوع واحد تختاره.",
      req: "تُحتسب أي جلسة تصوير مكتملة مدتها 5 دقائق فأكثر، أو خطوات التحدي نفسها.",
    },
    k5: {
      fmt: "short",
      days: 7,
      kind: "steps",
      obj: "تواصل مع ثلاثة أشخاص تقدّرهم بطرق مختلفة.",
      req: "أكمل كل خطوة بمدتها كاملة.",
    },
    k6: {
      fmt: "short",
      days: 7,
      kind: "steps",
      obj: "أربع جلسات هادئة بأساليب مختلفة تعيد لك التوازن.",
      req: "أكمل كل خطوة بمدتها كاملة.",
    },
  };
  CHM.forEach((c) => Object.assign(c, X_[c.id] || {}));
  const N = (id, t, g, e, f, x) => CHM.push({ id, t, g, e: ic(e), f, st: [], ...x });
  N("k7", "عادة هواية خلال 14 يومًا", "ابنِ عادة هواية ثابتة بعشر جلسات خلال أسبوعين.", "palette", 0, {
    fmt: "long",
    days: 14,
    kind: "count",
    target: 10,
    rule: { ints: HOB, min: 15, perDay: 1 },
    obj: "أنجز 10 جلسات هواية خلال 14 يومًا.",
    req: "تُحتسب أي جلسة مكتملة من أنشطة الهوايات مدتها 15 دقيقة فأكثر، وجلسة واحدة في اليوم.",
  });
  N("k8", "30 يومًا من التوازن", "أنشطة حقيقية بعيدًا عن الشاشة على مدى شهر، بوتيرتك أنت.", "sparkles", 0, {
    fmt: "long",
    days: 30,
    kind: "count",
    target: 20,
    rule: { ints: null, min: 10, perDay: 1 },
    obj: "أنجز 20 نشاطًا حقيقيًا خلال 30 يومًا.",
    req: "يُحتسب أي نشاط مكتمل مدته 10 دقائق فأكثر، ونشاط واحد في اليوم. مهمتك الأسبوعية المقترحة: 4 إلى 5 أنشطة.",
  });
  N("k9", "هدف أسبوعي لمدة 3 أسابيع", "ثلاثة أنشطة كل أسبوع لمدة ثلاثة أسابيع.", "target", 0, {
    fmt: "long",
    days: 21,
    kind: "count",
    target: 9,
    weekly: 3,
    rule: { ints: null, min: 10, perDay: 1 },
    obj: "أنجز 3 أنشطة في كل أسبوع خلال 3 أسابيع (المجموع 9).",
    req: "يُحتسب أي نشاط مكتمل مدته 10 دقائق فأكثر، ونشاط واحد في اليوم. أسبوع فائت لا يلغي تقدمك.",
  });
  N("k10", "مشروع إبداعي بمحطات", "أنجز مشروعًا إبداعيًا صغيرًا على أربع محطات خلال ثلاثة أسابيع.", "palette", 0, {
    fmt: "long",
    days: 21,
    kind: "steps",
    obj: "من الفكرة إلى النتيجة في أربع محطات.",
    req: "أكمل كل محطة بمدتها كاملة. الترتيب مرن، والمشروع من اختيارك.",
    st: [
      { t: "اختر فكرتك", d: "قرّر مشروعًا صغيرًا: لوحة، قطعة حرفية، سلسلة صور…", m: 15 },
      { t: "أول مسودة", d: "ابدأ أول نسخة بدون توقعات عالية.", m: 30 },
      { t: "طوّره", d: "حسّن ما أنجزته وأضف لمستك.", m: 30 },
      { t: "أنهِه وشاركه", d: "أنهِ المشروع وشاركه مع شخص تثق به أو احتفظ به لنفسك.", m: 20 },
    ],
  });
  N("k11", "تحدي العائلة 14 يومًا", "ست تجارب مشتركة مع العائلة أو الأصدقاء خلال أسبوعين.", "users", 1, {
    fmt: "long",
    days: 14,
    kind: "count",
    target: 6,
    group: 1,
    rule: { ints: null, min: 20, perDay: 1, part: "group" },
    obj: "أنجز 6 أنشطة مشتركة خلال 14 يومًا.",
    req: 'يُحتسب النشاط المكتمل الذي اخترت له "مع الآخرين" ومدته 20 دقيقة فأكثر. التقدم يُسجَّل على جهازك، ولا يوجد تتبّع مشترك بين الأعضاء لأن ذلك يحتاج خادمًا.',
  });
  CI.k7 = "art";
  CI.k8 = "wellness";
  CI.k9 = "wellness";
  CI.k10 = "art";
  CI.k11 = "family";
  CHM.forEach((c) => {
    if (!c.fmt) c.fmt = "short";
    if (!c.kind) c.kind = "steps";
    NEED[c.id] = c.kind == "count" ? c.target * (c.rule ? c.rule.min : 10) : c.st.reduce((a, x) => a + x.m, 0);
  });
})();
const chTotal = (c) => (c.kind == "count" ? c.target : c.st.length);
const cjGet = (c) => {
  S.cj = S.cj || {};
  let j = S.cj[c.id];
  if (!j) {
    const n = (S.cs[c.id] || []).length;
    if (n || S.chDone.includes(c.id)) {
      j = S.cj[c.id] = {
        st: n >= chTotal(c) && chTotal(c) > 0 ? "done" : "active",
        at: Date.now(),
        log: [],
        pm: 0,
        mins: 0,
      };
    }
  }
  return j || null;
};
const chN = (c) => (c.kind == "count" ? ((cjGet(c) || {}).log || []).length : (S.cs[c.id] || []).length);
const chEnd = (c) => {
  const j = cjGet(c);
  return j ? j.at + c.days * 864e5 + (j.pm || 0) : 0;
};
const chLeft = (c) => Math.max(0, Math.ceil((chEnd(c) - Date.now()) / 864e5));
const chMs = (c) => {
  const t = chTotal(c);
  if (t < 4) return [];
  const L = [
      [0.25, "بداية قوية"],
      [0.5, "وصلت للنصف"],
      [0.75, "اقتربت جدًا"],
    ],
    o = [];
  L.forEach(([f, l]) => {
    const at = Math.round(t * f);
    if (at > 0 && at < t && !o.some((x) => x.at == at)) o.push({ at, t: l });
  });
  o.push({ at: t, t: "إنجاز التحدي" });
  return o;
};
function chEnsureActive(c) {
  S.cj = S.cj || {};
  let j = cjGet(c);
  if (!j) j = S.cj[c.id] = { st: "active", at: Date.now(), log: [], pm: 0, mins: 0 };
  else if (j.st == "paused" || j.st == "left") {
    j.pm = (j.pm || 0) + (Date.now() - (j.pausedAt || j.leftAt || Date.now()));
    j.st = "active";
  }
  return j;
}
function chAfter(c) {
  const j = cjGet(c),
    n = chN(c),
    t = chTotal(c);
  if (n >= t && j.st != "done") {
    j.st = "done";
    j.doneAt = Date.now();
    if (!S.chDone.includes(c.id)) {
      S.chDone.push(c.id);
      DB.completeChallenge(c.id);
      finish(c.t, "challenge");
    }
    return "أنجزت التحدي «" + c.t + "». شغل جميل!";
  }
  const hit = chMs(c).find((m) => m.at == n && m.at < t);
  return hit ? hit.t + " في «" + c.t + "» (" + n + " من " + t + ")" : "تقدّمك في «" + c.t + "»: " + n + " من " + t;
}
function chContrib(i, m, part, ref) {
  const out = [],
    day = new Date().toDateString();
  CHM.forEach((c) => {
    const r = c.rule,
      j = S.cj && S.cj[c.id];
    if (!r || !j || j.st != "active") return;
    if (r.ints && !r.ints.includes(i)) return;
    if (m < (r.min || 1)) return;
    if (r.part && part != r.part) return;
    if (r.perDay && (j.log || []).some((l) => new Date(l.t).toDateString() == day)) return;
    if (c.kind == "count") {
      j.log.push({ t: Date.now(), ref, m });
      DB.logChallenge(c.id, { source: ref, m });
    } else if (c.gen) {
      const a = (S.cs[c.id] = S.cs[c.id] || []),
        nx = c.st.findIndex((_, k) => !a.includes(k));
      if (nx < 0) return;
      a.push(nx);
      j.log.push({ t: Date.now(), ref, m, step: nx });
      DB.logChallenge(c.id, { source: ref, step: nx, m });
    } else return;
    j.mins = (j.mins || 0) + m;
    out.push(chAfter(c));
  });
  return out;
}
function csDone() {
  const [cid, ix] = X.id.split(":"),
    c = CHM.find((x) => x.id == cid);
  S.cs = S.cs || {};
  if (X.full) {
    const j = chEnsureActive(c),
      a = (S.cs[cid] = S.cs[cid] || []),
      m = Math.max(1, Math.round(X.el / 60));
    DB.syncChallenge(cid, j);
    if (!a.includes(+ix)) {
      a.push(+ix);
      j.log.push({ t: Date.now(), ref: "s" + ix, m });
      j.mins = (j.mins || 0) + m;
      DB.logChallenge(cid, { source: "s" + ix, step: +ix, m });
    }
    S.hist.unshift({ t: X.it.t, at: Date.now(), type: "session" });
    S.tmp.cnote = chAfter(c);
  } else {
    S.hist.unshift({ t: X.it.t, at: Date.now(), type: "activity", part: true });
    DB.logChallenge(cid, { source: "s" + ix, m: Math.max(1, Math.round(X.el / 60)) }); // a step started but not finished
  }
}
function chJoin(id) {
  const c = CHM.find((x) => x.id == id);
  if (!c) return;
  const had = cjGet(c);
  DB.syncChallenge(c.id, chEnsureActive(c));
  save();
  rr();
  toast(had && had.st != "active" ? "رجعت للتحدي، تقدّمك محفوظ" : "انضممت للتحدي. ابدأ بخطوة صغيرة");
}
function chPause(id) {
  const c = CHM.find((x) => x.id == id),
    j = c && cjGet(c);
  if (!j || j.st != "active") return;
  j.st = "paused";
  j.pausedAt = Date.now();
  DB.syncChallenge(id, j);
  save();
  rr();
  toast("أوقفنا التحدي مؤقتًا، ارجع وقتما تحب");
}
function chAskLeave(id) {
  const c = CHM.find((x) => x.id == id);
  if (!c) return;
  M(
    `<h2 style="margin-top:0">ترك التحدي؟</h2><p>تقدّمك يبقى محفوظًا، وتقدر ترجع له وقتما تحب.</p><div class="row" style="margin-top:16px"><button class="btn sec" onclick="M()">البقاء</button><button class="btn dng" onclick="chLeave('${id}')">ترك التحدي</button></div>`,
  );
}
function chLeave(id) {
  const c = CHM.find((x) => x.id == id),
    j = c && cjGet(c);
  M();
  if (!j || j.st == "done") return;
  j.st = "left";
  j.leftAt = Date.now();
  DB.syncChallenge(id, j);
  save();
  rr();
  toast("تركت التحدي. تقدّمك محفوظ");
}
const chRing = (p, sz) => {
  const r = 22,
    C = 2 * Math.PI * r;
  return `<div class="ring" style="width:${sz}px;height:${sz}px" role="img" aria-label="التقدم ${p}%"><svg viewBox="0 0 56 56" aria-hidden="true"><circle cx="28" cy="28" r="${r}" fill="none" style="stroke:var(--tint)" stroke-width="6"/><circle cx="28" cy="28" r="${r}" fill="none" style="stroke:var(--p)" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - p / 100)}" transform="rotate(-90 28 28)"/></svg><b>${p}%</b></div>`;
};
const chFmt = (c) => (c.fmt == "long" ? "تحدٍّ طويل المدى" : "تحدٍّ قصير");
const chStTxt = (j) => (!j ? "" : { active: "نشط", paused: "متوقف مؤقتًا", left: "تركته", done: "مكتمل" }[j.st]);
function chSupport(c) {
  const j = cjGet(c),
    n = chN(c),
    t = chTotal(c);
  if (!j) return "تقدر تنضم بأي وقت، وتمشي بوتيرتك.";
  if (j.st == "done") return "أنجزتها. أنت تستحق هذا الفخر.";
  if (j.st == "paused") return "التحدي متوقف، وتقدمك بانتظارك.";
  if (j.st == "left") return "تقدّمك محفوظ، وتقدر ترجع وقتما تحب.";
  if (Date.now() > chEnd(c)) return "تجاوزنا المدة المقترحة، وما فيه مشكلة. كمّل بوتيرتك.";
  const last = (j.log || []).slice(-1)[0];
  if (n == 0) return "ابدأ بخطوة صغيرة، تكفي اليوم.";
  if (last && Date.now() - last.t > 3 * 864e5) return "ما فيه مشكلة لو تأخرت، تقدّمك محفوظ وتقدر تكمل متى حبيت.";
  return "ماشي بشكل حلو. باقي " + (t - n) + " فقط.";
}
function chCard(c, why) {
  const j = cjGet(c),
    n = chN(c),
    t = chTotal(c),
    pc = Math.round((n / t) * 100),
    st = j ? j.st : null;
  const cta =
      st == "done"
        ? "عرض الملخص"
        : st == "active"
          ? "تابع التحدي"
          : st == "paused" || st == "left"
            ? "استأنف"
            : "عرض التحدي",
    unit = c.kind == "count" ? "نشاط" : "خطوات";
  return `<div class="card fade cc"><div class="ct"><h3>${c.t}</h3>${fav("c" + c.id)}</div><p class="cd">${c.obj || c.g}</p><p class="cm">المدة: ${c.days} ${c.days == 1 ? "يوم" : "أيام"}${st && st != "done" ? " · " + chStTxt(j) : ""}</p>${c.req ? `<p class="cm" style="margin-top:2px">المطلوب: ${c.req}</p>` : ""}
${st || n ? `<div class="bar" style="margin-top:12px" role="img" aria-label="${n} من ${t}"><i style="width:${pc}%"></i></div><p class="cm" style="margin-top:6px">${st == "done" ? "اكتمل التحدي" : n + " من " + t + " " + unit}</p>` : ""}
<div class="row cbr"><button class="btn ${st ? "" : "sec"} sm cb" onclick="openCV('${c.id}')">${st ? cta : "عرض التفاصيل"}</button>${st ? "" : `<button class="btn sm cb" onclick="chJoin('${c.id}')">انضم للتحدي</button>`}</div></div>`;
}
function chTab() {
  const mine = CHM.filter((c) => {
      const j = cjGet(c);
      return j && j.st != "done";
    }),
    dn =
      CHM.filter((c) => {
        const j = cjGet(c);
        return j && j.st == "done";
      }).length + CHAL.filter((c) => S.chDone.includes(c.id)).length;
  return `${hero(dn + "/" + (CHM.length + CHAL.length), "تحديات مكتملة", "أهداف واضحة وتقدّم تتابعه بوتيرتك")}
${mine.length ? `<h2>تحدياتي</h2>${mine.map((c) => chCard(c)).join("")}` : ""}
<h2>تحديات قصيرة</h2><p>أيام قليلة وهدف واضح.</p>${CHM.filter((c) => c.fmt == "short" && !mine.includes(c))
    .map((c) => chCard(c))
    .join("")}
<h2 style="margin-top:32px">تحديات طويلة المدى</h2><p>عادات تبنيها على أسابيع، وتقدّمك محفوظ حتى لو غبت.</p>${CHM.filter(
    (c) => c.fmt == "long" && !mine.includes(c),
  )
    .map((c) => chCard(c))
    .join("")}
<h2 style="margin-top:32px">تحديات سريعة بالدقائق</h2><p>تحديات قصيرة تُحسب بالدقائق، وتقدر تقسّمها على عدة جلسات.</p>${CHAL.map((c) => qcCard(c)).join("")}`;
}
function cvview() {
  const c = CHM.find((x) => x.id == CVID);
  if (!c) return "";
  const j = cjGet(c),
    n = chN(c),
    t = chTotal(c),
    pc = Math.round((n / t) * 100),
    st = j ? j.st : null,
    dn = S.cs[c.id] || [],
    nx = c.kind == "steps" ? c.st.findIndex((_, i) => !dn.includes(i)) : -1,
    ms = chMs(c),
    canGo = st == "active",
    lg = (j && j.log) || [];
  const wk =
    c.weekly && j
      ? [...Array(Math.ceil(c.days / 7))].map(
          (_, w) => lg.filter((l) => Math.floor((l.t - j.at) / (7 * 864e5)) == w).length,
        )
      : null;
  const sug =
    c.kind == "count"
      ? ACTS.filter((a) => (!c.rule.ints || c.rule.ints.includes(a.i)) && a.m >= (c.rule.min || 0)).slice(0, 3)
      : [];
  return `<div class="scr fade xsc"><div class="row sp"><button class="chip" style="flex:none;margin:0" onclick="${CVB == "fav" ? "go('fav')" : "goAct('ch')"}">→ رجوع</button>${fav("c" + c.id)}</div>
<span class="tag" style="margin-top:16px">${chFmt(c)} · ${c.days} يوم</span><h1 style="margin-top:8px">${c.t}</h1>
<div class="card cc"><div class="row" style="gap:16px;align-items:center">${chRing(pc, 84)}<div><h3>${n} من ${t} ${c.kind == "count" ? "نشاط" : "خطوات"}</h3><p style="margin:4px 0 0">${st ? chStTxt(j) : "لم تنضم بعد"}${st == "active" ? " · باقي " + chLeft(c) + " يوم تقريبًا" : ""}</p></div></div><p role="status" style="margin:16px 0 0;color:var(--tx)">${chSupport(c)}</p></div>
<h2>الهدف</h2><div class="card"><p style="margin:0;color:var(--tx)">${c.obj || c.g}</p></div>
<h2>ما الذي يُحتسب؟</h2><div class="card"><p style="margin:0;color:var(--tx)">${c.req}</p><p style="margin:8px 0 0;font-size:calc(14px*var(--ts,1))">فتح التحدي أو الاطلاع عليه لا يُحتسب. يُحتسب فقط ما تنجزه فعليًا. تغيّبك أيامًا لا يصفّر تقدّمك.</p></div>
${ms.length ? `<h2>المحطات</h2><div class="card">${ms.map((m) => `<div class="row" style="gap:12px;padding:6px 0"><span class="ib" style="flex:none;width:32px;height:32px">${n >= m.at ? ic("check") : `<b>${m.at}</b>`}</span><p style="margin:0;color:var(--tx)">${m.t} · ${m.at} من ${t}</p></div>`).join("")}</div>` : ""}
${wk ? `<h2>الأسابيع</h2><div class="card">${wk.map((x, w) => `<div class="row sp" style="padding:4px 0"><p style="margin:0;color:var(--tx)">الأسبوع ${w + 1}</p><span class="tag" style="flex:none">${x} من ${c.weekly}</span></div>`).join("")}</div>` : ""}
${
  c.kind == "steps"
    ? `<h2>${c.fmt == "long" ? "المحطات والمهام" : "الخطوات"}</h2>${c.st
        .map((s, i) => {
          const d = dn.includes(i);
          return `<div class="card"><div class="row" style="gap:16px;align-items:flex-start"><span class="ib" style="flex:none;width:40px;height:40px">${d ? ic("check") : `<b>${i + 1}</b>`}</span><div style="flex:1"><h3>${s.t}</h3><p style="margin:4px 0 0">${s.d}</p><p style="margin:4px 0 0;font-size:calc(14px*var(--ts,1))">${s.m} دقيقة</p>${d ? '<span class="tag" style="margin-top:8px">مكتملة</span>' : `<button class="btn sec sm" style="margin-top:12px" ${st == "paused" || st == "left" ? "disabled" : ""} onclick="openD('cs','${c.id}:${i}')">ابدأ الخطوة</button>`}</div></div></div>`;
        })
        .join("")}`
    : `<h2>مهمتك</h2><div class="card"><p style="margin:0;color:var(--tx)">أنجز نشاطًا يحقق الشرط أعلاه${c.rule && c.rule.part ? " مع الآخرين" : ""}، وسيُسجَّل تلقائيًا في التحدي عند إكماله.</p></div>${sug.length ? `<h2>أنشطة تُحتسب</h2>${sug.map((a) => `<div class="card row sp" onclick="startA(${a.id},0)"><div style="flex:1"><h3>${a.t}</h3><p style="margin:4px 0 0">${a.m} دقيقة</p></div><span class="chev">${ic("chev")}</span></div>`).join("")}` : ""}`
}
${
  lg.length
    ? `<h2>سجل الإنجاز</h2><div class="card">${lg
        .slice(-5)
        .reverse()
        .map((l) => `<p style="margin:0;padding:4px 0;color:var(--tx)">${ic("check")}${fDT(l.t)} · ${l.m} دقيقة</p>`)
        .join("")}</div>`
    : ""
}
${st == "done" ? `<h2>ملخص الإنجاز</h2><div class="card" role="status"><h3>أنجزت «${c.t}»</h3><p style="margin:8px 0 0;color:var(--tx)">استغرقت ${Math.max(1, Math.ceil((j.doneAt - j.at) / 864e5))} يوم، وأنجزت ${n} ${c.kind == "count" ? "نشاط" : "خطوات"}، بمجموع ${j.mins || 0} دقيقة تقريبًا.</p><p style="margin:8px 0 0;color:var(--tx)">اخترت وقتًا حقيقيًا لنفسك، وهذا هو الإنجاز.</p></div>` : ""}
<div class="xf">${st == null ? `<button class="btn" onclick="chJoin('${c.id}')">انضم للتحدي</button>` : st == "active" ? (nx >= 0 ? `<button class="btn" onclick="openD('cs','${c.id}:${nx}')">ابدأ الخطوة التالية</button><button class="btn sec" style="margin-top:8px" onclick="openSC('cs','${c.id}:${nx}')">جدولة الخطوة التالية</button>` : c.kind == "count" ? `<button class="btn" onclick="goAct('disc')">اختر نشاطًا الآن</button>` : "") : st == "done" ? `<button class="btn sec" onclick="goAct('ch')">استعرض تحديات أخرى</button>` : `<button class="btn" onclick="chJoin('${c.id}')">${st == "paused" ? "استأنف التحدي" : "عد للتحدي"}</button>`}
${st == "active" ? `<div class="row" style="margin-top:8px"><button class="btn gh" onclick="chPause('${c.id}')">إيقاف مؤقت</button><button class="btn gh" onclick="chAskLeave('${c.id}')">ترك التحدي</button></div>` : st == "paused" ? `<button class="btn gh" style="margin-top:8px" onclick="chAskLeave('${c.id}')">ترك التحدي</button>` : ""}</div></div>`;
}

/* ===== LIVE PLACES (OpenStreetMap via Nominatim). Real, community-maintained data; hours/prices only if tagged; no routing, so no travel time ===== */
/* Place-type facility registry. Each filter = AND of tag conditions [key, values|true, mode]. The SAME data picks the Nominatim search categories and re-verifies every returned element (osmMatch), so a place is only shown if its own tags support the type. cf:'tag' = tag directly names the facility; cf:'cat' = category only, shown as unconfirmed. */
const PF = {
  pl1: [
    { c: [["craft", ["pottery", "ceramics"]]], fac: "ورشة فخار أو سيراميك" },
    { c: [["shop", ["ceramics"]]], fac: "متجر سيراميك", cf: "cat" },
  ],
  pl2: [
    { c: [["route", ["hiking", "foot", "walking"]]], fac: "مسار مشي" },
    {
      c: [
        ["leisure", ["track"]],
        ["sport", ["running", "walking"]],
      ],
      fac: "مضمار جري ومشي",
    },
    { c: [["highway", ["pedestrian"]]], fac: "منطقة مشاة", cf: "cat" },
    { c: [["leisure", ["nature_reserve"]]], fac: "محمية طبيعية", cf: "cat" },
  ],
  pl3: [
    { c: [["tourism", ["viewpoint"]]], fac: "موقع إطلالة" },
    { c: [["tourism", ["attraction"]]], fac: "معلم سياحي", cf: "cat" },
  ],
  pl4: [
    { c: [["shop", ["games"]]], fac: "متجر ألعاب" },
    {
      c: [
        ["amenity", ["cafe"]],
        ["name", "board|لوح|ألعاب|games", "rx"],
      ],
      fac: "مقهى يدل اسمه على ألعاب",
      cf: "cat",
    },
  ],
  pl5: [
    {
      c: [
        [
          "craft",
          [
            "handicraft",
            "pottery",
            "ceramics",
            "sewing",
            "weaver",
            "knitter",
            "embroiderer",
            "glassblower",
            "paper",
            "candlemaker",
            "bookbinder",
            "basket_maker",
            "leather",
          ],
        ],
      ],
      fac: "ورشة حرفية",
    },
    { c: [["amenity", ["makerspace"]]], fac: "مساحة صناعة", cf: "cat" },
  ],
  pl6: [{ c: [["amenity", ["arts_centre", "community_centre", "theatre"]]], fac: "مركز ثقافي أو مجتمعي", cf: "cat" }],
  pl7: [
    {
      c: [
        ["leisure", ["park", "garden"]],
        ["access", ["private", "no", "customers"], "not"],
      ],
      fac: "حديقة عامة",
    },
  ],
  pl8: [{ c: [["amenity", ["library"]]], fac: "مكتبة عامة" }],
  pl9: [{ c: [["tourism", ["gallery", "museum"]]], fac: "معرض أو متحف" }],
  pl10: [{ c: [["sport", ["padel"]]], fac: "ملاعب بادل" }],
  pl11: [
    {
      c: [
        ["leisure", ["swimming_pool"]],
        ["access", ["private", "no"], "not"],
      ],
      fac: "مسبح",
    },
    {
      c: [
        ["leisure", ["sports_centre"]],
        ["sport", ["swimming"]],
      ],
      fac: "مركز رياضي فيه سباحة",
    },
  ],
  pl12: [
    { c: [["route", ["bicycle", "mtb"]]], fac: "مسار دراجات" },
    { c: [["highway", ["cycleway"]]], fac: "مسار دراجات" },
    {
      c: [
        ["leisure", ["track"]],
        ["sport", ["cycling"]],
      ],
      fac: "مضمار دراجات",
    },
  ],
  pl13: [{ c: [["amenity", ["cafe"]]], fac: "مقهى" }],
  pl14: [{ c: [["shop", ["books"]]], fac: "محل كتب" }],
  pl15: [
    { c: [["amenity", ["arts_centre"]]], fac: "مركز فنون", cf: "cat" },
    { c: [["shop", ["art"]]], fac: "محل فنون", cf: "cat" },
  ],
  pl16: [
    { c: [["natural", ["beach"]]], fac: "شاطئ" },
    { c: [["man_made", ["pier"]]], fac: "رصيف بحري" },
    { c: [["leisure", ["beach_resort", "marina"]]], fac: "واجهة بحرية", cf: "cat" },
  ],
};
const condQ = (c) =>
  c
    .map(([k, v, m]) =>
      v === true
        ? `["${k}"]`
        : m == "rx"
          ? `["${k}"~"${v}",i]`
          : m == "not"
            ? `["${k}"!~"^(${v.join("|")})$"]`
            : `["${k}"~"(^|;)(${v.join("|")})(;|$)"]`,
    )
    .join("");
const condOk = (t, [k, v, m]) =>
  v === true
    ? t[k] != null
    : m == "rx"
      ? new RegExp(v, "i").test(t[k] || "")
      : m == "not"
        ? !v.includes(t[k])
        : (t[k] || "").split(";").some((x) => v.includes(x.trim()));
function osmMatch(pid, t) {
  const f = (PF[pid] || []).find((f) => f.c.every((c) => condOk(t || {}, c)));
  return f ? { fac: f.fac, cf: f.cf || "tag" } : null;
}
const facList = (pid) =>
  [...new Set((PF[pid] || []).filter((f) => (f.cf || "tag") == "tag").map((f) => f.fac))].join("، ") ||
  [...new Set((PF[pid] || []).map((f) => f.fac))].join("، ");
/* Activity -> place-type needs. Single source of truth (also derives each type's related activities). a.pt on an activity overrides; [] = can be done anywhere, no venue offered. Unlisted future activities fall back to IPLD (only interests whose venue is intrinsic) and never to a generic park/trail. */
const APN = {
  1: ["pl2", "pl7"],
  2: ["pl10"],
  3: ["pl8", "pl14"],
  4: ["pl3", "pl7"],
  5: ["pl13"],
  6: ["pl15"],
  7: [],
  8: ["pl9"],
  9: [],
  10: [],
  11: [],
  12: ["pl16", "pl7"],
  13: [],
  14: [],
  15: [],
  16: ["pl7"],
  17: [],
  18: ["pl7"],
  19: ["pl5", "pl1", "pl15"],
  20: ["pl8"],
  21: [],
  22: ["pl8", "pl14"],
  23: [],
  24: ["pl3"],
  25: [],
  26: [],
  27: ["pl5", "pl1"],
  28: [],
  29: ["pl4"],
  30: ["pl15"],
  31: [],
  32: [],
  33: ["pl7", "pl16"],
  34: ["pl2"],
  35: ["pl3", "pl7"],
  36: ["pl15"],
  37: ["pl5"],
  38: ["pl2"],
  39: ["pl3"],
  40: [],
  41: [],
  42: [],
  43: ["pl2", "pl16"],
  44: ["pl4"],
  45: ["pl5", "pl1"],
  46: [],
  47: [],
  48: [],
};
const IPLD = {
  art: ["pl15"],
  crafts: ["pl5"],
  photography: ["pl3"],
  walking: ["pl2"],
  reading: ["pl8"],
  games: ["pl4"],
  culture: ["pl9"],
};
function placeNeeds(a) {
  return a.pt || (a.id in APN ? APN[a.id] : IPLD[a.i]) || [];
}
const placeMatches = (a, pid) => placeNeeds(a).includes(pid);
PLACES.forEach((p) => {
  p.rel = ACTS.filter((a) => placeMatches(a, p.id)).map((a) => a.id);
});
const hav = (a, b, c, d) => {
  const r = (x) => (x * Math.PI) / 180,
    h = Math.sin(r(c - a) / 2) ** 2 + Math.cos(r(a)) * Math.cos(r(c)) * Math.sin(r(d - b) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(h));
};
const geo = () =>
  new Promise((ok, no) => {
    if (!navigator.geolocation) return no({ code: "unsupported" });
    navigator.geolocation.getCurrentPosition(
      (p) => ok({ lat: +p.coords.latitude.toFixed(2), lon: +p.coords.longitude.toFixed(2) }), // approximate (~1 km) for privacy
      (e) => no({ code: e && e.code == 1 ? "denied" : "unavailable" }),
      { timeout: 12000, maximumAge: 6e5 },
    );
  });
/* "Discover nearby" calls OpenStreetMap (Nominatim) directly from the user's device with an
   approximate location (rounded to about 1 km), because the public OSM servers reject requests
   from the Supabase cloud (tested 2026-10-27). The location is not stored anywhere. */
/* Arabic text compared loosely: no diacritics, one form of alef/teh marbuta/yeh, no "ال", no admin words */
const arNorm = (t) =>
  String(t || "")
    .replace(/[\u064B-\u065F\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .split(/[\s,،\-]+/)
    .map((w) => w.replace(/^ال/, ""))
    .filter((w) => w.length > 1 && !["محافظه", "منطقه", "مدينه", "حي"].includes(w));
/* A typed area such as "العزيزية، مكة" matches many places, and every place in the region
   carries "منطقة مكة المكرمة". So results are ranked by how many typed words appear in the
   place's own names (district, city, governorate), not the region; ties keep Nominatim's order. */
const GEO_KEYS = ["neighbourhood", "quarter", "suburb", "village", "town", "city", "municipality", "county", "province", "state_district"];
async function geocode(q) {
  const r = await fetch(
    "https://nominatim.openstreetmap.org/search?format=json&limit=10&addressdetails=1&accept-language=ar&countrycodes=sa&q=" +
      encodeURIComponent(q),
  );
  if (!r.ok) throw { code: "net" };
  const j = await r.json();
  if (!j.length) throw { code: "noarea" };
  const words = arNorm(q);
  const score = (x) => {
    const own = arNorm([x.name, ...GEO_KEYS.map((k) => (x.address || {})[k])].join(" ")).join(" ");
    return words.filter((w) => own.includes(w)).length;
  };
  const best = j.map((x, i) => ({ x, i, s: score(x) })).sort((a, b) => b.s - a.s || a.i - b.i)[0].x;
  return { lat: +best.lat, lon: +best.lon };
}
/* Nearby places come from Nominatim (OpenStreetMap's search), not Overpass: in Dec 2026 every
   public Overpass server we tried was unreachable from Saudi networks (Wi-Fi and mobile data),
   while Nominatim works. Each place type's filters (PF) give the OSM categories to search,
   e.g. [leisure=park]; every result is still checked with osmMatch on its own tags.
   Nominatim allows about one request a second, so queries run one after another (at most 5). */
const NOM_CLASSES = ["amenity", "leisure", "tourism", "shop", "craft", "natural", "man_made", "highway", "route"];
const NOM_HOSTS = { sport: ["leisure=pitch", "leisure=sports_centre"] }; // sport is not a search category
function nomQueries(pid) {
  const out = [];
  (PF[pid] || [])
    .slice()
    .sort((a, b) => ((a.cf || "tag") == "tag" ? 0 : 1) - ((b.cf || "tag") == "tag" ? 0 : 1))
    .forEach((f) => {
      const [k, v, m] = f.c[0];
      if (m || !Array.isArray(v)) return;
      if (NOM_CLASSES.includes(k)) v.forEach((x) => out.push(k + "=" + x));
      else (NOM_HOSTS[k] || []).forEach((x) => out.push(x));
    });
  return [...new Set(out)].slice(0, 5);
}
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
async function nearbyPlaces(p, lat, lon) {
  const qs = nomQueries(p.id);
  if (!qs.length) return [];
  const d = 0.065, // about 7 km around the point
    vb = [lon - d, lat + d, lon + d, lat - d].map((x) => x.toFixed(4)).join(","),
    seen = new Set(),
    out = [];
  let reached = false;
  for (let i = 0; i < qs.length; i++) {
    if (i) await pause(1100);
    let j;
    try {
      const r = await fetch(
        "https://nominatim.openstreetmap.org/search?format=jsonv2&limit=20&bounded=1&accept-language=ar" +
          "&extratags=1&namedetails=1&addressdetails=1&viewbox=" + vb + "&q=" + encodeURIComponent("[" + qs[i] + "]"),
      );
      if (!r.ok) continue;
      j = await r.json();
      reached = true;
    } catch (_) {
      continue;
    }
    (j || []).forEach((e) => {
      const nd = e.namedetails || {},
        n = nd["name:ar"] || nd.name || e.name,
        la = +e.lat,
        lo = +e.lon;
      if (!n || !isFinite(la) || !isFinite(lo) || seen.has(n)) return;
      const t = { ...(e.extratags || {}), [e.category]: e.type, name: nd.name || n, "name:ar": nd["name:ar"] },
        m = osmMatch(p.id, t),
        km = hav(lat, lon, la, lo);
      if (!m || km > 7.5) return;
      seen.add(n);
      const a = e.address || {};
      out.push({
        n,
        lat: la,
        lon: lo,
        km,
        hours: t.opening_hours || "",
        addr: [a.road, a.suburb || a.neighbourhood, a.city || a.town].filter(Boolean).join("، "),
        fee: t.fee || "",
        web: t.website || "",
        fac: m.fac,
        cf: m.cf,
      });
    });
  }
  if (!reached) throw { code: "net" };
  return out.sort((a, b) => (a.cf == "tag" ? 0 : 1) - (b.cf == "tag" ? 0 : 1) || a.km - b.km).slice(0, 6);
}
const LVc = (w) =>
  w == "x" ? (X.lv = X.lv || { s: "idle", res: [] }) : (S.tmp.plv = S.tmp.plv || { s: "idle", res: [] });
const lvMsg = (c) =>
  ({
    denied: "لم يُمنح إذن الموقع. اكتب المنطقة يدوياً أو تابع بدون موقع.",
    unsupported: "جهازك لا يدعم تحديد الموقع. اكتب المنطقة يدوياً.",
    unavailable: "تعذّر تحديد موقعك. اكتب المنطقة يدوياً.",
    noarea: "اكتب المدينة أو الحي أولاً، أو تأكد من كتابته.",
    net: "تعذّر الاتصال بمصدر الأماكن. تقدر تستخدم زر «ابحث في الخرائط» بدلاً من ذلك.",
  })[c] || "تعذّر الاتصال بمصدر الأماكن. تقدر تستخدم زر «ابحث في الخرائط» بدلاً من ذلك.";
async function lvFind(w) {
  const st = LVc(w),
    p = w == "x" ? PLACES.find((q) => q.id == X.pl) : PLACES.find((q) => q.n == PL),
    mode = w == "x" ? X.lm : (S.ploc || {}).t,
    txt = w == "x" ? X.lt : (S.ploc || {}).txt;
  if (!p || st.s == "loading") return;
  st.s = "loading";
  st.err = "";
  rr();
  try {
    const c =
      mode == "other"
        ? await (async () => {
            if (!txt || !txt.trim()) throw { code: "noarea" };
            return geocode(txt.trim());
          })()
        : await geo();
    st.res = await nearbyPlaces(p, c.lat, c.lon);
    st.s = st.res.length ? "ok" : "empty";
  } catch (e) {
    st.s = "err";
    st.err = lvMsg(e && e.code);
  }
  rr();
}
function lvPick(i) {
  const r = ((X.lv && X.lv.res) || [])[i];
  if (!r) return;
  X.pv = { n: r.n, lat: r.lat, lon: r.lon };
  rr();
}
const dirUrl = (r) => "https://www.google.com/maps/dir/?api=1&destination=" + r.lat + "," + r.lon;
function lvEmpty(w, p) {
  const x = w == "x",
    alt = x
      ? `<button class="btn sec sm" onclick="X.lm='other';X.lv=null;rr()">ابحث في منطقة أخرى</button>`
      : `<button class="btn sec sm" onclick="S.ploc={t:'other',txt:''};S.tmp.plv=null;save();rr()">ابحث في منطقة أخرى</button>`;
  return `<div role="status" style="margin-top:12px"><p style="margin:0;color:var(--tx);font-weight:700">${x ? "ما لقينا أماكن مناسبة لهذا النشاط حاليًا." : "ما لقينا أماكن من هذا النوع حاليًا."}</p><p style="margin:6px 0 0;font-size:calc(14px*var(--ts,1))">يعني أن المصدر المتاح لم يُرجع نتائج مناسبة في هذه المنطقة، وليس أنه لا توجد أماكن فعلًا. بيانات OpenStreetMap يضيفها متطوعون وقد تكون ناقصة.</p><div class="row" style="margin-top:12px;gap:8px;flex-wrap:wrap">${alt}<button class="btn sec sm" onclick="lvFind('${w}')">حاول مرة ثانية</button>${x ? `<button class="btn sec sm" onclick="exitX()">اختر نشاطًا آخر</button><button class="btn sec sm" onclick="X.pl=null;X.pv=null;X.lv=null;rr()">تابع بدون مكان</button>` : ""}${mapsBtn(p, "sec sm")}</div></div>`;
}
function liveBlock(w, p) {
  const st = LVc(w),
    mode = w == "x" ? X.lm : (S.ploc || {}).t;
  if (mode != "near" && mode != "other") return "";
  const why =
    mode == "near"
      ? "نحتاج موقعك التقريبي مرة واحدة لنبحث عن أماكن قريبة منك. لا نحفظه ولا نشاركه."
      : "سنبحث حول المنطقة التي كتبتها.";
  return `<div class="card" style="margin-top:16px"><h3>أماكن حقيقية من OpenStreetMap</h3><p style="margin:4px 0 12px;font-size:calc(14px*var(--ts,1))">${why} البيانات يضيفها متطوعون وقد تكون ناقصة، والمسافة خط مستقيم وليست وقت وصول.</p>
<button class="btn sec sm" ${st.s == "loading" ? "disabled" : ""} onclick="lvFind('${w}')">${st.s == "loading" ? "جارٍ البحث..." : mode == "near" ? "استخدم موقعي لعرض الأماكن" : "ابحث عن أماكن"}</button>
${st.s == "err" ? `<p role="alert" class="er" style="margin-top:12px">${st.err}</p>` : ""}${st.s == "empty" ? lvEmpty(w, p) : ""}
${
  st.s == "ok"
    ? st.res
        .map(
          (
            r,
            i,
          ) => `<div class="card" style="margin-top:12px"><h3>${esc(r.n)}</h3><p style="margin:2px 0 0">${esc(p.n)}${r.addr ? " · " + esc(r.addr) : ""}</p><p style="margin:4px 0 0;color:var(--tx)">${r.cf == "tag" ? "المتوفر: <b>" + esc(r.fac) + "</b> (حسب بيانات المصدر)" : "<b>غير مؤكد:</b> " + esc(r.fac) + ". تأكد أنه يناسب النشاط قبل الذهاب."}</p><div class="row sp" style="padding:6px 0"><span class="mu">المسافة (خط مستقيم)</span><b>${r.km < 1 ? Math.round(r.km * 1000) + " م" : r.km.toFixed(1) + " كم"}</b></div><div class="row sp" style="padding:6px 0"><span class="mu">ساعات العمل</span><span dir="ltr">${r.hours ? esc(r.hours) : "غير متوفرة"}</span></div><div class="row sp" style="padding:6px 0"><span class="mu">السعر</span><span>${r.fee == "no" ? "مجاني" : r.fee == "yes" ? "برسوم" : "غير متوفر"}</span></div>
<div class="row" style="margin-top:8px;gap:8px">${w == "x" ? `<button class="btn sm" onclick="lvPick(${i})">${X.pv && X.pv.n == r.n ? "تم الاختيار" : "اختر هذا المكان"}</button>` : ""}<a class="btn sec sm" href="${dirUrl(r)}" target="_blank" rel="noopener">${ic("pin")}اتجاهات</a></div></div>`,
        )
        .join("")
    : ""
}</div>`;
}

/* ===== ACTIVITY JOURNEY: details -> participation -> (optional) place type -> duration -> schedule/start. Place TYPES only: no venue names, distances, hours or prices are invented ===== */
function placesFor(a) {
  return placeNeeds(a)
    .map((id) => PLACES.find((p) => p.id == id))
    .filter(Boolean)
    .slice(0, 3);
}
const actFit = (a) => {
  const g = (ADX[a.id] || {}).g || "both";
  return g == "group" ? "يناسب مجموعة" : g == "solo" ? "فردي" : "فردي أو مع آخرين";
};
const mapsUrlX = (p, lm, lt) =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(p.q + (lm == "other" && lt ? " " + lt : ""));
function journey() {
  const a = ACTS.find((x) => x.id == X.id);
  if (!a) return "";
  X.part = X.part || "solo";
  X.lm = X.lm || "none";
  const L = placesFor(a),
    p = L.find((x) => x.id == X.pl),
    dur = X.nt ? "بدون مؤقت" : (X.cu ? +X.cv || "؟" : X.dur) + " دقيقة";
  return `<h2>كيف تحب تعيش التجربة؟</h2><div style="display:grid;gap:8px">${optB(X.part == "solo", "route", "فردي", "تسويه بمفردك وبوقتك", "X.part='solo';rr()")}${optB(X.part == "group", "users", "مع الآخرين", "عائلة أو أصدقاء، وتشارك الدعوة بنفسك", "X.part='group';rr()")}</div>
${
  L.length
    ? `<h2>أين تبي تسويه؟ <span class="mu" style="font-weight:400">(اختياري)</span></h2><p style="margin:0 0 8px">تقدر تسويه في البيت أو أي مكان. هذه أنواع أماكن مناسبة إن حبيت تطلع.</p>
<div>${[
        ["near", "قريب مني"],
        ["other", "في منطقة أخرى"],
        ["none", "بدون موقع محدد"],
      ]
        .map(([k, l]) => `<span class="chip ${X.lm == k ? "on" : ""}" onclick="X.lm='${k}';rr()">${l}</span>`)
        .join("")}</div>
${X.lm == "other" ? `<input aria-label="المدينة أو الحي" maxlength="60" placeholder="اكتب المدينة أو الحي" value="${esc(X.lt || "")}" oninput="X.lt=this.value" style="margin-top:8px">` : X.lm == "near" ? '<p style="margin:8px 0 0;font-size:calc(14px*var(--ts,1))">لا نطلب موقعك إلا عندما تضغط «استخدم موقعي» بعد اختيار نوع المكان، ولا نحفظه ولا نشاركه.</p>' : ""}
<div style="display:grid;gap:8px;margin-top:16px">${optB(!X.pl, "home", "بدون مكان محدد", "في البيت أو أي مكان يناسبك", "X.pl=null;X.pv=null;X.lv=null;rr()")}${L.map((q) => optB(X.pl == q.id, "pin", q.n, q.c + " · نبحث عن: " + facList(q.id), `X.pl='${q.id}';X.pv=null;X.lv=null;rr()`)).join("")}</div>
${p ? `<div class="card" style="margin-top:16px"><h3>${p.n}</h3><div class="row sp" style="padding:6px 0"><span class="mu">مدة النشاط</span><b>${dur}</b></div><div class="row sp" style="padding:6px 0"><span class="mu">وقت الوصول</span><span>غير متوفر</span></div><div class="row sp" style="padding:6px 0"><span class="mu">ساعات العمل والسعر</span><span>في خرائط جوجل</span></div><p style="margin:8px 0 0;font-size:calc(14px*var(--ts,1))">مدة النشاط هي وقت النشاط نفسه. وقت الوصول والمسافة وساعات العمل والأسعار لا نملك بياناتها الموثّقة، فاعرضها من خرائط جوجل.</p><a class="btn sec sm" style="margin-top:12px" href="${mapsUrlX(p, X.lm, X.lt)}" target="_blank" rel="noopener">${ic("pin")}ابحث في خرائط جوجل</a></div>` : ""}
${p ? liveBlock("x", p) : ""}${X.pv ? `<p role="status" style="margin:12px 0 0"><b>المكان المختار:</b> ${esc(X.pv.n)}</p>` : ""}<p style="margin:12px 0 0;font-size:calc(14px*var(--ts,1))">أنواع الأماكن أعلاه عامة. الأماكن الحقيقية بأسمائها تظهر فقط عند طلبها من OpenStreetMap، ولا نعرض أسماء أو أسعاراً من عندنا.</p>`
    : ""
}`;
}
function schedFromX() {
  const a = X.kind == "act" ? ACTS.find((x) => x.id == X.id) : null,
    pre = { part: X.part || "solo" };
  const d = X.nt ? 0 : X.cu ? +X.cv : X.dur;
  if (d >= 1 && d <= 480) pre.dur = d;
  if (a && (X.pl || (X.lm && X.lm != "none"))) {
    pre.loc = { t: X.lm || "none", txt: X.lm == "other" ? X.lt || "" : "" };
    pre.pl = X.pl || null;
    pre.pv = X.pv || null;
    pre.needLoc = true;
  }
  openSC(X.kind == "ch" ? "c" : X.kind == "cs" ? "cs" : "a", X.id, null, pre);
}
const startAP = (id, pid) => {
  startA(id, 0);
  if (X) {
    X.pl = pid;
    rr();
  }
};

/* ===== onboarding ===== */
/* ===== ONBOARDING: auth -> profile load -> gender -> interests -> home. Profile saves go through AUTH and never fake success ===== */
const hasProfile = () => ({ g: S.gd != null, i: S.interests.length > 0 });
function gate(home) {
  const h = hasProfile();
  S.tmp.idr = null;
  if (!S.user) return go("ob");
  if (!h.g) {
    S.tmp.gsel = null;
    S.tmp.gfrom = null;
    return go("gd");
  }
  if (!h.i) return go("int");
  if (REAL && !S.phone && !S.phAsked) return go("ph");
  if (home) S.tab = 0;
  go("main");
}
const pDone = (p) => !!p && (p.gender != null || (p.interests || []).length > 0);
async function loadProfile(em) {
  let r;
  try {
    r = await AUTH.getProfile(em);
  } catch (x) {
    r = { ok: false, e: "net" };
  }
  if (!r.ok) return r;
  const p = r.p,
    local = S.pe === em && (S.gd != null || S.interests.length > 0);
  if (!pDone(p) && local) {
    let q;
    try {
      q = await AUTH.saveProfile(em, { gender: S.gd, interests: S.interests });
    } catch (x) {
      q = { ok: false, e: "net" };
    }
    if (!q.ok) return q;
    S.legacy = 0;
    save();
    return { ok: true };
  }
  S.gd = p && p.gender !== undefined ? p.gender : null;
  S.interests = p && p.interests ? p.interests.slice() : [];
  S.phone = (p && p.phone) || "";
  S.mkt = !!(p && p.mkt);
  S.pe = em;
  S.legacy = 0;
  save();
  return { ok: true };
}
async function afterAuth(user) {
  S.user = user;
  S.guest = false;
  S.tmp.perr = "";
  S.tmp.pbusy = 1;
  save();
  go("pf");
  const r = await loadProfile(user.email);
  if (r.ok) await DB.loadProgress().catch(() => false);
  S.tmp.pbusy = 0;
  if (!r.ok) {
    S.tmp.perr = (MSGE[r.e] || MSGE.unknown) + " لم نتمكن من تحميل ملفك الشخصي.";
    return render();
  }
  gate(true);
}
const tgt = () => {
  const h = hasProfile();
  return !h.g ? "gd" : !h.i ? "int" : "main";
};
function lateGate() {
  if (!S.user || S.tmp.gbusy || S.tmp.ibusy || S.tmp.gfrom) return;
  const t = tgt();
  if (S.step == "splash" || S.step == t) return rr && S.step != "splash" ? rr() : 0;
  const untouched =
    S.step == "main" || (S.step == "gd" && S.tmp.gsel == null) || (S.step == "int" && !(S.tmp.idr && S.tmp.idr.length));
  if (untouched) gate(true);
}
/* The app keeps the user's name locally, but the Supabase session is what lets it read and save data.
   If that session is missing or ends (expired, or signed out elsewhere), send the user back to sign in
   instead of letting the app silently work on this device only. */
function sessionGone() {
  if (!S.user) return;
  clearInterval(tm);
  S.sess = null;
  S.user = null;
  S.guest = false;
  S.tmp = { mode: "login" };
  save();
  go("auth");
  toast(MSGE.auth);
}
let authWatch = false;
async function boot() {
  if (REAL && SBC) {
    if (!(await uid())) return sessionGone();
    if (!authWatch) {
      authWatch = true;
      SBC.auth.onAuthStateChange((ev) => {
        if (ev == "SIGNED_OUT") setTimeout(sessionGone, 0);
      });
    }
  }
  const p = loadProfile(S.user.email)
    .catch(() => ({ ok: false }))
    .then((r) => {
      if (r.ok)
        DB.loadProgress()
          .then((ok) => ok && S.step != "splash" && rr())
          .catch(() => {});
      return r;
    });
  await Promise.race([p, new Promise((r) => setTimeout(r, 2500))]);
  if (S.step == "splash") gate(true);
  p.then(lateGate);
}
function pfview() {
  const e = S.tmp.perr;
  return `<div class="scr fade xsc" style="text-align:center"><div class="logo" style="margin:48px auto 16px">${STAR}</div>${e ? `<h1>تعذّر تجهيز حسابك</h1><p role="alert" class="er">${e}</p><div class="xf"><button class="btn" onclick="afterAuth(S.user)">إعادة المحاولة</button><button class="btn gh" style="margin-top:8px" onclick="AUTH.signOut&&AUTH.signOut();S.user=null;S.sess=null;S.tmp={mode:'login'};save();go('auth')">تسجيل الخروج</button></div>` : `<h1>جارٍ تجهيز حسابك...</h1><p role="status">لحظات ونكون جاهزين.</p>`}</div>`;
}
function gdview() {
  const on = !S.tmp.gfrom && !hasProfile().i,
    sel = S.tmp.gsel == null ? (S.gd == "f" || S.gd == "m" ? S.gd : null) : S.tmp.gsel,
    b = S.tmp.gbusy,
    e = S.tmp.gerr;
  return `<div class="scr fade xsc">${on ? '<span class="tag">الخطوة 1 من 2</span>' : ""}<h1 style="margin-top:8px">خلّنا نخصص تجربتك 💚</h1><p>اختر ما يناسبك لنقترح عليك اهتمامات وتجارب أقرب لك.</p><p style="font-size:calc(14px*var(--ts,1));margin-top:4px">نستخدم اختيارك فقط لصياغة الرسائل بصيغة تناسبك. لا يحدد الأنشطة المتاحة لك، وكل الأنشطة والتحديات متاحة للجميع.</p>
<div role="group" aria-label="اختر صيغة التخصيص" style="display:grid;gap:12px;margin-top:24px">${[
    ["f", "أنثى", "صياغة بصيغة المؤنث"],
    ["m", "ذكر", "صياغة بصيغة المذكر"],
  ]
    .map(
      ([k, t, d]) =>
        `<button class="opt gcard ${sel == k ? "sel" : ""}" aria-pressed="${sel == k}" ${b ? "disabled" : ""} onclick="gdPick('${k}')"><span class="ib" style="flex:none">${ic(sel == k ? "check" : "users")}</span><span><b style="display:block">${t}</b><span class="mu">${d}</span></span></button>`,
    )
    .join("")}</div>
${e ? `<p role="alert" class="er" style="margin-top:16px">${e}</p>` : ""}
<div class="xf"><button class="btn" ${sel && !b ? "" : "disabled"} onclick="gdSave('${sel || ""}')">${b ? "جارٍ الحفظ..." : "متابعة"}</button>${S.tmp.gfrom ? `<button class="btn gh" style="margin-top:8px" ${b ? "disabled" : ""} onclick="S.tmp.gfrom=null;go('main')">إلغاء</button>` : `<button class="btn gh" style="margin-top:8px" ${b ? "disabled" : ""} onclick="gdSave('')">تخطي الآن</button>`}</div></div>`;
}
function gdPick(v) {
  S.tmp.gsel = v;
  S.tmp.gerr = "";
  rr();
}
async function gdSave(v) {
  if (S.tmp.gbusy || !S.user) return;
  if (v !== "f" && v !== "m" && v !== "") return;
  S.tmp.gbusy = 1;
  S.tmp.gerr = "";
  rr();
  let r;
  try {
    r = await AUTH.saveProfile(S.user.email, { gender: v });
  } catch (x) {
    r = { ok: false, e: "net" };
  }
  S.tmp.gbusy = 0;
  if (!r.ok) {
    S.tmp.gerr = (MSGE[r.e] || MSGE.unknown) + " لم يتم حفظ اختيارك، حاول مرة ثانية.";
    return rr();
  }
  S.gd = v;
  S.pe = S.user.email;
  S.tmp.gsel = null;
  save();
  if (S.tmp.gfrom) {
    S.tmp.gfrom = null;
    go("main");
    toast("تم حفظ تفضيلك");
  } else gate(false);
}
async function setGender(v) {
  if (!S.user || S.tmp.gbusy) return;
  const old = S.gd;
  S.tmp.gbusy = 1;
  rr();
  let r;
  try {
    r = await AUTH.saveProfile(S.user.email, { gender: v });
  } catch (x) {
    r = { ok: false, e: "net" };
  }
  S.tmp.gbusy = 0;
  if (!r.ok) {
    toast((MSGE[r.e] || MSGE.unknown) + " لم يتم حفظ التغيير.");
    S.gd = old;
    return rr();
  }
  S.gd = v;
  S.pe = S.user.email;
  save();
  rr();
  toast("تم حفظ تفضيلك");
}
function sugInts() {
  const c = {};
  const add = (k, w) => {
    if (k && INTERESTS[k]) c[k] = (c[k] || 0) + w;
  };
  S.interests.forEach((k) => add(k, 3));
  S.hist.forEach((h) => add(h.i, 2));
  S.saved.forEach((k) => {
    if (k[0] == "a") {
      const a = ACTS.find((x) => x.id == k.slice(1));
      if (a) add(a.i, 2);
    }
  });
  Object.keys(S.fb || {}).forEach((id) => {
    const a = ACTS.find((x) => x.id == id);
    if (a && S.fb[id] == "up") add(a.i, 2);
  });
  return Object.entries(c)
    .sort((x, y) => y[1] - x[1])
    .map((x) => x[0])
    .slice(0, 4);
}
const CHI = {
  c1: ["walking", "outdoor", "sports"],
  c2: ["reading", "learning"],
  c3: ["family", "social"],
  c4: ["art", "crafts", "photography", "games", "learning"],
  c5: ["social"],
  c6: ["family", "games", "social"],
  k1: ["travel", "outdoor", "food", "walking"],
  k2: ["art", "crafts", "photography", "reading", "games", "learning"],
  k3: ["family"],
  k4: ["photography"],
  k5: ["social"],
  k6: ["wellness"],
  k7: ["art", "crafts", "photography", "reading", "games", "learning"],
  k10: ["art", "crafts", "photography"],
  k11: ["family", "social", "games"],
};
const MIN_SUP = 2,
  pl_ = (n, o, t, m) => (n == 1 ? o : n == 2 ? t : n + " " + (n > 10 ? o + "ًا" : m));
function intSup(k) {
  const a = ACTS.filter((x) => x.i == k).length,
    c = chAll().filter((x) => (CHI[x.id] || []).includes(k)).length,
    p = new Set(ACTS.filter((x) => x.i == k).flatMap(placeNeeds)).size;
  return { a, c, p, ok: a >= MIN_SUP };
}
const IGS = [
  ["الحركة والمغامرة", ["walking", "outdoor", "sports"]],
  ["الإبداع والتجربة", ["art", "crafts", "photography", "food"]],
  ["الاستكشاف والأماكن", ["travel", "culture"]],
  ["التجارب الاجتماعية", ["social", "family", "games", "coffee"]],
  ["الهدوء والاسترخاء", ["wellness", "reading", "religious"]],
  ["التعلم واكتساب المهارات", ["learning"]],
  ["التطوع والمشاركة المجتمعية", ["volunteering"]],
];
function int() {
  const sel = S.tmp.idr || (S.tmp.idr = S.interests.slice()),
    onb = S.interests.length == 0,
    b = S.tmp.ibusy,
    e = S.tmp.ierr,
    sg = sugInts().filter((k) => intSup(k).ok),
    chip = (k) => {
      const u = intSup(k);
      return `<span class="chip ${sel.includes(k) ? "on" : ""}" role="button" aria-pressed="${sel.includes(k)}" tabindex="0" onclick="ti('${k}')">${INTERESTS[k]}<small style="opacity:.75;margin-inline-start:6px">${pl_(u.a, "نشاط", "نشاطان", "أنشطة")}${u.c ? " · " + pl_(u.c, "تحدٍّ", "تحديان", "تحديات") : ""}</small></span>`;
    },
    gs = IGS.map(([g, ks]) => [g, ks.filter((k) => INTERESTS[k] && intSup(k).ok)]).filter((x) => x[1].length),
    un = IGS.flatMap((x) => x[1]).filter((k) => INTERESTS[k] && !intSup(k).ok),
    vis = sel.filter((k) => intSup(k).ok).length;
  return `<div class="scr fade xsc">${onb ? '<span class="tag">الخطوة 2 من 2</span>' : ""}<h1 style="margin-top:8px">ما اهتماماتك؟</h1><p>${gn("اختاري", "اختر", "اختر")} ما يعجبك، وتقدر تختار أكثر من اهتمام وتغيّرها لاحقاً من حسابي. كل الأنشطة والتحديات تبقى متاحة لك دائماً، والاختيار يرتّب الاقتراحات فقط.</p>
${!onb && sg.length ? `<h2>مقترحة لك</h2><div>${sg.map(chip).join("")}</div>` : ""}
${gs.map(([g, ks]) => `<h3 style="margin:20px 0 6px">${g}</h3><div>${ks.map(chip).join("")}</div>`).join("")}
${un.length ? `<p style="margin:20px 0 0;font-size:calc(14px*var(--ts,1))" class="mu">لا نعرض حالياً: ${un.map((k) => INTERESTS[k].replace(/<[^>]*>/g, "")).join("، ")}، لأن محتواها غير كافٍ بعد. ستظهر عندما نضيف لها أنشطة.</p>` : ""}
${e ? `<p role="alert" class="er" style="margin-top:16px">${e}</p>` : ""}
<div class="xf"><p style="margin:0 0 8px;text-align:center">${vis ? "المختار: " + vis : "اختر اهتماماً واحداً على الأقل"}</p><button class="btn" ${vis && !b ? "" : "disabled"} onclick="intSave()">${b ? "جارٍ الحفظ..." : "متابعة"}</button></div></div>`;
}
function ti(k) {
  const d = S.tmp.idr || (S.tmp.idr = S.interests.slice()),
    i = d.indexOf(k);
  i < 0 ? d.push(k) : d.splice(i, 1);
  S.tmp.ierr = "";
  rr();
}
async function intSave() {
  const d = (S.tmp.idr || []).slice();
  if (!d.length || S.tmp.ibusy || !S.user) return;
  const onb = S.interests.length == 0;
  S.tmp.ibusy = 1;
  S.tmp.ierr = "";
  rr();
  let r;
  try {
    r = await AUTH.saveProfile(S.user.email, { interests: d });
  } catch (x) {
    r = { ok: false, e: "net" };
  }
  S.tmp.ibusy = 0;
  if (!r.ok) {
    S.tmp.ierr = (MSGE[r.e] || MSGE.unknown) + " لم يتم حفظ اهتماماتك، حاول مرة ثانية.";
    return rr();
  }
  S.interests = d;
  S.rj = 0;
  pick(); // the home suggestion and its alternatives follow the new interests
  S.pe = S.user.email;
  S.tmp.idr = null;
  S.tmp.onb = 0;
  if (onb) S.tab = 0;
  save();
  go("main");
  toast("تم حفظ اهتماماتك");
}
/* ===== semantic search (Claude via the sample capability) with an honest local fallback ===== */
let SMP;
async function getSample() {
  if (SMP !== undefined) return SMP;
  try {
    SMP = (window.claude && (await window.claude.use("sample"))) || null;
  } catch (e) {
    SMP = null;
  }
  return SMP;
}
const GNs = () => (S.gd == "f" ? "مؤنث" : S.gd == "m" ? "مذكر" : "محايد"),
  gn = (f, m, n) => (S.gd == "f" ? f : S.gd == "m" ? m : n);
const catalog = () => ({
  activities: ACTS.filter((a) => !S.dis.includes(a.id)).map((a) => ({
    id: a.id,
    title: a.t,
    interest: a.i,
    minutes: a.m,
    outdoor: a.o ? 1 : 0,
    mode: (ADX[a.id] || {}).g || "both",
  })),
  challenges: CHM.map((c) => ({
    id: c.id,
    title: c.t,
    goal: c.g,
    steps: chTotal(c),
    days: c.days,
    format: c.fmt,
    family: c.f ? 1 : 0,
  })),
  places: PLACES.map((p) => ({ id: p.id, name: p.n, kind: p.c, about: p.d })),
});
const sPrompt = (
  q,
) => `أنت محرك بحث دلالي لتطبيق اتزان (رفاهية رقمية سعودي). افهم نية المستخدم من نصه العربي (بما فيه اللهجة السعودية) ثم اختر أنسب العناصر من الكتالوج فقط.
القواعد: لا تخترع عناصر ولا معرّفات، واستخدم المعرّفات حرفياً. لا ترجّح حسب الجنس، بل استخدمه فقط لصياغة جملة السبب بصيغة ${GNs()}. رتّب النتائج بالأنسب أولاً، وإن كان الطلب عن زيارة مكان فالأماكن أولاً. راعِ الوقت المتاح والميزانية والفردي أو الجماعي والداخلي أو الخارجي والاستثناءات. أعد من 5 إلى 8 نتائج.
اهتمامات المستخدم: ${S.interests.join(",") || "غير محددة"}
طلب المستخدم: ${JSON.stringify(q)}
الكتالوج: ${JSON.stringify(catalog())}
أعد JSON فقط بهذا الشكل: {"intent":{"mood":"","minutes":null,"budget":"free|low|any","social":"solo|friends|family|any","place":"indoor|outdoor|any","exclude":[]},"items":[{"type":"act|ch|pl","id":"","why":"سبب قصير بالعربية"}]}`;
function vRes(j) {
  if (!j || !Array.isArray(j.items)) return null;
  const seen = new Set(),
    out = [];
  for (const x of j.items) {
    const t = x && x.type;
    let id = x && x.id,
      ok = false;
    if (t == "act") {
      id = +id;
      ok = ACTS.some((a) => a.id == id) && !S.dis.includes(id);
    } else if (t == "ch") ok = CHM.some((c) => c.id == id);
    else if (t == "pl") ok = PLACES.some((p) => p.id == id);
    if (!ok || seen.has(t + id)) continue;
    seen.add(t + id);
    out.push({ type: t, id, why: String(x.why || "").slice(0, 160) });
    if (out.length >= 8) break;
  }
  return out.length ? { intent: j.intent && typeof j.intent == "object" ? j.intent : {}, items: out } : null;
}
function localSearch(q) {
  const o = analyze(q),
    b = build(o, 0),
    it = [],
    x = nz(q);
  const sig =
    o.mood ||
    o.time ||
    o.social ||
    o.place ||
    o.budget ||
    o.unusual ||
    (o.exc && o.exc.length) ||
    ACTS.some((a) =>
      nz(a.t)
        .split(" ")
        .some((w) => w.length > 3 && x.includes(w)),
    ) ||
    /مكان|اروح|اطلع|قريب|تحدي|تحديات|صور|فخار|مشي|حديق|قراء|معرض|حرف|فعالي|لوح|العاب|بادل|مسبح|سباح|دراج|سيكل|مقهي|قهوه|كتب|بحر|شاطي|كورنيش|استوديو/.test(
      x,
    );
  if (!sig) return { intent: {}, items: [] };
  b.ids.forEach((id) => it.push({ type: "act", id, why: b.why[id] || "" }));
  [
    [/بادل/, 2],
    [/قهوه|مقهي/, 5],
  ].forEach(([r, id]) => {
    if (r.test(x) && !S.dis.includes(id)) {
      const k = it.findIndex((i) => i.type == "act" && i.id == id);
      if (k >= 0) it.splice(k, 1);
      it.unshift({ type: "act", id, why: "يتوافق مع كلماتك" });
    }
  });
  const spec = /بادل|مسبح|سباح|دراج|سيكل|مقهي|قهوه|كتب|استوديو|بحر|شاطي|كورنيش/.test(x);
  [
    [/عايل|اهل|عيال/, "k3"],
    [/صور|تصوير/, "k4"],
    [/تواصل|اتصل|صديق|ربع/, "k5"],
    [/هدوء|استرخ|توتر|رواق/, "k6"],
    [/هواي|رسم|فن|ابداع/, "k2"],
    [/جديد|تجرب|مغامر|اكتشف/, "k1"],
    [/30 يوم|شهر|توازن/, "k8"],
    [/14 يوم|اسبوعين|عادة/, "k7"],
    [/اسبوعي|كل اسبوع/, "k9"],
    [/مشروع/, "k10"],
  ].forEach(([r, id]) => {
    if (r.test(x)) it.push({ type: "ch", id, why: "يتوافق مع كلماتك" });
  });
  [
    [/فخار|سيراميك/, "pl1"],
    [/مشي|مسار/, "pl2"],
    [/تصوير/, "pl3"],
    [/لوح|العاب/, "pl4"],
    [/حرف|يدوي/, "pl5"],
    [/فعالي|حدث/, "pl6"],
    [/حديق|هواء/, "pl7"],
    [/مكان|اروح|اطلع|قريب|هادي/, "pl7", 1],
    [/مكتب|قراء/, "pl8"],
    [/معرض/, "pl9"],
    [/بادل/, "pl10"],
    [/مسبح|سباح/, "pl11"],
    [/دراج|سيكل/, "pl12"],
    [/مقهي|قهوه/, "pl13"],
    [/كتب/, "pl14"],
    [/استوديو|رسم/, "pl15"],
    [/بحر|شاطي|كورنيش/, "pl16"],
  ].forEach(([r, id, gen]) => {
    if (r.test(x) && !it.some((i) => i.id == id) && !(gen && (spec || it.some((i) => i.type == "pl"))))
      it.push({ type: "pl", id, why: "يتوافق مع كلماتك" });
  });
  if (/مكان|اروح|اطلع|قريب/.test(x)) it.sort((a, c) => (c.type == "pl") - (a.type == "pl"));
  const pls = it.filter((i) => i.type == "pl").map((i) => i.id),
    fin = spec
      ? it.filter(
          (i) => i.type != "act" || placeNeeds(ACTS.find((a) => a.id == i.id) || {}).some((id) => pls.includes(id)),
        )
      : it;
  return { intent: {}, items: fin.slice(0, 8) };
}
async function runSearch(q) {
  q = (q == null ? S.sq : q) || "";
  q = q.trim();
  if (!q) return toast("اكتب ما تبحث عنه");
  if (S.sbusy) return;
  S.sq = q;
  S.as = "disc";
  S.sbusy = true;
  S.sr = null;
  S.sri = 0;
  S.srj = 0;
  S.snote = "";
  save();
  rr();
  let r = null;
  try {
    const sm = await getSample();
    if (sm) {
      r = vRes(await sm.json(sPrompt(q), { modelTier: "quick", cache: false }));
      if (r) r.ai = true;
      else S.snote = "لم يُرجع الذكاء الاصطناعي نتائج صالحة، فاستُخدم بحث محلي بالكلمات.";
    } else S.snote = "البحث الذكي غير متاح في هذا العرض، فاستُخدم بحث محلي بالكلمات.";
  } catch (e) {
    S.snote =
      e && e.code == "not_granted"
        ? "لم تمنح إذن البحث الذكي، فاستُخدم بحث محلي بالكلمات."
        : e && e.code == "rate_limited"
          ? "تجاوزنا حد الطلبات مؤقتاً، فاستُخدم بحث محلي بالكلمات."
          : "تعذّر الوصول للبحث الذكي، فاستُخدم بحث محلي بالكلمات.";
  }
  if (!r) {
    r = localSearch(q);
    r.ai = false;
  }
  S.sr = r;
  S.sbusy = false;
  S.ia = analyze(q);
  DB.recordState(S.ia.mood);
  rr();
}
function disc() {
  const tx = ($("#mi") || {}).value || S.tt || "";
  S.tt = tx;
  const t = [S.mc, tx].join(" ").trim();
  if (!t) return toast("اختر ما تشعر به أو اكتب بكلماتك");
  S.sq = t;
  S.sr = null;
  S.tab = 1;
  S.as = "disc";
  go("main");
  runSearch(t);
}
const itm = (x) =>
  x.type == "act"
    ? ACTS.find((a) => a.id == x.id)
    : x.type == "ch"
      ? CHM.find((c) => c.id == x.id)
      : PLACES.find((p) => p.id == x.id);
/* src "smart" marks activities opened from the "كيف حالك" results, so the profile can count them */
const actCard = (a, why, src) =>
  `<div class="card fade ca"><div class="ct"><h3>${a.t}</h3>${fav("a" + a.id)}</div><p class="cd">${adesc(a)}</p><p class="cm">${a.m} دقيقة · ${actFit(a)}</p><button class="btn sec sm cb" onclick="startA(${a.id},0${src ? ",'" + src + "'" : ""})">عرض التفاصيل</button></div>`;
const anyCard = (x) => {
  const o = itm(x);
  return x.type == "act" ? actCard(o, x.why, "smart") : x.type == "ch" ? chCard(o, x.why) : plCard(o, x.why);
};
const TN = { act: "الأنشطة", ch: "التحديات", pl: "الأماكن" };
function srTop(x) {
  const o = itm(x),
    k = x.type == "act" ? o.t : x.type == "ch" ? o.t : o.n,
    d = x.type == "act" ? adesc(o) : x.type == "ch" ? o.g : o.d,
    key = x.type + x.id,
    v = S.fb2 && S.fb2[key],
    lab = TN[x.type];
  const prim =
    x.type == "act"
      ? `<button class="btn" style="margin-top:24px" onclick="startA(${o.id},0,'smart')">عرض التفاصيل</button>`
      : x.type == "ch"
        ? `<button class="btn" style="margin-top:24px" onclick="openCV('${o.id}')">عرض التحدي</button>`
        : `<a class="btn" style="margin-top:24px" href="${mapsUrl(o)}" target="_blank" rel="noopener">${ic("pin")}ابحث في الخرائط</a>`;
  return `<div class="rec fade"><p class="cm" style="margin:0 0 6px">الأنسب لك · ${x.type == "act" ? "نشاط" : x.type == "ch" ? "تحدٍّ" : "مكان"}</p><h3 style="margin-top:0">${k}</h3><p class="cd" style="-webkit-line-clamp:3">${d}</p>${x.why ? `<p class="cw">${esc(x.why)}</p>` : ""}${prim}
<div class="fbrow" role="group" aria-label="هل الاقتراح مناسب لك؟"><button class="fb" aria-pressed="${v == "up"}" onclick="srUp()">يناسبني</button><button class="fb" onclick="srDown()">ما يناسبني</button><button class="fb" onclick="srAlt()">أعطني بديلًا</button></div>
${v == "up" && x.type == "act" ? `<div role="status" style="margin-top:16px"><p style="margin:0 0 8px;font-weight:600">يسعدنا أنه يناسبك! تحب تجدوله؟</p><button class="btn sec" onclick="openSC('a',${o.id})">جدولته</button></div>` : v == "up" ? '<p role="status" style="margin:16px 0 0;font-weight:600">يسعدنا أنه يناسبك!</p>' : ""}
${S.srj >= 3 ? `<div role="status" style="margin-top:16px"><p style="margin:0 0 8px;font-weight:600">يبدو أن النتائج لا تناسبك. تحب نضبط تفضيلاتك؟</p><div class="row"><button class="btn sec" onclick="go('int')">عدّل اهتماماتك</button><button class="btn sec" onclick="S.sr=null;S.sq='';rr()">ابحث من جديد</button></div></div>` : ""}</div>`;
}
async function srUp() {
  const x = S.sr.items[S.sri];
  if (!x) return;
  S.fb2 = S.fb2 || {};
  if (x.type == "act") {
    if (!(await recFb(x.id, "up"))) return;
  }
  S.fb2[x.type + x.id] = "up";
  S.srj = 0;
  save();
  toast("يسعدنا أن الاقتراح يناسبك!");
  rr();
}
async function srDown() {
  const x = S.sr.items[S.sri];
  if (!x) return;
  if (x.type == "act") {
    if (!(await recFb(x.id, "down"))) return;
  }
  S.fb2 = S.fb2 || {};
  S.fb2[x.type + x.id] = "down";
  S.srj = (S.srj || 0) + 1;
  S.sri++;
  save();
  toast("عرضنا لك بديلاً");
  rr();
}
function srAlt() {
  S.sri++;
  rr();
}
async function recFb(id, v) {
  if (S.fb[id] === v) {
    return true;
  }
  S.fbb = id;
  rr();
  let r;
  try {
    r = await AUTH.feedback(id, v);
  } catch (x) {
    r = { ok: false };
  }
  S.fbb = null;
  if (!r.ok) {
    toast("تعذّر حفظ رأيك، حاول مرة ثانية");
    rr();
    return false;
  }
  S.fb[id] = v;
  if (v == "up") S.dis = S.dis.filter((x) => x != id);
  else if (!S.dis.includes(id)) S.dis.push(id);
  save();
  return true;
}
function similarX(x) {
  const L = S.sr.items
    .filter((y, i) => i != S.sri && y.type == x.type)
    .slice(0, 3)
    .map((y) => ({ type: y.type, id: y.id, why: y.why }));
  if (x.type == "act") {
    const o = itm(x);
    return similar(o).map((a) => ({ type: "act", id: a.id, why: "" }));
  }
  if (x.type == "ch")
    return CHM.filter((c) => c.id != x.id)
      .slice(0, 3)
      .map((c) => ({ type: "ch", id: c.id, why: "" }));
  return L.length
    ? L
    : PLACES.filter((p) => p.id != x.id)
        .slice(0, 3)
        .map((p) => ({ type: "pl", id: p.id, why: "" }));
}
function srView() {
  if (S.sbusy)
    return '<div class="card" role="status"><p style="margin:0;color:var(--tx)">جارٍ فهم طلبك وترتيب أنسب التجارب...</p></div>';
  const r = S.sr;
  if (!r) return "";
  const head = `<div style="margin:24px 0 8px">${r.ai ? '<span class="tag">بحث ذكي</span>' : ""}<h2 style="margin:8px 0 0">نتائج «${esc(S.sq)}»</h2></div>${r.ai && r.intent && (r.intent.minutes || (r.intent.social && r.intent.social != "any") || (r.intent.place && r.intent.place != "any")) ? `<div style="margin-bottom:8px">${r.intent.minutes ? `<span class="tag">${+r.intent.minutes || ""} دقيقة</span> ` : ""}${r.intent.social && r.intent.social != "any" ? `<span class="tag">${{ solo: "فردي", friends: "مع الأصدقاء", family: "مع العائلة" }[r.intent.social] || ""}</span> ` : ""}${r.intent.place && r.intent.place != "any" ? `<span class="tag">${{ indoor: "داخلي", outdoor: "خارجي" }[r.intent.place] || ""}</span>` : ""}</div>` : ""}`;
  if (!r.items.length || S.sri >= r.items.length)
    return (
      head +
      `<div class="empty"><h3>${r.items.length ? "لا توجد بدائل أخرى" : "لم نجد نتيجة مناسبة"}</h3><p>جرّب وصفاً مختلفاً أو عدّل اهتماماتك.</p><div class="row" style="margin-top:16px"><button class="btn sec" onclick="go('int')">عدّل اهتماماتك</button><button class="btn sec" onclick="S.sr=null;rr()">مسح النتائج</button></div></div>`
    );
  const top = r.items[S.sri],
    rest = r.items.filter((x, i) => i > S.sri),
    types = [...new Set(rest.map((x) => x.type))],
    sim = similarX(top);
  const adj =
    (S.srj || 0) >= 3
      ? `<div role="status" class="card"><p style="margin:0 0 8px;font-weight:600">يبدو أن هذي الاقتراحات ما تناسبك. تحب نضبط تفضيلاتك؟</p><div class="row"><button class="btn sec" onclick="S.srj=0;go('int')">عدّل اهتماماتك</button><button class="btn gh" onclick="S.srj=0;rr()">كمّل بدون تعديل</button></div></div>`
      : "";
  return (
    head +
    adj +
    srTop(top) +
    (sim.length ? `<h2>اقتراحات مشابهة</h2>${sim.map(anyCard).join("")}` : "") +
    types
      .map(
        (t) =>
          `<h2>${TN[t]}</h2>${rest
            .filter((x) => x.type == t)
            .map(anyCard)
            .join("")}`,
      )
      .join("")
  );
}
function searchBar() {
  const ex = [
    gn("طفشانة وأبغى شيء أسويه في البيت", "طفشان وأبغى شيء أسويه في البيت", "طفشان وأبغى شيء أسويه في البيت"),
    "عندي نص ساعة وأبغى أجرب شيء جديد",
    "أبغى مكان هادي أروح له مع " + gn("صديقتي", "صديقي", "صديق"),
  ];
  return `<div class="card sm"><label for="sq" class="lb" style="margin:0 0 8px">${S.as == "pl" ? "ابحث عن مكان لنشاط" : "ابحث بكلماتك"}</label><div class="smi"><input id="sq" type="search" aria-label="ابحث عن نشاط أو تحدٍّ أو مكان" placeholder="${S.as == "pl" ? "مثال: ملعب بادل، مسبح، مسار مشي" : "وش تبغى تسوي اليوم؟"}" value="${esc(S.sq || "")}" oninput="S.sq=this.value" onkeydown="if(event.key=='Enter')runSearch()"><button class="btn" style="width:auto;padding:0 20px;flex:none" ${S.sbusy ? "disabled" : ""} onclick="runSearch()">ابحث</button></div><div class="chs">${ex.map((t, i) => `<span class="chip" onclick="runSearch(EXS[${i}])">${t}</span>`).join("")}</div><p style="margin:8px 0 0;font-size:calc(14px*var(--ts,1))">قد يُعالَج نص بحثك وحده بخدمة ذكاء اصطناعي لفهم قصدك، ولا نرسل أي بيانات أخرى.</p></div>`;
}
let EXS = [];
/* ===== Activities hub ===== */
const COLS = [
  ["جرّب شيئًا جديدًا", (a) => /new/.test((ADX[a.id] || {}).c || "")],
  ["تجارب غير معتادة", (a) => /unusual/.test((ADX[a.id] || {}).c || "")],
  ["أفكار لوقت الفراغ", (a) => a.m <= 20],
  ["تجارب مع الأصدقاء", (a) => /friends/.test(TG[a.id] || "") || (ADX[a.id] || {}).g == "group"],
];
const snz = () => {
  const m = new Date().getMonth() + 1;
  return [11, 12, 1, 2].includes(m) ? "winter" : [6, 7, 8, 9].includes(m) ? "summer" : "mild";
};
function colRow(t, f, note) {
  const day = Math.floor(Date.now() / 864e5);
  const sn_ = colRow.seen || (colRow.seen = new Set());
  let L0 = ACTS.filter((a) => !S.dis.includes(a.id) && f(a));
  const fr = L0.filter((a) => !sn_.has(a.id));
  if (fr.length >= 3) L0 = fr;
  const L = L0.sort(
    (a, b) =>
      (S.interests.includes(b.i) ? 3 : 0) +
      ((b.id * 7 + day) % 5) * 0.2 -
      ((S.interests.includes(a.i) ? 3 : 0) + ((a.id * 7 + day) % 5) * 0.2),
  ).slice(0, 6);
  L.forEach((a) => sn_.add(a.id));
  if (!L.length) return "";
  return `<h2>${t}</h2>${note ? `<p style="margin:-8px 0 8px;font-size:calc(14px*var(--ts,1))">${note}</p>` : ""}<div class="hrow">${L.map((a) => `<button class="mini" onclick="startA(${a.id},0)"><span class="tag">${a.m} دقيقة</span><b>${a.t}</b></button>`).join("")}</div>`;
}
function surprise() {
  const L = ACTS.filter((a) => !S.dis.includes(a.id) && a.m <= 45);
  const a = L[Math.floor(Math.random() * L.length)];
  M(
    `<h2 style="margin-top:0">نشاط مفاجأة</h2><p>جرّب شيئاً لا تختاره عادةً. جاهز؟</p><button class="btn" style="margin-top:16px" onclick="rev(${a.id})">اكشف النشاط</button><button class="btn gh" onclick="M()">ليس الآن</button>`,
  );
}
function rev(id) {
  const a = ACTS.find((x) => x.id == id);
  M(
    `<h2 style="margin-top:0">${a.t}</h2><p>${adesc(a)}</p><p>${a.m} دقيقة</p><button class="btn" style="margin-top:16px" onclick="M();startA(${id},0)">عرض التفاصيل</button><button class="btn sec" style="margin-top:8px" onclick="surprise()">غيّره</button>`,
  );
}
function discTab() {
  const c = S.acat || "ind",
    sn = snz();
  return `${srView()}<div class="row" style="margin-top:24px"><button class="btn sec" onclick="surprise()">فاجئني بنشاط</button><button class="btn sec" onclick="openSC('cu')">أضيف نشاطًا من اختياري</button></div>${((colRow.seen = new Set()), "")}${COLS.map(([t, f]) => colRow(t, f)).join("")}${colRow("تجارب موسمية", (a) => (sn == "summer" ? !a.o : !!a.o), { winter: "أجواء الشتاء: الخروج مناسب", summer: "أجواء الصيف الحارّة: نفضّل الأنشطة الداخلية", mild: "أجواء معتدلة: الخروج مناسب" }[sn])}<p style="margin:16px 0 0;font-size:calc(14px*var(--ts,1))">مجموعات منتقاة من فريق التحرير حسب اهتماماتك والموسم، وليست بيانات رواج مباشرة.</p>
<h2>تصفّح حسب النوع</h2><div>${Object.entries(CAT)
    .map(([k, v]) => `<span class="chip ${c == k ? "on" : ""}" onclick="S.acat='${k}';rr()">${v}</span>`)
    .join("")}</div>${ACTS.filter((a) => catOf(a) == c)
    .map((a) => actCard(a))
    .join("")}`;
}
function activities() {
  if (S.guest) return `<div class="scr">${locked()}</div>`;
  const a = S.as || "disc";
  EXS = [
    gn("طفشانة وأبغى شيء أسويه في البيت", "طفشان وأبغى شيء أسويه في البيت", "طفشان وأبغى شيء أسويه في البيت"),
    "عندي نص ساعة وأبغى أجرب شيء جديد",
    "أبغى مكان هادي أروح له مع " + gn("صديقتي", "صديقي", "صديق"),
  ];
  return `<div class="scr fade"><h1>الأنشطة</h1>${searchBar()}<div class="tabs" role="tablist" aria-label="أقسام الأنشطة">${ATABS.map(([k, l]) => `<button class="tab" role="tab" aria-selected="${a == k}" onclick="setAs('${k}')">${l}</button>`).join("")}</div>${a == "ch" ? chTab() : a == "pl" ? placesTab() : a == "foc" ? focTab() : a == "sched" ? schTab() : a == "cust" ? custTab() : discTab()}</div>`;
}
function applyT() {
  const h = document.documentElement;
  const dk =
    (S.theme || "system") == "dark" ||
    ((S.theme || "system") == "system" && matchMedia("(prefers-color-scheme: dark)").matches);
  h.dataset.theme = dk ? "dark" : "light";
  h.style.colorScheme = dk ? "dark" : "light";
  const sy = Math.min(2, (parseFloat(getComputedStyle(h).fontSize) || 16) / 16);
  h.style.setProperty("--ts", Math.max(S.ts || 1, S.a11y && S.a11y.lt ? 1.3 : 1) * sy);
  ["hc", "lt", "rm", "si", "lb", "fx", "sr", "cm"].forEach((k) =>
    h.classList.toggle("a-" + k, !!(S.a11y && S.a11y[k])),
  );
}
const V = [home, activities, profile];
/* ===== Public invitation page (?invite=<id>): opened by the invitee, no account needed.
   It reads and answers one invitation through two database functions (get_invitation / respond_invitation). ===== */
const INVQ = new URLSearchParams(location.search).get("invite");
let INV = INVQ ? { id: INVQ, st: "load", name: "" } : null;
async function invLoad() {
  if (!UUID.test(INV.id)) return ((INV.st = "gone"), render());
  if (!SBC) return ((INV.st = "err"), render());
  const { data, error } = await SBC.rpc("get_invitation", { p_invitation_id: INV.id });
  INV.st = error ? "err" : data ? "ok" : "gone";
  INV.d = data;
  if (data && data.invitee_name && !INV.name) INV.name = data.invitee_name;
  render();
}
async function invAnswer(v) {
  if (INV.busy) return;
  INV.busy = true;
  render();
  const { data, error } = await SBC.rpc("respond_invitation", { p_invitation_id: INV.id, p_response: v, p_name: INV.name });
  INV.busy = false;
  if (error || !data) {
    INV.msg = "تعذّر إرسال ردك، حاول مرة ثانية.";
    return render();
  }
  INV.d = data;
  INV.msg = data.status == v ? "" : "ما قدرنا نسجّل ردك، الدعوة ما عادت متاحة.";
  render();
}
function invPage() {
  applyT();
  const v = $("#view");
  $("#navwrap").innerHTML = "";
  document.body.dataset.main = "";
  const head = (t, p) =>
    `<div class="logo" style="margin:40px auto 16px">${STAR}</div><h1 style="text-align:center">${t}</h1>${p ? `<p style="text-align:center">${p}</p>` : ""}`,
    home = `<a class="btn gh" style="margin-top:24px" href="${location.pathname}">تعرّف على اتزان</a>`;
  if (INV.st == "load") return (v.innerHTML = `<div class="scr fade">${head("جارٍ فتح الدعوة...")}</div>`);
  if (INV.st != "ok")
    return (v.innerHTML = `<div class="scr fade">${head(
      INV.st == "gone" ? "الدعوة غير موجودة" : "تعذّر فتح الدعوة",
      INV.st == "gone" ? "تأكد من الرابط، أو اطلب من صاحب الدعوة يرسلها لك من جديد." : "تحقق من الإنترنت وحاول مرة ثانية.",
    )}${INV.st == "err" ? `<button class="btn" onclick="INV.st='load';render();invLoad()">إعادة المحاولة</button>` : ""}${home}</div>`);
  const d = INV.d,
    when = fDT(Date.parse(d.scheduled_at)),
    place = d.place_name || (d.location_type == "other" && d.location_text) || (d.location_type == "near" ? "قريب من صاحب الدعوة" + (d.location_text ? " (" + d.location_text + ")" : "") : ""),
    done = { accepted: "سجّلنا قبولك، نشوفك هناك!", declined: "سجّلنا اعتذارك، وشكرًا على ردك." }[d.status];
  const info = `<div class="card" style="margin-top:16px"><h3>${esc(d.title)}</h3>${d.description ? `<p style="margin:4px 0 0">${esc(d.description)}</p>` : ""}<p style="margin:16px 0 0;color:var(--tx)">${ic("clock")}${when}</p><p style="margin:8px 0 0;color:var(--tx)">${d.duration_minutes} دقيقة</p>${place ? `<p style="margin:8px 0 0;color:var(--tx)">${ic("pin")}${esc(place)}</p>` : ""}</div>`;
  let act;
  if (d.status == "cancelled") act = `<div class="card" role="status"><p style="margin:0">ألغى صاحب الدعوة هذه الدعوة.</p></div>`;
  else if (!d.open) act = `<div class="card" role="status"><p style="margin:0">انتهى موعد هذا النشاط، فما عاد ممكن الرد على الدعوة.</p></div>`;
  else
    act = `${done ? `<div class="card" role="status"><p style="margin:0;font-weight:700">${done}</p><p style="margin:8px 0 0">تقدر تغيّر ردك قبل الموعد.</p></div>` : ""}
<label class="lb" for="ivn">اسمك (اختياري)</label><input id="ivn" maxlength="40" autocomplete="name" placeholder="عشان يعرف صاحب الدعوة مين رد" value="${esc(INV.name)}" oninput="INV.name=this.value">
${INV.msg ? `<p role="alert" class="er">${INV.msg}</p>` : ""}
<div class="xf"><button class="btn" ${INV.busy ? "disabled" : ""} onclick="invAnswer('accepted')">${d.status == "accepted" ? "قبلت الدعوة ✓" : "أقبل الدعوة"}</button><button class="btn sec" style="margin-top:8px" ${INV.busy ? "disabled" : ""} onclick="invAnswer('declined')">${d.status == "declined" ? "اعتذرت ✓" : "أعتذر"}</button></div>`;
  v.innerHTML = `<div class="scr fade xsc">${head("دعوة من " + esc(d.inviter_name || "صديق"), "لنشاط بعيد عن الشاشات في تطبيق اتزان")}${info}${act}${home}</div>`;
}
function render() {
  if (INV) return invPage();
  applyT();
  document.body.dataset.main = S.step == "main" ? "1" : "";
  document.body.dataset.sec = secOf();
  const v = $("#view"),
    n = $("#navwrap");
  if (S.step == "main") {
    v.innerHTML = V[S.tab]();
    try {
      const t = v.querySelector(".tab[aria-selected=true]"),
        r = t && t.parentNode;
      if (r) {
        const a = t.getBoundingClientRect(),
          b = r.getBoundingClientRect();
        r.scrollLeft += a.left + a.width / 2 - (b.left + b.width / 2);
      }
    } catch (e) {}
    const ex = n.querySelector("nav");
    if (ex) {
      ex.style.setProperty("--i", S.tab);
      ex.querySelectorAll("button").forEach((b, i) => {
        b.classList.toggle("on", i == S.tab);
        b.setAttribute("aria-current", i == S.tab);
      });
      return;
    }
    n.innerHTML = `<nav aria-label="التنقل" style="--i:${S.tab}"><div class="bub"></div>${TABS.map((t, i) => `<button class="${i == S.tab ? "on" : ""}" aria-label="${t}" aria-current="${i == S.tab}" onclick="S.tab=${i};render()"><svg viewBox="0 0 24 24">${ICO[[0, 2, 4][i]]}</svg>${t}</button>`).join("")}</nav>`;
  } else {
    n.innerHTML = "";
    v.innerHTML = {
      splash,
      ob,
      auth,
      otp,
      int,
      ds,
      fs: fview,
      ex: xview,
      fav: favview,
      pl: plview,
      ep: epview,
      np: npview,
      gd: gdview,
      pf: pfview,
      cv: cvview,
      sc: scview,
      sd: sdview,
      sl: slview,
      sv: svview,
      ph: phview,
    }[S.step]();
  }
  const s = v.querySelector(".scr");
}
const _r = render;
render = function () {
  _r();
  enh();
};
render();
if (INV) invLoad();

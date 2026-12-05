// Telegram webhook for the منصة أستاذ عاطف الجندي bot.
// Netlify Function (Node 18+). Token and secret come from Netlify environment variables only.
const SITE = "hassantarek1.space";
const ADMIN = "@H_2626_H";
const TEACHER = "أستاذ عاطف الجندي";

const A = {
  greet:
    "أهلاً بيك 👋\nأنا بوت منصة أستاذ عاطف الجندي. اسألني عن:\n• إزاي تدخل المنصة\n• الكود بتاعك\n• المحاضرات المتاحة\n\nللتواصل مع الإدارة: " + ADMIN,
  enter:
    "خطوات الدخول 👇\n1. افتح " + SITE + "\n2. اختار «بوابة الطالب»\n3. اكتب كود الدخول (٦ أرقام) اللي معاك\n4. المحاضرات هتفتح على طول\n\nولو اسمك متسجل عند الإدارة تقدر تدخل برقم موبايلك من «الدخول المباشر».",
  code_from:
    "الكود بيجي من " + TEACHER + " نفسه، مش من البوت.\nلو معاكش كود، كلمه أو كلم إدارة المنصة وهو اللي بيسلم الأكواد.",
  code_uses:
    "كل كود له عدد مرات دخول محدود، وكل تحقق ناجح من الكود بيتحسب دخول واحد.\nلو الكود خلص عدده، محتاج كود جديد من " + TEACHER + ".",
  code_wrong:
    "لو ظهر «كود الدخول غير صحيح»:\n• راجع الأرقام واحدة واحدة (٦ أرقام)\n• اتأكد إنك مش بتحط مسافات قبل أو بعد الكود\n• جرّب تاني\n\nولو فضل غلط، يبقى الكود مش بتاعك — كلم " + TEACHER + ".",
  code_used:
    "لو ظهر إن الكود مستنفد أو عدده خلص، يبقى استخدمته أكبر من المسموح.\nاطلب كود جديد من " + TEACHER + ".",
  direct:
    "الدخول المباشر للطلاب المسجلين بدون كود:\nمن «بوابة الطالب» اختار «الدخول المباشر» واكتب رقم الموبايل أو المعرّف اللي اتسجل بيه عند الإدارة.\n\nشرط إن الإدارة تكون فعّلت حسابك. لو ظهر إن الحساب مش مفعّل، تواصل مع الإدارة: " + ADMIN,
  request:
    "لو معاكش كود ومش متسجل:\nمن «بوابة الطالب» اختار «سجّل بياناتك لطلب الدخول بدون كود»، واكتب اسمك كامل ورقم موبايلك.\nالطلب بيظهر عند الإدارة «قيد المراجعة»، وأول ما يتفعّل تقدر تدخل برقمك.",
  lectures:
    "المحاضرات المتاحة على المنصة:\n• أولى ثانوي وتانية ثانوي\n• نحو وصرف وبلاغة وباقي المواد\n\nالفيديوهات بتظهر بعد ما تدخل بالكود أو بالدخول المباشر.",
  no_lectures:
    "لو دخلت ومفيش محاضرات ظاهرة:\n• اتأكد إن الكود قبلته المنصة وظهرلك إن الدخول تم\n• جرّب تعمل تحديث للصفحة\n• لو لسه، يبقى حسابك محتاج تفعيل من الإدارة — كلم " + ADMIN,
  video: "في فيديو شرح للمنصة على الصفحة الأولى في " + SITE + " — بيوضح الدخول وإزاي تلاقي المحاضرات.",
  price: "الأسعار والاشتراك مش عندي، بيتحدد من الإدارة.\nتواصل مع الإدارة: " + ADMIN,
  contact: "تواصل مع الإدارة: " + ADMIN + "\nأما أكواد الدخول فبتاخدها من " + TEACHER + ".",
  password: "مفيش باسورد للطالب — الدخول بكود الدخول أو برقم الموبايل المسجل عند الإدارة.",
  phone:
    "الموقع شغال من الموبايل عادي، افتح " + SITE + " من المتصفح (كروم أو سفاري).\nولو مش فاتح، جرّب تقفل الواي فاي وتفتح من الداتا.",
  thanks: "العفو 🌹 ولو احتجت أي حاجة عن المنصة أنا موجود.",
  offtopic:
    "أنا بوت المنصة بس، فمش هقدر أساعدك في ده 🙏\nلو عندك سؤال عن الدخول أو الكود أو المحاضرات، اسألني.\nولأي حاجة تانية: الإدارة " + ADMIN,
  unknown: "مش متأكد من الإجابة دي.\nتواصل مع الإدارة: " + ADMIN,
};

const RULES = [
  ["code_wrong", 5, ["كود غير صحيح", "الكود غلط", "كود غلط", "بيقول كود غير", "مش بيقبل الكود", "الكود مش شغال", "الكود مش مظبوط"]],
  ["code_used", 5, ["مستنفد", "خلص", "عدد الاستخدام", "استخدمت الكود", "الكود انتهي", "استهلك"]],
  ["code_from", 4, ["الاكواد", "اكواد", "اجيب الكود منين", "منين الكود", "فين الكود", "مفيش كود", "معنديش كود", "مش معايا كود", "عايز كود", "محتاج كود", "الكود بتاعي", "كود الدخول بتاع", "اجيب كود"]],
  ["enter", 4, ["ادخل المنصه", "ازاي ادخل", "ازاى ادخل", "طريقه الدخول", "خطوات الدخول", "الدخول للمنصه", "افتح المنصه", "ادخل ازاي", "دخول المنصه", "ازاي اسجل", "ازاى اسجل", "اعمل حساب"]],
  ["direct", 4, ["دخول مباشر", "بدون كود", "من غير كود", "برقم الموبايل", "برقمي"]],
  ["request", 4, ["طلب دخول", "سجل بياناتي", "تسجيل بيانات", "قيد المراجعه", "لسه مش متفعل", "حسابي مش متفعل", "متفعلش", "مش متفعل"]],
  ["no_lectures", 5, ["مفيش محاضرات", "مش لاقي محاضرات", "المحاضرات مش ظاهره", "مش شايف محاضرات", "المحاضرات فاضيه", "مفيش فيديوهات", "مش لاقي المحاضره"]],
  ["lectures", 4, ["المحاضرات", "محاضره", "محاضرات", "المواد", "المنهج", "شرح", "فيديوهات", "فيديو المحاضره", "التيرم", "اولي ثانوي", "اولى ثانوي", "تانيه ثانوي", "تانية ثانوي", "نحو", "صرف", "بلاغه", "بلاغة"]],
  ["video", 3, ["فيديو شرح", "شرح المنصه", "فيديو المنصه", "شرح الموقع"]],
  ["price", 5, ["السعر", "سعر", "بكام", "الاشتراك", "اشترك", "فلوس", "دفع", "مصاريف", "كوبون", "خصم"]],
  ["password", 4, ["باسورد", "كلمه السر", "password", "كلمة المرور"]],
  ["phone", 3, ["مش فاتح", "مش بيفتح", "مش شغال عندي", "الموقع واقع", "مش بيفتحلي", "بطيء", "مش راضي يفتح", "من الموبايل", "المحمول"]],
  ["contact", 3, ["مدير المنصه", "صاحب المنصه", "مين المستر", "المستر", "مين المدير", "المدير", "مين الاستاذ", "مين المسؤول", "مين المسئول", "اكلم مين", "رقم الاستاذ", "رقم عاطف", "تواصل", "واتساب الاستاذ", "الاداره", "الشكاوي"]],
  ["thanks", 2, ["شكرا", "تسلم", "جزاك", "ربنا يكرمك", "ميرسي", "thanks"]],
];

const GREET = ["سلام عليكم", "السلام عليكم", "ازيك", "اهلا", "هاي", "hello", "hi", "صباح الخير", "مساء الخير", "start"];
const TOPIC = ["منصه", "المنصه", "كود", "الكود", "محاضره", "محاضرات", "دخول", "باسورد", "اشتراك", "الموقع", "hassantarek", "ثانوي", "نحو", "صرف", "بلاغه", "فيديو", "تسجيل", "حساب", "متفعل", "استاذ عاطف", "عاطف"];
const OFFTOPIC_HINT = ["ماتش", "كوره", "اغنيه", "فيلم", "لعبه", "بلايستيشن", "pubg", "فورتنايت", "بنت", "جيم", "نكتة", "نكته"];

const DIAC = /[\u0617-\u061A\u064B-\u0652\u0670\u06D6-\u06ED\u0640]/g;
function norm(s) {
  s = (s || "").toLowerCase().replace(DIAC, "");
  s = s.replace(/[إأآا]/g, "ا").replace(/ى/g, "ي").replace(/ؤ/g, "و").replace(/ئ/g, "ي").replace(/ة/g, "ه");
  s = s.replace(/[^\w\u0600-\u06FF\s]/g, " ");
  return s.replace(/\s+/g, " ").trim();
}

function score(t) {
  let best = null, bestS = 0;
  for (const [key, w, pats] of RULES) {
    let s = 0;
    for (const p of pats) {
      const np = norm(p);
      if (np && t.includes(np)) s += w + Math.floor(np.length / 6);
    }
    if (s > bestS) { best = key; bestS = s; }
  }
  return [best, bestS];
}

function replyKey(text, isGroup) {
  const t = norm(text);
  if (!t) return null;
  if (GREET.some((g) => (t === g || (t.length < 25 && t.includes(g)))) && t.length < 40) return "greet";
  const [key, s] = score(t);
  const onTopic = TOPIC.some((k) => t.includes(norm(k)));
  const off = OFFTOPIC_HINT.some((k) => t.includes(norm(k)));
  if (key && s >= 3 && (onTopic || s >= 5 || key === "contact" || key === "phone")) return key;
  if (key === "thanks" && s >= 2) return key;
  if (onTopic && (text.includes("?") || text.includes("؟") || ["ازاي", "ازاى", "منين", "فين", "ليه", "ممكن"].some((w) => t.includes(w)))) return "unknown";
  if (off) return "offtopic";
  if (!isGroup) return t.length < 60 ? "greet" : "unknown";
  return null;
}

async function tg(token, method, params) {
  const r = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(params),
  });
  return r.json();
}

// Free-form layer: Google Gemini (free tier). Used only when no canned rule matches.
// Falls back to the canned answer on any error, timeout or missing key.
const GEMINI_MODELS = [
  process.env.GEMINI_MODEL || "gemini-2.5-flash-lite",
  "gemini-3.5-flash",
];

const SYSTEM_PROMPT =
  "أنت بوت منصة أستاذ عاطف الجندي التعليمية (الموقع hassantarek1.space) لطلاب أولى وتانية ثانوي الأزهري. " +
  "ترد بالمصري العامي، بإيجاز شديد: ٣ أسطر كحد أقصى، من غير مقدمات ولا إيموجي كتير. " +
  "الحقائق الثابتة: الدخول من الموقع hassantarek1.space ثم «بوابة الطالب» بكود من ٦ أرقام. " +
  "الأكواد بتاخدها من أستاذ عاطف الجندي، والكود له عدد استخدامات محدود. " +
  "وفي «دخول مباشر» برقم الموبايل المسجل عند الإدارة بعد تفعيل الحساب، وفي طلب دخول بدون كود بيظهر للإدارة لحد ما يتفعل. " +
  "المحاضرات: أولى وتانية ثانوي، نحو وصرف وبلاغة وباقي المواد، وفي فيديو شرح على الصفحة الأولى. " +
  "لو السؤال مش عن المنصة، قول في سطر إنك بوت المنصة بس. " +
  "أي حاجة محتاجة إنسان (أسعار، اشتراك، تفعيل، استثناءات، شكاوى) لازم تنتهي بـ: تواصل مع الإدارة: " + ADMIN + ". " +
  "ممنوع تخترع أسعار أو مواعيد أو سياسات أو أكواد.";

async function geminiAnswer(text) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  for (const model of GEMINI_MODELS) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 6500);
    try {
      const r = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: { "content-type": "application/json", "x-goog-api-key": key },
          signal: ctrl.signal,
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents: [{ role: "user", parts: [{ text }] }],
            generationConfig: { temperature: 0.4, maxOutputTokens: 400 },
          }),
        }
      );
      clearTimeout(timer);
      if (!r.ok) continue;
      const d = await r.json();
      const parts = d?.candidates?.[0]?.content?.parts || [];
      const out = parts.map((p) => p.text || "").join("").trim();
      if (out) return out;
    } catch (e) {
      clearTimeout(timer);
    }
  }
  return null;
}

function isGreeting(text) {
  const t = norm(text);
  return GREET.some((g) => t === g || (t.length < 25 && t.includes(g)));
}

// ---------- logging (Netlify Blobs, no npm dependency) ----------
// Netlify injects NETLIFY_BLOBS_CONTEXT (base64 JSON with siteID/token/edgeURL) into functions.
// We talk to the Blobs HTTP API directly, so no package install is needed.
const STORE = "site:botlog";

// In Lambda-compatibility functions (exports.handler) Netlify passes the Blobs
// credentials on the event itself: event.blobs (base64 {url, token}) plus the
// x-nf-site-id header. Read those first, then fall back to the env var.
let EVENT_CTX = null;
let EVENT_BLOBS_SEEN = false;

function setEventCtx(event) {
  try {
    if (!event || !event.blobs) return;
    EVENT_BLOBS_SEEN = true;
    const h = {};
    for (const [k, v] of Object.entries(event.headers || {})) h[k.toLowerCase()] = v;
    const data = JSON.parse(Buffer.from(event.blobs, "base64").toString("utf8"));
    const siteID = h["x-nf-site-id"];
    if (data && data.token && siteID) {
      EVENT_CTX = {
        siteID,
        token: data.token,
        edgeURL: data.url ? String(data.url).replace(/\/$/, "") : "",
        apiURL: "https://api.netlify.com",
      };
    }
  } catch (e) {
    // ignore
  }
}

function blobCtx() {
  if (EVENT_CTX) return EVENT_CTX;
  const raw = process.env.NETLIFY_BLOBS_CONTEXT;
  if (!raw) return null;
  try {
    const j = JSON.parse(Buffer.from(raw, "base64").toString("utf8"));
    if (!j.siteID || !j.token) return null;
    const edgeURL = j.edgeURL || j.uncachedEdgeURL;
    return {
      siteID: j.siteID,
      token: j.token,
      edgeURL: edgeURL ? String(edgeURL).replace(/\/$/, "") : "",
      apiURL: String(j.apiURL || "https://api.netlify.com").replace(/\/$/, ""),
    };
  } catch (e) {
    return null;
  }
}

function blobURL(ctx, key) {
  const base = ctx.edgeURL
    ? ctx.edgeURL + "/" + ctx.siteID + "/" + STORE
    : ctx.apiURL + "/api/v1/blobs/" + ctx.siteID + "/" + STORE;
  return key ? base + "/" + encodeURIComponent(key) : base;
}

let LAST_ERR = "";

function putURL(ctx, key, useApi) {
  const base = (useApi || !ctx.edgeURL)
    ? ctx.apiURL + "/api/v1/blobs/" + ctx.siteID + "/" + STORE
    : ctx.edgeURL + "/" + ctx.siteID + "/" + STORE;
  return base + "/" + encodeURIComponent(key);
}

async function blobSet(key, obj) {
  const ctx = blobCtx();
  if (!ctx) {
    LAST_ERR = "no context";
    return false;
  }
  const body = JSON.stringify(obj);
  const tries = ctx.edgeURL ? [false, true] : [true];
  for (const useApi of tries) {
    try {
      const r = await fetch(putURL(ctx, key, useApi), {
        method: "PUT",
        headers: { authorization: "Bearer " + ctx.token, "content-type": "application/json" },
        body,
      });
      if (r.ok) return true;
      let t = "";
      try { t = (await r.text()).slice(0, 200); } catch (e) {}
      LAST_ERR = (useApi ? "api " : "edge ") + r.status + " " + t;
    } catch (e) {
      LAST_ERR = (useApi ? "api " : "edge ") + "error " + String(e).slice(0, 120);
    }
  }
  return false;
}

async function blobGet(key) {
  const ctx = blobCtx();
  if (!ctx) return null;
  const r = await fetch(blobURL(ctx, key), { headers: { authorization: "Bearer " + ctx.token } });
  if (!r.ok) return null;
  try { return await r.json(); } catch (e) { return null; }
}

async function blobList(prefix) {
  const ctx = blobCtx();
  if (!ctx) return [];
  const r = await fetch(blobURL(ctx) + "?prefix=" + encodeURIComponent(prefix), {
    headers: { authorization: "Bearer " + ctx.token },
  });
  if (!r.ok) return [];
  try {
    const d = await r.json();
    return (d.blobs || []).map((b) => b.key || b);
  } catch (e) {
    return [];
  }
}

async function blobDel(key) {
  const ctx = blobCtx();
  if (!ctx) return false;
  const tries = ctx.edgeURL ? [false, true] : [true];
  for (const useApi of tries) {
    try {
      const r = await fetch(putURL(ctx, key, useApi), {
        method: "DELETE",
        headers: { authorization: "Bearer " + ctx.token },
      });
      if (r.ok || r.status === 404) return true;
      LAST_ERR = (useApi ? "api " : "edge ") + "delete " + r.status;
    } catch (e) {
      LAST_ERR = (useApi ? "api " : "edge ") + "delete error " + String(e).slice(0, 120);
    }
  }
  return false;
}

async function blobStore() {
  return blobCtx() ? true : null;
}

function who(msg) {
  const f = msg.from || {};
  const name = [f.first_name, f.last_name].filter(Boolean).join(" ").trim();
  return { name: name || "طالب", username: f.username || "", id: String(f.id || "") };
}

async function logMessage(msg, key, replyText) {
  try {
    if (!(await blobStore())) return;
    const ts = Date.now();
    const w = who(msg);
    const rec = {
      ts,
      iso: new Date(ts).toISOString(),
      user_id: w.id,
      name: w.name,
      username: w.username,
      chat_id: msg.chat.id,
      chat_type: msg.chat.type,
      chat_title: msg.chat.title || "",
      text: (msg.text || msg.caption || "").slice(0, 800),
      key,
      reply: (replyText || "").slice(0, 400),
    };
    await blobSet("msg-" + String(ts).padStart(14, "0") + "-" + msg.message_id, rec);

    const ukey = "user-" + w.id;
    let u = null;
    try { u = await blobGet(ukey); } catch (e) { u = null; }
    u = u || { first: rec.iso, count: 0 };
    u.last = rec.iso;
    u.count = (u.count || 0) + 1;
    u.name = w.name;
    u.username = w.username;
    await blobSet(ukey, u);
  } catch (e) {
    // never break the bot because logging failed
  }
}

async function forwardLog(msg, replyText) {
  const chat = process.env.LOG_CHAT_ID;
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!chat || !token) return;
  try {
    const w = who(msg);
    const when = new Date().toLocaleString("ar-EG", { timeZone: "Africa/Cairo" });
    const src = msg.chat.type === "private" ? "خاص" : (msg.chat.title || "جروب");
    const out =
      "📩 " + w.name + (w.username ? " (@" + w.username + ")" : "") + " · " + src + "\n" +
      when + "\n\n" +
      (msg.text || msg.caption || "").slice(0, 700) + "\n\n" +
      "↩️ " + (replyText || "").slice(0, 300);
    await tg(token, "sendMessage", { chat_id: chat, text: out, disable_web_page_preview: true });
  } catch (e) {
    // ignore
  }
}

function esc(x) {
  return String(x == null ? "" : x)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderStats(rows, userCount, totalCount, key) {
  const K = esc(key);
  const items = rows.map((r) => {
    const when = new Date(r.ts).toLocaleString("ar-EG", { timeZone: "Africa/Cairo" });
    const src = r.chat_type === "private" ? "خاص" : (r.chat_title || "جروب");
    const del =
      '<form method="post" class="df" onsubmit="return confirm(\'تحذف الرسالة دي؟\')">' +
      '<input type="hidden" name="stats" value="' + K + '">' +
      '<input type="hidden" name="del" value="' + esc(r._k || "") + '">' +
      '<button class="d" type="submit">حذف</button></form>';
    return (
      '<div class="m">' +
      '<div class="h"><b>' + esc(r.name) + "</b>" + (r.username ? ' <span class="u">@' + esc(r.username) + "</span>" : "") +
      ' <span class="t">' + esc(when) + " · " + esc(src) + "</span>" + del + "</div>" +
      '<div class="q">' + esc(r.text) + "</div>" +
      '<div class="a">↩️ ' + esc(r.reply) + "</div>" +
      "</div>"
    );
  }).join("");
  const delAll =
    '<form method="post" class="af" onsubmit="return confirm(\'هتحذف كل الرسايل وكل العدادات نهائي. متأكد؟\')">' +
    '<input type="hidden" name="stats" value="' + K + '">' +
    '<input type="hidden" name="delall" value="1">' +
    '<button class="d2" type="submit">حذف الكل</button></form>';
  return (
    '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    "<title>سجل بوت المنصة</title><style>" +
    "body{font-family:system-ui,-apple-system,'Segoe UI',Tahoma,sans-serif;background:#0f1720;color:#e8eef5;margin:0;padding:16px}" +
    "h1{font-size:20px;margin:0 0 12px}" +
    ".stats{display:flex;gap:10px;margin-bottom:16px;flex-wrap:wrap;align-items:stretch}" +
    ".card{background:#1b2733;border-radius:12px;padding:12px 16px;flex:1;min-width:110px}" +
    ".card b{display:block;font-size:24px;color:#ffd166}" +
    ".card span{font-size:13px;color:#9fb0c0}" +
    ".m{background:#1b2733;border-radius:12px;padding:12px;margin-bottom:10px}" +
    ".h{font-size:13px;color:#9fb0c0;margin-bottom:6px;display:flex;flex-wrap:wrap;gap:8px;align-items:center}" +
    ".u{color:#5fb3ff}" +
    ".t{font-size:12px;opacity:.85}" +
    ".q{font-size:15px;line-height:1.6;white-space:pre-wrap}" +
    ".a{font-size:13px;color:#8fd694;margin-top:8px;white-space:pre-wrap;border-top:1px solid #26333f;padding-top:8px}" +
    "form{display:inline;margin:0}" +
    "button{font-family:inherit;cursor:pointer;border:0;border-radius:8px}" +
    ".d{background:#3a2530;color:#ff9aa2;font-size:12px;padding:4px 10px}" +
    ".d2{background:#c0392b;color:#fff;font-size:14px;padding:10px 16px;width:100%}" +
    ".af{display:block;margin-bottom:16px}" +
    "</style></head><body>" +
    "<h1>سجل بوت المنصة</h1>" +
    '<div class="stats">' +
    '<div class="card"><b>' + totalCount + "</b><span>إجمالي الرسائل</span></div>" +
    '<div class="card"><b>' + userCount + "</b><span>عدد الطلاب</span></div>" +
    "</div>" +
    (items ? delAll : "") +
    (items || '<div class="m">مفيش رسائل متسجلة لحد الآن.</div>') +
    "</body></html>"
  );
}

async function selfTest() {
  const out = [];
  const ctx = blobCtx();
  out.push("context: " + (ctx ? "ok (edge " + (ctx.edgeURL ? "yes" : "no") + ")" : "MISSING"));
  if (!ctx) return out.join("\n");
  const key = "selftest-" + Date.now();
  const ok = await blobSet(key, { hello: "world", ts: Date.now() });
  out.push("write: " + (ok ? "ok" : "FAILED") + (LAST_ERR ? " :: " + LAST_ERR : ""));
  try {
    const back = await blobGet(key);
    out.push("read back: " + (back ? "ok" : "null"));
  } catch (e) {
    out.push("read back error: " + String(e).slice(0, 120));
  }
  out.push("list selftest: " + (await blobList("selftest-")).length);
  return out.join("\n");
}

async function statsPage(key) {
  const expected = process.env.STATS_KEY || process.env.TELEGRAM_WEBHOOK_SECRET;
  if (!expected || key !== expected) {
    return { statusCode: 401, body: "unauthorized" };
  }
  if (!(await blobStore())) {
    const raw = process.env.NETLIFY_BLOBS_CONTEXT || "";
    let diag = "event.blobs: " + (EVENT_BLOBS_SEEN ? "present" : "absent") + " | context env: " + (raw ? "present" : "MISSING");
    try {
      const j = JSON.parse(Buffer.from(raw, "base64").toString("utf8"));
      diag += " | siteID: " + (j.siteID ? "yes" : "no") + " | token: " + (j.token ? "yes" : "no") + " | edgeURL: " + (j.edgeURL || j.uncachedEdgeURL ? "yes" : "no");
    } catch (e) {
      diag += " | cannot decode";
    }
    return { statusCode: 500, body: "storage not available. " + diag };
  }
  let msgKeys = [], userCount = 0;
  try { msgKeys = (await blobList("msg-")).sort(); } catch (e) {}
  try { userCount = (await blobList("user-")).length; } catch (e) {}
  const last = msgKeys.slice(-200).reverse();
  const rows = [];
  for (const k of last) {
    try {
      const r = await blobGet(k);
      if (r) { r._k = k; rows.push(r); }
    } catch (e) {}
  }
  return {
    statusCode: 200,
    headers: { "content-type": "text/html; charset=utf-8" },
    body: renderStats(rows, userCount, msgKeys.length, key),
  };
}

exports.handler = async (event) => {
  setEventCtx(event);
  const headers = {};
  for (const [k, v] of Object.entries(event.headers || {})) headers[k.toLowerCase()] = v;

  if (event.httpMethod !== "POST") {
    const q = event.queryStringParameters || {};
    const expectedKey = process.env.STATS_KEY || process.env.TELEGRAM_WEBHOOK_SECRET;
    if (q.selftest !== undefined && q.selftest === expectedKey) {
      return { statusCode: 200, headers: { "content-type": "text/plain; charset=utf-8" }, body: await selfTest() };
    }
    if (q.stats !== undefined) return statsPage(q.stats);
    return { statusCode: 200, body: "bot alive" };
  }

  // --- stats page actions (delete buttons): ordinary HTML form POST ---
  const ctype = String(headers["content-type"] || "");
  if (ctype.indexOf("application/x-www-form-urlencoded") !== -1) {
    let raw = event.body || "";
    if (event.isBase64Encoded) raw = Buffer.from(raw, "base64").toString("utf8");
    const f = new URLSearchParams(raw);
    const k = f.get("stats") || "";
    const expectedKey = process.env.STATS_KEY || process.env.TELEGRAM_WEBHOOK_SECRET;
    if (!expectedKey || k !== expectedKey) return { statusCode: 401, body: "unauthorized" };
    if (f.get("del")) await blobDel(f.get("del"));
    if (f.get("delall")) {
      const all = (await blobList("msg-")).concat(await blobList("user-"));
      for (const kk of all) await blobDel(kk);
    }
    return { statusCode: 303, headers: { location: "?stats=" + encodeURIComponent(k) }, body: "" };
  }

  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
  if (secret && headers["x-telegram-bot-api-secret-token"] !== secret) {
    return { statusCode: 401, body: "bad secret" };
  }
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) return { statusCode: 500, body: "no token" };

  let update = {};
  try {
    update = JSON.parse(event.body || "{}");
  } catch (e) {
    return { statusCode: 200, body: JSON.stringify({ ok: true, skipped: "bad body" }) };
  }

  const msg = update.message || update.edited_message;
  if (!msg || !msg.chat) {
    return { statusCode: 200, body: JSON.stringify({ ok: true, skipped: true }) };
  }
  const chat = msg.chat;
  const from = msg.from || {};
  const text = msg.text || msg.caption || "";
  const isGroup = chat.type === "group" || chat.type === "supergroup";
  if (from.is_bot) {
    return { statusCode: 200, body: JSON.stringify({ ok: true, skipped: "bot" }) };
  }

  const low = text.trim().toLowerCase();
  let key;
  if (low.startsWith("/contact") || low.startsWith("/admin")) key = "contact";
  else if (low.startsWith("/start") || low.startsWith("/help") || norm(text) === "start" || norm(text) === "help") key = "greet";
  else key = replyKey(text, isGroup);

  if (!key) {
    return { statusCode: 200, body: JSON.stringify({ ok: true, skipped: "off-topic" }) };
  }

  let body = A[key] || A.unknown;
  const wantsAI = key === "unknown" || (key === "greet" && !isGreeting(text));
  if (wantsAI) {
    const ai = await geminiAnswer(text);
    if (ai) body = ai;
  }

  try {
    await tg(token, "sendMessage", {
      chat_id: chat.id,
      text: body,
      reply_to_message_id: msg.message_id,
      allow_sending_without_reply: true,
      disable_web_page_preview: true,
    });
  } catch (e) {
    return { statusCode: 200, body: JSON.stringify({ ok: false, error: String(e) }) };
  }

  await logMessage(msg, wantsAI ? "ai" : key, body);
  await forwardLog(msg, body);

  return { statusCode: 200, body: JSON.stringify({ ok: true, key }) };
};

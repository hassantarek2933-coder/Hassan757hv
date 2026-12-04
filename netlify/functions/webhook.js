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

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 200, body: "bot alive" };
  }
  const secret = process.env.TELEGRAM_WEBHOOK_SECRET;
  const headers = {};
  for (const [k, v] of Object.entries(event.headers || {})) headers[k.toLowerCase()] = v;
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
  return { statusCode: 200, body: JSON.stringify({ ok: true, key }) };
};

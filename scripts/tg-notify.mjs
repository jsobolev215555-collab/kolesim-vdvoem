// Отправляет «Кадр дня» в случайный слот дня. Запускается из GitHub Actions каждые 10 минут.
const THEMES = [
  "жёлтое в городе", "тень", "руки", "отражения", "утро без спешки", "дождь за окном",
  "свет из окна", "дорога куда-то", "её смех", "что-то маленькое", "старое и тёплое",
  "жёлтый свет на стене", "плёнка и пыль", "наш стол", "чужой двор", "небо между домами"
];
const APP = "https://jsobolev215555-collab.github.io/kolesim-vdvoem/";

const token = process.env.TG_TOKEN;
const chat = process.env.TG_CHAT_ID;
const force = process.env.FORCE === "1";
if (!token || !chat) { console.log("нет TG_TOKEN или TG_CHAT_ID — пропускаю"); process.exit(0); }

const now = new Date();
const msk = new Date(now.getTime() + 3 * 3600 * 1000);
const dayNum = msk.getUTCFullYear() * 10000 + (msk.getUTCMonth() + 1) * 100 + msk.getUTCDate();
const seed = (dayNum * 9301 + 49297) % 233280;
const minutes = Math.round(9 * 60 + (seed / 233280) * 12 * 60);
const slot = Math.floor(minutes / 10);
const cur = Math.floor((msk.getUTCHours() * 60 + msk.getUTCMinutes()) / 10);

if (!force && slot !== cur) { console.log("не наш слот:", cur, "!= ", slot); process.exit(0); }

const theme = THEMES[dayNum % THEMES.length];
const text = "📸 Кадр дня · " + theme + "\n\nСними один кадр — без постановки. Покажи, что увидел.";
const body = JSON.stringify({
  chat_id: chat,
  text: text,
  reply_markup: { inline_keyboard: [[{ text: "Открыть приложение", url: APP }]] }
});

const res = await fetch("https://api.telegram.org/bot" + token + "/sendMessage", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: body
});
const out = await res.json();
console.log(out.ok ? "отправлено: " + theme : "ошибка: " + JSON.stringify(out));

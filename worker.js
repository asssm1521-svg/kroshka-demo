// Cloudflare Worker: принимает заявку с сайта и отправляет её в Telegram.
//
// Что нужно задать в Settings → Variables and Secrets (окружение Production):
//   BOT_TOKEN       (тип Secret)  токен бота от @BotFather
//   CHAT_ID         (тип Secret)  числовой ID того, кому приходят заявки
//   ALLOWED_ORIGIN  (тип Text)    адрес сайта без слэша и без пути,
//                                 например https://login.github.io
export default {
  async fetch(request, env) {
    const origin = env.ALLOWED_ORIGIN;
    if (!origin) return new Response("ALLOWED_ORIGIN is not set", { status: 500 });

    const cors = {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST") return new Response("Only POST", { status: 405, headers: cors });

    // Принимаем заявки только с нашего сайта
    if (request.headers.get("Origin") !== origin) {
      return new Response("Forbidden", { status: 403, headers: cors });
    }

    let data;
    try { data = await request.json(); }
    catch { return new Response("Bad request", { status: 400, headers: cors }); }

    // Скрытое поле-ловушка: человек его не видит, а простые боты заполняют
    if (data.website) return new Response("ok", { status: 200, headers: cors });

    const name = String(data.name || "").trim().slice(0, 100);
    const phone = String(data.phone || "").trim().slice(0, 30);
    if (name.length < 2 || phone.replace(/\D/g, "").length < 10) {
      return new Response("Bad request", { status: 400, headers: cors });
    }

    const service = String(data.service || "").trim().slice(0, 100);
    const date = String(data.date || "").trim();
    const time = String(data.time || "").trim();
    const master = String(data.master || "").trim().slice(0, 100);
    const comment = String(data.comment || "").trim().slice(0, 900);
    if ((date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) || (time && !/^\d{2}:\d{2}$/.test(time))) {
      return new Response("Bad request", { status: 400, headers: cors });
    }

    const lines = ["Новая заявка", `Имя: ${name}`, `Телефон: ${phone}`];
    if (service) lines.push(`Услуга: ${service}`);
    if (master) lines.push(`Мастер: ${master}`);
    if (comment) lines.push(`Комментарий: ${comment}`);
    if (date) {
      const [y, m, d] = date.split("-");
      lines.push(`Когда: ${d}.${m}.${y}, ${time || "любое время"}`);
    }
    const text = lines.join("\n");
    const r = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: env.CHAT_ID, text }),
    });
    return new Response(r.ok ? "ok" : "error", { status: r.ok ? 200 : 502, headers: cors });
  },
};

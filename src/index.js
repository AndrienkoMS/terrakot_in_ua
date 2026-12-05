// Worker for terrakot.in.ua
// - POST /api/contact  -> validates the form and sends a message to a Telegram group
// - everything else    -> served from the static assets in ./public
//
// Required secrets (set in the dashboard or via `wrangler secret put`):
//   TELEGRAM_BOT_TOKEN  - token from @BotFather
//   TELEGRAM_CHAT_ID    - target group chat id (negative, e.g. -1001234567890)

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact") {
      return handleContact(request, env);
    }

    // Fall back to static assets for every other path.
    return env.ASSETS.fetch(request);
  },
};

async function handleContact(request, env) {
  if (request.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  let data;
  try {
    data = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Невірний формат запиту" }, { status: 400 });
  }

  const name = String(data.name || "").trim().slice(0, 100);
  const contact = String(data.contact || "").trim().slice(0, 200);
  const message = String(data.message || "").trim().slice(0, 2000);
  const honeypot = String(data.website || "").trim(); // hidden field, humans leave it empty

  // If the honeypot is filled, it's a bot: pretend success and drop it.
  if (honeypot) {
    return Response.json({ ok: true });
  }

  if (!name || !message) {
    return Response.json(
      { ok: false, error: "Заповніть ім'я та повідомлення" },
      { status: 400 }
    );
  }

  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_CHAT_ID) {
    console.error("Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID secret");
    return Response.json(
      { ok: false, error: "Форма тимчасово недоступна" },
      { status: 500 }
    );
  }

  const text =
    `📩 Нове повідомлення з terrakot.in.ua\n\n` +
    `👤 Ім'я: ${name}\n` +
    `📞 Контакт: ${contact || "—"}\n\n` +
    `💬 ${message}`;

  const tg = await fetch(
    `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: env.TELEGRAM_CHAT_ID,
        text,
        disable_web_page_preview: true,
      }),
    }
  );

  if (!tg.ok) {
    console.error("Telegram error:", await tg.text());
    return Response.json(
      { ok: false, error: "Не вдалося надіслати повідомлення" },
      { status: 502 }
    );
  }

  return Response.json({ ok: true });
}

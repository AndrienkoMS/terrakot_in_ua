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

// In-memory rate limit store (per isolate)
const rateLimitStore = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minute
  const maxRequests = 5;

  const record = rateLimitStore.get(ip);
  if (!record) {
    rateLimitStore.set(ip, { count: 1, resetTime: now + windowMs });
    return { allowed: true, remaining: maxRequests - 1, resetTime: now + windowMs };
  }

  if (now > record.resetTime) {
    // Window expired, reset
    rateLimitStore.set(ip, { count: 1, resetTime: now + windowMs });
    return { allowed: true, remaining: maxRequests - 1, resetTime: now + windowMs };
  }

  if (record.count >= maxRequests) {
    return { allowed: false, remaining: 0, resetTime: record.resetTime };
  }

  record.count++;
  return { allowed: true, remaining: maxRequests - record.count, resetTime: record.resetTime };
}

function validateContact(contact) {
  if (!contact || !contact.trim()) {
    return { valid: false, error: "Вкажіть телефон або email" };
  }

  const cleaned = contact.trim();

  // Email validation
  if (cleaned.includes('@')) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleaned)) {
      return { valid: false, error: "Невірний формат email" };
    }
    return { valid: true };
  }

  // Phone validation (Ukrainian formats)
  const phoneCleaned = cleaned.replace(/[\s\-\(\)]/g, '');
  const phonePatterns = [
    /^\+380\d{9}$/,      // +380XXXXXXXXX
    /^380\d{9}$/,        // 380XXXXXXXXX
    /^0\d{9}$/           // 0XXXXXXXXX
  ];

  if (!phonePatterns.some(p => p.test(phoneCleaned))) {
    return { valid: false, error: "Невірний формат телефону (наприклад: +380 50 123 45 67)" };
  }

  return { valid: true };
}

async function handleContact(request, env) {
  if (request.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  // Rate limiting
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const rateLimit = checkRateLimit(ip);

  if (!rateLimit.allowed) {
    const retryAfter = Math.ceil((rateLimit.resetTime - Date.now()) / 1000);
    return Response.json(
      { ok: false, error: "Забагато запитів. Спробуйте пізніше." },
      {
        status: 429,
        headers: {
          'Retry-After': String(retryAfter),
          'X-RateLimit-Limit': '5',
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': String(Math.ceil(rateLimit.resetTime / 1000))
        }
      }
    );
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

  // Server-side validation
  if (!name) {
    return Response.json(
      { ok: false, error: "Вкажіть ваше ім'я" },
      { status: 400 }
    );
  }

  if (name.length < 2) {
    return Response.json(
      { ok: false, error: "Ім'я занадто коротке" },
      { status: 400 }
    );
  }

  const contactValidation = validateContact(contact);
  if (!contactValidation.valid) {
    return Response.json(
      { ok: false, error: contactValidation.error },
      { status: 400 }
    );
  }

  if (!message) {
    return Response.json(
      { ok: false, error: "Вкажіть повідомлення" },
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
    `📞 Контакт: ${contact}\n\n` +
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

  return Response.json({ ok: true }, {
    headers: {
      'X-RateLimit-Limit': '5',
      'X-RateLimit-Remaining': String(rateLimit.remaining),
      'X-RateLimit-Reset': String(Math.ceil(rateLimit.resetTime / 1000))
    }
  });
}
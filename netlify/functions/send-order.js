// Отправляет заказ в Telegram. Основной поток заказов идёт через chat.js,
// эта функция оставлена как отдельная точка отправки.
exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return { statusCode: 500, body: "Telegram variables are not set" };
  }

  let table, items;
  try {
    ({ table, items } = JSON.parse(event.body || "{}"));
  } catch (e) {
    return { statusCode: 400, body: "Invalid JSON" };
  }
  if (!table || !items) {
    return { statusCode: 400, body: "table and items are required" };
  }

  const list = Array.isArray(items)
    ? items.map((i) => (typeof i === "string" ? i : `${i.name} × ${i.qty || 1}`)).join("\n")
    : String(items);

  const text = `🔔 Новый заказ!\nСтол: ${String(table).slice(0, 20)}\n\n${list}`;

  const url = `https://api.telegram.org/bot${token}/sendMessage`;

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text }),
  });

  if (!response.ok) {
    console.error("Telegram error", response.status);
    return { statusCode: 500, body: "Failed to send" };
  }

  return { statusCode: 200, body: "OK" };
};

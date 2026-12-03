export async function onRequestPost({ request, env }) {
  const origin = request.headers.get("Origin") || "";
  const allowed = ["https://vintageisland.capital", "https://www.vintageisland.capital", "https://vintage-island-website.pages.dev"];
  if (origin && !allowed.includes(origin)) return json({ error: "Origin not allowed." }, 403);
  if (!env.RESEND_API_KEY || !env.RESEND_FROM_EMAIL) {
    return json({ error: "Contact form is not configured yet." }, 503);
  }

  let data;
  try { data = await request.json(); } catch { return json({ error: "Invalid request." }, 400); }

  // Honeypot: silently accept bot submissions without sending email.
  if (typeof data.company === "string" && data.company.trim()) return json({ ok: true });

  const name = clean(data.name, 120);
  const email = clean(data.email, 254);
  const message = clean(data.message, 5000);
  if (!name || !email || !message || data.consent !== true) {
    return json({ error: "Please complete all fields and accept the Privacy Policy." }, 400);
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: "Please enter a valid email address." }, 400);

  const subject = "New contact message — Vintage Island";
  const text = `New message from the Vintage Island website\n\nName: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;
  const sent = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Authorization": `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: env.RESEND_FROM_EMAIL,
      to: ["oandreduarte@gmail.com"],
      reply_to: email,
      subject,
      text
    })
  });
  if (!sent.ok) return json({ error: "Message could not be sent. Please try again later." }, 502);
  return json({ ok: true });
}

function clean(value, max) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}
function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" }
  });
}
import { branches, treatments, quote, nowIST } from "../src/data/catalog.js";
export default async function handler(req, res) {
  const reply = (code, message) => res.status(code).json({ message });
  if (req.method !== "POST") return reply(405, "POST required");
  if (req.headers["content-type"]?.split(";")[0] !== "application/json")
    return reply(415, "JSON required");
  const {
    branch,
    name,
    phone,
    kind,
    date,
    time,
    service,
    extras = [],
    note = "",
    website,
  } = req.body || {};
  const b = branches.find((x) => x.id === branch);
  const booking = kind === "booking";
  if (
    !b ||
    website ||
    !["booking", "contact", "feedback"].includes(kind) ||
    typeof name !== "string" ||
    !name.trim() ||
    name.length > 60 ||
    typeof phone !== "string" ||
    !/^\d{10}$/.test(phone) ||
    typeof note !== "string" ||
    note.length > 600 ||
    (!booking && !note.trim())
  )
    return reply(400, "Please check your details.");
  if (booking) {
    const stamp = date + "T" + time;
    if (
      !/^\d{4}-\d\d-\d\dT([01]\d|2[0-3]):[0-5]\d$/.test(stamp) ||
      !Number.isFinite(Date.parse(stamp + "Z")) ||
      new Date(stamp + "Z").toISOString().slice(0, 16) !== stamp ||
      stamp <= nowIST()
    )
      return reply(400, "Choose a future time in India.");
    if (
      !["oil", "t1", "help"].includes(service) ||
      !Array.isArray(extras) ||
      extras.length > 2 ||
      extras.some((x) => !b.menu || !["t2", "t3"].includes(x))
    )
      return reply(400, "Check your treatment.");
  }
  const { BOOKING_EMAIL, MAIL_FROM, RESEND_API_KEY } = process.env;
  if (!BOOKING_EMAIL || !MAIL_FROM || !RESEND_API_KEY)
    return reply(
      503,
      "Email is not configured yet. Please call or use WhatsApp.",
    );
  const text = [
    b.name,
    name,
    phone,
    booking && date + " " + time + " IST",
    booking &&
      [service, ...extras]
        .map(
          (id) => treatments.find((t) => t.id === id)?.name || "Help me choose",
        )
        .join(", "),
    booking && quote(b, service, extras),
    note,
  ]
    .filter(Boolean)
    .join("\n");
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + RESEND_API_KEY,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: MAIL_FROM,
        to: [BOOKING_EMAIL],
        subject: "Sparsh " + kind + " • " + b.area,
        text,
      }),
      signal: AbortSignal.timeout(9000),
    });
    if (r.ok)
      return reply(
        200,
        booking
          ? "Request sent. Please wait for the centre to confirm your time."
          : "Thank you. Your message was submitted.",
      );
  } catch {}
  return reply(502, "Could not verify delivery. Please contact the centre.");
}

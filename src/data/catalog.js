export const branches = [
  ["Andheri West", "Karma Sparsh", "8828941196", "Mumbai"],
  ["Byculla East", "Oshoo Sparsh", "9892119652", "Mumbai"],
  ["Vashi", "Nakshatra Sparsh", "8452871196", "Navi Mumbai"],
  ["Dombivli West", "Sparsh Massage Center", "8828119688", "Thane district"],
].map(([area, name, phone, city], i) => ({
  area,
  name,
  phone,
  city,
  id: area.toLowerCase().replace(" ", "-"),
  image: "/images/b" + i + ".webp",
  menu: i === 3,
  pin: "",
}));
export const treatments = [
  [
    "Full Body Oil",
    999,
    60,
    "oil",
    "Long, flowing strokes with a smooth glide.",
  ],
  [
    "Full Body Cream",
    1200,
    60,
    "t1",
    "A richer texture for a slower, more deliberate massage.",
  ],
  ["Steam Bath", 200, 15, "t2", "Add a short steam session to your visit."],
  [
    "Cupping Therapy",
    499,
    15,
    "t3",
    "Ask your therapist about this optional suction treatment.",
  ],
].map(([name, price, time, id, copy]) => ({ name, price, time, id, copy }));
export function quote(branch, service, extras = []) {
  if (!branch?.menu || !["oil", "t1"].includes(service))
    return "Confirm price and duration with the centre";
  const items = treatments.filter(
    (t) =>
      t.id === service ||
      (["t2", "t3"].includes(t.id) && extras.includes(t.id)),
  );
  return (
    items.reduce((n, t) => n + t.time, 0) +
    " min · ₹" +
    items.reduce((n, t) => n + t.price, 0).toLocaleString("en-IN")
  );
}
export const nowIST = () =>
  new Date(Date.now() + 19800000).toISOString().slice(0, 16);
export const pages = {
  "": "Home",
  about: "About",
  branches: "Branches",
  treatments: "Treatments",
  clients: "Our Clients",
  contact: "Contact",
  faq: "FAQs",
  privacy: "Privacy",
  ...Object.fromEntries(branches.map((b) => [b.id, b.area])),
};
export const faq = [
  [
    "Which centre should I choose?",
    "Choose the area closest to you. Ask the team for the exact entrance and opening hours before travelling.",
  ],
  [
    "Is my appointment confirmed?",
    "The team will call or message you to confirm the price and time. A request does not reserve a slot.",
  ],
  [
    "Who provides the massage?",
    "Dombivli West offers male-to-male massage. Ask other centres about therapist availability.",
  ],
  [
    "Are rates the same everywhere?",
    "The published menu applies to Dombivli West. Ask other centres for current rates.",
  ],
  [
    "Can I take a shower?",
    "Dombivli West has a shower. Confirm facilities at other locations before your visit.",
  ],
  [
    "Are home visits available?",
    "Dombivli West offers on-site sessions only. Contact other branches directly.",
  ],
  [
    "How can I reschedule?",
    "Call your centre with your name, original time and preferred new time.",
  ],
];

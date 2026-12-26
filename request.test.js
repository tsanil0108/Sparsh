import test from "node:test";
import assert from "node:assert/strict";
import handler from "./api/request.js";
import { branches, quote } from "./src/data/catalog.js";
test("estimates", () => {
  assert.equal(quote(branches[3], "oil", ["t2", "t3"]), "90 min · ₹1,698");
  assert.equal(quote(branches[3], "t1", ["t2", "t3"]), "90 min · ₹1,899");
  assert.doesNotMatch(quote(branches[1], "oil"), /₹/);
});
test("server validation and simulated email", async (t) => {
  const send = (body) =>
    handler(
      { method: "POST", headers: { "content-type": "application/json" }, body },
      { status: (code) => ({ json: () => code }) },
    );
  const data = {
    kind: "booking",
    branch: "vashi",
    service: "oil",
    phone: "9000000000",
    name: "Test",
    date: "2099-01-01",
    time: "10:00",
  };
  assert.equal(await send({ ...data, date: "2020-01-01" }), 400);
  assert.equal(await send({ ...data, extras: ["t2"] }), 400);
  delete process.env.BOOKING_EMAIL;
  assert.equal(await send(data), 503);
  Object.assign(process.env, {
    BOOKING_EMAIL: "test@example.com",
    MAIL_FROM: "example@example.com",
    RESEND_API_KEY: "mock",
  });
  t.mock.method(globalThis, "fetch", async (url, opts) => ({
    ok: JSON.parse(opts.body).text.includes("Nakshatra Sparsh"),
  }));
  for (const kind of ["booking", "contact", "feedback"])
    assert.equal(await send({ ...data, kind, note: "Test" }), 200);
});

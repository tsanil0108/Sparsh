import React, { useState } from "react";
import { branches, treatments, nowIST, quote } from "../data/catalog.js";
export default function Request({
  kind = "booking",
  initial = "",
  choice = "help",
  addon,
}) {
  const booking = kind === "booking";
  const [id, setId] = useState(initial),
    [service, pick] = useState(choice),
    [extras, set] = useState(
      Array.isArray(addon) ? addon : addon ? [addon] : [],
    ),
    [status, report] = useState("");
  const b = branches.find((x) => x.id === id);
  async function send(e) {
    e.preventDefault();
    const data = {
      ...Object.fromEntries(new FormData(e.currentTarget)),
      kind,
      branch: id,
      service,
      extras,
    };
    if (kind === "feedback") {
      const { rating, session, note } = data;
      data.note = [session, rating && rating + " / 5", note]
        .filter(Boolean)
        .join("\n");
    }
    report("Sending…");
    try {
      const r = await fetch("/api/request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      report((await r.json()).message);
    } catch {
      report("Email unavailable. Please contact your centre directly.");
    }
  }
  return (
    <form onSubmit={send}>
      <h2>
        {booking
          ? "Request a visit"
          : kind === "feedback"
            ? "Share feedback"
            : "Send an enquiry"}
      </h2>
      <label>
        Centre
        <select
          required
          value={id}
          onChange={(e) => {
            setId(e.target.value);
            set([]);
            report("");
          }}
        >
          <option value="">Choose a branch</option>
          {branches.map((x) => (
            <option key={x.id} value={x.id}>
              {x.area}
            </option>
          ))}
        </select>
      </label>
      {booking && (
        <>
          <label>
            Massage
            <select value={service} onChange={(e) => pick(e.target.value)}>
              <option value="help">Help me choose</option>
              {treatments.slice(0, 2).map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
          </label>
          {b?.menu &&
            treatments.slice(2).map((t) => (
              <label className="check" key={t.id}>
                <input
                  type="checkbox"
                  checked={extras.includes(t.id)}
                  onChange={(e) =>
                    set(
                      e.target.checked
                        ? [...extras, t.id]
                        : extras.filter((x) => x !== t.id),
                    )
                  }
                />
                {t.name}
              </label>
            ))}
          <div className="pair">
            <label>
              Date
              <input
                name="date"
                type="date"
                required
                min={nowIST().slice(0, 10)}
              />
            </label>
            <label>
              Time (IST)
              <input type="time" required name="time" />
            </label>
          </div>
          {b && <strong>{quote(b, service, extras)}</strong>}
        </>
      )}
      <div className="pair">
        <label>
          Name
          <input name="name" required maxLength="60" autoComplete="name" />
        </label>
        <label>
          Mobile
          <input
            name="phone"
            required
            inputMode="tel"
            pattern="[0-9]{10}"
            placeholder="10 digits"
          />
        </label>
      </div>
      {kind === "feedback" && (
        <>
          <label>
            Treatment
            <select name="session">
              <option value="">Select if applicable</option>
              {treatments.map((t) => (
                <option key={t.id}>{t.name}</option>
              ))}
            </select>
          </label>
          <fieldset className="score">
            <legend>How was your visit? (optional)</legend>
            {[1, 2, 3, 4, 5].map((n) => (
              <label key={n}>
                <input type="radio" name="rating" value={n} />
                <span>{n} ★</span>
              </label>
            ))}
          </fieldset>
        </>
      )}
      {!booking && (
        <label>
          Message
          <textarea
            name="note"
            required
            maxLength={kind === "feedback" ? 540 : 600}
            placeholder={
              kind === "feedback"
                ? "Tell us about the welcome, pressure or comfort of your session."
                : "How can we help?"
            }
          />
        </label>
      )}
      <input hidden name="website" autoComplete="off" />
      <small>
        We use your details to handle this request.{" "}
        <a
          href="/#privacy"
          onClick={(e) => e.currentTarget.closest("dialog")?.close()}
        >
          Privacy
        </a>
      </small>
      <button className="btn" disabled={status === "Sending…"}>
        Send by email →
      </button>
      <div role="status">{status}</div>
      {b && (
        <div className="links">
          <a href={"tel:+91" + b.phone}>Call {b.phone}</a>
          <a href={"https://wa.me/91" + b.phone}>WhatsApp</a>
        </div>
      )}
    </form>
  );
}

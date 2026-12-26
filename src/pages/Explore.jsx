import React, { useState } from "react";
import { quote, treatments, faq, branches } from "../data/catalog.js";
export function Menu({ book }) {
  const [choice, choose] = useState("t1");
  const [extras, set] = useState([]);
  const branch = branches.find((b) => b.menu);
  return (
    <section className="sand planner">
      <div className="tag">Dombivli West · Treatment menu</div>
      <h2>
        Choose your <i>massage</i>
      </h2>
      <div className="plans">
        {treatments.slice(0, 2).map((t) => (
          <button
            key={t.id}
            className="plan"
            aria-pressed={choice === t.id}
            onClick={() => choose(t.id)}
          >
            <img src={"/images/" + t.id + ".webp"} alt="" loading="lazy" />
            <span className="planBody">
              <span className="meta">
                {t.time} minutes ·{" "}
                {t.id === "oil" ? "Smooth glide" : "Rich texture"}
              </span>
              <span className="planTitle">{t.name}</span>
              <span>{t.copy}</span>
              <span className="rate">
                ₹{t.price.toLocaleString("en-IN")}{" "}
                <span>{choice === t.id ? "✓ Selected" : "Select +"}</span>
              </span>
            </span>
          </button>
        ))}
      </div>
      <h3>
        Optional <i>add-ons</i>
      </h3>
      <div className="plans">
        {treatments.slice(2).map((t) => (
          <button
            className="extra"
            key={t.id}
            aria-pressed={extras.includes(t.id)}
            onClick={() =>
              set((xs) =>
                xs.includes(t.id)
                  ? xs.filter((x) => x !== t.id)
                  : [...xs, t.id],
              )
            }
          >
            <img src={"/images/" + t.id + ".webp"} alt="" loading="lazy" />
            <span>
              <b>{t.name}</b>
              <br />+{t.time} min · +₹{t.price}
            </span>
            <span>{extras.includes(t.id) ? "✓" : "+"}</span>
          </button>
        ))}
      </div>
      <div className="bill">
        <div aria-live="polite">
          <small>
            {treatments.find((t) => t.id === choice).name} · Dombivli West
          </small>
          <span key={choice + extras.join()}>
            {quote(branch, choice, extras)}
          </span>
        </div>
        <button className="btn" onClick={() => book(branch.id, choice, extras)}>
          Request this visit →
        </button>
      </div>
      <p>
        Booking elsewhere?{" "}
        <a href="/#branches">Ask your centre for current rates</a>.
      </p>
    </section>
  );
}
export function Finder({ book, id }) {
  const [selected, set] = useState(null);
  return (
    <section className="two dark">
      <img
        key={selected}
        src={
          selected === 1
            ? "/images/t1.webp"
            : selected === 0
              ? "/images/oil.webp"
              : "/images/b3.webp"
        }
        loading="lazy"
        alt={
          selected === null
            ? "Illustrative treatment room"
            : treatments[selected].name
        }
      />
      <div>
        <div className="tag">Treatment finder</div>
        <h2>
          What feels <i>right?</i>
        </h2>
        <p>Choose the texture you prefer.</p>
        <div className="links">
          {["Smooth glide", "Rich cream"].map((s, i) => (
            <button
              className="outline"
              aria-pressed={selected === i}
              key={i}
              onClick={() => set(i)}
            >
              {s}
            </button>
          ))}
        </div>
        {selected !== null && (
          <p aria-live="polite">
            {treatments[selected].name} · {treatments[selected].copy}
          </p>
        )}
        <button
          className="btn"
          onClick={() => book(id, treatments[selected]?.id)}
        >
          Plan my visit
        </button>
      </div>
    </section>
  );
}
export function Questions() {
  return (
    <section>
      <h2>
        Common <i>questions</i>
      </h2>
      {faq.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </section>
  );
}
export function Gallery() {
  const [i, set] = useState(0);
  return (
    <section className="sand">
      <div className="tag">Illustrative gallery</div>
      <h2>
        Inside <i>Sparsh</i>
      </h2>
      <div className="links">
        {branches.map((b, n) => (
          <button key={n} aria-pressed={i === n} onClick={() => set(n)}>
            {b.area}
          </button>
        ))}
      </div>
      <img
        className="gallery"
        key={i}
        src={branches[i].image}
        alt={branches[i].name + " illustration"}
      />
    </section>
  );
}

import React, { useState } from "react";
import { treatments, faq, branches } from "../data/catalog.js";
export function Menu({ book }) {
  return (
    <section className="sand">
      <div className="tag">Dombivli West rates</div>
      <h2>
        Massage & <i>add-ons</i>
      </h2>
      <div className="grid">
        {treatments.map((t, i) => (
          <article key={t.id}>
            <div className="frame">
              <img
                src={"/images/" + t.id + ".webp"}
                alt={t.name}
                loading="lazy"
              />
            </div>
            <h3>{t.name}</h3>
            <strong>
              {t.time} min · ₹{t.price.toLocaleString("en-IN")}
            </strong>
            <p>{t.copy}</p>
            <button
              onClick={() =>
                book(
                  "dombivli-west",
                  i < 2 ? t.id : "help",
                  i >= 2 ? t.id : null,
                )
              }
            >
              {i < 2 ? "Choose massage" : "Add to visit"} →
            </button>
          </article>
        ))}
      </div>
      <p>
        For other locations,{" "}
        <a href="/contact/">check availability and rates</a> with your centre.
      </p>
    </section>
  );
}
export function Finder({ book, id }) {
  const [selected, set] = useState(null);
  return (
    <section className="two dark">
      <img src="/images/oil.webp" loading="lazy" alt="Massage oil" />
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
        src={branches[i].image}
        alt={branches[i].name + " illustration"}
      />
    </section>
  );
}

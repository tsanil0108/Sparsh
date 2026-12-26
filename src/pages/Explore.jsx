import React, { useState } from "react";
import { treatments, faq, branches } from "../data/catalog.js";
export function Menu({ book }) {
  const [index, select] = useState(0);
  const active = treatments[index];
  return (
    <section className="sand">
      <div className="tag">Dombivli West menu</div>
      <h2>
        Massage & <i>add-ons</i>
      </h2>
      <div className="rituals">
        <div className="feature">
          <img
            key={active.id}
            src={"/images/" + active.id + ".webp"}
            alt={active.name}
            loading="lazy"
          />
        </div>
        <div>
          {treatments.map((t, i) => (
            <div key={t.id} className="ritual">
              <button
                className="pick"
                aria-expanded={index === i}
                onClick={() => select(i)}
              >
                {t.name}
                <span>
                  {t.time} min · ₹{t.price.toLocaleString("en-IN")}
                </span>
                <span>{index === i ? "−" : "+"}</span>
              </button>
              {index === i && (
                <div className="description">
                  <p>{t.copy}</p>
                  <button
                    className="btn"
                    onClick={() =>
                      book(
                        "dombivli-west",
                        i < 2 ? t.id : "help",
                        i >= 2 ? t.id : null,
                      )
                    }
                  >
                    {i < 2 ? "Choose massage" : "Include add-on"} →
                  </button>
                </div>
              )}
            </div>
          ))}
          <p>
            Visiting another centre? <a href="/contact/">Ask for local rates</a>
          </p>
        </div>
      </div>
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

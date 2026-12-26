import React, { useState } from "react";
import { branches } from "../data/catalog.js";
export function Centres({ maps = false, inline = false, book }) {
  const [city, set] = useState("All");
  return (
    <section id="centres">
      <div className="tag">Our locations</div>
      <h2>
        Choose your <i>centre</i>
      </h2>
      {maps && !inline && (
        <div className="links">
          {["All", ...new Set(branches.map((b) => b.city))].map((c) => (
            <button key={c} aria-pressed={c === city} onClick={() => set(c)}>
              {c}
            </button>
          ))}
        </div>
      )}
      <div className={maps ? "two" : "grid"}>
        {branches
          .filter((b) => city === "All" || b.city === city)
          .map((b) => (
            <article
              id={inline ? b.id : undefined}
              className={maps ? "mapped" : "place"}
              key={b.id}
            >
              <a href={inline ? "#" + b.id : "/#" + b.id}>
                <div className="frame">
                  <img
                    loading="lazy"
                    src={b.image}
                    alt={"Illustrative spa interior · " + b.area}
                  />
                </div>
                <h3>
                  {b.area} <span>↗</span>
                </h3>
              </a>
              <div className="sub">{b.name}</div>
              <p>
                <a href={"tel:+91" + b.phone}>+91 {b.phone}</a>
              </p>
              {inline && (
                <>
                  <p>
                    {b.menu
                      ? "60 minutes from ₹999 · Male therapists only · Shower available"
                      : "Ask the centre for its current menu, prices and session lengths."}
                  </p>
                  <button className="btn" onClick={() => book(b.id)}>
                    Book {b.area} →
                  </button>
                </>
              )}
              {maps && <AreaMap b={b} />}
            </article>
          ))}
      </div>
    </section>
  );
}
export function AreaMap({ b }) {
  const q = encodeURIComponent(
    b.pin || b.area + ", " + b.city + ", Maharashtra, India",
  );
  return (
    <div>
      <iframe
        loading="lazy"
        title={b.area + " map"}
        src={"https://maps.google.com/maps?q=" + q + "&z=14&output=embed"}
      />
      <p>
        {b.pin ||
          "Area map only. Ask for the exact entrance and hours before travelling."}
      </p>
      <div className="links">
        <a href={"https://www.google.com/maps/search/?api=1&query=" + q}>
          Open map ↗
        </a>
        <a
          href={
            "https://wa.me/91" +
            b.phone +
            "?text=" +
            encodeURIComponent(
              "Please share the exact pin and hours for " + b.area,
            )
          }
        >
          Request pin ↗
        </a>
      </div>
    </div>
  );
}

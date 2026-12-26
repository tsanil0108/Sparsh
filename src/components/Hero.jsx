import React, { useState, useRef } from "react";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
const slides = [
  [
    "hero",
    "The art of",
    "letting go.",
    "Discover men’s massage and wellness at four centres across Mumbai, Navi Mumbai and Dombivli.",
  ],
  [
    "oil",
    "A moment",
    "of calm.",
    "Choose a smooth oil massage or the richer feel of cream. Tell your therapist what pressure feels right.",
  ],
  [
    "t2",
    "Stay a little",
    "longer.",
    "Extend your Dombivli West visit with 15 minutes of steam for ₹200.",
  ],
];
export default function Hero({ book }) {
  const [i, set] = useState(0),
    start = useRef(0);
  const [pic, title, accent, copy] = slides[i];
  const move = (n) => set((i + n + 3) % 3);
  return (
    <div
      className="hero"
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        let delta = start.current - e.changedTouches[0].clientX;
        if (Math.abs(delta) > 60) move(Math.sign(delta));
      }}
    >
      <img
        className="back"
        key={pic}
        src={"/images/" + pic + ".webp"}
        alt=""
        fetchPriority="high"
      />
      <div className="intro" key={title}>
        <div className="tag">Men’s massage & wellness</div>
        <h1>
          {title}
          <br />
          <i>{accent}</i>
        </h1>
        <p>{copy}</p>
        <div className="links">
          <button
            className="btn"
            onClick={() =>
              book(
                i === 2 ? "dombivli-west" : "",
                "help",
                i === 2 ? "t2" : null,
              )
            }
          >
            Book a visit
          </button>
          <a className="outline" href="#centres">
            <MapPin size={17} />
            Find a centre
          </a>
        </div>
      </div>
      <div className="base">
        0{i + 1}
        <span>
          <b style={{ width: ((i + 1) * 100) / 3 + "%" }} />
        </span>
        03
        <div />
        <button aria-label="Previous slide" onClick={() => move(-1)}>
          <ArrowLeft />
        </button>
        <button aria-label="Next slide" onClick={() => move(1)}>
          <ArrowRight />
        </button>
      </div>
    </div>
  );
}

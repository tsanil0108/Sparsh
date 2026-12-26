import React, { useState } from "react";
import {
  MapPin,
  CalendarDays,
  Flower2,
  ChevronDown,
  ArrowRight,
} from "lucide-react";
import { branches, pages } from "../data/catalog.js";

export function Navigation({ links, open, toggle }) {
  const [expanded, show] = useState(false);
  const nav = React.useRef();
  React.useEffect(() => {
    const close = (e) => {
      if (
        !nav.current?.closest("header").contains(e.target) ||
        e.key === "Escape"
      ) {
        toggle(false);
        show(false);
      }
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);
  return (
    <nav
      onClick={(e) => {
        if (e.target.closest("a")) {
          toggle(false);
          show(false);
        }
      }}
      ref={nav}
      className={open ? "open" : ""}
      aria-label="Main"
    >
      {links.slice(0, 2)}
      <div className="locator">
        {links[2]}
        <button
          aria-label="Show centres"
          aria-expanded={expanded}
          onClick={() => show(!expanded)}
        >
          <ChevronDown size={16} />
        </button>
        {expanded && (
          <div className="dropdown">
            {branches.map((b) => (
              <a href={"/#" + b.id} key={b.id}>
                <img alt="" src={b.image} />
                {b.area}
                <ArrowRight size={16} />
              </a>
            ))}
          </div>
        )}
      </div>
      {links.slice(3, 7)}
    </nav>
  );
}
const covers = {
  about: "b0",
  branches: "b2",
  treatments: "oil",
  clients: "b1",
  faq: "t1",
  contact: "b0",
  privacy: "b3",
};
export function Cover({ route, b }) {
  return (
    <div
      className="banner"
      style={{
        "--cover":
          "url(" + (b?.image || "/images/" + covers[route] + ".webp") + ")",
      }}
    >
      <div className="tag">{b?.name || "Sparsh wellness"}</div>
      <h1>{route === "about" ? "About Sparsh" : pages[route]}</h1>
      <div className="crumb">
        <a href="/">Home</a> /{" "}
        {b && (
          <>
            <a href="/#branches">Branches</a> /{" "}
          </>
        )}
        {pages[route]}
      </div>
    </div>
  );
}
export function Journey() {
  return (
    <section className="journey">
      <div className="tag">Before you arrive</div>
      <h2>
        Your visit, <i>step by step</i>
      </h2>
      <div className="steps">
        {[
          [
            MapPin,
            "Choose your centre",
            "Compare locations and ask for the exact map pin.",
            "branches",
            "View centres",
          ],
          [
            CalendarDays,
            "Request a time",
            "Share your preferred time and wait for the team to confirm.",
            "contact",
            "Contact the team",
          ],
          [
            Flower2,
            "Settle in",
            "Choose oil or cream and tell your therapist how much pressure feels right.",
            "treatments",
            "Explore treatments",
          ],
        ].map(([Icon, title, copy, path, label]) => (
          <article key={path}>
            <Icon size={32} strokeWidth={1.25} />
            <h3>{title}</h3>
            <p>{copy}</p>
            <a href={"/#" + path}>{label} ↗</a>
          </article>
        ))}
      </div>
    </section>
  );
}
export function Story() {
  return (
    <section className="story">
      <div className="collage">
        <img
          loading="lazy"
          src="/images/b1.webp"
          alt="Illustrative treatment room"
        />
        <img loading="lazy" src="/images/oil.webp" alt="Warm massage oil" />
      </div>
      <div>
        <div className="tag">About Sparsh</div>
        <h2>
          A quieter hour <i>in the city.</i>
        </h2>
        <p>
          Our four men’s massage centres serve Mumbai, Navi Mumbai and Dombivli.
          Each team handles its own appointments. Do you prefer a long, smooth
          glide or the richer feel of cream? Choose a texture, let your
          therapist know where to focus, and take the next hour at your own
          pace.
        </p>
        <a className="storyLink" href="#treatments">
          Explore treatments <ArrowRight size={18} />
        </a>
      </div>
    </section>
  );
}

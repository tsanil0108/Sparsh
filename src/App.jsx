import React, { useState, useRef } from "react";
import { Menu as Bars, X } from "lucide-react";
import { branches, pages } from "./data/catalog.js";
import Request from "./components/Request.jsx";
import Hero from "./components/Hero.jsx";
import { Centres, AreaMap } from "./pages/Centres.jsx";
import { Menu, Finder, Questions, Gallery } from "./pages/Explore.jsx";
export default function App({ route }) {
  const b = branches.find((x) => x.id === route);
  const [open, toggle] = useState(false),
    [config, set] = useState({});
  const dialog = useRef();
  function book(initial = b?.id || "", choice = "help", addon = null) {
    toggle(false);
    set({ initial, choice, addon });
    dialog.current.showModal();
  }
  const logo = (
    <a className="brand" href="/">
      <img src="/logo.svg" alt="" />
      Sparsh
    </a>
  );
  const links = Object.entries(pages)
    .slice(0, 8)
    .map(([path, title]) => (
      <a
        key={path}
        aria-current={route === path ? "page" : undefined}
        href={path ? "/" + path + "/" : "/"}
      >
        {title}
      </a>
    ));
  const visit = (
    <button className="btn" onClick={() => book()}>
      Book appointment
    </button>
  );
  return (
    <>
      <header className={route ? "solid" : ""}>
        {logo}
        <nav className={open ? "open" : ""}>{links.slice(0, 6)}</nav>
        {visit}
        <button
          className="bars"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Bars />}
        </button>
      </header>
      <main>
        {!route ? (
          <>
            <Hero book={book} />
            <Centres />
            <Menu book={book} />
            <Finder book={book} />
            <Questions />
          </>
        ) : (
          <div className="banner">
            <div className="tag">{b?.name || "Sparsh wellness"}</div>
            <h1>{pages[route]}</h1>
          </div>
        )}
        {b && (
          <>
            <section className="two">
              <div>
                <h2>
                  Men’s massage in <i>{b.area}</i>
                </h2>
                <p>
                  {b.name} · {b.city}
                </p>
                <p>
                  {b.menu
                    ? "60 minutes from ₹999. Male therapists only. Shower available on site."
                    : "Contact the team for current treatments, prices and session lengths."}
                </p>
                <div className="links">
                  {visit}
                  <a href={"tel:+91" + b.phone}>Call {b.phone}</a>
                </div>
              </div>
              <AreaMap b={b} />
            </section>
            {b.menu && <Menu book={book} />}
            <Finder book={book} id={b.id} />
            <Centres />
          </>
        )}
        {route === "branches" && <Centres maps />}
        {route === "about" && (
          <>
            <section className="two">
              <img src="/images/hero.webp" alt="Sparsh massage" />
              <div>
                <h2>
                  Time for <i>yourself</i>
                </h2>
                <p>
                  Sparsh brings together four men’s massage centres in Mumbai,
                  Navi Mumbai and Dombivli. Each centre handles its own
                  appointments.
                </p>
                <p>
                  Tell the team how much time you have, the pressure you prefer
                  and any areas to avoid. You can ask for a pause or a lighter
                  touch at any time.
                </p>
                {visit}
              </div>
            </section>
            <Gallery />
          </>
        )}
        {route === "treatments" && (
          <>
            <Menu book={book} />
            <Finder book={book} />
          </>
        )}
        {route === "faq" && <Questions />}
        {["clients", "contact"].includes(route) && (
          <section className="two">
            <div>
              {route === "clients" ? (
                <>
                  <h2>
                    Your first <i>visit</i>
                  </h2>
                  <p>
                    Choose your centre and request a time. Wait for a reply
                    confirming the total and location before you travel.
                  </p>
                  <p>
                    Already visited? Tell us what worked and what we could
                    improve. Your feedback goes privately to our team.
                  </p>
                  <a href="/faq/">Read FAQs →</a>
                </>
              ) : (
                branches.map((x) => (
                  <article key={x.id}>
                    <h3>
                      <a href={"/" + x.id + "/"}>{x.area} ↗</a>
                    </h3>
                    <div className="links">
                      <a href={"tel:+91" + x.phone}>{x.phone}</a>
                      <a href={"https://wa.me/91" + x.phone}>WhatsApp</a>
                    </div>
                  </article>
                ))
              )}
            </div>
            <Request kind={route === "clients" ? "feedback" : "contact"} />
          </section>
        )}
        {route === "privacy" && (
          <section>
            <h2>How we use your details</h2>
            <p>
              Forms send your name, mobile number and request to our team via
              Resend email for replies and appointment coordination. Please
              avoid sensitive medical information. To request correction or
              deletion, contact your centre.
            </p>
            <p>
              Embedded maps connect to Google. WhatsApp links open a separate
              service. Their privacy policies apply.
            </p>
          </section>
        )}
      </main>
      <footer>
        {logo}
        <div className="links">{links}</div>
        {visit}
        <p>© Sparsh · Images are illustrative. Facilities vary by centre.</p>
      </footer>
      <dialog
        ref={dialog}
        aria-label="Request appointment"
        onClose={() => set({})}
      >
        <button
          aria-label="Close"
          className="close"
          onClick={() => dialog.current.close()}
        >
          <X />
        </button>
        {config.choice && <Request {...config} />}
      </dialog>
      <div className="dock">
        <a href={b ? "tel:+91" + b.phone : "/contact/"}>
          {b ? "Call centre" : "Call / WhatsApp"}
        </a>
        {visit}
      </div>
    </>
  );
}

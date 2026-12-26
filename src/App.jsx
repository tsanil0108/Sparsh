import React, { useState, useRef } from "react";
import { Menu as Bars, X } from "lucide-react";
import { branches, pages } from "./data/catalog.js";
import { Navigation, Cover, Journey, Story } from "./components/Studio.jsx";
import Footer from "./components/Footer.jsx";
import Request from "./components/Request.jsx";
import Hero from "./components/Hero.jsx";
import { Centres, AreaMap } from "./pages/Centres.jsx";
import { Menu, Finder, Questions, Gallery } from "./pages/Explore.jsx";
export default function App({ route }) {
  const b = branches.find((x) => x.id === route);
  const [open, toggle] = useState(false),
    [config, set] = useState({});
  const dialog = useRef();
  const [active, setActive] = useState(route);
  React.useEffect(() => {
    if (route) return;
    const blocks = Array.from(document.querySelectorAll("[data-section]"));
    function track() {
      const current = blocks
        .filter((el) => el.getBoundingClientRect().top <= innerHeight * 0.32)
        .at(-1);
      setActive(current?.dataset.section || "");
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("resize", track);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("resize", track);
    };
  }, [route]);
  function book(initial = b?.id || "", choice = "help", addon = null) {
    toggle(false);
    set({ initial, choice, addon });
    dialog.current.showModal();
  }
  const logo = (
    <a className="brand" href="/#top" onClick={() => toggle(false)}>
      <img src="/logo.svg" alt="" />
      Sparsh
    </a>
  );
  const links = Object.entries(pages)
    .slice(0, 8)
    .map(([path, title]) => (
      <a
        key={path}
        aria-current={active === path ? "page" : undefined}
        href={"/#" + (path || "top")}
      >
        {title}
      </a>
    ));
  const visit = (
    <button className="btn" onClick={() => book()}>
      Book a visit ↗
    </button>
  );
  return (
    <>
      <div id="top" />
      <header className={route ? "solid" : ""}>
        {logo}
        <Navigation links={links} open={open} toggle={toggle} />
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
      <main className={route || "home"}>
        {!route ? (
          <>
            <Hero book={book} />
            <div id="about" data-section="about">
              <Story />
              <Gallery />
            </div>
            <div id="branches" data-section="branches">
              <Centres maps inline book={book} />
            </div>
            <div id="treatments" data-section="treatments">
              <Menu book={book} />
              <Finder book={book} />
            </div>
          </>
        ) : (
          <Cover route={route} b={b} />
        )}
        {b && (
          <>
            <section className="two branchIntro">
              <div>
                <div className="tag">Visit the centre</div>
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
            <Journey />
            <Gallery />
          </>
        )}
        {route === "treatments" && (
          <>
            <Menu book={book} />
            <Finder book={book} />
          </>
        )}
        {route === "faq" && (
          <>
            <Journey />
          </>
        )}{" "}
        {["clients", "faq", "contact"]
          .filter((part) => !route || route === part)
          .map((part) => (
            <div className={part} key={part} id={part} data-section={part}>
              {part === "clients" && <Journey />}
              {part === "faq" ? (
                <Questions />
              ) : (
                <section className="two">
                  <div>
                    {part === "clients" ? (
                      <>
                        <h2>
                          How was <i>your visit?</i>
                        </h2>
                        <p>
                          Was the room comfortable? Did the pressure feel right?
                          Tell your centre what to keep and what you’d like
                          changed next time.
                        </p>
                        <p>
                          Your comments and rating go privately to the team.
                        </p>
                        <a href="/#contact">
                          Need a reply about a booking? Contact us →
                        </a>
                        <img
                          className="guestPhoto"
                          loading="lazy"
                          src="/images/b2.webp"
                          alt="Illustrative wellness lounge"
                        />
                      </>
                    ) : (
                      <>
                        <h2>
                          Contact <i>us</i>
                        </h2>
                        {branches.map((x) => (
                          <article key={x.id}>
                            <h3>
                              <a href={"/#" + x.id}>{x.area} ↗</a>
                            </h3>
                            <div className="links">
                              <a href={"tel:+91" + x.phone}>{x.phone}</a>
                              <a href={"https://wa.me/91" + x.phone}>
                                WhatsApp
                              </a>
                            </div>
                          </article>
                        ))}
                      </>
                    )}
                  </div>
                  <Request kind={part === "clients" ? "feedback" : "contact"} />
                </section>
              )}
            </div>
          ))}
        {(!route || route === "privacy") && (
          <div id="privacy" className="privacy" data-section="privacy">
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
          </div>
        )}
      </main>
      <Footer logo={logo} links={links} visit={visit} />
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
        <a href={b ? "tel:+91" + b.phone : "/#contact"}>
          {b ? "Call centre" : "Call / WhatsApp"}
        </a>
        {visit}
      </div>
    </>
  );
}

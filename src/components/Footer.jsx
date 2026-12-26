import React from "react";
import { ArrowUp, Phone, ArrowUpRight } from "lucide-react";
import { branches } from "../data/catalog.js";
export default function Footer({ logo, links, visit }) {
  return (
    <footer>
      <div className="closing">
        <h2>
          Make time <i>for yourself.</i>
        </h2>
        {visit}
      </div>
      <div className="directory">
        <div>
          {logo}
          <p>
            Men’s massage & wellness
            <br />
            Mumbai · Navi Mumbai · Dombivli
          </p>
        </div>
        <div>
          <strong>Explore</strong>
          {links.slice(0, 5)}
        </div>
        <div>
          <strong>Plan a visit</strong>
          {links.slice(5)}
          <a href="/branches/">
            Area maps <ArrowUpRight size={14} />
          </a>
        </div>
        <div>
          <strong>Call a centre</strong>
          {branches.map((b) => (
            <a className="tel" href={"tel:+91" + b.phone} key={b.id}>
              {b.area}
              <span>
                <Phone size={13} /> {b.phone.slice(0, 5)} {b.phone.slice(5)}
              </span>
            </a>
          ))}
        </div>
      </div>
      <div className="legal">
        © Sparsh · Images are illustrative. Facilities vary by centre.
        <a href="#top">
          Back to top <ArrowUp size={16} />
        </a>
      </div>
    </footer>
  );
}

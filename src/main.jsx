import React from "react";
import { hydrateRoot } from "react-dom/client";
import App from "./App.jsx";
const root = document.getElementById("root");
hydrateRoot(root, <App route={root.dataset.route} />);
import { startMotion } from "./motion.js";
requestAnimationFrame(startMotion);

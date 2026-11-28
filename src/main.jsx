import React from "react";
import ReactDOM from "react-dom/client";
import { LazyMotion, MotionConfig } from "framer-motion";
import App from "./App";
import "@fontsource-variable/outfit";
import "./index.css";

const loadMotionFeatures = () =>
  import("./utils/motionFeatures").then((mod) => mod.default);

const tree = (
  <React.StrictMode>
    {/* strict: throws if any file imports the full `motion` component by mistake */}
    <LazyMotion features={loadMotionFeatures} strict>
      {/* "user": transform animations become instant for reduced-motion users.
          Server and client render the same markup, so hydration matches. */}
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </LazyMotion>
  </React.StrictMode>
);

const container = document.getElementById("app");
// Production builds ship prerendered HTML (scripts/prerender.mjs): hydrate it.
// The dev server serves an empty #app: render from scratch.
if (container.hasChildNodes()) {
  ReactDOM.hydrateRoot(container, tree);
} else {
  ReactDOM.createRoot(container).render(tree);
}

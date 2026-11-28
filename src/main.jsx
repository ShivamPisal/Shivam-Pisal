import React from "react";
import ReactDOM from "react-dom/client";
import { LazyMotion } from "framer-motion";
import App from "./App";
import "@fontsource-variable/outfit";
import "./index.css";

const loadMotionFeatures = () =>
  import("./utils/motionFeatures").then((mod) => mod.default);

ReactDOM.createRoot(document.getElementById("app")).render(
  <React.StrictMode>
    {/* strict: throws if any file imports the full `motion` component by mistake */}
    <LazyMotion features={loadMotionFeatures} strict>
      <App />
    </LazyMotion>
  </React.StrictMode>
);

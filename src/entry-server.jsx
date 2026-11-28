// Build-time render of the full page (see scripts/prerender.mjs).
// prerenderToNodeStream waits for every lazy section, so the HTML is complete.
import { prerenderToNodeStream } from "react-dom/static";
import { LazyMotion, MotionConfig, domMax } from "framer-motion";
import App from "./App";

export async function render() {
  const { prelude } = await prerenderToNodeStream(
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </LazyMotion>,
  );
  let html = "";
  for await (const chunk of prelude) html += chunk;
  return html;
}

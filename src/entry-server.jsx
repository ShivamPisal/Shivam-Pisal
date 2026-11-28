// Build-time render of the full page (see scripts/prerender.mjs).
// prerenderToNodeStream waits for every lazy section, so the HTML is complete.
import { prerenderToNodeStream } from "react-dom/static";
import { LazyMotion, domMax } from "framer-motion";
import App from "./App";

export async function render() {
  const { prelude } = await prerenderToNodeStream(
    <LazyMotion features={domMax} strict>
      <App />
    </LazyMotion>,
  );
  let html = "";
  for await (const chunk of prelude) html += chunk;
  return html;
}

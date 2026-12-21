// React island for Servicios. index.html keeps the full card markup (SEO, no-JS visitors);
// this upgrades each card to the liquid-glass React component, keeping its original nodes.
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { ServiceGlassCard } from "@/components/service-glass-card";

// userAgentData only exists in Chromium, the one engine that distorts a backdrop with an SVG filter
const refraction =
  "userAgentData" in navigator && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

document.querySelectorAll<HTMLElement>(".svc-card").forEach((card) => {
  if (card.dataset.glass) return;
  card.dataset.glass = "1";
  const nodes = Array.from(card.childNodes);
  card.replaceChildren();
  card.classList.add("is-glass");
  // Synchronous render, and the nodes go back in a layout effect, so the card is never painted empty
  flushSync(() => createRoot(card).render(<ServiceGlassCard nodes={nodes} refraction={refraction} />));
});

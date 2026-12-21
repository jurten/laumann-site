// React glass island. index.html keeps the full markup (SEO, no-JS visitors); this upgrades it:
// - Servicios cards move their original nodes into the liquid-glass card (tilt, glare, lift)
// - Contacto cards get the glass drawn behind their content, without moving anything,
//   because the form holds the Turnstile iframe, which would reload if moved
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { ServiceGlassCard } from "@/components/service-glass-card";
import { LiquidGlassCard } from "@/components/ui/liquid-weather-glass";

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

document.querySelectorAll<HTMLElement>(".contact-glass").forEach((card) => {
  if (card.dataset.glass) return;
  card.dataset.glass = "1";
  const host = document.createElement("div");
  host.className = "glass-host";
  host.setAttribute("aria-hidden", "true");
  card.prepend(host);
  card.classList.add("is-glass");
  createRoot(host).render(
    <LiquidGlassCard
      draggable={false}
      refraction={refraction}
      blurIntensity="lg"
      shadowIntensity="sm"
      glowIntensity="sm"
      borderRadius="1.5rem"
      className="glass-fill absolute inset-0"
    >
      {null}
    </LiquidGlassCard>
  );
});

import { useLayoutEffect, useRef } from "react";
import { LiquidGlassCard } from "@/components/ui/liquid-weather-glass";

type Props = {
  /** The card's original server-rendered nodes, moved in as-is so links, buttons and listeners keep working */
  nodes: Node[];
  /** SVG distortion of the backdrop. Only Chromium on a desktop pointer renders it well */
  refraction: boolean;
};

export function ServiceGlassCard({ nodes, refraction }: Props) {
  const body = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    body.current?.append(...nodes);
  }, [nodes]);

  return (
    <LiquidGlassCard
      draggable={false}
      refraction={refraction}
      blurIntensity="md"
      shadowIntensity="sm"
      glowIntensity="sm"
      borderRadius="2.25rem"
      className="svc-glass"
      contentClassName="flex flex-1 flex-col"
    >
      <div ref={body} className="svc-body" />
    </LiquidGlassCard>
  );
}

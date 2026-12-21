import { useLayoutEffect, useRef, type PointerEvent } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { LiquidGlassCard } from "@/components/ui/liquid-weather-glass";

const MAX_TILT = 6;
const TILT_SPRING = { stiffness: 220, damping: 20, mass: 0.6 };

type Props = {
  /** The card's original server-rendered nodes, moved in as-is so links, buttons and listeners keep working */
  nodes: Node[];
  /** SVG distortion of the backdrop. Only Chromium on a desktop pointer renders it well */
  refraction: boolean;
};

// Service card on liquid glass: tilts toward the mouse on a spring, lifts on hover and a glare follows the pointer
export function ServiceGlassCard({ nodes, refraction }: Props) {
  const body = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useLayoutEffect(() => {
    body.current?.append(...nodes);
  }, [nodes]);

  const rotateX = useSpring(0, TILT_SPRING);
  const rotateY = useSpring(0, TILT_SPRING);
  const glare = useSpring(0, { stiffness: 180, damping: 26 });
  const mx = useMotionValue(50);
  const my = useMotionValue(0);
  const glareBackground = useMotionTemplate`radial-gradient(420px circle at ${mx}% ${my}%, rgb(255 255 255 / 0.55), transparent 62%)`;

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    rotateY.set((x - 0.5) * 2 * MAX_TILT);
    rotateX.set((0.5 - y) * 2 * MAX_TILT);
    mx.set(x * 100);
    my.set(y * 100);
    glare.set(1);
  }

  function onPointerLeave() {
    rotateX.set(0);
    rotateY.set(0);
    glare.set(0);
  }

  return (
    <motion.div
      className="svc-tilt"
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      whileHover={reduce ? undefined : { y: -8 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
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
        <motion.span aria-hidden="true" className="svc-glare" style={{ background: glareBackground, opacity: glare }} />
        <div ref={body} className="svc-body" />
      </LiquidGlassCard>
    </motion.div>
  );
}

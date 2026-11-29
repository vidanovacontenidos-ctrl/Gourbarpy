"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

interface ParallaxImageProps {
  src: string;
  alt: string;
  sizes: string;
  /** Recorrido vertical de la foto dentro del marco, en % (por defecto 10). */
  strength?: number;
  /** Zoom lento continuo tipo Ken Burns. */
  kenBurns?: boolean;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

/**
 * Foto con parallax interno: mientras la tarjeta cruza la pantalla, la imagen
 * se desplaza dentro de su marco. Opcionalmente suma un zoom lento continuo.
 */
export function ParallaxImage({
  src,
  alt,
  sizes,
  strength = 10,
  kenBurns = false,
  className = "",
  imgClassName = "",
  priority = false,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : [`-${strength}%`, `${strength}%`]);

  return (
    <div ref={ref} className={`overflow-hidden ${className.includes("absolute") ? "" : "relative "}${className}`}>
      <motion.div style={{ y }} className="absolute inset-[-14%]">
        <motion.div
          className="absolute inset-0"
          animate={kenBurns && !reduce ? { scale: [1, 1.09, 1], x: ["0%", "-2%", "0%"] } : undefined}
          transition={kenBurns ? { duration: 18, repeat: Infinity, ease: "easeInOut" } : undefined}
        >
          <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className={`object-cover ${imgClassName}`} />
        </motion.div>
      </motion.div>
    </div>
  );
}

/** Plato que "respira": flota suavemente arriba y abajo con un leve giro. */
export function Float({
  children,
  className = "",
  duration = 6,
  distance = 14,
}: {
  children: ReactNode;
  className?: string;
  duration?: number;
  distance?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      animate={reduce ? undefined : { y: [0, -distance, 0], rotate: [0, -1.5, 0] }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

/** Vapor que sube desde un plato caliente (SVG animado, muy liviano). */
export function Steam({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  if (reduce) return null;
  const paths = [
    "M20 120 C 5 95, 35 80, 20 55 S 30 15, 20 0",
    "M50 120 C 65 95, 35 78, 50 52 S 40 14, 50 0",
    "M80 120 C 66 96, 94 82, 80 56 S 90 18, 80 0",
  ];
  return (
    <svg viewBox="0 0 100 120" className={`pointer-events-none ${className}`} aria-hidden fill="none">
      <defs>
        <linearGradient id="steam-grad" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="#FAF7F2" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#FAF7F2" stopOpacity="0" />
        </linearGradient>
      </defs>
      {paths.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          stroke="url(#steam-grad)"
          strokeWidth="5"
          strokeLinecap="round"
          style={{ filter: "blur(3px)" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: [0, 0.9, 0], y: [20, -10, -30] }}
          transition={{ duration: 4.2, delay: i * 1.3, repeat: Infinity, ease: "easeOut" }}
        />
      ))}
    </svg>
  );
}

/** Tarjeta que se inclina en 3D siguiendo el mouse (solo con puntero fino). */
export function Tilt({ children, className = "" }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 200, damping: 20 });
  const rotateY = useSpring(ry, { stiffness: 200, damping: 20 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    ry.set(px * 8);
    rx.set(-py * 8);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

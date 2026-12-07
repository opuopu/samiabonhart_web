"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

export default function Reveal({
  children,
  delay = 0,
  y = 24,
  className,
}: {
  children: ReactNode;
  /** Seconds before the animation starts. */
  delay?: number;
  /** Start offset in px. */
  y?: number;
  className?: string;
}) {
  // Always render the motion element: the server cannot know the user's
  // reduced-motion setting, so swapping to a plain div on the client would
  // leave the server's opacity:0 style in place and hide the content.
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={reduce ? { duration: 0 } : { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

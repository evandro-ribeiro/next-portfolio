"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function StackFrame({
  children,
  last,
}: {
  children: React.ReactNode;
  last: boolean;
}) {
  // This marker follows the normal document flow while the card is pinned.
  const marker = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: marker,
    offset: ["start 78%", "start 14%"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const opacity = useTransform(scrollYProgress, [0, 0.84, 1], [1, 0.52, 0]);

  return (
    <>
      <div
        className="project-step"
        onFocus={({ target, currentTarget }) => {
          if (!target.matches(":focus-visible")) return;
          // Sticky cards share a screen position. Navigate to the flow position
          // at the end of the preceding step, or the start of the gallery.
          const origin = currentTarget.previousElementSibling ?? currentTarget.parentElement;
          origin?.scrollIntoView({ block: "start", behavior: "instant" });
        }}
      >
        <motion.div
          className="project-frame"
          style={last ? {} : { scale, y, opacity }}
        >
          {children}
        </motion.div>
      </div>
      <div className="step-marker" ref={marker} aria-hidden />
    </>
  );
}

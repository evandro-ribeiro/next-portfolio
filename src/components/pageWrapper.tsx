"use client";

import { MotionConfig } from "framer-motion";

export default function PageWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MotionConfig reducedMotion="user">
      <main>{children}</main>
    </MotionConfig>
  );
}

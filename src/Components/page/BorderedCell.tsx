import { motion } from "framer-motion";
import type { ReactNode } from "react";

type BorderedCellProps = {
  children: ReactNode;
  index?: number;
  tone?: "dark" | "light";
  className?: string;
  id?: string;
};

/** Grid cell with the animated stroke border used across the homepage. */
export default function BorderedCell({
  children,
  index = 0,
  tone = "light",
  className = "",
  id,
}: BorderedCellProps) {
  return (
    <motion.article
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className={`group relative overflow-hidden border-b border-r p-7 sm:p-8 lg:p-10 ${
        tone === "dark" ? "border-white/20" : "border-[#17252b]/20"
      } ${className}`}
    >
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <motion.rect
          x="0.5"
          y="0.5"
          width="99"
          height="99"
          fill="none"
          stroke={tone === "dark" ? "rgba(255,255,255,0.8)" : "#17252b"}
          strokeWidth="0.45"
          vectorEffect="non-scaling-stroke"
          pathLength="1"
          variants={{
            hidden: { pathLength: 0 },
            visible: { pathLength: 1 },
          }}
          transition={{
            duration: 1.15,
            delay: index * 0.12,
            ease: [0.65, 0, 0.35, 1],
          }}
        />
      </svg>

      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </motion.article>
  );
}

export function BorderedGrid({
  children,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={`mx-auto grid max-w-7xl grid-cols-1 border-l border-t ${
        tone === "dark" ? "border-white/20" : "border-[#17252b]/20"
      } ${className}`}
    >
      {children}
    </div>
  );
}

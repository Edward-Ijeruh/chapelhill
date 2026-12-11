import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { container } from "./styles";

export type Tone = "light" | "dark";

/** Centered bar + label heading used across the site's sections. */
export function SectionTitle({
  label,
  tone = "light",
  className = "",
}: {
  label: string;
  tone?: Tone;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      className={`mx-auto mb-16 max-w-7xl text-center md:mb-20 ${className}`}
    >
      <div
        className={`mx-auto mb-5 h-0.5 w-[40px] ${
          tone === "dark" ? "bg-[#bb7332]" : "bg-[#17252b]"
        }`}
      />
      <p
        className={`text-[12px] font-semibold uppercase tracking-[0.2em] ${
          tone === "dark" ? "text-white" : "text-[#17252b]"
        }`}
      >
        {label}
      </p>
    </motion.div>
  );
}

type SectionProps = {
  id?: string;
  title?: string;
  /** light = white background, dark = navy background */
  tone?: Tone;
  children: ReactNode;
};

/** Full-width page section: white or navy, with the centered title. */
export default function Section({
  id,
  title,
  tone = "light",
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 py-20 md:py-24 ${
        tone === "dark"
          ? "bg-[#0c232e] text-white"
          : "bg-white text-[#0d1d26]"
      }`}
    >
      <div className={container}>
        {title && <SectionTitle label={title} tone={tone} />}
        {children}
      </div>
    </section>
  );
}

/** Centered intro paragraph, as used under "Our DNA". */
export function SectionIntro({
  children,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.2 }}
      className={`mx-auto max-w-3xl space-y-6 text-center text-base leading-7 md:text-lg md:leading-8 ${
        tone === "dark" ? "text-white/70" : "text-[#17252b]/65"
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}

/** Serif sub-heading inside a section (e.g. "Private Wealth", "Research"). */
export function SubHeading({
  children,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <h3
      style={{ fontFamily: '"Roboto Serif", serif' }}
      className={`text-3xl font-normal tracking-[-0.04em] md:text-4xl ${
        tone === "dark" ? "text-white" : "text-[#0c232e]"
      } ${className}`}
    >
      {children}
    </h3>
  );
}

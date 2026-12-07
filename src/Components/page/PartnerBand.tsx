import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { CtaButton } from "./Links";
import { serif } from "./styles";

type PartnerBandProps = {
  title: ReactNode;
  children: ReactNode;
  cta?: { label: string; href: string };
  /** Right-hand panel: an image, or a typeset mark when no image exists. */
  image?: string;
  imageAlt?: string;
  mark?: string;
  id?: string;
};

/** Sand split section modelled on the homepage InvestNaija block. */
export default function PartnerBand({
  title,
  children,
  cta,
  image,
  imageAlt = "",
  mark,
  id,
}: PartnerBandProps) {
  return (
    <section id={id} className="overflow-hidden bg-[#e9e6de] text-[#17252b]">
      <div className="mx-auto grid max-w-[1600px] md:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75 }}
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col justify-center px-6 py-20 md:px-12 md:py-28 lg:px-20"
        >
          <h2
            style={serif}
            className="text-[clamp(2.25rem,4.4vw,4.5rem)] leading-[1.02] tracking-[-0.065em]"
          >
            {title}
          </h2>

          <div className="mt-8 max-w-lg space-y-5 text-sm leading-8 text-[#59636a] md:text-base">
            {children}
          </div>

          {cta && (
            <CtaButton href={cta.href} className="mt-9">
              {cta.label}
            </CtaButton>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 25 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85 }}
          viewport={{ once: true, amount: 0.2 }}
          className="relative flex min-h-[360px] items-center justify-center overflow-hidden bg-[#d7d3c9] px-6 py-12 md:min-h-[560px] md:px-10"
        >
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border border-[#17252b]/10" />
          <div className="absolute -right-10 -top-10 h-60 w-60 rounded-full border border-[#17252b]/10" />
          <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full border border-[#17252b]/10" />

          {image ? (
            <img
              src={image}
              alt={imageAlt}
              className="relative z-10 max-h-[520px] w-full max-w-xl object-contain"
            />
          ) : (
            <p
              style={serif}
              className="relative z-10 max-w-sm text-center text-[clamp(2rem,3.6vw,3.5rem)] leading-[1.02] tracking-[-0.06em] text-[#17252b]/80"
            >
              {mark}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}

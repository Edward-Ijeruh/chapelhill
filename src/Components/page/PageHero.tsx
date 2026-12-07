import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { container, serif } from "./styles";

export type Crumb = { label: string; href?: string };

type PageHeroProps = {
  title: ReactNode;
  eyebrow?: string;
  lead?: ReactNode;
  crumbs?: Crumb[];
  aside?: ReactNode;
};

export default function PageHero({
  title,
  eyebrow,
  lead,
  crumbs = [],
  aside,
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-[#0c232e] pt-[76px] text-white lg:pt-[88px]">
      {/* Concentric outline ornament, echoing the InvestNaija panel */}
      <div className="pointer-events-none absolute -right-40 -top-24 h-[34rem] w-[34rem] rounded-full border border-white/[0.06]" />
      <div className="pointer-events-none absolute -right-20 -top-4 h-[24rem] w-[24rem] rounded-full border border-white/[0.06]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0d1d26]/60 via-transparent to-transparent" />

      <div className={`relative ${container} pb-16 pt-14 md:pb-20 md:pt-20`}>
        {crumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-10 md:mb-14">
            <ol className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white/45">
              {crumbs.map((crumb, i) => (
                <li key={crumb.label} className="flex items-center gap-3">
                  {i > 0 && (
                    <span aria-hidden className="h-px w-4 bg-[#bb7332]" />
                  )}
                  {crumb.href ? (
                    <Link
                      to={crumb.href}
                      className="transition-colors hover:text-white"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-white/80">
                      {crumb.label}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: "easeOut" }}
          className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16"
        >
          <div className="max-w-5xl">
            {eyebrow && (
              <p className="mb-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#bb7332]">
                {eyebrow}
              </p>
            )}
            <h1
              style={serif}
              className="text-[clamp(2.6rem,6vw,5.75rem)] font-normal leading-[0.99] tracking-[-0.065em]"
            >
              {title}
            </h1>
          </div>

          {(lead || aside) && (
            <div className="max-w-md lg:mb-2">
              {lead && (
                <p className="text-sm leading-7 text-white/75 md:text-base md:leading-8">
                  {lead}
                </p>
              )}
              {aside}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

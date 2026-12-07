import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../../Components/page/PageHero";
import { container, serif } from "../../Components/page/styles";
import { capitalMarketsAreas, segments } from "../../data/whatWeDo";

export default function WhatWeDoPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "What We Do" }]}
        title="What We Do"
      />

      <section className="bg-white py-20 text-[#0d1d26] md:py-28">
        <div className={container}>
          {/* Numbered index of segments */}
          <ol className="mx-auto max-w-7xl border-t border-[#17252b]/15">
            {segments.map((segment, index) => (
              <motion.li
                key={segment.slug}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.06 }}
                viewport={{ once: true, amount: 0.3 }}
                className="border-b border-[#17252b]/15"
              >
                <div className="group relative grid gap-5 py-9 pl-5 md:grid-cols-12 md:gap-10 md:py-12 md:pl-8">
                  <span className="absolute bottom-0 left-0 top-0 w-[2px] origin-bottom scale-y-0 bg-[#bb7332] transition-transform duration-300 group-hover:scale-y-100" />

                  <span
                    style={serif}
                    className="text-sm tracking-[-0.02em] text-[#bb7332] md:col-span-1 md:pt-2"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <Link
                    to={segment.href}
                    className="md:col-span-4 after:absolute after:inset-0 after:content-['']"
                  >
                    <h2
                      style={serif}
                      className="text-3xl font-normal tracking-[-0.045em] text-[#0d1d26] transition-colors duration-300 group-hover:text-[#17252b]/70 md:text-4xl"
                    >
                      {segment.title}
                    </h2>
                  </Link>

                  <div className="md:col-span-6">
                    <p className="max-w-xl text-sm leading-7 text-[#17252b]/65 md:text-base">
                      {segment.summary}
                    </p>

                    {segment.slug === "capital-markets" && (
                      <ul className="relative z-10 mt-6 flex flex-wrap gap-x-6 gap-y-3">
                        {capitalMarketsAreas.map((area) => (
                          <li key={area.title}>
                            <Link
                              to={area.href}
                              className="border-b border-[#17252b]/20 pb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#17252b]/80 transition-colors hover:border-[#bb7332] hover:text-[#bb7332]"
                            >
                              {area.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <span className="hidden items-start justify-end md:col-span-1 md:flex md:pt-2">
                    <span className="flex h-11 w-11 items-center justify-center border border-[#17252b]/15 text-[#17252b] transition-all duration-300 group-hover:border-[#bb7332] group-hover:bg-[#bb7332] group-hover:text-white">
                      <ArrowRight
                        size={17}
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </span>
                  </span>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

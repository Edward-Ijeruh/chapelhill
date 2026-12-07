import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import PageHero from "../Components/page/PageHero";
import Eyebrow from "../Components/page/Eyebrow";
import Reveal from "../Components/page/Reveal";
import BorderedCell, { BorderedGrid } from "../Components/page/BorderedCell";
import { container, serif } from "../Components/page/styles";

import priLogo from "../assets/images/impact/pri.png";
import ungcLogo from "../assets/images/impact/ungc.png";
import sdgFundLogo from "../assets/images/impact/sdg-fund-psag.png";
import twoXLogo from "../assets/images/impact/2x-global.png";
import sdgGoals from "../assets/images/impact/sdg-goals.jpg";

const measures = [
  "Focused on managing investments with ESG Impact",
  "Unlocking domestic capital markets enabling us to release captive capital to invest in Nigeria and Africa's future",
  "Creating capital market structures that can address a wide pool of international investors and get them to invest in the country and the continent's future",
  "Creating opportunities for women and youth by providing access to capital, capacity and relationships",
  "Reducing Nigeria and Africa's carbon footprint",
  "Creating jobs",
];

const commitments = [
  {
    relation: "Signatory of",
    name: "Principles for Responsible Investment",
    logo: priLogo,
    href: "https://www.unpri.org/",
  },
  {
    relation: "Signatory of",
    name: "United Nations Global Compact",
    logo: ungcLogo,
    href: "https://unglobalcompact.org/",
  },
  {
    relation: "Member of",
    name: "SDG Fund Private Sector Advisory Group",
    logo: sdgFundLogo,
    href: "https://www.sdgfund.org/sdg-fund-private-sector-advisory-group",
  },
  {
    relation: "Member of",
    name: "2X Global",
    logo: twoXLogo,
    href: "https://www.2xglobal.org/",
  },
];

export default function OurImpactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Our Impact" }]}
        title="Our Impact"
      />

      {/* Impact statement */}
      <section
        id="impact-statement"
        className="bg-white py-20 text-[#0d1d26] md:py-28"
      >
        <div className={container}>
          <div className="mx-auto max-w-7xl">
            <Eyebrow label="Our Impact" />
            <h2
              style={serif}
              className="mt-8 text-4xl font-normal leading-[1.05] tracking-[-0.055em] md:text-5xl lg:text-6xl"
            >
              Impact Statement
            </h2>

            <div className="mt-12 grid gap-12 md:grid-cols-12 md:gap-16">
              <Reveal className="md:col-span-8">
                <p
                  style={serif}
                  className="text-[clamp(1.6rem,2.8vw,2.6rem)] font-normal leading-[1.3] tracking-[-0.04em]"
                >
                  At Chapel Hill Denham, sustainability is at the heart of our
                  business underpinning every decision we make.{" "}
                  <span className="text-[#17252b]/55">
                    We focus on areas accretive to Africa's and Nigeria's
                    economic and sustainable development. We do this mostly
                    through infrastructure finance, green finance, gender lens
                    investing as well as our service to the communities in
                    which we operate.
                  </span>
                </p>
              </Reveal>

              <Reveal
                delay={0.1}
                className="flex items-end md:col-span-4"
              >
                <p className="border-l-2 border-[#bb7332] pl-6 text-sm leading-7 text-[#17252b]/65 md:text-base md:leading-8">
                  We invest in companies driving measurable social and
                  environmental impact alongside business performance and
                  strong returns. With the ability to invest across a wide
                  variety of sectors, Chapel Hill Denham has developed its
                  expertise in the real assets sectors and SMEs, helping them
                  grow their businesses and increase their impact.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SDGs in action */}
      <section
        id="sdgs-in-action"
        className="overflow-hidden bg-[#0c232e] py-24 text-white md:py-32"
      >
        <div className={container}>
          <Reveal className="mx-auto max-w-7xl">
            <Eyebrow label="Our Impact" tone="light" />
            <h2
              style={serif}
              className="mt-8 text-4xl font-normal leading-[1.05] tracking-[-0.055em] md:text-5xl lg:text-6xl"
            >
              SDGs in Action
            </h2>
          </Reveal>

          <Reveal className="mx-auto mt-12 max-w-7xl md:mt-16">
            <img
              src={sdgGoals}
              alt="The 17 UN Sustainable Development Goals"
              className="mx-auto w-full max-w-4xl"
            />
          </Reveal>

          <div className="mx-auto mb-12 mt-16 max-w-7xl md:mt-24">
            <Reveal>
              <p
                style={serif}
                className="max-w-3xl text-xl font-normal leading-[1.45] tracking-[-0.025em] text-white/90 md:text-2xl"
              >
                We believe that delivering measurable impact alongside
                commercial financial returns helps unlock more funding for
                Africa's businesses. We measure our impact by:
              </p>
            </Reveal>
          </div>

          <BorderedGrid tone="light" className="sm:grid-cols-2 lg:grid-cols-3">
            {measures.map((measure, index) => (
              <BorderedCell
                key={measure}
                index={index}
                tone="light"
                className="min-h-[230px]"
              >
                <span
                  style={serif}
                  className="text-4xl font-medium tracking-tight text-white md:text-5xl"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="mt-auto pt-10 text-sm leading-7 text-white/75 md:text-base">
                  {measure}
                </p>
              </BorderedCell>
            ))}
          </BorderedGrid>
        </div>
      </section>

      {/* Commitments */}
      <section
        id="commitments"
        className="bg-[#e9e6de] py-20 text-[#17252b] md:py-28"
      >
        <div className={container}>
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 md:grid-cols-12 md:gap-16">
              <Reveal className="md:col-span-7">
                <Eyebrow label="Our Impact" />
                <h2
                  style={serif}
                  className="mt-8 max-w-xl text-4xl font-normal leading-[1.05] tracking-[-0.055em] md:text-5xl"
                >
                  Commitments
                </h2>
              </Reveal>
            </div>

            <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {commitments.map((c, index) => (
                <motion.li
                  key={c.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  viewport={{ once: true, amount: 0.3 }}
                >
                  <a
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col bg-white p-7 transition-shadow duration-300 hover:shadow-[0_24px_50px_rgba(12,35,46,0.12)]"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#bb7332]">
                        {c.relation}
                      </p>
                      <ArrowUpRight
                        size={16}
                        className="text-[#17252b]/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0d1d26]"
                      />
                    </div>
                    <div className="flex flex-1 items-center py-10">
                      <img
                        src={c.logo}
                        alt={c.name}
                        className="h-12 w-auto object-contain"
                      />
                    </div>
                    <p className="border-t border-[#17252b]/10 pt-4 text-[13px] leading-5 text-[#17252b]/70">
                      {c.name}
                    </p>
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

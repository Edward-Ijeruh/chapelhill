import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import PageHero from "../Components/page/PageHero";
import heroImage from "../assets/images/homepage/section-2-img-3.jpg";
import Section, { SectionIntro } from "../Components/page/Section";
import BorderedCell, { BorderedGrid } from "../Components/page/BorderedCell";
import { serif } from "../Components/page/styles";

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
    <main className="overflow-hidden bg-[#e9e6de] text-[#0c232e]">
      <PageHero title="Our Impact" image={heroImage} />

      <Section id="impact-statement" title="Impact Statement">
        <SectionIntro>
          <p>
            At Chapel Hill Denham, sustainability is at the heart of our
            business underpinning every decision we make. We focus on areas
            accretive to Africa's and Nigeria's economic and sustainable
            development. We do this mostly through infrastructure finance,
            green finance, gender lens investing as well as our service to the
            communities in which we operate.
          </p>
          <p>
            We invest in companies driving measurable social and environmental
            impact alongside business performance and strong returns. With the
            ability to invest across a wide variety of sectors, Chapel Hill
            Denham has developed its expertise in the real assets sectors and
            SMEs, helping them grow their businesses and increase their impact.
          </p>
        </SectionIntro>
      </Section>

      <Section id="sdgs-in-action" title="SDGs in Action" tone="dark">
        <motion.img
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.2 }}
          src={sdgGoals}
          alt="The 17 UN Sustainable Development Goals"
          className="mx-auto w-full max-w-4xl"
        />

        <SectionIntro tone="dark" className="mt-16 md:mt-20">
          <p>
            We believe that delivering measurable impact alongside commercial
            financial returns helps unlock more funding for Africa's
            businesses. We measure our impact by:
          </p>
        </SectionIntro>

        <BorderedGrid
          tone="dark"
          className="mt-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3"
        >
          {measures.map((measure, index) => (
            <BorderedCell
              key={measure}
              index={index}
              tone="dark"
              className="min-h-[230px]"
            >
              <span
                style={serif}
                className="text-[clamp(1.8rem,2.8vw,3.1rem)] font-normal leading-[1.08] tracking-[-0.055em] text-white"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="mt-auto pt-10 text-base leading-[1.8] text-white/70">
                {measure}
              </p>
            </BorderedCell>
          ))}
        </BorderedGrid>
      </Section>

      <Section id="commitments" title="Commitments">
        <BorderedGrid className="sm:grid-cols-2 lg:grid-cols-4">
          {commitments.map((c, index) => (
            <BorderedCell key={c.name} index={index} className="!p-0">
              <a
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full min-h-[250px] flex-col p-7 sm:p-8"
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
                <p className="text-sm leading-6 text-[#59636a]">{c.name}</p>
                <div className="mt-5 h-px w-8 bg-[#bb7332] transition-all duration-300 group-hover:w-14" />
              </a>
            </BorderedCell>
          ))}
        </BorderedGrid>
      </Section>
    </main>
  );
}

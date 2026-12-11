import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import Section, {
  SectionIntro,
  SubHeading,
} from "../../../Components/page/Section";
import BorderedCell, { BorderedGrid } from "../../../Components/page/BorderedCell";
import RegulatoryNote from "../../../Components/page/RegulatoryNote";
import { CtaButton, TextLink } from "../../../Components/page/Links";
import { serif } from "../../../Components/page/styles";
import {
  FACTSHEETS_URL,
  INVESTNAIJA_SIGNUP,
  funds,
} from "../../../data/whatWeDo";
import type { Fund } from "../../../data/whatWeDo";

export function InvestmentManagementSection() {
  return (
    <Section id="investment-management" title="Investment Management">
      <SectionIntro>
        <p>
          Chapel Hill Denham is Nigeria's leading asset manager. The firm
          offers a variety of investment, planning and wealth management
          advisory solutions to a broad client base of institutions, family
          offices, charities, foundations, HNW and other individuals.
        </p>
        <p>
          The firm is an impact investment firm investing in Infrastructure
          (including Renewables), Real Estate (including Student &amp;
          Affordable Housing), SMEs (Women &amp; Youth-Owned SMEs), Digital
          &amp; Financial Inclusion, Healthcare &amp; Education, as well as
          Strategic Opportunities (across Consumer, Financials (including
          Fintech) and Industrials).
        </p>
      </SectionIntro>

      <BorderedGrid className="mt-16 lg:mt-20">
        <BorderedCell id="private-wealth" className="scroll-mt-28">
          <div className="grid gap-8 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-4">
              <SubHeading>Private Wealth</SubHeading>
              <div className="mt-6 h-px w-8 bg-[#bb7332] transition-all duration-300 group-hover:w-14" />
            </div>
            <div className="space-y-5 text-base leading-[1.8] text-[#59636a] md:col-span-8">
              <p>
                We have a long history of providing comprehensive wealth
                management solutions tailored to the unique needs and
                aspirations of each client, managing multi-billion Naira assets
                for our mutual and private clients.
              </p>
              <p>
                We offer a diverse range of services, including investment
                management, estate planning, tax optimisation, risk management,
                and philanthropic advisory, keeping our clients' financial
                landscape, values, and long-term objectives at the core of our
                approach.
              </p>
              <CtaButton href="/contact" className="!mt-9">
                Get in Touch to Get Started
              </CtaButton>
            </div>
          </div>
        </BorderedCell>
      </BorderedGrid>
    </Section>
  );
}

function SpecList({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#bb7332]">
        {title}
      </p>
      <ul className="divide-y divide-white/10 border-t border-white/10">
        {items.map((item) => (
          <li key={item} className="py-3 text-sm leading-6 text-white/70">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function FundRow({ fund, index }: { fund: Fund; index: number }) {
  const [open, setOpen] = useState(index === 0);
  const pending = !fund.description;
  const panelId = `fund-panel-${index}`;

  return (
    <li className="border-b border-white/20">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className="group grid w-full grid-cols-[1fr_auto] items-center gap-5 py-6 text-left sm:grid-cols-[auto_1fr_auto] md:grid-cols-[3rem_auto_1fr_auto] md:gap-8"
      >
        <span style={serif} className="hidden text-sm text-[#bb7332] md:block">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="flex h-24 w-52 items-center justify-center bg-white px-3 md:h-32 md:w-72">
          <img
            src={fund.logo}
            alt={`${fund.name} logo`}
            className="max-h-full max-w-full object-contain"
          />
        </span>
        <span
          style={serif}
          className="hidden text-xl font-normal tracking-[-0.035em] text-white transition-colors group-hover:text-white/70 sm:block md:text-2xl"
        >
          {fund.name}
        </span>
        <span
          className={`flex h-10 w-10 items-center justify-center border transition-all duration-300 ${
            open
              ? "border-[#bb7332] bg-[#bb7332] text-white"
              : "border-white/20 text-white"
          }`}
        >
          <Plus
            size={16}
            className={`transition-transform duration-300 ${open ? "rotate-45" : ""}`}
          />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="grid gap-10 pb-12 md:grid-cols-12 md:pl-[calc(3rem+2rem)]">
              <div className="md:col-span-5">
                <p
                  style={serif}
                  className="text-xl tracking-[-0.03em] text-white sm:hidden"
                >
                  {fund.name}
                </p>
                <p className="mt-4 text-sm leading-7 text-white/70 sm:mt-0 md:text-base md:leading-8">
                  {pending
                    ? "Fund information will be published here shortly."
                    : fund.description}
                </p>
                {!pending && (
                  <CtaButton
                    href={INVESTNAIJA_SIGNUP}
                    tone="dark"
                    className="mt-8"
                  >
                    Click here to Invest in the fund on InvestNaija
                  </CtaButton>
                )}
              </div>

              <div className="grid gap-8 sm:grid-cols-2 md:col-span-7">
                {fund.ratings.length > 0 && (
                  <div className="sm:col-span-2">
                    <SpecList title="Ratings" items={fund.ratings} />
                  </div>
                )}
                <SpecList title="Fund Terms" items={fund.terms} />
                <SpecList title="Fund Features" items={fund.features} />
                {fund.disclaimer && (
                  <p className="text-xs leading-6 text-white/45 sm:col-span-2">
                    {fund.disclaimer}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function MutualFundsSection() {
  return (
    <Section id="mutual-funds" title="Mutual Funds" tone="dark">
      <div className="mx-auto max-w-7xl">
        <div className="flex justify-center">
          <TextLink href={FACTSHEETS_URL} tone="dark">
            Access Mutual Funds Factsheets Here
          </TextLink>
        </div>

        <ol className="mt-12 border-t border-white/20">
          {funds.map((fund, index) => (
            <FundRow key={fund.name} fund={fund} index={index} />
          ))}
        </ol>
      </div>

      <RegulatoryNote tone="dark">
        Chapel Hill Denham Management is registered and regulated by the
        Securities and Exchange Commission, Nigeria, as a Fund Manager.
      </RegulatoryNote>
    </Section>
  );
}

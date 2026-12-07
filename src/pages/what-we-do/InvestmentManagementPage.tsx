import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import PageHero from "../../Components/page/PageHero";
import Eyebrow from "../../Components/page/Eyebrow";
import Reveal from "../../Components/page/Reveal";
import RegulatoryNote from "../../Components/page/RegulatoryNote";
import { CtaButton, TextLink } from "../../Components/page/Links";
import { container, serif } from "../../Components/page/styles";
import { FACTSHEETS_URL, INVESTNAIJA_SIGNUP, funds } from "../../data/whatWeDo";
import type { Fund } from "../../data/whatWeDo";

const crumbs = [
  { label: "Home", href: "/" },
  { label: "What We Do", href: "/services" },
  { label: "Capital Markets", href: "/services/capital-markets" },
  { label: "Investment Management" },
];

function SpecList({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#bb7332]">
        {title}
      </p>
      <ul className="divide-y divide-[#17252b]/10 border-t border-[#17252b]/10">
        {items.map((item) => (
          <li key={item} className="py-3 text-sm leading-6 text-[#17252b]/75">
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
    <li className="border-b border-[#17252b]/15">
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
        <span className="flex h-24 w-52 items-center justify-center border border-[#17252b]/10 bg-white px-3 transition-colors group-hover:border-[#bb7332]/50 md:h-32 md:w-72">
          <img
            src={fund.logo}
            alt={`${fund.name} logo`}
            className="max-h-full max-w-full object-contain"
          />
        </span>
        <span
          style={serif}
          className="hidden text-xl font-normal tracking-[-0.035em] text-[#0d1d26] transition-colors group-hover:text-[#17252b]/70 sm:block md:text-2xl"
        >
          {fund.name}
        </span>
        <span
          className={`flex h-10 w-10 items-center justify-center border transition-all duration-300 ${
            open
              ? "border-[#bb7332] bg-[#bb7332] text-white"
              : "border-[#17252b]/15 text-[#17252b]"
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
                  className="text-xl tracking-[-0.03em] text-[#0d1d26] sm:hidden"
                >
                  {fund.name}
                </p>
                <p className="mt-4 text-sm leading-7 text-[#17252b]/75 sm:mt-0 md:text-base md:leading-8">
                  {pending
                    ? "Fund information will be published here shortly."
                    : fund.description}
                </p>
                {!pending && (
                  <CtaButton href={INVESTNAIJA_SIGNUP} className="mt-8">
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
                  <p className="text-xs leading-6 text-[#17252b]/50 sm:col-span-2">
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

export default function InvestmentManagementPage() {
  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow="Capital Markets"
        title="Investment Management"
      />

      {/* Introduction */}
      <section className="bg-white py-20 text-[#0d1d26] md:py-28">
        <div className={container}>
          <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-12 md:gap-16">
            <Reveal className="md:col-span-7">
              <p
                style={serif}
                className="text-2xl font-normal leading-[1.35] tracking-[-0.035em] md:text-[2rem]"
              >
                Chapel Hill Denham is Nigeria's leading asset manager. The firm
                offers a variety of investment, planning and wealth management
                advisory solutions to a broad client base of institutions,
                family offices, charities, foundations, HNW and other
                individuals.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="flex items-end md:col-span-5">
              <p className="max-w-md text-sm leading-7 text-[#17252b]/65 md:text-base">
                The firm is an impact investment firm investing in
                Infrastructure (including Renewables), Real Estate (including
                Student &amp; Affordable Housing), SMEs (Women &amp; Youth-Owned
                SMEs), Digital &amp; Financial Inclusion, Healthcare &amp;
                Education, as well as Strategic Opportunities (across Consumer,
                Financials (including Fintech) and Industrials).
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Private Wealth */}
      <section
        id="private-wealth"
        className="overflow-hidden bg-[#e9e6de] text-[#17252b]"
      >
        <div className={`${container} py-20 md:py-28`}>
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12 md:gap-16">
            <Reveal className="md:col-span-5">
              <Eyebrow label="Investment Management" />
              <h2
                style={serif}
                className="mt-8 text-4xl font-normal leading-[1.05] tracking-[-0.055em] md:text-5xl"
              >
                Private Wealth
              </h2>
            </Reveal>

            <Reveal
              delay={0.1}
              className="space-y-5 text-sm leading-8 text-[#59636a] md:col-span-6 md:col-start-7 md:text-base"
            >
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
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mutual funds */}
      <section id="mutual-funds" className="bg-white py-20 text-[#0d1d26] md:py-28">
        <div className={container}>
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div>
                <Eyebrow label="Investment Management" />
                <h2
                  style={serif}
                  className="mt-8 max-w-xl text-4xl font-normal leading-[1.05] tracking-[-0.055em] md:text-5xl"
                >
                  Mutual Funds
                </h2>
              </div>
              <TextLink href={FACTSHEETS_URL}>
                Access Mutual Funds Factsheets Here
              </TextLink>
            </div>

            <ol className="mt-14 border-t border-[#17252b]/15">
              {funds.map((fund, index) => (
                <FundRow key={fund.name} fund={fund} index={index} />
              ))}
            </ol>
          </div>
        </div>
      </section>

      <RegulatoryNote>
        Chapel Hill Denham Management is registered and regulated by the
        Securities and Exchange Commission, Nigeria, as a Fund Manager.
      </RegulatoryNote>
    </>
  );
}

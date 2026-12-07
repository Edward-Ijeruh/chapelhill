import PageHero from "../../Components/page/PageHero";
import Reveal from "../../Components/page/Reveal";
import BorderedCell, { BorderedGrid } from "../../Components/page/BorderedCell";
import RegulatoryNote from "../../Components/page/RegulatoryNote";
import { container, serif } from "../../Components/page/styles";
import { ibCapabilities } from "../../data/whatWeDo";
import DealCredentials from "./DealCredentials";

const crumbs = [
  { label: "Home", href: "/" },
  { label: "What We Do", href: "/services" },
  { label: "Capital Markets", href: "/services/capital-markets" },
  { label: "Investment Banking" },
];

export default function InvestmentBankingPage() {
  return (
    <>
      <PageHero
        crumbs={crumbs}
        eyebrow="Capital Markets"
        title="Investment Banking"
      />

      {/* Introduction */}
      <section className="bg-white py-20 text-[#0d1d26] md:py-28">
        <div className={container}>
          <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-12 md:gap-16">
            <Reveal className="md:col-span-7">
              <p
                style={serif}
                className="text-2xl font-normal leading-[1.35] tracking-[-0.035em] text-[#0d1d26] md:text-[2rem]"
              >
                Chapel Hill Denham is recognised as Nigeria's leading investment
                banking firm. In the last fifteen years, Chapel Hill has been
                named Euromoney Awards for Excellence's Best Investment Bank in
                Nigeria eleven times, Africa's Best Bank for Advisory four
                times, Africa's Best Bank for Financial Institutions and
                Nigeria's Best Investment Bank for Equity Capital Markets.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="flex items-end md:col-span-5">
              <p className="max-w-md text-sm leading-7 text-[#17252b]/65 md:text-base">
                Our team has vast regulatory and policy knowledge, and expertise
                in corporate and project finance, divestitures, restructurings,
                buyouts, privatisation, and share buy-back advisory, as well as
                public offerings and private placements in equity and debt
                markets.
              </p>
            </Reveal>
          </div>

          {/* Capabilities */}
          <BorderedGrid className="mt-16 sm:grid-cols-2 lg:mt-24">
            {ibCapabilities.map((cap, index) => (
              <BorderedCell
                key={cap.title}
                index={index}
                className="min-h-[260px]"
              >
                <span style={serif} className="text-sm text-[#bb7332]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3
                  style={serif}
                  className="mt-6 text-2xl font-medium tracking-tight text-[#0d1d26] md:text-3xl"
                >
                  {cap.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#17252b]/65">
                  {cap.body}
                </p>
              </BorderedCell>
            ))}
          </BorderedGrid>
        </div>
      </section>

      <DealCredentials />

      <RegulatoryNote spaced>
        Chapel Hill Denham Advisory is registered and regulated by the
        Securities and Exchange Commission, Nigeria, as an Issuing House.
      </RegulatoryNote>
    </>
  );
}

import Section, { SectionIntro } from "../../../Components/page/Section";
import BorderedCell, { BorderedGrid } from "../../../Components/page/BorderedCell";
import RegulatoryNote from "../../../Components/page/RegulatoryNote";
import { serif } from "../../../Components/page/styles";
import { ibCapabilities } from "../../../data/whatWeDo";
import DealCredentials from "../DealCredentials";

export default function InvestmentBankingSection() {
  return (
    <Section id="investment-banking" title="Investment Banking" tone="dark">
      <SectionIntro tone="dark">
        <p>
          Chapel Hill Denham is recognised as Nigeria's leading investment
          banking firm. In the last fifteen years, Chapel Hill has been named
          Euromoney Awards for Excellence's Best Investment Bank in Nigeria
          eleven times, Africa's Best Bank for Advisory four times, Africa's
          Best Bank for Financial Institutions and Nigeria's Best Investment
          Bank for Equity Capital Markets.
        </p>
        <p>
          Our team has vast regulatory and policy knowledge, and expertise in
          corporate and project finance, divestitures, restructurings, buyouts,
          privatisation, and share buy-back advisory, as well as public
          offerings and private placements in equity and debt markets.
        </p>
      </SectionIntro>

      <BorderedGrid tone="dark" className="mt-16 sm:grid-cols-2 lg:mt-20">
        {ibCapabilities.map((cap, index) => (
          <BorderedCell
            key={cap.title}
            index={index}
            tone="dark"
            className="min-h-[250px]"
          >
            <h3
              style={serif}
              className="text-2xl font-medium tracking-tight text-white transition-colors duration-300 group-hover:text-white/70 md:text-3xl"
            >
              {cap.title}
            </h3>
            <p className="mt-4 text-sm leading-7 text-white/65">{cap.body}</p>
            <div className="mt-auto pt-8">
              <div className="h-px w-8 bg-[#bb7332] transition-all duration-300 group-hover:w-14" />
            </div>
          </BorderedCell>
        ))}
      </BorderedGrid>

      <DealCredentials />

      <RegulatoryNote tone="dark">
        Chapel Hill Denham Advisory is registered and regulated by the
        Securities and Exchange Commission, Nigeria, as an Issuing House.
      </RegulatoryNote>
    </Section>
  );
}

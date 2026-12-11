import Section, {
  SectionIntro,
  SubHeading,
} from "../../../Components/page/Section";
import BorderedCell, { BorderedGrid } from "../../../Components/page/BorderedCell";
import RegulatoryNote from "../../../Components/page/RegulatoryNote";
import { CtaButton } from "../../../Components/page/Links";

export default function SecuritiesTradingSection() {
  return (
    <Section id="securities-trading" title="Securities Trading">
      <SectionIntro>
        <p>
          Chapel Hill Denham is a registered broker/dealer on the Nigerian
          Exchange Limited (NGX) and is licensed by the Securities and Exchange
          Commission of Nigeria. We are a market maker on the NGX and a member
          of both the FMDQ Exchange and the NASD OTC market.
        </p>
        <p>
          Our services include distribution of new issuances, listing new
          issuances on NGX, FMDQ and NASD, and access to the global markets
          with a stronghold in Africa, especially in Ghana and Kenya, and
          secondary market trading of equities and fixed income instruments.
        </p>
      </SectionIntro>

      <div className="mt-10 flex justify-center">
        <CtaButton href="https://app.investnaija.com/auth/login">
          Start Trading on InvestNaija
        </CtaButton>
      </div>

      <BorderedGrid className="mt-16 lg:mt-20">
        <BorderedCell id="research" className="scroll-mt-28">
          <div className="grid gap-8 md:grid-cols-12 md:gap-12">
            <div className="md:col-span-4">
              <SubHeading>Research</SubHeading>
              <div className="mt-6 h-px w-8 bg-[#bb7332] transition-all duration-300 group-hover:w-14" />
            </div>
            <p className="text-base leading-[1.8] text-[#59636a] md:col-span-8">
              Proprietary research is an integral part of our business as it
              helps our clients make informed investment decisions. Our team
              provides insightful, timely and independent economic, market,
              industry, and equity research. As West Africa's leading investment
              bank, we provide comprehensive research coverage of Nigeria and
              Ghana within the sub-region to help our clients strategically
              position their portfolios for returns.
            </p>
          </div>
        </BorderedCell>
      </BorderedGrid>

      <RegulatoryNote>
        Chapel Hill Denham Securities is registered and regulated by the
        Securities and Exchange Commission, Nigeria, as a Broker/Dealer.
      </RegulatoryNote>
    </Section>
  );
}

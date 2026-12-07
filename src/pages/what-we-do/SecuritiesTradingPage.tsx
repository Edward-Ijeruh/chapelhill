import PageHero from "../../Components/page/PageHero";
import Eyebrow from "../../Components/page/Eyebrow";
import Reveal from "../../Components/page/Reveal";
import RegulatoryNote from "../../Components/page/RegulatoryNote";
import { CtaButton } from "../../Components/page/Links";
import { container, serif } from "../../Components/page/styles";

export default function SecuritiesTradingPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "What We Do", href: "/services" },
          { label: "Capital Markets", href: "/services/capital-markets" },
          { label: "Securities Trading" },
        ]}
        eyebrow="Capital Markets"
        title="Securities Trading"
      />

      <section className="bg-white py-20 text-[#0d1d26] md:py-28">
        <div className={container}>
          <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12 md:gap-16">
            <Reveal className="md:col-span-10">
              <p
                style={serif}
                className="text-2xl font-normal leading-[1.35] tracking-[-0.035em] md:text-[2rem]"
              >
                Chapel Hill Denham is a registered broker/dealer on the Nigerian
                Exchange Limited (NGX) and is licensed by the Securities and
                Exchange Commission of Nigeria. We are a market maker on the NGX
                and a member of both the FMDQ Exchange and the NASD OTC market.
              </p>
              <p className="mt-8 max-w-xl text-sm leading-7 text-[#17252b]/65 md:text-base">
                Our services include distribution of new issuances, listing new
                issuances on NGX, FMDQ and NASD, and access to the global
                markets with a stronghold in Africa, especially in Ghana and
                Kenya, and secondary market trading of equities and fixed income
                instruments.
              </p>
              <CtaButton
                href="https://app.investnaija.com/auth/login"
                className="mt-9"
              >
                Start Trading on InvestNaija
              </CtaButton>
            </Reveal>

          </div>
        </div>
      </section>

      {/* Research */}
      <section id="research" className="overflow-hidden bg-[#0c232e] py-20 text-white md:py-28">
        <div className={container}>
          <div className="relative mx-auto grid max-w-7xl gap-12 md:grid-cols-12 md:gap-16">
            <div className="pointer-events-none absolute -right-32 -top-40 h-96 w-96 rounded-full border border-white/[0.06]" />
            <Reveal className="md:col-span-5">
              <Eyebrow label="Securities Trading" tone="light" />
              <h2
                style={serif}
                className="mt-8 text-5xl font-normal leading-[1.03] tracking-[-0.055em] md:text-6xl"
              >
                Research
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="md:col-span-6 md:col-start-7">
              <p
                style={serif}
                className="text-xl font-normal leading-[1.5] tracking-[-0.025em] text-white/90 md:text-2xl"
              >
                Proprietary research is an integral part of our business as it
                helps our clients make informed investment decisions.
              </p>
              <p className="mt-6 text-sm leading-7 text-white/65 md:text-base">
                Our team provides insightful, timely and independent economic,
                market, industry, and equity research. As West Africa's leading
                investment bank, we provide comprehensive research coverage of
                Nigeria and Ghana within the sub-region to help our clients
                strategically position their portfolios for returns.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <RegulatoryNote spaced>
        Chapel Hill Denham Securities is registered and regulated by the
        Securities and Exchange Commission, Nigeria, as a Broker/Dealer.
      </RegulatoryNote>
    </>
  );
}

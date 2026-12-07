import PageHero from "../../Components/page/PageHero";
import PartnerBand from "../../Components/page/PartnerBand";
import Reveal from "../../Components/page/Reveal";
import { container, serif } from "../../Components/page/styles";
import { INVESTNAIJA_SITE } from "../../data/whatWeDo";
import investNaijaImg from "../../assets/images/homepage/section-6-img.png";

export default function FinancialTechnologyPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "What We Do", href: "/services" },
          { label: "Financial Technology" },
        ]}
        eyebrow="What We Do"
        title="Financial Technology"
      />

      <section className="bg-white py-20 text-[#0d1d26] md:py-28">
        <div className={container}>
          <Reveal className="mx-auto max-w-7xl">
            <p
              style={serif}
              className="max-w-5xl text-2xl font-normal leading-[1.35] tracking-[-0.035em] md:text-[2.25rem]"
            >
              Our fintech vertical reflects our commitment to expanding access
              to financial services. Through InvestIN MFB and InvestNaija by
              Chapel Hill Denham, we deepen financial inclusion by providing
              individuals with access to savings and investment products across
              their lifecycle.
            </p>
          </Reveal>
        </div>
      </section>

      <PartnerBand
        title={
          <>
            InvestNaija
            <br />
            by Chapel Hill Denham
          </>
        }
        image={investNaijaImg}
        imageAlt="InvestNaija investment platform"
        cta={{ label: "Open Your Account Now", href: INVESTNAIJA_SITE }}
      >
        <p>
          InvestNaija by Chapel Hill Denham is focused on deepening financial
          inclusion in Nigeria. We believe that every Nigerian can achieve
          financial freedom, live their best lives and realise all of their
          dreams for a brighter future. At InvestNaija by Chapel Hill Denham, we
          are committed to supporting you on your financial journey from
          ‘cradle to grave’. Whether you are just starting in life or making
          retirement plans, we provide a wide selection of savings and
          investment products to assist you in reaching your financial
          objectives.
        </p>
      </PartnerBand>
    </>
  );
}

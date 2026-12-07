import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageHero from "../../Components/page/PageHero";
import Reveal from "../../Components/page/Reveal";
import BorderedCell, { BorderedGrid } from "../../Components/page/BorderedCell";
import { CtaButton, TextLink } from "../../Components/page/Links";
import { container, serif } from "../../Components/page/styles";
import { infraFunds, products } from "../../data/whatWeDo";

const strategies = [
  { id: "infrastructure-and-climate", label: "Infrastructure & Climate" },
  { id: "real-estate", label: "Real Estate" },
  { id: "gender", label: "Gender" },
  { id: "creative-economy", label: "Creative Economy" },
];

const productHref = (slug: string) =>
  `/services/capital-markets/alternative-investments/${slug}`;

function ProductButton({ slug }: { slug: string }) {
  const product = products.find((p) => p.slug === slug)!;
  return (
    <Link
      to={productHref(slug)}
      className="group mt-10 flex items-center justify-between gap-6 border border-[#17252b]/15 p-6 transition-colors duration-300 hover:border-[#0c232e] hover:bg-[#0c232e] md:p-8"
    >
      <span>
        <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#bb7332]">
          {product.strategy}
        </span>
        <span
          style={serif}
          className="mt-2 block text-2xl font-normal tracking-[-0.04em] text-[#0d1d26] transition-colors group-hover:text-white md:text-3xl"
        >
          {product.name}
        </span>
      </span>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#bb7332] text-white transition-transform duration-300 group-hover:translate-x-1">
        <ArrowRight size={17} />
      </span>
    </Link>
  );
}

function StrategyBlock({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: number;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 border-t border-[#17252b]/15 py-14 first:border-t-0 first:pt-0 md:py-20"
    >
      <Reveal>
        <span style={serif} className="text-sm text-[#bb7332]">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h2
          style={serif}
          className="mt-4 text-4xl font-normal leading-[1.05] tracking-[-0.055em] text-[#0d1d26] md:text-5xl"
        >
          {title}
        </h2>
        <div className="mt-8">{children}</div>
      </Reveal>
    </section>
  );
}

export default function AlternativeInvestmentsPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "What We Do", href: "/services" },
          { label: "Capital Markets", href: "/services/capital-markets" },
          { label: "Alternative Investments" },
        ]}
        eyebrow="Capital Markets"
        title="Alternative Investments"
      />

      <section className="bg-white py-20 text-[#0d1d26] md:py-28">
        <div className={container}>
          <Reveal className="mx-auto max-w-7xl">
            <p
              style={serif}
              className="max-w-5xl text-2xl font-normal leading-[1.35] tracking-[-0.035em] md:text-[2rem]"
            >
              Chapel Hill Denham Management is the leading alternatives asset
              manager in Sub-Saharan Africa, focused on sectors that are
              accretive to Nigeria and Africa's development, including
              strategies in infrastructure, renewable energy, real estate,
              private credit and equity, energy, education, healthcare, gender
              finance, food systems and forestry, venture and the creative
              economy.
            </p>
          </Reveal>

          <div className="mx-auto mt-16 grid max-w-7xl gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-16">
            {/* Strategy rail */}
            <aside className="lg:col-span-3">
              <nav
                aria-label="Strategies"
                className="lg:sticky lg:top-32"
              >
                <p className="mb-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#17252b]/45">
                  Strategies
                </p>
                <ul className="flex flex-wrap gap-2 lg:flex-col lg:gap-0 lg:border-l lg:border-[#17252b]/15">
                  {strategies.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="block border border-[#17252b]/15 px-3 py-2 text-xs text-[#17252b]/70 transition-colors hover:text-[#0d1d26] lg:-ml-px lg:border-0 lg:border-l-2 lg:border-transparent lg:px-5 lg:py-3 lg:text-sm lg:hover:border-[#bb7332]"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>

            <div className="lg:col-span-9">
              <StrategyBlock
                id="infrastructure-and-climate"
                index={0}
                title="Infrastructure & Climate"
              >
                <p className="max-w-3xl text-sm leading-7 text-[#17252b]/70 md:text-base md:leading-8">
                  Our expertise in the infrastructure sector is unmatched, as we
                  specialise in mobilising finance, structuring deals, and
                  delivering strategic advisory services that propel
                  infrastructure projects forward. From transportation and
                  utilities to energy and public services, our team harnesses a
                  profound understanding of the market dynamics and regulatory
                  environments to offer innovative solutions. We partner with
                  governments, private sector entities, and institutional
                  investors to bridge infrastructure gaps, ensuring projects
                  come to fruition and contribute to the broader economic and
                  social objectives.
                </p>
                <CtaButton href="/contact" className="mt-8">
                  Get In Touch
                </CtaButton>

                <BorderedGrid className="mt-14">
                  {infraFunds.map((fund, index) => (
                    <BorderedCell key={fund.acronym} index={index}>
                      <div className="grid gap-6 md:grid-cols-12 md:gap-10">
                        <div className="md:col-span-4">
                          <p
                            style={serif}
                            className="text-4xl font-normal tracking-[-0.05em] text-[#0d1d26] md:text-5xl"
                          >
                            {fund.acronym}
                          </p>
                          <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#bb7332]">
                            {fund.name}
                          </p>
                        </div>
                        <div className="md:col-span-8">
                          <p className="text-sm leading-7 text-[#17252b]/65">
                            {fund.body}
                          </p>
                          <TextLink href={fund.cta.href} className="mt-6">
                            {fund.cta.label}
                          </TextLink>
                        </div>
                      </div>
                    </BorderedCell>
                  ))}
                </BorderedGrid>
              </StrategyBlock>

              <StrategyBlock id="real-estate" index={1} title="Real Estate">
                <p className="max-w-3xl text-sm leading-7 text-[#17252b]/70 md:text-base md:leading-8">
                  Our dedicated team excels in identifying and capitalising on
                  unique opportunities across residential, commercial, and
                  industrial real estate sectors. With a deep understanding of
                  the intricacies of real estate markets, we provide
                  comprehensive investment solutions including real estate fund
                  management and securitisation.
                </p>
                <ProductButton slug="nreit" />
              </StrategyBlock>

              <StrategyBlock id="gender" index={2} title="Gender">
                <ProductButton slug="sme-ng" />
              </StrategyBlock>

              <StrategyBlock
                id="creative-economy"
                index={3}
                title="Creative Economy"
              >
                <ProductButton slug="creative-catalyst" />
              </StrategyBlock>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

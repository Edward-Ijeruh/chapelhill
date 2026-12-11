import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Section, {
  SectionIntro,
  SubHeading,
} from "../../../Components/page/Section";
import BorderedCell, { BorderedGrid } from "../../../Components/page/BorderedCell";
import { CtaButton, TextLink } from "../../../Components/page/Links";
import { serif } from "../../../Components/page/styles";
import { infraFunds, products } from "../../../data/whatWeDo";

const productHref = (slug: string) =>
  `/services/alternative-investments/${slug}`;

function ProductButton({ slug }: { slug: string }) {
  const product = products.find((p) => p.slug === slug)!;
  return (
    <Link
      to={productHref(slug)}
      className="group/btn mt-8 flex items-center justify-between gap-6 border border-white/20 p-6 transition-colors duration-300 hover:border-[#bb7332] md:p-8"
    >
      <span
        style={serif}
        className="text-2xl font-normal tracking-[-0.04em] text-white md:text-3xl"
      >
        {product.name}
      </span>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#bb7332] text-white transition-transform duration-300 group-hover/btn:translate-x-1">
        <ArrowRight size={17} />
      </span>
    </Link>
  );
}

function Strategy({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div
      id={id}
      className="scroll-mt-28 grid gap-6 border-b border-white/20 py-12 first:pt-0 md:grid-cols-12 md:gap-12 md:py-16"
    >
      <div className="md:col-span-4">
        <SubHeading tone="dark">{title}</SubHeading>
        <div className="mt-6 h-px w-8 bg-[#bb7332]" />
      </div>
      <div className="md:col-span-8">{children}</div>
    </div>
  );
}

export default function AlternativeInvestmentsSection() {
  return (
    <Section
      id="alternative-investments"
      title="Alternative Investments"
      tone="dark"
    >
      <SectionIntro tone="dark">
        <p>
          Chapel Hill Denham Management is the leading alternatives asset
          manager in Sub-Saharan Africa, focused on sectors that are accretive
          to Nigeria and Africa's development, including strategies in
          infrastructure, renewable energy, real estate, private credit and
          equity, energy, education, healthcare, gender finance, food systems
          and forestry, venture and the creative economy.
        </p>
      </SectionIntro>

      <div className="mx-auto mt-16 max-w-7xl border-t border-white/20 pt-12 md:mt-20 md:pt-16">
        <Strategy id="infrastructure-and-climate" title="Infrastructure & Climate">
          <p className="text-base leading-[1.8] text-white/70">
            Our expertise in the infrastructure sector is unmatched, as we
            specialise in mobilising finance, structuring deals, and delivering
            strategic advisory services that propel infrastructure projects
            forward. From transportation and utilities to energy and public
            services, our team harnesses a profound understanding of the market
            dynamics and regulatory environments to offer innovative solutions.
            We partner with governments, private sector entities, and
            institutional investors to bridge infrastructure gaps, ensuring
            projects come to fruition and contribute to the broader economic
            and social objectives.
          </p>
          <CtaButton href="/contact" tone="dark" className="mt-8">
            Get In Touch
          </CtaButton>
        </Strategy>

        <BorderedGrid tone="dark" className="mb-12 md:mb-16 md:grid-cols-3">
          {infraFunds.map((fund, index) => (
            <BorderedCell key={fund.acronym} index={index} tone="dark">
              <p
                style={serif}
                className="text-4xl font-normal tracking-[-0.05em] text-white"
              >
                {fund.acronym}
              </p>
              <p className="mt-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#bb7332]">
                {fund.name}
              </p>
              <p className="mt-5 text-sm leading-7 text-white/65">
                {fund.body}
              </p>
              <TextLink href={fund.cta.href} tone="dark" className="mt-auto pt-8">
                {fund.cta.label}
              </TextLink>
            </BorderedCell>
          ))}
        </BorderedGrid>

        <Strategy id="real-estate" title="Real Estate">
          <p className="text-base leading-[1.8] text-white/70">
            Our dedicated team excels in identifying and capitalising on unique
            opportunities across residential, commercial, and industrial real
            estate sectors. With a deep understanding of the intricacies of
            real estate markets, we provide comprehensive investment solutions
            including real estate fund management and securitisation.
          </p>
          <ProductButton slug="nreit" />
        </Strategy>

        <Strategy id="gender" title="Gender">
          <ProductButton slug="sme-ng" />
        </Strategy>

        <Strategy id="creative-economy" title="Creative Economy">
          <ProductButton slug="creative-catalyst" />
        </Strategy>
      </div>
    </Section>
  );
}

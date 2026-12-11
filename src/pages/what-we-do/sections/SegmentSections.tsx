import Section, {
  SectionIntro,
  SubHeading,
} from "../../../Components/page/Section";
import BorderedCell, { BorderedGrid } from "../../../Components/page/BorderedCell";
import { CtaButton, TextLink } from "../../../Components/page/Links";
import {
  INVESTNAIJA_SITE,
  PARTNER_SITES,
  investees,
} from "../../../data/whatWeDo";
import investNaijaImg from "../../../assets/images/homepage/section-6-img.png";

export function RetirementServicesSection() {
  return (
    <Section id="retirement-services" title="Retirement Services">
      <SectionIntro>
        <p>
          Through our strategic stake in PT Pensions Limited, we manage
          long-term retirement savings, providing stability and institutional
          depth to its platform. PT Pensions combines active investment
          management, disciplined pensions administration, and committed human
          support to help you build lasting wealth and prepare for life after
          work.
        </p>
      </SectionIntro>
      <div className="mt-10 flex justify-center">
        <CtaButton href={PARTNER_SITES.ptPensions}>Learn More</CtaButton>
      </div>
    </Section>
  );
}

export function ProtectionSection() {
  return (
    <Section id="protection" title="Protection" tone="dark">
      <SectionIntro tone="dark">
        <p>
          Through our insurance business, Cornerstone Plc, we extend our
          capabilities into risk management and long-term protection
          solutions. Across life, non-life, and takaful offerings, Cornerstone
          Plc brings together three specialist insurance businesses serving
          individuals, families, and organisations across Nigeria.
        </p>
      </SectionIntro>
      <div className="mt-10 flex justify-center">
        <CtaButton href={PARTNER_SITES.cornerstone} tone="dark">
          Learn More
        </CtaButton>
      </div>
    </Section>
  );
}

export function FinancialTechnologySection() {
  return (
    <Section id="financial-technology" title="Financial Technology">
      <SectionIntro>
        <p>
          Our fintech vertical reflects our commitment to expanding access to
          financial services. Through InvestIN MFB and InvestNaija by Chapel
          Hill Denham, we deepen financial inclusion by providing individuals
          with access to savings and investment products across their
          lifecycle.
        </p>
      </SectionIntro>

      <BorderedGrid className="mt-16 lg:mt-20 lg:grid-cols-2">
        <BorderedCell index={0}>
          <SubHeading>InvestNaija by Chapel Hill Denham</SubHeading>
          <p className="mt-6 text-base leading-[1.8] text-[#59636a]">
            InvestNaija by Chapel Hill Denham is focused on deepening financial
            inclusion in Nigeria. We believe that every Nigerian can achieve
            financial freedom, live their best lives and realise all of their
            dreams for a brighter future. At InvestNaija by Chapel Hill Denham,
            we are committed to supporting you on your financial journey from
            ‘cradle to grave’. Whether you are just starting in life or making
            retirement plans, we provide a wide selection of savings and
            investment products to assist you in reaching your financial
            objectives.
          </p>
          <CtaButton href={INVESTNAIJA_SITE} className="mt-9">
            Open Your Account Now
          </CtaButton>
        </BorderedCell>
        <BorderedCell
          index={1}
          className="bg-[#e9e6de]"
        >
          <img
            src={investNaijaImg}
            alt="InvestNaija investment platform"
            className="m-auto max-h-[480px] w-full max-w-lg object-contain"
          />
        </BorderedCell>
      </BorderedGrid>
    </Section>
  );
}

const offices = [
  {
    country: "Ghana",
    body: 'Chapel Hill Denham Management (Ghana) Ltd is licensed by the Ghana Securities and Exchange Commission ("GSEC") as a Fund Manager and by the National Pensions Regulatory Authority as a Pension Fund Manager; and Chapel Hill Denham Securities (Ghana) Ltd is licensed by GSEC as a Broker/Dealer and by the Ghana Stock Exchange as a Licensed Dealing Member.',
    link: { label: "Learn More", href: "/services/international/ghana" },
  },
  {
    country: "United Kingdom",
    body: "Chapel Hill Denham UK Limited is the Firm's first international office outside Africa and the platform for its international investment management business and is authorised and regulated by the Financial Conduct Authority.",
  },
];

export function InternationalSection() {
  return (
    <Section id="international" title="International" tone="dark">
      <SectionIntro tone="dark">
        <p>
          Leveraging our expertise, we have extended our capital markets
          platform into Ghana and the United Kingdom.
        </p>
      </SectionIntro>

      <BorderedGrid tone="dark" className="mt-16 md:grid-cols-2 lg:mt-20">
        {offices.map((office, index) => (
          <BorderedCell
            key={office.country}
            index={index}
            tone="dark"
            className="min-h-[320px]"
          >
            <SubHeading tone="dark">{office.country}</SubHeading>
            <p className="mt-6 text-sm leading-7 text-white/65 md:text-base md:leading-8">
              {office.body}
            </p>
            <div className="mt-auto pt-8">
              {office.link ? (
                <TextLink href={office.link.href} tone="dark">
                  {office.link.label}
                </TextLink>
              ) : (
                <div className="h-px w-8 bg-[#bb7332] transition-all duration-300 group-hover:w-14" />
              )}
            </div>
          </BorderedCell>
        ))}
      </BorderedGrid>
    </Section>
  );
}

export function InvestmentsSection() {
  // Duplicated so the marquee loops seamlessly at -50%
  const reel = [...investees, ...investees];

  return (
    <Section id="investments" title="Investments">
      <SectionIntro>
        <p>
          Through our investment activities, we deploy capital into high-growth
          sectors aligned with Africa's longterm development, including
          financial services, e-commerce, gender lens, healthcare, creative
          economy, infrastructure &amp; climate and electricity trading. This
          positions us not only as an intermediary, but as an active
          participant in shaping the future economy.
        </p>
      </SectionIntro>

      <p className="mt-16 text-center text-[12px] font-semibold uppercase tracking-[0.2em] text-[#17252b]/75 lg:mt-20">
        Some of our investments:
      </p>

      <div className="relative mx-auto mt-8 max-w-7xl overflow-hidden border-y border-[#17252b]/20">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent md:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent md:w-32" />

        <ul className="awards-marquee flex w-max">
          {reel.map((company, i) => (
            <li
              key={`${company.name}-${i}`}
              aria-hidden={i >= investees.length}
              className="flex h-32 w-64 shrink-0 items-center justify-center border-r border-[#17252b]/20 px-8 md:h-36 md:w-72"
            >
              <img
                src={company.logo}
                alt={company.name}
                className="max-h-16 max-w-full object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

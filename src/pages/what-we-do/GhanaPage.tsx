import PageHero from "../../Components/page/PageHero";
import heroImage from "../../assets/images/homepage/section-5-img-2.jpg";
import Section, { SectionIntro } from "../../Components/page/Section";
import BorderedCell, { BorderedGrid } from "../../Components/page/BorderedCell";
import { CtaButton, TextLink } from "../../Components/page/Links";
import { serif } from "../../Components/page/styles";
import priLogo from "../../assets/images/impact/pri.png";
import twoXLogo from "../../assets/images/impact/2x-global.png";

const services = [
  {
    title: "Investment Banking",
    paragraphs: [
      "Chapel Hill Denham Management Ghana Ltd is licensed as a Fund Manager by GSEC, allowing us to act as both Investment Advisor and Fund Manager. We are proud of our strong track record of service delivery and performance.",
      "We offer a range of investment solutions to private clients, HNIs and institutional investors, acting as their preferred partner for investment planning, financial advice, and portfolio management. Our diverse client base includes individuals, charities, educational and financial institutions.",
    ],
  },
  {
    title: "Investment Management",
    paragraphs: [
      "Chapel Hill Denham Management Ghana Ltd is licensed as a Fund Manager by GSEC, allowing us to act as both Investment Advisor and Fund Manager. We are proud of our strong track record of service delivery and performance.",
      "We offer a range of investment solutions to private clients, HNIs and institutional investors, acting as their preferred partner for investment planning, financial advice, and portfolio management. Our diverse client base includes individuals, charities, educational and financial institutions.",
    ],
  },
  {
    title: "Pension Fund Management & Advisory",
    paragraphs: [
      "Chapel Hill Denham Management Ghana Ltd. is licensed by the National Pensions Regulatory Authority as a Pension Fund Manager. We offer tailored, client-oriented solutions within the permitted guidelines of the Ghanaian National Pensions Act (2008).",
    ],
  },
  {
    title: "Securities Trading",
    paragraphs: [
      "Chapel Hill Denham Securities Ghana Ltd. is licensed by GSEC as a Broker-Dealer and by the Ghana Stock Exchange as a Licensed Dealing Member.",
      "We aim to be the preferred choice for trading in Ghana. We have a reputation for exceptional execution and innovative, active strategies. We are also able to provide our clients with access to the Nigerian and Kenyan financial markets.",
    ],
  },
];

const affiliations = [
  { label: "Member of", name: "2X Global", logo: twoXLogo, href: "https://www.2xglobal.org/" },
  { label: "Signatory of", name: "UN PRI", logo: priLogo, href: "https://www.unpri.org/" },
  {
    label: "Our CEO, Bolaji Balogun is a Board Member of",
    name: "UN PRI",
    logo: priLogo,
    href: "https://www.unpri.org/",
  },
];

export default function GhanaPage() {
  return (
    <main className="overflow-hidden bg-[#e9e6de] text-[#0c232e]">
      <PageHero title="Chapel Hill Denham Ghana" image={heroImage} />

      <Section id="overview" title="Overview">
        <p
          style={serif}
          className="text-center text-3xl font-normal tracking-[-0.04em] text-[#0c232e] md:text-4xl"
        >
          Africa's Best Bank for Advisory
        </p>

        <SectionIntro className="mt-10">
          <p>
            Chapel Hill Denham Ghana provides the full suite of investment
            banking and financial advisory services to a diverse local and
            international client base. Through the business in Ghana, we also
            cover the rest of West Africa. Our history in the region dates back
            to 2010 when our Accra office was established.
          </p>
        </SectionIntro>

        <BorderedGrid className="mt-16 sm:grid-cols-3 lg:mt-20">
          {affiliations.map((a, index) => (
            <BorderedCell key={a.label} index={index} className="!p-0">
              <a
                href={a.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full flex-col p-7 sm:p-8"
              >
                <p className="text-[10px] font-semibold uppercase leading-5 tracking-[0.18em] text-[#bb7332]">
                  {a.label}
                </p>
                <img
                  src={a.logo}
                  alt={a.name}
                  className="mt-8 h-11 w-auto self-start object-contain"
                />
              </a>
            </BorderedCell>
          ))}
        </BorderedGrid>
      </Section>

      <Section id="what-we-do" title="What We Do" tone="dark">
        <BorderedGrid tone="dark" className="md:grid-cols-2">
          {services.map((service, index) => (
            <BorderedCell key={service.title} index={index} tone="dark">
              <h3
                style={serif}
                className="text-2xl font-medium tracking-tight text-white md:text-3xl"
              >
                {service.title}
              </h3>
              <div className="mt-5 space-y-4 text-sm leading-7 text-white/65">
                {service.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
              <div className="mt-auto pt-8">
                <div className="h-px w-8 bg-[#bb7332] transition-all duration-300 group-hover:w-14" />
              </div>
            </BorderedCell>
          ))}
        </BorderedGrid>
      </Section>

      <Section>
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-10 text-center">
          <p
            style={serif}
            className="text-3xl font-normal leading-[1.2] tracking-[-0.045em] text-[#0c232e] md:text-4xl"
          >
            Our proven history of success underscores our position as a leader
            in the market.
          </p>
          <CtaButton href="/contact">Get in Touch</CtaButton>
          <TextLink href="/services#international">Back to International</TextLink>
        </div>
      </Section>
    </main>
  );
}

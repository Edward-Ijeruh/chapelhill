import PageHero from "../../Components/page/PageHero";
import Eyebrow from "../../Components/page/Eyebrow";
import BorderedCell, { BorderedGrid } from "../../Components/page/BorderedCell";
import { CtaButton } from "../../Components/page/Links";
import priLogo from "../../assets/images/impact/pri.png";
import twoXLogo from "../../assets/images/impact/2x-global.png";
import { container, serif } from "../../Components/page/styles";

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
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "What We Do", href: "/services" },
          { label: "International", href: "/services/international" },
          { label: "Ghana" },
        ]}
        eyebrow="Chapel Hill Denham"
        title="Ghana"
        lead="Africa's Best Bank for Advisory"
        aside={
          <a
            href="#what-we-do"
            className="mt-6 inline-flex border-b border-[#bb7332]/60 pb-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:text-[#bb7332]"
          >
            What We Do
          </a>
        }
      />

      <section className="bg-white py-20 text-[#0d1d26] md:py-28">
        <div className={container}>
          <ul className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-3">
            {affiliations.map((a) => (
              <li key={a.label}>
                <a
                  href={a.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col border border-[#17252b]/15 p-6 transition-colors hover:border-[#bb7332]/60"
                >
                  <p className="text-[10px] font-semibold uppercase leading-5 tracking-[0.18em] text-[#bb7332]">
                    {a.label}
                  </p>
                  <img
                    src={a.logo}
                    alt={a.name}
                    className="mt-6 h-11 w-auto self-start object-contain"
                  />
                </a>
              </li>
            ))}
          </ul>

          <div className="mx-auto mt-20 grid max-w-7xl gap-8 md:mt-28 md:grid-cols-12 md:gap-16">
            <div className="md:col-span-5">
              <Eyebrow label="Chapel Hill Denham Ghana" />
              <h2
                style={serif}
                className="mt-8 text-4xl font-normal leading-[1.05] tracking-[-0.055em] md:text-5xl"
              >
                Overview
              </h2>
            </div>
            <p className="text-sm leading-7 text-[#17252b]/65 md:col-span-6 md:col-start-7 md:self-end md:text-base md:leading-8">
              Chapel Hill Denham Ghana provides the full suite of investment
              banking and financial advisory services to a diverse local and
              international client base. Through the business in Ghana, we also
              cover the rest of West Africa. Our history in the region dates
              back to 2010 when our Accra office was established.
            </p>
          </div>

          <div
            id="what-we-do"
            className="mx-auto mb-10 mt-20 max-w-7xl scroll-mt-28 md:mt-28"
          >
            <Eyebrow label="Chapel Hill Denham Ghana" />
            <h2
              style={serif}
              className="mt-8 text-4xl font-normal leading-[1.05] tracking-[-0.055em] md:text-5xl"
            >
              What We Do
            </h2>
          </div>
          <BorderedGrid className="md:grid-cols-2">
            {services.map((service, index) => (
              <BorderedCell key={service.title} index={index}>
                <h3
                  style={serif}
                  className="text-2xl font-medium tracking-tight md:text-3xl"
                >
                  {service.title}
                </h3>
                <div className="mt-5 space-y-4 text-sm leading-7 text-[#17252b]/65">
                  {service.paragraphs.map((p) => (
                    <p key={p.slice(0, 32)}>{p}</p>
                  ))}
                </div>
              </BorderedCell>
            ))}
          </BorderedGrid>
        </div>
      </section>

      <section className="overflow-hidden bg-[#0c232e] py-20 text-white md:py-24">
        <div className={`${container} relative`}>
          <div className="pointer-events-none absolute -left-24 -top-32 h-80 w-80 rounded-full border border-white/[0.06]" />
          <div className="relative mx-auto flex max-w-7xl flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <p
              style={serif}
              className="max-w-2xl text-3xl font-normal leading-[1.15] tracking-[-0.045em] md:text-4xl"
            >
              Our proven history of success underscores our position as a leader
              in the market.
            </p>
            <CtaButton href="/contact" tone="light">
              Get in Touch
            </CtaButton>
          </div>
        </div>
      </section>
    </>
  );
}

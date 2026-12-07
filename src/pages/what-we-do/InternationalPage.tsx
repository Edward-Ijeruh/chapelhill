import PageHero from "../../Components/page/PageHero";
import Reveal from "../../Components/page/Reveal";
import { TextLink } from "../../Components/page/Links";
import { container, serif } from "../../Components/page/styles";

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

export default function InternationalPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "What We Do", href: "/services" },
          { label: "International" },
        ]}
        eyebrow="What We Do"
        title="International"
        lead="Leveraging our expertise, we have extended our capital markets platform into Ghana and the United Kingdom."
      />

      <section className="bg-white py-20 text-[#0d1d26] md:py-28">
        <div className={container}>
          <div className="mx-auto grid max-w-7xl gap-px bg-[#17252b]/15 md:grid-cols-2">
            {offices.map((office, index) => (
              <Reveal
                key={office.country}
                delay={index * 0.1}
                className="flex flex-col bg-white py-10 md:px-10 md:py-4 md:first:pl-0 md:last:pr-0"
              >
                <h2
                  style={serif}
                  className="text-[clamp(2.75rem,5vw,4.75rem)] font-normal leading-[0.98] tracking-[-0.065em]"
                >
                  {office.country}
                </h2>
                <p className="mt-8 max-w-lg text-sm leading-7 text-[#17252b]/65 md:text-base md:leading-8">
                  {office.body}
                </p>
                {office.link && (
                  <TextLink href={office.link.href} className="mt-auto pt-10">
                    {office.link.label}
                  </TextLink>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

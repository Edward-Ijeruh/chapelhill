import PageHero from "../../Components/page/PageHero";
import Eyebrow from "../../Components/page/Eyebrow";
import Reveal from "../../Components/page/Reveal";
import { container, serif } from "../../Components/page/styles";
import { investees } from "../../data/whatWeDo";

export default function InvestmentsPage() {
  // Duplicated so the marquee loops seamlessly at -50%
  const reel = [...investees, ...investees];

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "What We Do", href: "/services" },
          { label: "Investments" },
        ]}
        eyebrow="What We Do"
        title="Investments"
      />

      <section className="bg-white py-20 text-[#0d1d26] md:py-28">
        <div className={container}>
          <Reveal className="mx-auto max-w-7xl">
            <p
              style={serif}
              className="max-w-5xl text-2xl font-normal leading-[1.35] tracking-[-0.035em] md:text-[2.25rem]"
            >
              Through our investment activities, we deploy capital into
              high-growth sectors aligned with Africa's longterm development,
              including financial services, e-commerce, gender lens, healthcare,
              creative economy, infrastructure &amp; climate and electricity
              trading. This positions us not only as an intermediary, but as an
              active participant in shaping the future economy.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Portfolio scroller */}
      <section className="overflow-hidden bg-[#e9e6de] py-20 text-[#17252b] md:py-24">
        <div className={container}>
          <div className="mx-auto mb-12 max-w-7xl">
            <Eyebrow label="Some of our investments:" />
          </div>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#e9e6de] to-transparent md:w-32" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#e9e6de] to-transparent md:w-32" />

          <ul className="awards-marquee flex w-max gap-4 px-2">
            {reel.map((company, i) => (
              <li
                key={`${company.name}-${i}`}
                aria-hidden={i >= investees.length}
                className="flex h-32 w-64 shrink-0 items-center justify-center bg-white px-8 md:h-36 md:w-72"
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
      </section>
    </>
  );
}

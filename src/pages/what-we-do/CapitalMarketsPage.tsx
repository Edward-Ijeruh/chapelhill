import PageHero from "../../Components/page/PageHero";
import BorderedCell, { BorderedGrid } from "../../Components/page/BorderedCell";
import { TextLink } from "../../Components/page/Links";
import { container, serif } from "../../Components/page/styles";
import { capitalMarketsAreas } from "../../data/whatWeDo";

export default function CapitalMarketsPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "What We Do", href: "/services" },
          { label: "Capital Markets" },
        ]}
        eyebrow="What We Do"
        title="Capital Markets"
        lead="We deliver results for founders, families, businesses and governments through advisory, wealth management, securities trading and other fiduciary services."
      />

      <section className="bg-white py-20 text-[#0d1d26] md:py-28">
        <div className={container}>
          <BorderedGrid className="sm:grid-cols-2">
            {capitalMarketsAreas.map((area, index) => (
              <BorderedCell
                key={area.title}
                index={index}
                className="min-h-[280px] lg:min-h-[320px]"
              >
                <span
                  style={serif}
                  className="text-sm text-[#bb7332]"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h2
                  style={serif}
                  className="mt-6 text-3xl font-normal tracking-[-0.045em] text-[#0d1d26] md:text-4xl"
                >
                  {area.title}
                </h2>
                <p className="mt-4 max-w-sm text-sm leading-7 text-[#17252b]/65">
                  {area.summary}
                </p>
                <TextLink href={area.href} className="mt-auto pt-8">
                  Read more
                </TextLink>
              </BorderedCell>
            ))}
          </BorderedGrid>
        </div>
      </section>
    </>
  );
}

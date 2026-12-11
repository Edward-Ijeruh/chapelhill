import Section, { SectionIntro } from "../../../Components/page/Section";
import BorderedCell, { BorderedGrid } from "../../../Components/page/BorderedCell";
import { TextLink } from "../../../Components/page/Links";
import { serif } from "../../../Components/page/styles";
import { capitalMarketsAreas, segments } from "../../../data/whatWeDo";

export default function CapitalMarketsSection() {
  const intro = segments.find((s) => s.slug === "capital-markets")!.summary;

  return (
    <Section id="capital-markets" title="Capital Markets">
      <SectionIntro>
        <p>{intro}</p>
      </SectionIntro>

      <BorderedGrid className="mt-16 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {capitalMarketsAreas.map((area, index) => (
          <BorderedCell
            key={area.title}
            index={index}
            className="min-h-[280px] lg:min-h-[320px] lg:!p-9"
          >
            <div className="flex flex-1 flex-col">
              <h3
                style={serif}
                className="text-[clamp(1.6rem,2.2vw,2.3rem)] font-normal leading-[1.08] tracking-[-0.055em] text-[#0c232e] transition-colors duration-300 group-hover:text-[#17252b]/70"
              >
                {area.title}
              </h3>
              <p className="mt-6 text-sm leading-[1.8] text-[#59636a]">
                {area.summary}
              </p>
            </div>
            <TextLink href={area.href} className="mt-8">
              Read more
            </TextLink>
          </BorderedCell>
        ))}
      </BorderedGrid>
    </Section>
  );
}

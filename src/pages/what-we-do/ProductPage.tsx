import { Navigate, useParams } from "react-router-dom";
import PageHero from "../../Components/page/PageHero";
import heroImage from "../../assets/images/homepage/section-5-img-3.jpg";
import Section, { SectionIntro } from "../../Components/page/Section";
import { CtaButton, TextLink } from "../../Components/page/Links";
import { products } from "../../data/whatWeDo";

export default function ProductPage() {
  const { product: slug } = useParams();
  const product = products.find((p) => p.slug === slug);

  if (!product) return <Navigate to="/services#alternative-investments" replace />;

  const strategyAnchor = product.strategy.toLowerCase().replace(/\s+/g, "-");

  return (
    <main className="overflow-hidden bg-[#e9e6de] text-[#0c232e]">
      <PageHero title={product.name} image={heroImage} />

      <Section title={product.strategy}>
        <SectionIntro>
          {product.paragraphs.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </SectionIntro>

        <div className="mt-10 flex flex-col items-center gap-10">
          {product.website ? (
            <CtaButton href={product.website}>Learn More</CtaButton>
          ) : (
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#17252b]/45">
              Website link to follow
            </p>
          )}
          <TextLink href={`/services#${strategyAnchor}`}>
            Back to Alternative Investments
          </TextLink>
        </div>
      </Section>
    </main>
  );
}

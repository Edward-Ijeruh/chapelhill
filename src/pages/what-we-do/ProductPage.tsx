import { Navigate, useParams } from "react-router-dom";
import PageHero from "../../Components/page/PageHero";
import PartnerBand from "../../Components/page/PartnerBand";
import { TextLink } from "../../Components/page/Links";
import { container } from "../../Components/page/styles";
import { products } from "../../data/whatWeDo";

const ALT_HREF = "/services/capital-markets/alternative-investments";

export default function ProductPage() {
  const { product: slug } = useParams();
  const product = products.find((p) => p.slug === slug);

  if (!product) return <Navigate to={ALT_HREF} replace />;

  const [lead, ...rest] = product.paragraphs;

  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "What We Do", href: "/services" },
          { label: "Alternative Investments", href: ALT_HREF },
          { label: product.name },
        ]}
        eyebrow={product.strategy}
        title={product.name}
      />

      <PartnerBand
        title={product.name}
        mark={product.name}
        cta={
          product.website
            ? { label: "Learn More", href: product.website }
            : undefined
        }
      >
        <p>{lead}</p>
        {rest.map((p) => (
          <p key={p.slice(0, 24)}>{p}</p>
        ))}
        {!product.website && (
          <p className="text-xs uppercase tracking-[0.14em] text-[#17252b]/45">
            Website link to follow
          </p>
        )}
      </PartnerBand>

      <section className="bg-white">
        <div className={`${container} py-14`}>
          <div className="mx-auto max-w-7xl">
            <TextLink href={`${ALT_HREF}#${product.strategy.toLowerCase().replace(/\s+/g, "-")}`}>
              Back to Alternative Investments
            </TextLink>
          </div>
        </div>
      </section>
    </>
  );
}

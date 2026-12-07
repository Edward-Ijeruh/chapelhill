import PageHero from "../../Components/page/PageHero";
import PartnerBand from "../../Components/page/PartnerBand";
import { PARTNER_SITES } from "../../data/whatWeDo";

export default function ProtectionPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "What We Do", href: "/services" },
          { label: "Protection" },
        ]}
        eyebrow="What We Do"
        title="Protection"
      />

      <PartnerBand
        title={
          <>
            Cornerstone
            <br />
            Plc.
          </>
        }
        mark="Cornerstone"
        cta={{ label: "Learn More", href: PARTNER_SITES.cornerstone }}
      >
        <p>
          Through our insurance business, Cornerstone Plc, we extend our
          capabilities into risk management and long-term protection solutions.
          Across life, non-life, and takaful offerings, Cornerstone Plc brings
          together three specialist insurance businesses serving individuals,
          families, and organisations across Nigeria.
        </p>
      </PartnerBand>
    </>
  );
}

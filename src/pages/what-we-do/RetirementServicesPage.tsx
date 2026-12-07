import PageHero from "../../Components/page/PageHero";
import PartnerBand from "../../Components/page/PartnerBand";
import { PARTNER_SITES } from "../../data/whatWeDo";

export default function RetirementServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "What We Do", href: "/services" },
          { label: "Retirement Services" },
        ]}
        eyebrow="What We Do"
        title="Retirement Services"
      />

      <PartnerBand
        title={
          <>
            PT Pensions
            <br />
            Limited.
          </>
        }
        mark="PT Pensions"
        cta={{ label: "Learn More", href: PARTNER_SITES.ptPensions }}
      >
        <p>
          Through our strategic stake in PT Pensions Limited, we manage
          long-term retirement savings, providing stability and institutional
          depth to its platform. PT Pensions combines active investment
          management, disciplined pensions administration, and committed human
          support to help you build lasting wealth and prepare for life after
          work.
        </p>
      </PartnerBand>
    </>
  );
}

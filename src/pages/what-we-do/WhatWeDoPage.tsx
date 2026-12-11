import PageHero from "../../Components/page/PageHero";
import heroImage from "../../assets/images/homepage/section-2-img-1.jpg";
import CapitalMarketsSection from "./sections/CapitalMarketsSection";
import InvestmentBankingSection from "./sections/InvestmentBankingSection";
import {
  InvestmentManagementSection,
  MutualFundsSection,
} from "./sections/InvestmentManagementSection";
import SecuritiesTradingSection from "./sections/SecuritiesTradingSection";
import AlternativeInvestmentsSection from "./sections/AlternativeInvestmentsSection";
import {
  FinancialTechnologySection,
  InternationalSection,
  InvestmentsSection,
  ProtectionSection,
  RetirementServicesSection,
} from "./sections/SegmentSections";

// Sections follow the draft's What We Do menu, alternating white and navy.
export default function WhatWeDoPage() {
  return (
    <main className="overflow-hidden bg-[#e9e6de] text-[#0c232e]">
      <PageHero title="What We Do" image={heroImage} />
      <CapitalMarketsSection />
      <InvestmentBankingSection />
      <InvestmentManagementSection />
      <MutualFundsSection />
      <SecuritiesTradingSection />
      <AlternativeInvestmentsSection />
      <RetirementServicesSection />
      <ProtectionSection />
      <FinancialTechnologySection />
      <InternationalSection />
      <InvestmentsSection />
    </main>
  );
}

import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import ScrollToTop from "./Components/ScrollToTop";
import HomePage from "./pages/HomePage";
import OurImpactPage from "./pages/OurImpactPage";
import NewsInsights from "./pages/NewsInsights";
import Careers from "./pages/Careers";
import ContactPage from "./pages/ContactPage";
import WhatWeDoPage from "./pages/what-we-do/WhatWeDoPage";
import CapitalMarketsPage from "./pages/what-we-do/CapitalMarketsPage";
import InvestmentBankingPage from "./pages/what-we-do/InvestmentBankingPage";
import InvestmentManagementPage from "./pages/what-we-do/InvestmentManagementPage";
import SecuritiesTradingPage from "./pages/what-we-do/SecuritiesTradingPage";
import AlternativeInvestmentsPage from "./pages/what-we-do/AlternativeInvestmentsPage";
import ProductPage from "./pages/what-we-do/ProductPage";
import RetirementServicesPage from "./pages/what-we-do/RetirementServicesPage";
import ProtectionPage from "./pages/what-we-do/ProtectionPage";
import FinancialTechnologyPage from "./pages/what-we-do/FinancialTechnologyPage";
import InternationalPage from "./pages/what-we-do/InternationalPage";
import GhanaPage from "./pages/what-we-do/GhanaPage";
import InvestmentsPage from "./pages/what-we-do/InvestmentsPage";
import TheFirmPage from "./pages/TheFirm";

export default function App() {
  return (
    <div className="min-h-screen bg-white text-white">
      <Router>
        <ScrollToTop />
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />

            {/* What We Do */}
            <Route path="/services" element={<WhatWeDoPage />} />
            <Route
              path="/services/capital-markets"
              element={<CapitalMarketsPage />}
            />
            <Route
              path="/services/capital-markets/investment-banking"
              element={<InvestmentBankingPage />}
            />
            <Route
              path="/services/capital-markets/investment-management"
              element={<InvestmentManagementPage />}
            />
            <Route
              path="/services/capital-markets/securities-trading"
              element={<SecuritiesTradingPage />}
            />
            <Route
              path="/services/capital-markets/alternative-investments"
              element={<AlternativeInvestmentsPage />}
            />
            <Route
              path="/services/capital-markets/alternative-investments/:product"
              element={<ProductPage />}
            />
            <Route
              path="/services/retirement-services"
              element={<RetirementServicesPage />}
            />
            <Route path="/services/protection" element={<ProtectionPage />} />
            {/* Old slugs still linked from the homepage and footer */}
            <Route
              path="/services/pensions"
              element={<Navigate to="/services/retirement-services" replace />}
            />
            <Route
              path="/services/insurance"
              element={<Navigate to="/services/protection" replace />}
            />
            <Route
              path="/services/financial-technology"
              element={<FinancialTechnologyPage />}
            />
            <Route
              path="/services/international"
              element={<InternationalPage />}
            />
            <Route
              path="/services/international/ghana"
              element={<GhanaPage />}
            />
            <Route path="/services/investments" element={<InvestmentsPage />} />

            <Route path="/our-impact" element={<OurImpactPage />} />
            <Route path="/news-insights" element={<NewsInsights />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/the-firm" element={<TheFirmPage />} />
          </Routes>
        </main>

        <Footer />
      </Router>
    </div>
  );
}

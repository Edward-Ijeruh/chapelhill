import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import ScrollToTop from "./Components/ScrollToTop";
import HomePage from "./pages/HomePage";
import OurImpactPage from "./pages/OurImpactPage";
import NewsInsights from "./pages/NewsInsights";
import NewsDetail from "./pages/NewsDetail";
import Careers from "./pages/Careers";
import ContactPage from "./pages/ContactPage";
import WhatWeDoPage from "./pages/what-we-do/WhatWeDoPage";
import ProductPage from "./pages/what-we-do/ProductPage";
import ServicesRedirect from "./pages/what-we-do/ServicesRedirect";
import GhanaPage from "./pages/what-we-do/GhanaPage";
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
              path="/services/alternative-investments/:product"
              element={<ProductPage />}
            />
            <Route
              path="/services/international/ghana"
              element={<GhanaPage />}
            />
            {/* Former per-segment URLs redirect to their section on /services */}
            <Route path="/services/:segment" element={<ServicesRedirect />} />
            <Route
              path="/services/capital-markets/:area"
              element={<ServicesRedirect />}
            />
            <Route
              path="/services/capital-markets/alternative-investments/:product"
              element={<ServicesRedirect />}
            />

            <Route path="/our-impact" element={<OurImpactPage />} />
            <Route path="/news-insights" element={<NewsInsights />} />
            <Route path="/news-insights/:type/:slug" element={<NewsDetail />} />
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

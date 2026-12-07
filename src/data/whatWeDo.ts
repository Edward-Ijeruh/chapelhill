// Content for the What We Do section, taken from "v2_CHD Website Content
// Draft". Where the draft says "maintain content", the current
// chapelhilldenham.com text is used verbatim.

import moneyMarketLogo from "../assets/images/what-we-do/funds/money-market.png";
import dollarIncomeLogo from "../assets/images/what-we-do/funds/dollar-income.png";
import paramountLogo from "../assets/images/what-we-do/funds/paramount.png";
import bondLogo from "../assets/images/what-we-do/funds/bond.png";
import ethicalGrowthLogo from "../assets/images/what-we-do/funds/ethical-growth.png";
import studentAccommod8Logo from "../assets/images/what-we-do/investments/student-accommod8.png";
import bravewoodLogo from "../assets/images/what-we-do/investments/bravewood.png";
import onctionLogo from "../assets/images/what-we-do/investments/onction.png";
import epeResortLogo from "../assets/images/what-we-do/investments/epe-resort.png";
import whatNetworkLogo from "../assets/images/what-we-do/investments/whatnetwork.png";
import afyaCareLogo from "../assets/images/what-we-do/investments/afya-care.png";
import okhiLogo from "../assets/images/what-we-do/investments/okhi.png";

export const INVESTNAIJA_SIGNUP = "https://app.investnaija.com/auth/signup";
export const INVESTNAIJA_SITE = "https://www.investnaija.com/";

export type Segment = {
  slug: string;
  title: string;
  summary: string;
  href: string;
};

// Order and names follow the draft's What We Do menu; summaries are the
// draft's homepage blurbs for each segment.
export const segments: Segment[] = [
  {
    slug: "capital-markets",
    title: "Capital Markets",
    summary:
      "We deliver results for founders, families, businesses and governments through advisory, wealth management, securities trading and other fiduciary services.",
    href: "/services/capital-markets",
  },
  {
    slug: "retirement-services",
    title: "Retirement Services",
    summary:
      "Through our strategic investment in PT Pensions Limited, we secure the financial future of Nigerians by managing long-term savings and investing them in opportunities that create value.",
    href: "/services/retirement-services",
  },
  {
    slug: "protection",
    title: "Protection",
    summary:
      "Through our insurance business, Cornerstone Insurance Plc, our capabilities extend into risk management and long-term protection solutions across life, non-life, and takaful offerings.",
    href: "/services/protection",
  },
  {
    slug: "financial-technology",
    title: "Financial Technology",
    summary:
      "Through platforms such as InvestIN MFB and InvestNaija by Chapel Hill Denham, we deepen financial inclusion by providing individuals with access to savings and investment products across their lifecycle.",
    href: "/services/financial-technology",
  },
  {
    slug: "international",
    title: "International",
    summary:
      "Leveraging our extensive expertise, we extend our Capital Markets platform into Ghana and the United Kingdom.",
    href: "/services/international",
  },
  {
    slug: "investments",
    title: "Investments",
    summary:
      "We deploy capital into high-growth sectors accretive to Africa's long-term development, including financial services, e-commerce, gender lens, healthcare, creative economy, infrastructure & climate, and electricity trading.",
    href: "/services/investments",
  },
];

// Summaries are the first sentence of each page's opening paragraph.
export const capitalMarketsAreas = [
  {
    title: "Investment Banking",
    summary:
      "Chapel Hill Denham is recognised as Nigeria's leading investment banking firm.",
    href: "/services/capital-markets/investment-banking",
  },
  {
    title: "Investment Management",
    summary: "Chapel Hill Denham is Nigeria's leading asset manager.",
    href: "/services/capital-markets/investment-management",
  },
  {
    title: "Securities Trading",
    summary:
      "Chapel Hill Denham is a registered broker/dealer on the Nigerian Exchange Limited (NGX) and is licensed by the Securities and Exchange Commission of Nigeria.",
    href: "/services/capital-markets/securities-trading",
  },
  {
    title: "Alternative Investments",
    summary:
      "Chapel Hill Denham Management is the leading alternatives asset manager in Sub-Saharan Africa.",
    href: "/services/capital-markets/alternative-investments",
  },
];

/* ---------------------------------------------------------------- IB */

export const ibCapabilities = [
  {
    title: "Financial Advisory",
    body: "Our track as the number one investment bank in Debt Capital Markets, Equity Capital Markets and Mergers & Acquisitions has enabled us to become the first point of contact for financial institutions, multinationals, and governments seeking advisory solutions and investment opportunities in Africa.",
  },
  {
    title: "Mergers & Acquisitions",
    body: "We consistently craft tailor-made strategies that address the unique challenges and opportunities of each M&A deal, ensuring seamless execution and maximum value creation for our clients. Our comprehensive suite of services is designed to navigate the intricacies of M&A transactions.",
  },
  {
    title: "Debt Capital Markets",
    body: "Chapel Hill Denham is the largest book-runner and arranger in the Nigerian debt capital market by deal value and volume. We lead and execute landmark and transformational transactions recording an excess of N28 Trillion in deals.",
  },
  {
    title: "Equity Capital Markets",
    body: "Chapel Hill Denham is the leader by value and volume of completed equity issuances in Nigeria over the last decade. We have led 8 of the 10 largest equity issuances in Nigeria and recorded deals above N5 Trillion.",
  },
];

export const dealCategories = [
  {
    id: "mergers-acquisitions",
    label: "M&A and Financial Advisory",
    short: "M&A · FA",
  },
  {
    id: "equity-capital-markets",
    label: "Equity Capital Markets",
    short: "ECM",
  },
  {
    id: "debt-capital-markets",
    label: "Debt Capital Markets",
    short: "DCM",
  },
] as const;

/* ---------------------------------------------------------------- IM */

export type Fund = {
  name: string;
  logo: string;
  description?: string;
  ratings: string[];
  terms: string[];
  features: string[];
  disclaimer?: string;
};

// Order as specified in the draft. Fund content is the live fund pages, as is.
export const funds: Fund[] = [
  {
    name: "Chapel Hill Denham Money Market Fund",
    logo: moneyMarketLogo,
    description:
      "The Chapel Hill Denham Money Market Fund is an actively managed open-ended mutual fund that invests in a diversified portfolio of assets to provide you with a steady stream of income, liquidity and security of assets.",
    ratings: [
      'Fund Rating: "A(F)" Agusto & Co. and "AA-" from GCR',
      'Fund Manager Rating: "AA-" from Agusto & Co',
    ],
    terms: [
      "Minimum Investment amount of ₦1,000",
      "Additional Contribution in multiples of ₦500",
      "Minimum holding period of 30 days",
    ],
    features: [
      "Quarterly interest payments",
      "Ease of entry and exit to the fund",
      "Capital preservation",
      "SEC-registered",
    ],
    disclaimer:
      "The Chapel Hill Denham Money Market Fund is registered with the Securities and Exchange Commission, Nigeria.",
  },
  {
    name: "Chapel Hill Denham Nigeria Dollar Income Fund",
    logo: dollarIncomeLogo,
    description:
      "The Fund provides you with an opportunity to invest in US dollar-denominated securities while also ensuring diversification of your portfolio against devaluation of domestic currency. The Fund proceeds will be applied towards investment in Eurobonds, money market instruments and foreign equities.",
    ratings: ['Fund Manager Rating: "A(IM)" from Agusto & Co.'],
    terms: [
      "Minimum Investment amount of $101",
      "Additional Contribution in multiples of $1.01",
      "Minimum holding period of 180 days",
    ],
    features: [
      "Open-ended fund",
      "Semi-annual distribution",
      "Opportunity to reinvest dividends",
      "Benchmark is a 3-year FGN Eurobond",
      "SEC-registered",
    ],
    disclaimer:
      "The Chapel Hill Denham Nigeria Dollar Income Fund is registered with the Securities and Exchange Commission, Nigeria.",
  },
  {
    name: "Chapel Hill Denham Paramount Fund (Equity)",
    logo: paramountLogo,
    description:
      "The Paramount Fund is Nigeria's oldest mutual fund which invests in a broad range of high-quality equities and fixed income securities. It provides you with an investment vehicle that achieves consistent capital appreciation and income generation over the long term.",
    ratings: ['Fund Manager Rating: "AA-" from Agusto & Co.'],
    terms: [
      "Minimum Investment amount of ₦1,000",
      "Additional Contribution in multiples of ₦500",
      "Minimum holding period of 30 days",
    ],
    features: [
      "Ease of entry and exit to the fund",
      "Capital appreciation",
      "SEC-registered",
    ],
    disclaimer:
      "The Chapel Hill Denham Paramount Fund is registered with the Securities and Exchange Commission, Nigeria.",
  },
  {
    name: "Chapel Hill Denham Nigeria Bond Fund",
    logo: bondLogo,
    description:
      "The Nigeria Bond Fund's objective is to achieve regular and steady income generation, capital preservation and maximisation of investment returns. The Fund provides long-term growth by investing in a select diversified portfolio of investment-grade bonds and money market instruments.",
    ratings: ['Fund Manager Rating: "AA-" from Agusto & Co.'],
    terms: [
      "Minimum Investment amount of ₦1,000",
      "Additional Contribution in multiples of ₦500",
      "Minimum holding period of 90 days",
    ],
    features: [
      "Annual distribution",
      "Ease of entry and exit to the fund",
      "Capital preservation",
      "SEC-registered",
    ],
    disclaimer:
      "The Chapel Hill Denham Nigeria Bond Fund is registered with the Securities and Exchange Commission, Nigeria.",
  },
  {
    // The draft references content for this fund that has not been supplied.
    name: "Chapel Hill Denham Nigeria Ethical Growth Fund",
    logo: ethicalGrowthLogo,
    ratings: [],
    terms: [],
    features: [],
  },
];

export const FACTSHEETS_URL =
  "https://chapelhilldenham.com/investment-management/mutual-funds-factsheets/";

/* ------------------------------------------------------- Alternatives */

// Segment content from the linked NIDF, ETAFA and NIEF pages, as is.
export const infraFunds = [
  {
    acronym: "NIDF",
    name: "Nigeria Infrastructure Debt Fund",
    body: 'The Chapel Hill Denham Nigeria Infrastructure Debt Fund ("NIDF" or "the Fund") is the first listed infrastructure investment trust in Nigeria and Sub-Saharan Africa. NIDF is a close-ended investment trust, domiciled in Nigeria and denominated in Naira. The Fund is structured to enable you to access the infrastructure asset class while providing benefits of predictable returns available from long-dated infrastructure debt investments.',
    cta: { label: "Learn More about NIDF", href: "https://nidf.ng/" },
  },
  {
    acronym: "ETAFA",
    name: "Distributed Renewable Energy",
    body: "ETAFA is an innovative financing initiative, which will enable the deployment of US$50M to support distributed renewable energy (DRE) projects in Nigeria. DRE is acknowledged to be the fastest and most cost-effective solution to accelerate clean electricity access to the African continent. While Nigeria is well positioned to reap the benefits of DRE, the lack of subordinated capital and local currency financing for developers is hampering the DRE sector's growth. The inability to access long-dated local currency financing exposes DRE developers to losses due to currency mismatches between their revenues and borrowings. ETAFA will address these barriers and help unleash the full potential of DRE in the country.",
    cta: { label: "Get in Touch", href: "/contact" },
  },
  {
    acronym: "NIEF",
    name: "Nigeria Infrastructure Equity Fund",
    body: "The Nigeria Infrastructure Equity Fund (NIEF) is a closed-ended fund focused on infrastructure projects in Nigeria and across Africa, aiming to provide sustainable income, capital preservation and strong potential for growth.",
    cta: { label: "Get in Touch", href: "/contact" },
  },
];

export type Product = {
  slug: string;
  name: string;
  strategy: string;
  paragraphs: string[];
  /** Product website. Left undefined where the URL has not been confirmed. */
  website?: string;
};

export const products: Product[] = [
  {
    slug: "nreit",
    name: "Nigeria Real Estate Investment Trust",
    strategy: "Real Estate",
    paragraphs: [
      'The Chapel Hill Denham Nigeria Real Estate Investment Trust ("NREIT" or the "Fund") is a Shariah-compliant, closed-ended fund domiciled in Nigeria, denominated in Naira focusing on income-producing commercial real estate (office, retail, industrial) assets in Nigeria.',
      "NREIT is a differentiated Nigerian REIT through its sector and asset focus, governance, and strategy to deliver scale, diversification, and liquidity, in line with global best practices.",
    ],
  },
  {
    slug: "sme-ng",
    name: "SME.NG",
    strategy: "Gender",
    paragraphs: [
      "Chapel Hill Denham Nigeria SME Limited (known as SME.NG), is an impact investment firm founded in 2019 with a focus on gender lens impact investing. It was created to bridge the disparities in access to finance which adversely affect female-owned/led businesses.",
      "SME.NG is dedicated to fostering the growth of female-owned enterprises by facilitating their transformation into formalised and sustainable entities that generate measurable environmental and social impacts. The company operates through four distinct but interrelated arms, each contributing to the enhancement of investment readiness and sustainability of small and medium-sized enterprises (SMEs).",
    ],
  },
  {
    slug: "creative-catalyst",
    name: "Creative Catalyst",
    strategy: "Creative Economy",
    paragraphs: [
      "As part of our commitment to developing sectors accretive to the Nigerian and African economy, Chapel Hill Denham launched Creative Catalyst to provide critical funding and business development support to propel creative ventures, ideas and projects to the next level.",
    ],
    website: "https://creativecatalyst.ng/",
  },
];

/* --------------------------------------------------------- Investments */

export type Investee = { name: string; logo: string };

// Scroller order as specified in the draft.
export const investees: Investee[] = [
  { name: "Student Accommod8", logo: studentAccommod8Logo },
  { name: "Bravewood", logo: bravewoodLogo },
  { name: "Onction", logo: onctionLogo },
  { name: "Epe Resort and Spa", logo: epeResortLogo },
  { name: "WhatNetwork", logo: whatNetworkLogo },
  { name: "Afya Care", logo: afyaCareLogo },
  { name: "OkHi", logo: okhiLogo },
];

export const PARTNER_SITES = {
  ptPensions: "https://www.ptpensions.com/",
  cornerstone: "https://cornerstoneplc.com/",
};

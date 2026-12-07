import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import FirmHero from "../assets/images/the-firm/hero.jpg";

import BolajiBalogun from "../assets/images/the-firm/profiles/bolaji-balogun.jpg";
import PhillSouthwell from "../assets/images/the-firm/profiles/phil-southwell.jpg";
import KemiAwodein from "../assets/images/the-firm/profiles/kemi-awodein.jpg";
import LanreBuluro from "../assets/images/the-firm/profiles/lanre-buluro.jpg";
import WoleAdeleke from "../assets/images/the-firm/profiles/wole-adeleke.jpeg";
import OlayimikaBolo from "../assets/images/the-firm/profiles/olayimika.jpg";
import SaurabhSrivastava from "../assets/images/the-firm/profiles/saurabh.jpg";
import OlurotimiAdebowale from "../assets/images/the-firm/profiles/olurotimi.jpg";
import AbidemiOni from "../assets/images/the-firm/profiles/abidemi.jpg";
import TajudeenIbrahim from "../assets/images/the-firm/profiles/taj.jpg";
import VivaObioha from "../assets/images/the-firm/profiles/viva.jpg";
import NnennaNwoye from "../assets/images/the-firm/profiles/nnenna.jpeg";
import EdemLassey from "../assets/images/the-firm/profiles/edem.png";
import OriRewane from "../assets/images/the-firm/profiles/ori.jpeg";
import WilliamsOlowojoba from "../assets/images/the-firm/profiles/williams.jpg";
import IfeomaFinnih from "../assets/images/the-firm/profiles/ifeoma.png";

const values = [
  {
    initial: "I",
    title: "Integrity",
    description: "Trust is at the core of our business",
    number: "01",
  },
  {
    initial: "S",
    title: "Sustainability",
    description: "Underpins every decision we make",
    number: "02",
  },
  {
    initial: "T",
    title: "Teamwork",
    description: "One firm delivering results through constant collaboration",
    number: "03",
  },
  {
    initial: "R",
    title: "Relationship-focused",
    description:
      "Our clients always come first, and if we serve them well, we succeed",
    number: "04",
  },
  {
    initial: "I",
    title: "Innovation",
    description: "We know that ideas are never limited by financial capital",
    number: "05",
  },
  {
    initial: "D",
    title: "Diversity",
    description: "Being more inclusive makes us more resilient and effective",
    number: "06",
  },
  {
    initial: "E",
    title: "Excellence",
    description: "Without the best people, we cannot be the best firm",
    number: "07",
  },
];

const leaders = [
  {
    name: "Bolaji Balogun",
    title: "Chief Executive Officer",
    image: BolajiBalogun,
    biography: [
      "Bolaji Balogun is one of the leading deal makers by volume and value of successfully completed transactions in Nigeria, over the last decade. Bolaji has over 30 years of experience in investment banking, investment management and mobile telecommunications. He spent over ten years with the FCMB Group, in investment banking and securities trading, leaving in January 2001 to be a co-founder and Director of Econet Wireless Nigeria, now Airtel Nigeria. Bolaji led the capital raising and license bid auction for Econet Wireless Nigeria’s USD285 million GSM license. He was Chief Business Development & Strategy Officer and was appointed Chief Marketing Officer in October 2001. The USD1.67 billion sale of Econet Wireless to Celtel in 2005 remains Nigeria’s single largest successfully exited private investment. Bolaji left mobile telecommunications and returned to investment banking when he founded Chapel Hill in 2005.",
      "Bolaji is Co-Chair of the Private Sector Advisory Group on the SDGs, Chairman of Endeavor Nigeria, Chairman of Unilever Nigeria, and a Director of Trustfund Pensions, one of Nigeria’s largest pension Fund Managers. He was the former Chairman of Lafarge Africa Plc, Nahco FTZ Limited, and a former Director of Nahco Aviance Plc and NASD Plc. He was appointed to the Johannesburg Stock Exchange, Africa Advisory Board in September 2009 and was recently appointed as the Co-Chair of the Abia Global Economic Advisory Council (AGEAC) in January 2024.",
      "Bolaji is an Economics (Honours) graduate of the London School of Economics, University of London.",
    ],
  },
  {
    name: "Philip Southwell",
    title: "Partner",
    image: PhillSouthwell,
    biography: [
      "Philip Southwell has over 30 years of experience in investment management, principal investing, and investment banking, mostly focused on emerging and frontier markets in Asia, the Middle East, Central Europe and Africa. Philip’s career started in 1990 when he trained with Deloitte and qualified as an FCA before joining Smith New Court (Merrill Lynch) in 1994. Philip spent 13 years at Deutsche Bank, of which 5 were based in Asia, and held several senior leadership positions across its ECM and Corporate & Investment Banking businesses. Thereafter, Philip joined EFG-Hermes as CEO of their GCC region and Head of Coverage in 2009, then joined Bank of America Merrill Lynch as President, MENA, Africa region and ExCo member for Emerging Markets (ex-Asia) for all products. In 2013, he was appointed CEO of Exotix, the specialist emerging markets firm.",
      "Philip has been a Partner of Chapel Hill Denham since 2015. At Chapel Hill Denham, Philip chairs a number of investment committees and has helped build the asset management focus of the business including the Nigeria Infrastructure Debt Fund. He sits on the Board of Trustfund Pensions Limited.",
      "Philip is a Fellow of the Institute of Chartered Accountants of England & Wales and graduated from Durham University and Eton College.",
    ],
  },
  {
    name: "Kemi Awodein",
    title: "Managing Director, Investment Banking",
    image: KemiAwodein,
    biography: [
      "Kemi Awodein is the Managing Director of Investment Banking at Chapel Hill Denham. She has over 20 years of experience in Investment Banking.",
      "Prior to the Business Combination between Chapel Hill Advisory Partners Limited and Denham Management Limited, Kemi spent eight years also managing the legal function at Denham. She transitioned into this role from the prestigious law firm of Udo Udoma & Belo-Osagie.",
      "Kemi is the President of the Association of Issuing Houses of Nigeria. She is a graduate of Law from the University of Warwick (LL.B) and Nottingham University (LL.M, International Law) and was called to the Nigerian Bar in December 1992. She is an alumnus of the prestigious Lagos Business School (SMP 25).",
    ],
  },
  {
    name: "Lanre Buluro",
    title: "Managing Director, Capital Markets",
    image: LanreBuluro,
    biography: [
      "Lanre is the Managing Director of Capital Markets at Chapel Hill Denham. He has over 20 years of experience in investment banking, corporate finance, infrastructure, and healthcare.",
      "Prior to joining the Firm, Lanre was a pioneer member of the leadership team at Primera Africa. Before Primera, Lanre was an Equity Research Analyst at Bloomberg LP, covering the Biotechnology and Pharmaceutical industry.",
      "Lanre is a graduate of Molecular Biology & Biochemistry and Economics from Rutgers College as a Henry Rutgers Scholar. He holds an MBA from Rutgers Business School with a concentration in Finance and Pharmaceutical Management.",
    ],
  },
  {
    name: "Wole Adeleke",
    title: "Senior Adviser and Managing Director",
    image: WoleAdeleke,
    biography: [
      "Wole is a Senior Adviser and Managing Director at Chapel Hill Denham. He has over 35 years of experience in leading finance and strategy functions.",
      "Prior to joining the firm in 2020, Wole was Head of Strategy, responsible for the Strategy and Corporate Finance function at Lafarge WAPCO Nigeria Plc (now Lafarge Africa Plc). He transitioned into this role from Dangote Industries Limited as Chief Financial Officer for its cement business.",
      "Wole holds a Bachelor’s Degree in Accounting from Bayero University, Kano. He is a member of the Institute of Chartered Accountants in England & Wales (ICAEW) and holds the Fellowship of the Institute of Chartered Accountants of Nigeria (ICAN).",
    ],
  },
  {
    name: "Olayimikah Bolo",
    title: "Chief Risk Officer",
    image: OlayimikaBolo,
    biography: [
      "Olayimikah Bolo is the Chief Risk Officer at Chapel Hill Denham. She has over 30 years of experience in risk management and risk governance.",
      "Prior to joining the Firm, Olayimikah was the Acting Managing Director/Chief Operations Officer at FMDQ Clear Limited (a member of the FMDQ Group). She transitioned into this role from Stanbic IBTC Holdings PLC (a subsidiary of Standard Bank Group), where she was the Head of Risk Governance.",
      "Olayimikah holds an Executive Master of Business Administration from the Lagos Business School/IESE Barcelona (now Pan-Atlantic University), and a Bachelor of Science (BSc) in Chemical Engineering from the University of Lagos. She is a member of the Institute of Directors (IOD) and the Chartered Risk Management Institute of Nigeria.",
    ],
  },
  {
    name: "Saurabh Srivastava",
    title: "Chief Executive Officer, NIDF",
    image: SaurabhSrivastava,
    biography: [
      "Saurabh Srivastava is the Chief Executive Officer, Nigeria Infrastructure Debt Fund, and a Director at Chapel Hill Denham. He boasts over 20 years of experience in development financing and infrastructure investing.",
      "Prior to joining the Firm, Saurabh was the Vice President, Investments & Acquisitions (African Power Initiative) at EMCO Power Limited. He transitioned into this role from GE Capital Aviation Services (GECAS), where he was the Vice President of sales, Airport Infrastructure Group.",
      "Saurabh holds a Master's Degree in Finance and Control from the University of Delhi, and a Bachelor’s degree in Metallurgy from REC Durgapur.",
    ],
  },
  {
    name: "Olurotimi Adebowale",
    title: "Managing Director, Nigeria Energy Resources Group (NERG)",
    image: OlurotimiAdebowale,
    biography: [
      "Rotimi Adebowale is the Managing Director, Nigeria Energy Resources Group (NERG), at Chapel Hill Denham. He has over 30 years of experience in banking operations, trade services, credit analysis, marketing, funds arranging, and oil & gas advisory.",
      "Prior to joining the firm, Rotimi was the Managing Director of Energia Associates, where he arranged and advised clients in deals worth over $300mm in the oil & gas upstream, midstream, and services sectors. He transitioned into this role from Ecobank Nigeria, where he was Head, Oil, Gas and Maritime Unit.",
      "Rotimi holds an MBA from the University of Lagos and a Bachelor of Science (BSc) in Computer Science with Economics (Combined Honours) from Obafemi Awolowo University, Ile-Ife. He is a member of the National Association of Petroleum Explorationists and the Nigerian Gas Association.",
    ],
  },
  {
    name: "Abidemi Oni",
    title: "Managing Director, Finance",
    image: AbidemiOni,
    biography: [
      "Abidemi Oni is the Managing Director, Finance at Chapel Hill Denham. He has over 20 years’ experience in performance management, financial controls, operations, strategic and financial planning, taxation, contract negotiations, and procurement controls.",
      "Prior to joining the Firm, Abidemi was the Group Financial Controller at Investment One Financial Services. He transitioned into this role from Intercontinental Capital Markets where he was the Chief Financial Officer.",
      "Abidemi holds a Bachelor's Degree in Accounting from the Obafemi Awolowo University, Ile-Ife, Nigeria. He is a Fellow of the Institute of Chartered Accountants of Nigeria (ICAN) and Chartered Institute of Taxation of Nigeria.",
    ],
  },
  {
    name: "Tajudeen Ibrahim",
    title: "Managing Director, Research, Strategy & Mutual Funds",
    image: TajudeenIbrahim,
    biography: [
      "Tajudeen Ibrahim is the Managing Director, Research, Strategy & Mutual Funds at Chapel Hill Denham. He has over 15 years of experience in asset management and investment research.",
      "Prior to joining the Firm, he was an equity research analyst within Standard Bank Group. He also managed the pension and gratuity funds of multinational companies within the Standard Bank Group.",
      "Tajudeen holds an MBA from the University of Lagos, a M.Sc., and a B.Sc. in Mathematics from the University of Ibadan.",
    ],
  },
  {
    name: "Viva Obioha",
    title: "Chief People Officer",
    image: VivaObioha,
    biography: [
      "Viva Obioha is the Chief People Officer at Chapel Hill Denham. She has over 20 years of experience in Law, Regulatory Risk, and Human Capital Management.",
      "Prior to joining the Firm, Viva was the Chief Talent Officer at Guaranty Trust Holding Company (GTCO). She transitioned into this role from European Investment and Commercial banks (UBS, Commerzbank, Lloyds Banking Group).",
      "Viva holds a Juris Doctorate from the University of Tulsa, Oklahoma, an L.L.B from the Nigerian Law School, and a B.A. in Psychology from Marymount University. She is a member of the New York Bar (2nd District).",
    ],
  },
  {
    name: "Nnenna Nwoye",
    title: "Chief Corporate Services Officer",
    image: NnennaNwoye,
    biography: [
      "Nnenna Nwoye is the Chief Corporate Services Officer at Chapel Hill Denham. She has over 20 years of financial services industry experience spanning different business support functions.",
      "Prior to joining the Firm, Nnenna worked at FCMB Plc for 3 years as the Regional Supervisor (Northern Region). She previously worked for 2 years in Service Quality & Relationship Management and Customer Service while at Bond Bank Limited (now Polaris Bank).",
      "Nnenna holds a Master’s Degree in Project Management from Keller Graduate School of Management, USA, and a B.Sc. in Economics from the University of Lagos.",
    ],
  },
  {
    name: "Edem Lassey",
    title: "Director, Nigeria Real Estate Investment Trust",
    image: EdemLassey,
    biography: [
      "Edem Lassey is the Director, Nigeria Real Estate Investment Trust at Chapel Hill Denham. He has over 20 years of experience in investment and structuring in Europe and Africa across a range of sectors including real estate, building materials, infrastructure, telecoms, retail, FMCG and agriculture.",
      "Prior to joining the Firm, Edem was an Independent Consultant to Real Estate players across the African continent. He transitioned into this role from Investec Asset Management in Cape Town where he dealt in Frontier Markets.",
      "Edem holds an MEng. in Information Systems Engineering from Imperial College in London, United Kingdom.",
    ],
  },
  {
    name: "Ori Rewane",
    title: "Director, Corporate Development",
    image: OriRewane,
    biography: [
      "Ori Rewane is the Director, Corporate Development at Chapel Hill Denham. She has over 20 years of financial services experience covering the Re-Insurance, Banking, Wealth Management, Trust Services, Private Equity and Venture Capital sectors in Africa and Europe.",
      "Prior to joining the Firm, Ori ran the Investor Relations, Fundraising & Communications functions at Verod Capital. She transitioned into this role from FCMB Group Plc where she was the Group Head of Investor Relations. Ori has a background in international re-insurance from Swiss Re in Zurich and London and financial PR and investor relations consultancy experience from Citigate Dewe Rogerson in London.",
      "Ori holds an LLB in Law from the University of Hertfordshire and an LLM in Petroleum Law & Policy from the University of Dundee, Scotland and has attended executive training programmes at leading business schools including Harvard, INSEAD and Columbia Business School.",
    ],
  },
  {
    name: "Williams Olowojoba",
    title: "Managing Director, Chapel Hill Denham Ghana",
    image: WilliamsOlowojoba,
    biography: [
      "Williams Olowojoba is the Managing Director, Chapel Hill Denham, Ghana. He has over 20 years of experience in capital markets, divestitures, mergers and acquisitions, as well as securities trading.",
      "Prior to joining the Firm, Williams worked at First Atlantic Brokers Limited Ghana as a General Manager. He transitioned into this role from Treasure Capital & Trusts Limited, Lagos where he worked as the Head of the Investment Banking Group.",
      "Williams holds a B.Tech (Hons) in P&A Biology from LAUTECH Ogbomosho and has attended several management and product training programs organised by Euromoney UK, Pan African University, Siabatek, and H.Pierson.",
    ],
  },
  {
    name: "Ifeoma Finnih",
    title: "Director, Infrastructure & Climate",
    image: IfeomaFinnih,
    biography: [
      "Ifeoma Finnih is a Director within the Infrastructure and Climate team at Chapel Hill Denham. She has over 15 years of banking experience, focused on financial advisory, structuring, and closing project finance deals.",
      "Prior to joining the Firm, Ifeoma led the Oil, Gas & Infrastructure Desk within the Debt Solutions department at FBN Quest Merchant Bank. She transitioned into this role from Fidelity Bank where she worked on real estate and construction projects and managed client relationships in Corporate Banking.",
      "Ifeoma holds an Executive MBA from London Business School, UK, an MSc in Economics and Finance from Warwick Business School, UK, and a BA in Economics and Management from the University of Ghana, Legon.",
    ],
  },
];

const awardCategories = [
  {
    name: "Euromoney Awards for Excellence",
    awards: [
      {
        title: "Nigeria Best Investment Bank",
        years:
          "2012, 2013, 2015, 2016, 2017, 2019, 2022, 2023, 2024, 2025 and 2026",
      },
      {
        title: "Africa's Best Investment Bank for Financial Institutions",
        years: "2026",
      },
      {
        title: "Nigeria's Best Investment Bank for Equity Capital Markets",
        years: "2026",
      },
      {
        title: "Africa’s Best Bank for Advisory",
        years: "2016, 2018, 2019 and 2021",
      },
      { title: "Best Securities House in Nigeria", years: "2024" },
    ],
  },
  {
    name: "Financial Times and World Bank 2025 Africa Sustainable Futures Awards",
    awards: [{ title: "Nigeria Infrastructure Debt Fund", years: "2025" }],
  },
  {
    name: "Global Banking & Markets Africa Awards",
    awards: [
      { title: "ECM House of the Year", years: "2026" },
      { title: "Real Estate Finance Deal of the Year", years: "2026" },
    ],
  },
  {
    name: "Global Finance Best Investment Banks Awards",
    awards: [
      { title: "Best ECM Bank in Africa", years: "2026" },
      { title: "Best Equity Bank in Africa", years: "2024 and 2025" },
      { title: "Best Investment Bank in Nigeria", years: "2023 and 2025" },
      { title: "Nigeria's Best Equity Bank", years: "2024" },
    ],
  },
  {
    name: "IFN Awards",
    awards: [
      { title: "Africa Deal of the Year", years: "2022" },
      { title: "Sukuk Deal of the Year", years: "2022" },
    ],
  },
  {
    name: "Association of Issuing Houses of Nigeria",
    awards: [
      { title: "Best Equity Listing", years: "2024" },
      { title: "Best Public Sector Bond House", years: "2022 and 2024" },
      { title: "Best Investment Bank", years: "2021 and 2024" },
      { title: "Best Debt Capital Markets House", years: "2024" },
      { title: "Best Equity House", years: "2021, 2023 and 2024" },
      { title: "Best Advisory Deal", years: "2023 and 2024" },
      { title: "Best Financial Advisory House", years: "2022 and 2023" },
      { title: "Equity Deal of the Year", years: "2021 and 2023" },
      { title: "Best Private Company Bond House", years: "2021 and 2022" },
      { title: "Best Bond House", years: "2021 and 2022" },
      { title: "Best Corporate Bond House", years: "2021" },
      { title: "Best Commercial Paper House", years: "2021" },
    ],
  },
  {
    name: "FMDQ Gold Awards",
    awards: [
      { title: "Most Diverse Issuer on the FMDQ", years: "2025" },
      { title: "Largest Fund Manager on FMDQ", years: "2023, 2024 and 2025" },
      {
        title: "Best FMDQ Registration Member (Listings)",
        years: "2018, 2019, 2020, 2022, 2023 and 2024",
      },
      {
        title: "Capital Markets Securities Origination",
        years: "2020, 2022, 2023 and 2024",
      },
      { title: "Most Active Transaction Sponsor", years: "2023" },
      {
        title: "Lead Adviser to the Largest Corporate Bond on the FMDQ",
        years: "2018",
      },
      {
        title: "Lead Adviser to the Largest Sub-National Bond on the FMDQ",
        years: "2018",
      },
    ],
  },
  {
    name: "NGX Made of Africa Awards",
    awards: [
      {
        title: "Fund Manager with the Largest Listed Fund Size",
        years: "2023, 2024 and 2025",
      },
      {
        title:
          "Market Operator with the Highest Value of Foreign Portfolio Investment Transactions",
        years: "2024 and 2025",
      },
      {
        title: "Issuing House with Largest Primary Market Transactions",
        years: "2024",
      },
      { title: "Best Sponsoring Trading License Holder", years: "2024" },
      {
        title: "Cross-Border Trade Facilitator of the Year – Bond House",
        years: "2023",
      },
      {
        title: "Issuing House with the Largest Value in a Single Deal",
        years: "2022",
      },
    ],
  },
  {
    name: "BusinessDay and Other Financial Institutions Awards",
    awards: [{ title: "Securities Trading Firm of the Year", years: "2023" }],
  },
];

// const reveal = {
//   hidden: { opacity: 0, y: 24 },
//   visible: {
//     opacity: 1,
//     y: 0,
//     transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
//   },
// };

export default function TheFirm() {
  const [selectedLeader, setSelectedLeader] = useState<
    (typeof leaders)[number] | null
  >(null);
  const location = useLocation();

  // For navigation scroll
  useEffect(() => {
    if (!location.hash) return;

    const id = decodeURIComponent(location.hash.slice(1));

    const scrollToSection = () => {
      document.getElementById(id)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    };

    requestAnimationFrame(scrollToSection);
  }, [location.pathname, location.hash]);

  // For Modal
  useEffect(() => {
    if (!selectedLeader) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedLeader(null);
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [selectedLeader]);

  return (
    <main className="overflow-hidden bg-[#e9e6de] text-[#0c232e]">
      {/* Hero */}
      <section className="relative isolate h-[60vh] md:h-[70vh] overflow-hidden bg-[#0c232e] text-white">
        <img
          src={FirmHero}
          alt="Chapel Hill Denham"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-[#0d1d26]/35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d1d26]/75 via-[#0d1d26]/30 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1d26]/75 via-transparent to-[#0d1d26]/10" />

        <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-center px-6 py-10 md:justify-between md:px-12 md:pb-14 md:pt-32 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="md:mt-auto md:pb-28"
          >
            <h1
              style={{ fontFamily: '"Roboto Serif", serif' }}
              className="text-[clamp(2.25rem,5.8vw,5.8rem)] md:text-[clamp(1.75rem,5.5vw,5.5rem)] font-normal leading-[0.99] tracking-[-0.065em]"
            >
              The Firm
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Our DNA */}
      <section id="our-dna" className="bg-white py-20 text-[#0d1d26] md:py-24">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12 lg:px-20">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
            className="mx-auto mb-16 max-w-7xl text-center md:mb-20"
          >
            <div className="mx-auto mb-5 h-0.5 w-[40px] bg-[#17252b]" />
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#17252b]">
              OUR DNA
            </p>
          </motion.div>

          {/* Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="text-base leading-7 text-[#17252b]/65 md:text-lg md:leading-8">
              We have a strong focus on understanding and developing long-term
              sources of capital, both locally and internationally. We believe
              in open, transparent, strongly governed entities and bring strong
              ESG capabilities across our integrated business. We are active
              investors with a strong team that pushes the envelope and drives
              positive change. Across all our businesses, we take a long-term
              view, leveraging compounding and duration benefits.
            </p>
          </motion.div>

          {/* Values Grid */}
          <div className="mx-auto mt-16 max-w-7xl lg:mt-20">
            <div className="grid grid-cols-1 border-t border-[#17252b]/20 sm:grid-cols-2 lg:grid-cols-6">
              {values.map((value, index) => (
                <motion.article
                  key={value.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  className={`group relative min-h-[250px] overflow-hidden border-b border-r border-l border-[#17252b]/20 p-7 sm:p-8 lg:col-span-2 lg:min-h-[280px] lg:p-9 ${index === 6 ? "lg:col-start-3" : ""}`}
                >
                  {/* Animated Border */}
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                  >
                    <motion.rect
                      x="0.5"
                      y="0.5"
                      width="99"
                      height="99"
                      fill="none"
                      stroke="#17252b"
                      strokeWidth="0.45"
                      vectorEffect="non-scaling-stroke"
                      pathLength="1"
                      variants={{
                        hidden: { pathLength: 0 },
                        visible: { pathLength: 1 },
                      }}
                      transition={{
                        duration: 1.15,
                        delay: index * 0.12,
                        ease: [0.65, 0, 0.35, 1],
                      }}
                    />
                  </svg>

                  <div className="relative z-10 flex h-full flex-col">
                    <div className="flex flex-1 flex-col">
                      <h3
                        style={{ fontFamily: '"Roboto Serif", serif' }}
                        className="max-w-full text-[clamp(1.8rem,2.8vw,3.1rem)] font-normal leading-[1.08] tracking-[-0.055em] text-[#0c232e] transition-colors duration-300 group-hover:text-[#17252b]/70"
                      >
                        {value.title}
                      </h3>

                      <div className="mt-7 max-w-[280px]">
                        <p className="text-base leading-[1.8] text-[#59636a]">
                          {value.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-10 h-px w-8 bg-[#bb7332] transition-all duration-300 group-hover:w-14" />
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section
        id="leadership"
        className="bg-[#0c232e] px-6 py-20 text-white sm:px-10 md:px-14 md:py-24 lg:px-20"
      >
        <div className="mx-auto max-w-[1600px]">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
            className="mx-auto mb-16 max-w-7xl text-center md:mb-20"
          >
            <div className="mx-auto mb-5 h-0.5 w-[40px] bg-[#bb7332]" />
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-white">
              LEADERSHIP
            </p>
          </motion.div>

          {/* Leadership Profiles */}
          <div className="mx-auto grid max-w-7xl grid-cols-2 border-l border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {leaders.map((person, index) => (
              <motion.article
                key={person.name}
                role="button"
                tabIndex={0}
                aria-label={`Read about ${person.name}`}
                onClick={() => setSelectedLeader(person)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedLeader(person);
                  }
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: (index % 4) * 0.08,
                  ease: "easeOut",
                }}
                className="group relative aspect-[4/5] cursor-pointer overflow-hidden border-b border-r border-white/15 bg-[#172f39]"
              >
                {/* Profile Image */}
                {person.image ? (
                  <img
                    src={person.image}
                    alt={person.name}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#203d47] to-[#102630]">
                    <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/20">
                      Profile image
                    </span>
                  </div>
                )}

                {/* Dark Hover Overlay */}
                <div className="absolute inset-0 bg-[#07171e]/0 transition-colors duration-500 group-hover:bg-[#07171e]/95" />

                {/* Profile Details */}
                <div className="absolute inset-x-0 bottom-0 z-10 translate-y-4 p-6 opacity-0 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100 sm:p-7 lg:p-8">
                  <div className="mb-4 h-px w-8 bg-[#bb7332] transition-all duration-500 group-hover:w-12" />

                  <h3
                    style={{ fontFamily: '"Roboto Serif", serif' }}
                    className="text-xl font-normal leading-tight tracking-[-0.03em] text-white sm:text-2xl"
                  >
                    {person.name}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-white/65 sm:text-sm">
                    {person.title}
                  </p>

                  {/* Desktop Click to Read */}
                  <div className="mt-5 inline-flex items-center gap-2 border-b border-[#bb7332] pb-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-white transition-colors duration-300  sm:text-xs">
                    Click to read
                  </div>
                </div>

                {/* Mobile Click to Read */}
                <div className="absolute right-3 bottom-3 z-10 inline-flex items-center gap-1.5 border border-white/20 bg-[#0c232e]/75 px-2.5 py-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-sm md:hidden">
                  <span className="h-1 w-1 rounded-full bg-[#bb7332]" />
                  Click to read
                </div>
              </motion.article>
            ))}
          </div>

          {/* Leadership Profile Modal */}
          <AnimatePresence>
            {selectedLeader && (
              <motion.div
                key="leadership-modal"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedLeader(null)}
                className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-[#07171e]/80 px-4 py-6 backdrop-blur-sm sm:px-6"
              >
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="leader-modal-title"
                  initial={{ opacity: 0, y: 25, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(event) => event.stopPropagation()}
                  className="relative my-auto flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden border border-white/10 bg-[#e9e6de] text-[#0c232e] shadow-2xl"
                >
                  {/* Modal Header */}
                  <div className="relative shrink-0 overflow-hidden bg-[#0c232e] px-6 py-7 text-white sm:px-10 sm:py-9">
                    <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full border border-white/[0.06]" />
                    <div className="absolute -right-8 -top-16 h-48 w-48 rounded-full border border-white/[0.06]" />

                    <div className="relative flex items-start justify-between gap-5">
                      <div className="min-w-0">
                        <div className="mb-5 h-0.5 w-9 bg-[#bb7332]" />

                        <h2
                          id="leader-modal-title"
                          style={{ fontFamily: '"Roboto Serif", serif' }}
                          className="text-2xl font-normal leading-tight tracking-[-0.045em] sm:text-4xl"
                        >
                          {selectedLeader.name}
                        </h2>

                        <p className="mt-2 max-w-xl text-xs leading-6 text-white/60 sm:text-sm">
                          {selectedLeader.title}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedLeader(null)}
                        aria-label="Close profile"
                        className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/20 text-2xl font-light text-white/70 transition-all duration-300 hover:border-[#bb7332] hover:bg-[#bb7332] hover:text-white cursor-pointer"
                      >
                        ×
                      </button>
                    </div>
                  </div>

                  {/* Scrollable Biography */}
                  <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
                    <div className="px-6 py-7 sm:px-10 sm:py-9">
                      <div className="max-w-2xl space-y-5">
                        {selectedLeader.biography.map((paragraph, index) => (
                          <p
                            key={index}
                            className="text-sm leading-[1.9] text-[#46545a] sm:text-[15px] sm:leading-[2]"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Awards */}
      <section id="awards" className="bg-white py-20 text-[#0d1d26]">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12 lg:px-20">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
            className="mx-auto mb-16 max-w-7xl text-center md:mb-20"
          >
            <div className="mx-auto mb-5 h-0.5 w-[40px] bg-[#17252b]" />
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#17252b]">
              AWARDS
            </p>
          </motion.div>

          {/* Award Categories */}
          <div className="mx-auto max-w-7xl border-t border-[#17252b]/20">
            {awardCategories.map((category, categoryIndex) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: categoryIndex * 0.05,
                  ease: "easeOut",
                }}
                viewport={{ once: true, amount: 0.1 }}
                className="grid grid-cols-1 border-b border-[#17252b]/20 py-9 md:grid-cols-12 md:gap-10 md:py-11"
              >
                {/* Category */}
                <div className="mb-7 md:col-span-4 md:mb-0">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#bb7332]/40 text-[#bb7332]">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="h-5 w-5"
                        aria-hidden="true"
                      >
                        <path d="M8 21h8" />
                        <path d="M12 17v4" />
                        <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
                        <path d="M7 6H4v2a4 4 0 0 0 4 4" />
                        <path d="M17 6h3v2a4 4 0 0 1-4 4" />
                        <path d="M9 4V2h6v2" />
                      </svg>
                    </div>

                    <h3
                      style={{ fontFamily: '"Roboto Serif", serif' }}
                      className="max-w-sm pt-1 text-xl font-normal leading-snug tracking-[-0.035em] text-[#0c232e] md:text-2xl"
                    >
                      {category.name}
                    </h3>
                  </div>
                </div>

                {/* Awards List */}
                <div className="md:col-span-8">
                  <div className="divide-y divide-[#17252b]/10">
                    {category.awards.map((award) => (
                      <div
                        key={award.title}
                        className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between sm:gap-8"
                      >
                        <p className="max-w-2xl text-sm leading-7 text-[#46545a] md:text-[15px]">
                          {award.title}
                        </p>

                        <p className="shrink-0 text-xs font-semibold leading-6 tracking-wide text-[#bb7332] sm:text-right">
                          {award.years}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

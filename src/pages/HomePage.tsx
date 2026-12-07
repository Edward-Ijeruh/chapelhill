import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
// import { ArrowDownRight, ArrowRight } from "lucide-react";
// import StatsGrid from "../Components/StatsGrid";

// import sectionSixImg from "../assets/images/homepage/section-6-img.png";
import heroVideo from "../assets/images/homepage/chd-hero-video.mp4";

export default function HomePage() {
  const location = useLocation();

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

  return (
    <>
      {/* Hero */}
      <section className="relative isolate min-h-[720px] h-[100svh] max-h-[1100px] overflow-hidden bg-[#0c232e] text-white">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={heroVideo}
          autoPlay
          loop
          muted
          playsInline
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
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between lg:gap-16">
              <div className="max-w-5xl">
                <h1
                  style={{ fontFamily: '"Roboto Serif", serif' }}
                  className="max-w-5xl text-[clamp(2.25rem,5.8vw,5.8rem)] md:text-[clamp(1.75rem,5.5vw,5.5rem)] font-normal leading-[0.99] tracking-[-0.065em]"
                >
                  Chapel Hill is one of Nigeria’s
                  <br />
                  <span className="text-white/70">
                    leading non-bank financial services{" "}
                  </span>
                  <br />
                  firms
                </h1>

                {/* <div className="mt-9 flex flex-wrap gap-3">
                  <a
                    href="#what-we-do"
                    className="group inline-flex items-center gap-5 rounded-tl-xl rounded-br-xl rounded-tr-none rounded-bl-none bg-[#bb7332] px-6 py-4 text-sm font-medium text-white transition-colors duration-300 hover:bg-white hover:text-[#0d1d26]"
                  >
                    What We Do
                    <ArrowDownRight
                      size={17}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </a>
                </div> */}
              </div>

              <p className="mt-10 max-w-sm text-sm leading-7 text-white md:text-lg lg:mb-2 lg:mt-0">
                Consistent Track Record of Delivering Results
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Scale of the Business */}
      <section className="overflow-hidden bg-white py-20 text-[#0d1d26] md:py-28">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
            className="mx-auto max-w-7xl"
          >
            {/* Heading */}
            <div className="mb-12 flex flex-col items-center text-center md:mb-16">
              <div className="mb-5 h-0.5 w-[40px] bg-[#17252b]" />
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#17252b]">
                SCALE OF THE BUSINESS
              </p>
            </div>

            {/* Scale indicators */}
            <div className="grid grid-cols-1 border-l border-t border-[#17252b]/20 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  figure: "20+ Years",
                  description: "of investment experience.",
                },
                {
                  figure: "Over ₦4.5 Trillion",
                  description:
                    "in AUMs across pensions, insurance, alternatives and collective investment schemes.",
                },
                {
                  figure: "Multi-asset experience",
                  description:
                    "across capital markets, mutual funds, and alternatives.",
                },
                {
                  figure: "Market leadership",
                  description:
                    "across sectors including insurance, fintech, pensions, capital markets, infrastructure and real estate.",
                },
              ].map((item, index) => (
                <motion.article
                  key={item.figure}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  className="group relative min-h-[250px] overflow-hidden border-b border-r border-[#17252b]/20 p-7 sm:p-8 lg:min-h-[310px] lg:p-9"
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
                        {item.figure}
                      </h3>

                      <div className="mt-7 max-w-[280px]">
                        <p className="text-base leading-[1.8] text-[#59636a]">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-10 h-px w-8 bg-[#bb7332] transition-all duration-300 group-hover:w-14" />
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Business Overview */}
      <section
        id="business-overview"
        className="bg-[#0c232e] py-20 text-white md:py-28"
      >
        <div className="mx-auto max-w-[1600px] px-6 md:px-12 lg:px-20">
          {/* Section Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.2 }}
            className="mx-auto mb-14 max-w-7xl text-center md:mb-20"
          >
            <div className="mx-auto mb-5 h-0.5 w-[40px] bg-[#bb7332]" />
            <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-white/75">
              WHO WE ARE
            </p>
          </motion.div>

          {/* Overview and Business Areas */}
          <div className="mx-auto grid max-w-7xl grid-cols-1 border-l border-t border-white/20 lg:grid-cols-12">
            {/* Overview */}
            <motion.article
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="group relative overflow-hidden border-b border-r border-white/20 p-7 sm:p-9 lg:col-span-6 lg:p-10"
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
                  stroke="#ffffff"
                  strokeOpacity="0.8"
                  strokeWidth="0.45"
                  vectorEffect="non-scaling-stroke"
                  pathLength="1"
                  variants={{
                    hidden: { pathLength: 0 },
                    visible: { pathLength: 1 },
                  }}
                  transition={{
                    duration: 1.15,
                    ease: [0.65, 0, 0.35, 1],
                  }}
                />
              </svg>

              <div className="relative z-10">
                <h2
                  style={{ fontFamily: '"Roboto Serif", serif' }}
                  className="mb-9 text-3xl font-normal tracking-[-0.04em] text-white md:text-4xl"
                >
                  Overview
                </h2>

                <div className="space-y-6 text-base md:text-lg leading-[1.9] text-white/70">
                  <p>
                    Chapel Hill is one of Nigeria's leading non-bank financial
                    services firms, with regulated operating subsidiaries across
                    capital markets in investment banking, investment
                    management, sales and tradin; retirement services in pension
                    fund management; protection in non-life insurance, life
                    insurance, and takaful; fintech; international; and
                    investments.
                  </p>

                  <p>
                    The firm is Nigeria's most trusted adviser, providing
                    unbiased advisory, execution and investment capabilities to
                    a diversified client base that includes sovereigns,
                    sub-national governments, corporates, financial
                    institutions, SMEs, development finance institutions, family
                    offices, financial sponsors and individuals, involved in
                    investing in and developing Nigeria and Africa.
                  </p>

                  <p>
                    Chapel Hill's investment management business, Chapel Hill
                    Denham Management, has built a leading asset management
                    business in Nigeria and Sub-Saharan Africa and is the
                    leading alternatives asset manager in Sub-Saharan Africa,
                    focused on sectors that are accretive to Nigeria and
                    Africa's development, including strategies in
                    infrastructure, renewable energy, real estate, private
                    credit and equity, energy, education, healthcare, gender
                    finance, food systems and forestry, venture and the creative
                    economy.
                  </p>

                  <p>
                    Chapel Hill is rated A+ by Agusto & Co. and A by GCR
                    Ratings, reflecting its strong capitalisation, scale of
                    operations, consistent profitability, brand franchise,
                    liquidity profile and experienced management. The Firm is a
                    signatory to the Principles for Responsible Investment
                    ("PRI") and the United Nations Global Compact, and a member
                    of 2X Global.
                  </p>
                </div>
              </div>
            </motion.article>

            {/* Business Areas */}
            <div className="grid grid-cols-1 border-l border-white/20 lg:col-span-6 lg:border-l-0">
              {[
                {
                  title: "Capital Markets",
                  description:
                    "We deliver results for founders, families, businesses and governments through advisory, wealth management, securities trading and other fiduciary services.",
                  href: "/services/capital-markets",
                },
                {
                  title: "Retirement Services",
                  description:
                    "Through our strategic investment in PT Pensions Limited, we secure the financial future of Nigerians by managing long-term savings and investing them in opportunities that create value.",
                  href: "/services/pensions",
                },
                {
                  title: "Protection",
                  description:
                    "Through our insurance business, Cornerstone Insurance Plc, our capabilities extend into risk management and long-term protection solutions across life, non-life, and takaful offerings.",
                  href: "/services/insurance",
                },
                {
                  title: "Financial Technology",
                  description:
                    "Through platforms such as InvestIN MFB and InvestNaija by Chapel Hill Denham, we deepen financial inclusion by providing individuals with access to savings and investment products across their lifecycle.",
                  href: "/services/financial-technology",
                },
                {
                  title: "International",
                  description:
                    "Leveraging our extensive expertise, we extend our Capital Markets platform into Ghana and the United Kingdom.",
                  href: "/services/international",
                },
                {
                  title: "Investments",
                  description:
                    "We deploy capital into high-growth sectors accretive to Africa’s long-term development, including financial services, e-commerce, gender lens, healthcare, creative economy, infrastructure & climate, and electricity trading.",
                  href: "/services/investments",
                },
              ].map((item, index) => (
                <motion.article
                  key={item.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  className="group relative min-h-[190px] overflow-hidden border-b border-r border-white/20 p-7 sm:p-8 lg:p-9"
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
                      stroke="#ffffff"
                      strokeOpacity="0.8"
                      strokeWidth="0.45"
                      vectorEffect="non-scaling-stroke"
                      pathLength="1"
                      variants={{
                        hidden: { pathLength: 0 },
                        visible: { pathLength: 1 },
                      }}
                      transition={{
                        duration: 1.15,
                        delay: (index + 1) * 0.12,
                        ease: [0.65, 0, 0.35, 1],
                      }}
                    />
                  </svg>

                  <div className="relative z-10 flex h-full flex-col">
                    <h3
                      style={{ fontFamily: '"Roboto Serif", serif' }}
                      className="text-2xl font-medium tracking-tight text-white transition-colors duration-300 group-hover:text-white/70 md:text-3xl"
                    >
                      {item.title}
                    </h3>

                    <p className="mt-3 max-w-2xl text-[13px] leading-7 text-white/65 md:text-sm">
                      {item.description}
                    </p>

                    <a
                      href={item.href}
                      className="mt-auto inline-flex w-fit items-center border-b border-[#bb7332] pb-2 pt-7 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-300 hover:text-white/65"
                    >
                      Read more
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TODO: Integrate newsletter subscription with the approved Zoho email database.
      Confirm whether Zoho Campaigns or Zoho CRM will be used, then implement secure server-side submission, contact field mapping, consent handling, duplicate checks, and subscription feedback. */}

      {/* Newsletter */}
      <section className="bg-white py-20 text-[#0c232e]">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12 lg:px-20">
          <div className="mx-auto max-w-5xl">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.2 }}
              className="mb-12 text-center md:mb-16"
            >
              <div className="mx-auto mb-5 h-0.5 w-[40px] bg-[#17252b]" />
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#17252b]/75">
                STAY INFORMED
              </p>

              <h2
                style={{ fontFamily: '"Roboto Serif", serif' }}
                className="mx-auto mt-7 max-w-2xl text-3xl font-normal leading-[1.05] tracking-[-0.055em] md:text-5xl"
              >
                Sign up for our latest insights and firm announcements.
              </h2>
            </motion.div>

            {/* Subscription Form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.15 }}
              className="relative overflow-hidden bg-[#0c232e] p-7 text-white sm:p-10 md:p-12"
            >
              <div className="relative z-10">
                <div className="mb-10 border-b border-white/20 pb-7">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">
                    NEWSLETTER SUBSCRIPTION
                  </p>
                  <h3
                    style={{ fontFamily: '"Roboto Serif", serif' }}
                    className="mt-4 text-3xl font-normal tracking-[-0.04em] sm:text-4xl"
                  >
                    Keep in touch.
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-white/60">
                    Complete the details below to receive updates from Chapel
                    Hill Denham.
                  </p>
                </div>

                <form className="space-y-9">
                  <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
                    {[
                      {
                        label: "Email Address",
                        name: "email",
                        type: "email",
                        placeholder: "Your email address",
                      },
                      {
                        label: "First Name",
                        name: "firstName",
                        type: "text",
                        placeholder: "Your first name",
                      },
                      {
                        label: "Last Name",
                        name: "lastName",
                        type: "text",
                        placeholder: "Your last name",
                      },
                      {
                        label: "Company",
                        name: "company",
                        type: "text",
                        placeholder: "Your organisation",
                      },
                      {
                        label: "Job Title",
                        name: "jobTitle",
                        type: "text",
                        placeholder: "Your job title",
                      },
                      {
                        label: "Country",
                        name: "country",
                        type: "text",
                        placeholder: "Your country",
                      },
                    ].map((field) => (
                      <label key={field.name} className="block">
                        <span className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.12em] text-white/75">
                          {field.label}
                        </span>
                        <input
                          type={field.type}
                          name={field.name}
                          placeholder={field.placeholder}
                          required={field.name === "email"}
                          className="w-full border-b border-white/25 bg-transparent pb-3 text-sm text-white outline-none transition-colors placeholder:text-white/35 focus:border-white"
                        />
                      </label>
                    ))}
                  </div>

                  <div className="flex flex-col items-center pt-7 text-center">
                    <label className="flex cursor-pointer items-start justify-center gap-3">
                      <input
                        type="checkbox"
                        name="consent"
                        required
                        className="mt-1 h-4 w-4 shrink-0 accent-[#bb7332]"
                      />
                      <span className="max-w-lg text-left text-xs leading-6 text-white/65">
                        By submitting this request, you consent to receive email
                        from Chapel Hill Denham.
                      </span>
                    </label>

                    <button
                      type="submit"
                      className="mt-9 inline-flex cursor-pointer items-center gap-8 border border-[#bb7332] bg-[#bb7332] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.15em] text-white transition-colors duration-300 hover:border-white hover:bg-transparent"
                    >
                      Sign Up
                      <span aria-hidden="true" className="text-lg leading-none">
                        ↗
                      </span>
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>

            {/* Disclaimer */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.2 }}
              className="mt-10 border-t border-[#17252b]/20 pt-6 text-center md:mt-12"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#17252b]/60">
                DISCLAIMER
              </p>
              <p className="mt-3 text-sm leading-6 text-[#17252b]/70">
                Chapel Hill Denham is registered and regulated by the Securities
                and Exchange Commission, Nigeria.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

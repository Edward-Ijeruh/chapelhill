import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import pressReleases from "../data/pressReleases.json";
import insightsData from "../data/insights.json";
import newsData from "../data/news.json";

import FirmHero from "../assets/images/the-firm/hero.jpg";

type PressRelease = {
  _id: string;
  title: string;
  publishedAt: string;
  category: "press-release" | "earnings-release";
  linkType: "page" | "pdf" | "external";
  slug?: string;
  pdfUrl?: string;
  externalUrl?: string;
};

const releases = pressReleases as PressRelease[];
const insights = insightsData as PressRelease[];
const news = newsData as PressRelease[];

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export default function NewsInsights() {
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

  return (
    <main className="overflow-hidden bg-[#e9e6de] text-[#0c232e]">
      {/* Hero */}
      <section className="relative isolate h-[60vh] overflow-hidden bg-[#0c232e] text-white md:h-[70vh]">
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
              className="text-[clamp(2.25rem,5.8vw,5.8rem)] font-normal leading-[0.99] tracking-[-0.065em] md:text-[clamp(1.75rem,5.5vw,5.5rem)]"
            >
              News & Insights
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Press Releases */}
      <section
        id="press-releases"
        className="bg-white py-20 text-[#0d1d26] md:py-24"
      >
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
              PRESS RELEASES
            </p>
          </motion.div>

          {/* Press Releases Grid */}
          <div className="mx-auto mt-16 max-w-7xl lg:mt-20">
            <div className="grid grid-cols-1 border-t border-[#17252b]/20 sm:grid-cols-2 lg:grid-cols-6">
              {releases.map((item, index) => {
                const href =
                  item.linkType === "page"
                    ? `/news-insights/press-releases/${item.slug}`
                    : item.linkType === "pdf"
                      ? item.pdfUrl
                      : item.externalUrl;

                const isInternal = item.linkType === "page";

                const content = (
                  <>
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
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#17252b]/50">
                          {formatDate(item.publishedAt)}
                        </span>

                        {/* <span className="h-1 w-1 rounded-full bg-[#bb7332]" />

                        {/* <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#bb7332]">
                          {item.category === "earnings-release"
                            ? "Earnings Release"
                            : "Press Release"}
                        </span> */}
                      </div>

                      <h3
                        style={{ fontFamily: '"Roboto Serif", serif' }}
                        className="mt-8 text-[clamp(1.5rem,2.2vw,2.2rem)] font-normal leading-[1.2] tracking-[-0.045em] text-[#0c232e] transition-colors duration-300 group-hover:text-[#bb7332]"
                      >
                        {item.title}
                      </h3>

                      <span className="mt-auto inline-flex w-fit items-center border-b border-[#bb7332] pb-2 pt-7 text-xs font-semibold uppercase tracking-[0.12em] text-[#0c232e] transition-colors duration-300">
                        {item.linkType === "page"
                          ? "Read More"
                          : item.linkType === "pdf"
                            ? "Read More"
                            : "Visit Website"}
                      </span>
                    </div>
                  </>
                );

                const className =
                  "group relative flex min-h-[280px] flex-col overflow-hidden border-b border-r border-l border-[#17252b]/20 p-7 sm:p-8 lg:col-span-2 lg:min-h-[320px] lg:p-9";

                return (
                  <motion.article
                    key={item._id}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    className={className}
                  >
                    {isInternal ? (
                      <Link
                        to={href!}
                        state={{ from: "/news-insights#press-releases" }}
                        className="flex h-full flex-col"
                      >
                        {content}
                      </Link>
                    ) : (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-full flex-col"
                      >
                        {content}
                      </a>
                    )}
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Insights */}
      <section id="insights" className="bg-[#0c232e] py-20 text-white md:py-24">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12 lg:px-20">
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
              INSIGHTS
            </p>
          </motion.div>

          {/* Insights Grid */}
          <div className="mx-auto mt-16 max-w-7xl lg:mt-20">
            <div className="grid grid-cols-1 border-t border-white/20 sm:grid-cols-2 lg:grid-cols-6">
              {insights.map((item, index) => {
                const href =
                  item.linkType === "page"
                    ? `/news-insights/insights/${item.slug}`
                    : item.linkType === "pdf"
                      ? item.pdfUrl
                      : item.externalUrl;

                const isInternal = item.linkType === "page";

                const content = (
                  <>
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
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/50">
                          {formatDate(item.publishedAt)}
                        </span>
                      </div>

                      <h3
                        style={{ fontFamily: '"Roboto Serif", serif' }}
                        className="mt-8 text-[clamp(1.5rem,2.2vw,2.2rem)] font-normal leading-[1.2] tracking-[-0.045em] text-white transition-colors duration-300 group-hover:text-[#bb7332]"
                      >
                        {item.title}
                      </h3>

                      <span className="mt-auto inline-flex w-fit items-center border-b border-[#bb7332] pb-2 pt-7 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-300 group-hover:text-white/65">
                        {item.linkType === "external"
                          ? "Visit Website"
                          : "Read More"}
                      </span>
                    </div>
                  </>
                );

                const className =
                  "group relative flex min-h-[280px] flex-col overflow-hidden border-b border-r border-l border-white/20 p-7 sm:p-8 lg:col-span-2 lg:min-h-[320px] lg:p-9";

                return (
                  <motion.article
                    key={item._id}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    className={className}
                  >
                    {isInternal ? (
                      <Link
                        to={href!}
                        state={{ from: "/news-insights#insights" }}
                        className="flex h-full flex-col"
                      >
                        {content}
                      </Link>
                    ) : (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-full flex-col"
                      >
                        {content}
                      </a>
                    )}
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* News */}
      <section id="news" className="bg-white py-20 text-[#0d1d26] md:py-24">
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
              NEWS
            </p>
          </motion.div>

          {/* News Grid */}
          <div className="mx-auto mt-16 max-w-7xl lg:mt-20">
            <div className="grid grid-cols-1 border-t border-[#17252b]/20 sm:grid-cols-2 lg:grid-cols-6">
              {news.map((item, index) => {
                const href =
                  item.linkType === "page"
                    ? `/news-insights/news/${item.slug}`
                    : item.linkType === "pdf"
                      ? item.pdfUrl
                      : item.externalUrl;

                const isInternal = item.linkType === "page";

                const content = (
                  <>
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
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#17252b]/50">
                          {formatDate(item.publishedAt)}
                        </span>
                      </div>

                      <h3
                        style={{ fontFamily: '"Roboto Serif", serif' }}
                        className="mt-8 text-[clamp(1.5rem,2.2vw,2.2rem)] font-normal leading-[1.2] tracking-[-0.045em] text-[#0c232e] transition-colors duration-300 group-hover:text-[#bb7332]"
                      >
                        {item.title}
                      </h3>

                      <span className="mt-auto inline-flex w-fit items-center border-b border-[#bb7332] pb-2 pt-7 text-xs font-semibold uppercase tracking-[0.12em] text-[#0c232e] transition-colors duration-300 group-hover:text-[#bb7332]">
                        {item.linkType === "external"
                          ? "Visit Website"
                          : "Read More"}
                      </span>
                    </div>
                  </>
                );

                const className =
                  "group relative flex min-h-[280px] flex-col overflow-hidden border-b border-r border-l border-[#17252b]/20 p-7 sm:p-8 lg:col-span-2 lg:min-h-[320px] lg:p-9";

                return (
                  <motion.article
                    key={item._id}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.15 }}
                    className={className}
                  >
                    {isInternal ? (
                      <Link
                        to={href!}
                        state={{ from: "/news-insights#news" }}
                        className="flex h-full flex-col"
                      >
                        {content}
                      </Link>
                    ) : (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex h-full flex-col"
                      >
                        {content}
                      </a>
                    )}
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

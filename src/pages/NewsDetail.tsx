import { useEffect } from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

import pressReleasesData from "../data/pressReleases.json";
import insightsData from "../data/insights.json";
import newsData from "../data/news.json";

import FirmHero from "../assets/images/the-firm/hero.jpg";

type ContentBlock = {
  type: "paragraph" | "heading" | "link" | "video" | "images";
  text?: string;
  url?: string;
  videoId?: string;
  images?: string[];
};

type NewsItem = {
  _id: string;
  title: string;
  publishedAt: string;
  category: string;
  linkType: "page" | "pdf" | "external";
  slug?: string;
  excerpt?: string;
  content?: ContentBlock[];
  featuredImage?: string;
  pdfUrl?: string;
  externalUrl?: string;
};

const pressReleases = pressReleasesData as NewsItem[];
const insights = insightsData as NewsItem[];
const news = newsData as NewsItem[];

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

export default function NewsDetail() {
  const { type, slug } = useParams();
  const location = useLocation();

  const backTo = location.state?.from || "/news-insights";

  const collections: Record<string, NewsItem[]> = {
    "press-releases": pressReleases,
    insights,
    news,
  };

  const item = collections[type || ""]?.find((entry) => entry.slug === slug);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [type, slug]);

  if (!item) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center bg-[#e9e6de] px-6 text-center text-[#0c232e]">
        <div>
          <h1
            style={{ fontFamily: '"Roboto Serif", serif' }}
            className="text-4xl font-normal tracking-[-0.04em]"
          >
            Article not found
          </h1>

          <p className="mt-4 text-sm text-[#17252b]/60">
            The article you are looking for may have been moved or is no longer
            available.
          </p>

          <Link
            to="/news-insights"
            className="mt-8 inline-flex items-center gap-2 border-b border-[#bb7332] pb-2 text-xs font-semibold uppercase tracking-[0.12em]"
          >
            <ArrowLeft size={15} />
            Back to News & Insights
          </Link>
        </div>
      </main>
    );
  }

  const sectionTitle =
    type === "press-releases"
      ? "Press Releases"
      : type === "insights"
        ? "Insights"
        : "News";

  return (
    <main className="overflow-hidden bg-[#e9e6de] text-[#0c232e]">
      {/* Hero */}
      <section className="relative isolate h-[60vh] overflow-hidden bg-[#0c232e] text-white md:h-[60vh]">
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
              className="max-w-5xl text-[clamp(2rem,5vw,5rem)] font-normal leading-[1.05] tracking-[-0.065em]"
            >
              {item.title}
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Article */}
      <section className="bg-white py-20 md:py-28">
        <div className="mx-auto max-w-[1600px] px-6 md:px-12 lg:px-20">
          <div className="mx-auto max-w-4xl">
            {/* Back Link */}
            <Link
              to={backTo}
              className="mb-12 inline-flex items-center gap-3 border-b border-[#bb7332] pb-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#17252b]/60 transition-colors duration-300 hover:text-[#bb7332]"
            >
              <ArrowLeft size={16} strokeWidth={1.5} />
              Back to News & Insights
            </Link>

            {/* Article Header */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <div className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-[#17252b]/20 pb-6">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#17252b]/55">
                  {formatDate(item.publishedAt)}
                </span>

                <span className="h-1 w-1 rounded-full bg-[#bb7332]" />

                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#bb7332]">
                  {sectionTitle}
                </span>
              </div>

              {item.excerpt && (
                <p className="mb-10 text-xl leading-[1.7] text-[#17252b]/65 md:text-2xl md:leading-[1.65]">
                  {item.excerpt}
                </p>
              )}
            </motion.div>

            {/* Featured Image */}
            {item.featuredImage && (
              <motion.img
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                src={item.featuredImage}
                alt={item.title}
                className="mb-14 max-h-[550px] w-full object-cover"
              />
            )}

            {/* Article Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
              className="space-y-7"
            >
              {item.content?.map((block, index) => {
                if (block.type === "heading") {
                  return <h2 key={index}>{block.text}</h2>;
                }

                if (block.type === "link") {
                  return (
                    <a
                      key={index}
                      href={block.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit border-b border-[#bb7332] pb-2 text-sm font-semibold text-[#0c232e] transition-colors duration-300 hover:text-[#bb7332]"
                    >
                      {block.text}
                    </a>
                  );
                }

                if (block.type === "video") {
                  return (
                    <div
                      key={index}
                      className="my-10 aspect-video w-full overflow-hidden bg-[#0c232e]"
                    >
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${block.videoId}`}
                        title={item.title}
                        className="h-full w-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        loading="lazy"
                      />
                    </div>
                  );
                }

                if (block.type === "images") {
                  return (
                    <div key={index} className="my-10 space-y-6">
                      {block.images?.map((image, imageIndex) => (
                        <img
                          key={imageIndex}
                          src={image}
                          alt={`${item.title} - ${imageIndex + 1}`}
                          className="h-auto w-full object-contain"
                          loading="lazy"
                        />
                      ))}
                    </div>
                  );
                }

                return <p key={index}>{block.text}</p>;
              })}
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}

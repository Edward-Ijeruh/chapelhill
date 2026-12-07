import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import Eyebrow from "../../Components/page/Eyebrow";
import { container, serif } from "../../Components/page/styles";
import { dealCategories } from "../../data/whatWeDo";
import { deals } from "../../data/dealCredentials";
import type { Deal, DealCategory } from "../../data/dealCredentials";

const logos = import.meta.glob<string>(
  "../../assets/images/what-we-do/deals/*",
  { eager: true, query: "?url", import: "default" },
);
const logoUrl = (file: string) =>
  logos[`../../assets/images/what-we-do/deals/${file}`];

const PAGE = 15;

function TombstoneTile({ deal }: { deal: Deal }) {
  return (
    <motion.li
      layout="position"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group flex flex-col bg-white text-center text-[#17252b]"
    >
      <div className="flex h-24 items-center justify-center border-b border-[#17252b]/10 px-6 md:h-28">
        <img
          src={logoUrl(deal.logo)}
          alt=""
          loading="lazy"
          className="max-h-14 max-w-full object-contain md:max-h-16"
        />
      </div>
      <div className="flex flex-1 flex-col px-4 pb-4 pt-5">
        <p className="text-[12px] leading-5 text-[#0d1d26]">{deal.deal}</p>
        <p className="mt-auto pt-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#17252b]/55">
          {deal.role}
        </p>
      </div>
      <p
        style={serif}
        className="bg-[#e9e6de] py-2 text-sm tracking-[-0.02em] text-[#0d1d26] transition-colors duration-300 group-hover:bg-[#bb7332] group-hover:text-white"
      >
        {deal.year}
      </p>
    </motion.li>
  );
}

export default function DealCredentials() {
  const [active, setActive] = useState<DealCategory>(dealCategories[0].id);
  const [year, setYear] = useState<number | "all">("all");
  const [visible, setVisible] = useState(PAGE);

  const inCategory = useMemo(
    () => deals.filter((d) => d.category === active),
    [active],
  );
  const years = useMemo(
    () => [...new Set(inCategory.map((d) => d.year))],
    [inCategory],
  );
  const filtered =
    year === "all" ? inCategory : inCategory.filter((d) => d.year === year);
  const shown = filtered.slice(0, visible);

  const selectCategory = (id: DealCategory) => {
    setActive(id);
    setYear("all");
    setVisible(PAGE);
  };

  return (
    <section
      id="deal-credentials"
      className="scroll-mt-20 bg-[#0c232e] py-20 text-white md:py-28"
    >
      <div className={container}>
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Eyebrow label="Investment Banking" tone="light" />
              <h2
                style={serif}
                className="mt-8 text-4xl font-normal leading-[1.05] tracking-[-0.055em] md:text-5xl"
              >
                Deal Credentials
              </h2>
              <p className="mt-5 text-sm text-white/55">
                {deals.length} transactions as at September 2026.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Deal credential categories"
              className="no-scrollbar flex w-full overflow-x-auto overflow-y-hidden border-b border-white/15 lg:w-auto"
            >
              {dealCategories.map((c) => {
                const selected = c.id === active;
                const count = deals.filter((d) => d.category === c.id).length;
                return (
                  <button
                    key={c.id}
                    id={`tab-${c.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="deal-panel"
                    onClick={() => selectCategory(c.id)}
                    className={`relative flex shrink-0 items-baseline gap-2 px-5 pb-4 pt-4 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                      selected ? "text-white" : "text-white/50 hover:text-white/80"
                    }`}
                  >
                    <span className="sm:hidden">{c.short}</span>
                    <span className="hidden sm:inline">{c.label}</span>
                    <span
                      style={serif}
                      className={`text-[11px] normal-case tracking-normal ${
                        selected ? "text-[#bb7332]" : "text-white/35"
                      }`}
                    >
                      {count}
                    </span>
                    <span
                      className={`absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#bb7332] transition-transform duration-300 ${
                        selected ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Year filter */}
          <div
            className="no-scrollbar mt-10 flex gap-2 overflow-x-auto"
            aria-label="Filter by year"
            role="group"
          >
            {(["all", ...years] as const).map((y) => {
              const selected = y === year;
              return (
                <button
                  key={y}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setYear(y);
                    setVisible(PAGE);
                  }}
                  className={`shrink-0 border px-3 py-1.5 text-xs transition-colors ${
                    selected
                      ? "border-[#bb7332] bg-[#bb7332] text-white"
                      : "border-white/15 text-white/60 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {y === "all" ? "All years" : y}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.ul
              key={`${active}-${year}`}
              id="deal-panel"
              role="tabpanel"
              aria-labelledby={`tab-${active}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:gap-4 lg:grid-cols-5"
            >
              {shown.map((deal, i) => (
                <TombstoneTile key={`${deal.logo}-${deal.deal}-${i}`} deal={deal} />
              ))}
            </motion.ul>
          </AnimatePresence>

          <div className="mt-10 flex flex-col items-center gap-4">
            <p className="text-xs text-white/45">
              Showing {shown.length} of {filtered.length}
            </p>
            {visible < filtered.length && (
              <button
                type="button"
                onClick={() => setVisible((v) => v + PAGE)}
                className="group inline-flex items-center gap-3 border-b border-[#bb7332]/60 pb-2 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:text-[#bb7332]"
              >
                Show more
                <Plus
                  size={14}
                  className="transition-transform duration-300 group-hover:rotate-90"
                />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

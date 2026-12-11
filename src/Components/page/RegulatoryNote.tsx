import type { Tone } from "./Section";

/** Regulator disclaimer closing a business section. */
export default function RegulatoryNote({
  children,
  tone = "light",
}: {
  children: string;
  tone?: Tone;
}) {
  return (
    <div
      className={`mx-auto mt-16 flex max-w-7xl flex-col gap-3 border-t pt-6 md:flex-row md:items-baseline md:gap-10 ${
        tone === "dark" ? "border-white/15" : "border-[#17252b]/20"
      }`}
    >
      <p className="flex shrink-0 items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#bb7332]">
        <span aria-hidden className="h-px w-6 bg-[#bb7332]" />
        Regulatory notice
      </p>
      <p
        className={`text-[13px] leading-6 ${
          tone === "dark" ? "text-white/55" : "text-[#17252b]/60"
        }`}
      >
        {children}
      </p>
    </div>
  );
}

import { container } from "./styles";

type RegulatoryNoteProps = {
  children: string;
  /** Add top spacing when the note follows a full-bleed coloured section. */
  spaced?: boolean;
};

export default function RegulatoryNote({ children, spaced }: RegulatoryNoteProps) {
  return (
    <section className="bg-white text-[#17252b]">
      <div
        className={`${container} pb-16 md:pb-20 ${spaced ? "pt-16 md:pt-20" : ""}`}
      >
        <div className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-[#17252b]/15 pt-6 md:flex-row md:items-baseline md:gap-10">
          <p className="flex shrink-0 items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#bb7332]">
            <span aria-hidden className="h-px w-6 bg-[#bb7332]" />
            Regulatory notice
          </p>
          <p className="text-[13px] leading-6 text-[#17252b]/60">{children}</p>
        </div>
      </div>
    </section>
  );
}

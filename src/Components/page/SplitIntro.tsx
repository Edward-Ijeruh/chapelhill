import type { ReactNode } from "react";
import Reveal from "./Reveal";
import { serif } from "./styles";

type SplitIntroProps = {
  heading: ReactNode;
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
};

export default function SplitIntro({
  heading,
  children,
  tone = "dark",
  className = "",
}: SplitIntroProps) {
  const headingColor = tone === "light" ? "text-white" : "text-[#0d1d26]";
  const bodyColor = tone === "light" ? "text-white/65" : "text-[#17252b]/65";

  return (
    <div
      className={`mx-auto grid max-w-7xl gap-8 md:grid-cols-12 md:gap-16 ${className}`}
    >
      <Reveal className="md:col-span-7">
        <h2
          style={serif}
          className={`max-w-2xl text-4xl font-normal leading-[1.05] tracking-[-0.055em] md:text-5xl lg:text-6xl ${headingColor}`}
        >
          {heading}
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="flex items-end md:col-span-5">
        <div
          className={`max-w-md space-y-5 text-sm leading-7 md:text-base ${bodyColor}`}
        >
          {children}
        </div>
      </Reveal>
    </div>
  );
}

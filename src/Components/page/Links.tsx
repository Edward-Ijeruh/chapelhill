import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { isExternal } from "./styles";

type LinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

function SmartLink({ href, children, className }: LinkProps) {
  if (isExternal(href)) {
    const newTab = href.startsWith("http");
    return (
      <a
        href={href}
        className={className}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link to={href} className={className}>
      {children}
    </Link>
  );
}

/** Copper button with the asymmetric corner cut used on the homepage. */
export function CtaButton({
  href,
  children,
  tone = "dark",
  className = "",
}: LinkProps & { tone?: "dark" | "light" }) {
  const Icon = isExternal(href) ? ArrowUpRight : ArrowRight;

  return (
    <SmartLink
      href={href}
      className={`group inline-flex w-fit items-center gap-5 rounded-tl-xl rounded-br-xl rounded-tr-none rounded-bl-none bg-[#bb7332] px-6 py-4 text-sm font-medium text-white transition-colors duration-300 ${
        tone === "light"
          ? "hover:bg-white hover:text-[#0d1d26]"
          : "hover:bg-[#17252b]"
      } ${className}`}
    >
      {children}
      <Icon
        size={17}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </SmartLink>
  );
}

export function TextLink({
  href,
  children,
  tone = "dark",
  className = "",
}: LinkProps & { tone?: "dark" | "light" }) {
  return (
    <SmartLink
      href={href}
      className={`inline-flex w-fit items-center gap-2 border-b pb-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors duration-300 ${
        tone === "light"
          ? "border-[#bb7332]/60 text-white hover:text-[#bb7332]"
          : "border-[#17252b]/30 text-[#17252b] hover:border-[#0d1d26] hover:text-[#0d1d26]/65"
      } ${className}`}
    >
      {children}
    </SmartLink>
  );
}

export default SmartLink;

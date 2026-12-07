type EyebrowProps = {
  label: string;
  tone?: "dark" | "light";
  align?: "center" | "left";
};

export default function Eyebrow({
  label,
  tone = "dark",
  align = "left",
}: EyebrowProps) {
  const color = tone === "light" ? "text-white" : "text-[#17252b]";
  const bar = tone === "light" ? "bg-white" : "bg-[#17252b]";

  return (
    <div className={align === "center" ? "text-center" : ""}>
      <div
        className={`mb-5 h-0.5 w-[40px] ${bar} ${align === "center" ? "mx-auto" : ""}`}
      />
      <p
        className={`text-[12px] font-semibold uppercase tracking-[0.2em] ${color}`}
      >
        {label}
      </p>
    </div>
  );
}

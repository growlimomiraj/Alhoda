type Props = {
  label?: string;
  title: string;
  highlight?: string;
  titleEnd?: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
};

export function Pill({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={`inline-block rounded-full border border-brand/20 bg-brand px-4 py-1 font-display text-[13px] font-semibold text-white ${className}`}
    >
      {children}
    </span>
  );
}

// Two-tone heading used throughout the site: green text with an amber highlight.
export default function SectionHeading({ label, title, highlight, titleEnd, subtitle, align = "center", className = "" }: Props) {
  const centered = align === "center";
  return (
    <div className={`${centered ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      {label && <Pill>{label}</Pill>}
      <h2 className="mt-3 font-display text-[28px] leading-tight font-bold tracking-tight text-brand sm:text-[32px]">
        {title} {highlight && <span className="text-sun">{highlight}</span>} {titleEnd}
      </h2>
      {subtitle && <p className="mt-3 text-[16px] leading-7 text-brand">{subtitle}</p>}
    </div>
  );
}

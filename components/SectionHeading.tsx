interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  subheading?: string;
  align?: "left" | "center" | "right";
  accentHeading?: boolean;
  className?: string;
  headingClassName?: string;
}

export default function SectionHeading({
  eyebrow,
  heading,
  subheading,
  align = "left",
  accentHeading = false,
  className = "",
  headingClassName = "",
}: SectionHeadingProps) {
  const alignClass = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  }[align];

  return (
    <div className={`${alignClass} ${className}`}>
      {eyebrow && (
        <p
          className="text-xs font-sans tracking-widest uppercase mb-4 font-medium"
          style={{ color: "#C6AC83", letterSpacing: "0.15em" }}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-serif font-light leading-tight ${headingClassName}`}
        style={{
          color: accentHeading ? "#C6AC83" : "#F5F1E9",
          fontSize: "clamp(2rem, 4vw, 3.5rem)",
          lineHeight: 1.08,
        }}
      >
        {heading}
      </h2>
      {subheading && (
        <p
          className="mt-5 font-sans leading-relaxed max-w-2xl"
          style={{
            color: "#A8A59D",
            fontSize: "clamp(0.9rem, 1.5vw, 1.05rem)",
            marginLeft: align === "center" ? "auto" : undefined,
            marginRight: align === "center" ? "auto" : undefined,
          }}
        >
          {subheading}
        </p>
      )}
    </div>
  );
}

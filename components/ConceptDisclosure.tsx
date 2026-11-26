interface ConceptDisclosureProps {
  variant?: "banner" | "inline" | "footer";
  className?: string;
}

export default function ConceptDisclosure({
  variant = "banner",
  className = "",
}: ConceptDisclosureProps) {
  if (variant === "inline") {
    return (
      <p className={`text-xs font-sans ${className}`} style={{ color: "#5a5a54" }}>
        VELORA is a fictional brand created for portfolio demonstration. This is not a real operating business.
      </p>
    );
  }

  if (variant === "footer") {
    return (
      <p className={`text-xs font-sans ${className}`} style={{ color: "#5a5a54" }}>
        Portfolio concept created by Alan Dsouza. VELORA is a fictional brand created for portfolio demonstration purposes. This is not a real operating business.
      </p>
    );
  }

  return (
    <div
      className={`border rounded-sm px-5 py-3 ${className}`}
      style={{ borderColor: "#34352F", backgroundColor: "#1B1C19" }}
    >
      <p className="text-xs font-sans" style={{ color: "#A8A59D" }}>
        <span className="font-medium" style={{ color: "#C6AC83" }}>Portfolio Concept — </span>
        VELORA is a fictional brand created for portfolio demonstration. This website is not a real operating business.
        No services are offered or enquiries processed. Created by Alan Dsouza.
      </p>
    </div>
  );
}

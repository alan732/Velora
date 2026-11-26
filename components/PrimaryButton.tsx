import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PrimaryButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  fullWidth?: boolean;
  showArrow?: boolean;
}

export default function PrimaryButton({
  href,
  onClick,
  children,
  variant = "solid",
  size = "md",
  className = "",
  type = "button",
  disabled = false,
  fullWidth = false,
  showArrow = false,
}: PrimaryButtonProps) {
  const sizeStyles = {
    sm: { padding: "0.5rem 1.25rem", fontSize: "0.7rem", letterSpacing: "0.12em" },
    md: { padding: "0.75rem 1.75rem", fontSize: "0.75rem", letterSpacing: "0.12em" },
    lg: { padding: "1rem 2.25rem", fontSize: "0.75rem", letterSpacing: "0.14em" },
  };

  const variantStyles = {
    solid: {
      backgroundColor: "#C6AC83",
      color: "#111210",
      border: "1px solid #C6AC83",
    },
    outline: {
      backgroundColor: "transparent",
      color: "#F5F1E9",
      border: "1px solid #34352F",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "#C6AC83",
      border: "1px solid transparent",
    },
  };

  const style = {
    ...sizeStyles[size],
    ...variantStyles[variant],
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    fontFamily: "'Manrope', sans-serif",
    fontWeight: 500,
    textTransform: "uppercase" as const,
    textDecoration: "none",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    transition: "all 0.3s ease",
    width: fullWidth ? "100%" : undefined,
    justifyContent: fullWidth ? "center" : undefined,
  };

  const content = (
    <>
      {children}
      {showArrow && <ArrowRight size={14} />}
    </>
  );

  if (href) {
    return (
      <Link href={href} style={style} className={`hover:opacity-80 ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={style}
      className={`hover:opacity-80 ${className}`}
    >
      {content}
    </button>
  );
}

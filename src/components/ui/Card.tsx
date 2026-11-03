import React, { HTMLAttributes } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "dark" | "glass" | "gradient-red" | "gradient-dark";
  padding?: "none" | "sm" | "md" | "lg";
  rounded?: "xl" | "2xl" | "3xl";
  bordered?: boolean;
  children: React.ReactNode;
}

export function Card({
  variant = "dark",
  padding = "md",
  rounded = "2xl",
  bordered = true,
  className = "",
  children,
  style,
  ...props
}: CardProps) {
  const roundedClasses = {
    xl: "rounded-xl",
    "2xl": "rounded-2xl",
    "3xl": "rounded-3xl",
  }[rounded];

  const paddingClasses = {
    none: "p-0",
    sm: "p-3",
    md: "p-4",
    lg: "p-5",
  }[padding];

  const variantStyles: Record<string, React.CSSProperties> = {
    dark: {
      background: "#111111",
      border: bordered ? "1px solid rgba(255, 255, 255, 0.06)" : "none",
    },
    glass: {
      background: "rgba(255, 255, 255, 0.04)",
      backdropFilter: "blur(20px)",
      border: bordered ? "1px solid rgba(255, 255, 255, 0.08)" : "none",
    },
    "gradient-red": {
      background: "linear-gradient(135deg, #1f0a09 0%, #160606 100%)",
      border: bordered ? "1px solid rgba(255, 59, 48, 0.22)" : "none",
    },
    "gradient-dark": {
      background: "linear-gradient(180deg, #140505 0%, #080808 100%)",
      border: bordered ? "1px solid rgba(255, 255, 255, 0.05)" : "none",
    },
  };

  return (
    <div
      className={`relative overflow-hidden transition-all ${roundedClasses} ${paddingClasses} ${className}`}
      style={{ ...variantStyles[variant], ...style }}
      {...props}
    >
      {children}
    </div>
  );
}

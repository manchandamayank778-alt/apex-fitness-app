import React, { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "glass" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  glow?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  glow = false,
  fullWidth = false,
  className = "",
  children,
  style,
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center font-semibold rounded-2xl transition-all duration-200 active:scale-[0.97] disabled:opacity-50 disabled:pointer-events-none cursor-pointer";

  const sizeClasses = {
    sm: "px-3 py-1.5 text-xs rounded-xl",
    md: "px-4 py-3 text-sm rounded-2xl",
    lg: "px-6 py-4 text-base rounded-2xl",
  }[size];

  const variantStyles: Record<string, React.CSSProperties> = {
    primary: {
      background: "linear-gradient(135deg, #FF3B30 0%, #FF6B35 100%)",
      color: "#ffffff",
      boxShadow: glow ? "0 0 20px rgba(255, 59, 48, 0.4)" : "none",
    },
    secondary: {
      background: "rgba(255, 255, 255, 0.08)",
      color: "#ffffff",
      border: "1px solid rgba(255, 255, 255, 0.1)",
    },
    glass: {
      background: "rgba(255, 255, 255, 0.04)",
      backdropFilter: "blur(12px)",
      border: "1px solid rgba(255, 255, 255, 0.08)",
      color: "#f5f5f5",
    },
    outline: {
      background: "transparent",
      border: "1px solid rgba(255, 59, 48, 0.4)",
      color: "#FF3B30",
    },
    ghost: {
      background: "transparent",
      color: "#999999",
    },
    danger: {
      background: "rgba(255, 59, 48, 0.12)",
      color: "#FF3B30",
      border: "1px solid rgba(255, 59, 48, 0.25)",
    },
  };

  return (
    <button
      className={`${baseClasses} ${sizeClasses} ${fullWidth ? "w-full" : ""} ${className}`}
      style={{ ...variantStyles[variant], ...style, fontFamily: "Inter, sans-serif" }}
      {...props}
    >
      {children}
    </button>
  );
}

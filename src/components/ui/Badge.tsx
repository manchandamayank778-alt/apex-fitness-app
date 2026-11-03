import React, { HTMLAttributes } from "react";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "primary" | "success" | "warning" | "info" | "neutral" | "subtle-red";
  size?: "xs" | "sm" | "md";
  children: React.ReactNode;
}

export function Badge({
  variant = "subtle-red",
  size = "sm",
  className = "",
  children,
  style,
  ...props
}: BadgeProps) {
  const sizeClasses = {
    xs: "text-[9px] px-1.5 py-0.5 rounded-md",
    sm: "text-[10px] px-2 py-0.5 rounded-full font-semibold",
    md: "text-xs px-2.5 py-1 rounded-xl font-semibold",
  }[size];

  const variantStyles: Record<string, React.CSSProperties> = {
    primary: {
      background: "linear-gradient(135deg, #FF3B30, #FF6B35)",
      color: "#ffffff",
    },
    "subtle-red": {
      background: "rgba(255, 59, 48, 0.15)",
      color: "#FF3B30",
      border: "1px solid rgba(255, 59, 48, 0.25)",
    },
    success: {
      background: "rgba(48, 209, 88, 0.15)",
      color: "#30D158",
      border: "1px solid rgba(48, 209, 88, 0.25)",
    },
    warning: {
      background: "rgba(255, 159, 10, 0.15)",
      color: "#FF9F0A",
      border: "1px solid rgba(255, 159, 10, 0.25)",
    },
    info: {
      background: "rgba(10, 132, 255, 0.15)",
      color: "#0A84FF",
      border: "1px solid rgba(10, 132, 255, 0.25)",
    },
    neutral: {
      background: "rgba(255, 255, 255, 0.08)",
      color: "#cccccc",
      border: "1px solid rgba(255, 255, 255, 0.1)",
    },
  };

  return (
    <span
      className={`inline-flex items-center gap-1 tracking-wide uppercase ${sizeClasses} ${className}`}
      style={{ ...variantStyles[variant], ...style, fontFamily: "Inter, sans-serif" }}
      {...props}
    >
      {children}
    </span>
  );
}

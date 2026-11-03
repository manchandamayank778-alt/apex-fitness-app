import React from "react";

interface ProgressRingProps {
  progress: number; // 0 to 100
  size?: number;
  strokeWidth?: number;
  gradientStart?: string;
  gradientEnd?: string;
  label?: string;
  subLabel?: string;
  showPercentage?: boolean;
}

export function ProgressRing({
  progress,
  size = 112,
  strokeWidth = 10,
  gradientStart = "#FF3B30",
  gradientEnd = "#FF8C35",
  label,
  subLabel = "GOAL",
  showPercentage = true,
}: ProgressRingProps) {
  const normalizedProgress = Math.min(100, Math.max(0, progress));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (normalizedProgress / 100) * circumference;
  const gradientId = `ring-grad-${gradientStart.replace("#", "")}-${gradientEnd.replace("#", "")}`;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={gradientStart} />
            <stop offset="100%" stopColor={gradientEnd} />
          </linearGradient>
        </defs>
        {/* Background track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255, 255, 255, 0.06)"
          strokeWidth={strokeWidth}
        />
        {/* Animated Progress indicator */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="ring-progress transition-all duration-700 ease-out"
        />
      </svg>
      {/* Center Label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        {label ? (
          <span className="text-white font-bold text-xl font-display">{label}</span>
        ) : showPercentage ? (
          <span className="text-white font-bold text-xl font-display">{Math.round(progress)}%</span>
        ) : null}
        {subLabel && <span className="text-gray-500 text-[9px] uppercase tracking-wider mt-0.5">{subLabel}</span>}
      </div>
    </div>
  );
}

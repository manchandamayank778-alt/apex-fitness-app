import React from "react";

interface ProgressBarProps {
  value: number;
  max: number;
  color?: string;
  gradient?: boolean;
  height?: number;
  showLabel?: boolean;
  label?: string;
  unit?: string;
}

export function ProgressBar({
  value,
  max,
  color = "#FF3B30",
  gradient = false,
  height = 8,
  showLabel = false,
  label,
  unit = "g",
}: ProgressBarProps) {
  const percentage = Math.min(100, Math.max(0, (value / (max || 1)) * 100));

  return (
    <div className="w-full">
      {showLabel && label && (
        <div className="flex justify-between items-center mb-1.5 text-xs">
          <span className="text-gray-400 font-medium">{label}</span>
          <span className="text-gray-500">
            <strong className="text-white font-semibold">{value}{unit}</strong> / {max}{unit}
          </span>
        </div>
      )}
      <div
        className="w-full rounded-full overflow-hidden"
        style={{ height, background: "rgba(255, 255, 255, 0.08)" }}
      >
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${percentage}%`,
            background: gradient
              ? "linear-gradient(90deg, #FF3B30 0%, #FF8C35 100%)"
              : color,
            boxShadow: percentage > 0 ? `0 0 8px ${color}60` : "none",
          }}
        />
      </div>
    </div>
  );
}

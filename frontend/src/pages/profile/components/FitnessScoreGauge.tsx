import React from "react";

interface FitnessScoreGaugeProps {
  score: number;
}

export function FitnessScoreGauge({ score }: FitnessScoreGaugeProps) {
  const max = 1000;
  const pct = Math.min(1, Math.max(0, score / max));
  const r = 32;
  const circ = Math.PI * r;
  const offset = circ - pct * circ;

  return (
    <div className="relative w-24 h-14 select-none">
      <svg width="96" height="56" viewBox="0 0 96 56">
        <path
          d="M 8,48 A 40,40 0 0,1 88,48"
          fill="none"
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M 8,48 A 40,40 0 0,1 88,48"
          fill="none"
          stroke="url(#scoreGradient)"
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          className="transition-all duration-700 ease-out"
        />
        <defs>
          <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF9F0A" />
            <stop offset="100%" stopColor="#FF3B30" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute bottom-0 left-0 right-0 flex justify-between px-1">
        <span className="text-gray-700 text-[9px] font-semibold">0</span>
        <span className="text-gray-700 text-[9px] font-semibold">1000</span>
      </div>
    </div>
  );
}

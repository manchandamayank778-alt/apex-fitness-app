import React from "react";
import { ActivityMetric } from "../../../types/activity";

interface ActivityMetricsRingsProps {
  metrics: ActivityMetric[];
}

export function ActivityMetricsRings({ metrics }: ActivityMetricsRingsProps) {
  return (
    <div className="grid grid-cols-3 gap-3 mb-5">
      {metrics.map((s) => {
        const r = 22;
        const circ = 2 * Math.PI * r;
        const offset = circ - (s.pct / 100) * circ;

        return (
          <div
            key={s.label}
            className="flex flex-col items-center rounded-2xl py-4 transition-colors hover:border-white/20"
            style={{ background: "#111111", border: "1px solid rgba(255, 255, 255, 0.06)" }}
          >
            <div className="relative w-14 h-14">
              <svg width="56" height="56" viewBox="0 0 56 56">
                <circle
                  cx="28"
                  cy="28"
                  r={r}
                  fill="none"
                  stroke="rgba(255, 255, 255, 0.08)"
                  strokeWidth="5"
                />
                <circle
                  cx="28"
                  cy="28"
                  r={r}
                  fill="none"
                  stroke={s.color}
                  strokeWidth="5"
                  strokeLinecap="round"
                  strokeDasharray={circ}
                  strokeDashoffset={offset}
                  className="ring-progress transition-all duration-700 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-bold text-xs font-display" style={{ color: s.color }}>
                  {s.pct}%
                </span>
              </div>
            </div>

            <div className="text-white font-bold text-xs mt-2 font-display">{s.value}</div>
            <div className="text-gray-500 text-[10px] uppercase font-semibold tracking-wider">
              {s.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}

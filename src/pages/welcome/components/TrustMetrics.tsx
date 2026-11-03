import React from "react";

export function TrustMetrics() {
  const stats = [
    { value: "2M+", label: "Active Athletes" },
    { value: "500+", label: "Elite Plans" },
    { value: "4.9★", label: "App Rating" },
  ];

  return (
    <div className="flex gap-3 mb-6">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex-1 rounded-2xl py-3 text-center transition-all hover:border-white/20"
          style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}
        >
          <div className="text-white font-bold text-lg font-display">{stat.value}</div>
          <div className="text-gray-500 text-[11px] mt-0.5 font-medium">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}

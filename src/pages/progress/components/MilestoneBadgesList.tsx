import React from "react";
import { Achievement } from "../../../types/progress";

interface MilestoneBadgesListProps {
  achievements: Achievement[];
}

export function MilestoneBadgesList({ achievements }: MilestoneBadgesListProps) {
  return (
    <div>
      <h3 className="text-white font-semibold text-sm font-display mb-3">
        Milestones & Achievements
      </h3>
      <div className="flex flex-col gap-2.5">
        {achievements.map((a) => (
          <div
            key={a.id}
            className="flex items-center gap-3.5 p-3.5 rounded-2xl transition-colors hover:border-white/20"
            style={{ background: "#111111", border: "1px solid rgba(255, 255, 255, 0.06)" }}
          >
            <div
              className="w-11 h-11 rounded-2xl flex items-center justify-center text-xl flex-shrink-0"
              style={{ background: "rgba(255, 159, 10, 0.15)", border: "1px solid rgba(255, 159, 10, 0.25)" }}
            >
              {a.emoji}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-white font-semibold text-xs font-display truncate">{a.title}</div>
              <div className="text-gray-500 text-[11px] mt-0.5 font-medium">{a.desc}</div>
            </div>
            <span className="text-gray-600 text-[11px] font-semibold flex-shrink-0">{a.date}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

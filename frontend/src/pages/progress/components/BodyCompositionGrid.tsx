import React from "react";
import { BodyStat } from "../../../types/progress";
import { Card } from "../../../components/ui/Card";

interface BodyCompositionGridProps {
  stats: BodyStat[];
}

export function BodyCompositionGrid({ stats }: BodyCompositionGridProps) {
  return (
    <div className="mb-5">
      <h3 className="text-white font-semibold text-sm font-display mb-3">
        Body Composition Analysis
      </h3>
      <div className="grid grid-cols-2 gap-3">
        {stats.map((s) => (
          <Card key={s.label} variant="dark" padding="md" rounded="2xl">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xl">{s.emoji}</span>
              <span
                className="text-[9px] px-2 py-0.5 rounded-md font-bold uppercase tracking-wider"
                style={{ background: `${s.color}20`, color: s.color }}
              >
                {s.status}
              </span>
            </div>
            <div className="text-white font-bold text-xl font-display">{s.value}</div>
            <div className="text-gray-500 text-xs mt-0.5 font-medium">{s.label}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}

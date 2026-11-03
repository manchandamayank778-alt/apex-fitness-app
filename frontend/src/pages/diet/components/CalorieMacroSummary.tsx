import React from "react";
import { Card } from "../../../components/ui/Card";
import { ProgressRing } from "../../../components/ui/ProgressRing";
import { ProgressBar } from "../../../components/ui/ProgressBar";
import { MacroTarget } from "../../../types/diet";

interface CalorieMacroSummaryProps {
  consumed: number;
  remaining: number;
  totalTarget: number;
  macros: MacroTarget[];
}

export function CalorieMacroSummary({
  consumed,
  remaining,
  totalTarget,
  macros,
}: CalorieMacroSummaryProps) {
  const pct = Math.round((consumed / (totalTarget || 1)) * 100);

  return (
    <Card variant="dark" padding="lg" rounded="3xl" className="mb-4">
      <div className="flex items-center gap-5">
        <ProgressRing
          progress={pct}
          size={106}
          strokeWidth={9}
          gradientStart="#FF9F0A"
          gradientEnd="#FF3B30"
          subLabel={`of ${totalTarget}`}
        />
        <div className="flex-1 min-w-0">
          <div className="mb-2.5">
            <div className="text-gray-500 text-[11px] font-medium">Consumed</div>
            <div className="flex items-end gap-1">
              <span className="text-white font-bold text-2xl font-display">{consumed}</span>
              <span className="text-gray-500 text-xs mb-0.5 font-medium">kcal</span>
            </div>
          </div>
          <div>
            <div className="text-gray-500 text-[11px] font-medium">Remaining Budget</div>
            <div className="flex items-end gap-1">
              <span className="text-[#30D158] font-bold text-2xl font-display">{remaining}</span>
              <span className="text-gray-500 text-xs mb-0.5 font-medium">kcal</span>
            </div>
          </div>
        </div>
      </div>

      {/* Macronutrient Progress Breakdown */}
      <div className="mt-4 flex flex-col gap-2.5 pt-3 border-t border-white/5">
        {macros.map((m) => (
          <ProgressBar
            key={m.label}
            label={m.label}
            value={m.value}
            max={m.goal}
            color={m.color}
            showLabel={true}
            unit={m.unit}
            height={6}
          />
        ))}
      </div>
    </Card>
  );
}

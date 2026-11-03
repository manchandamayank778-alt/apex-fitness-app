import React from "react";
import { Card } from "../../../components/ui/Card";
import { PlusIcon } from "../../../components/icons/Icons";

interface HydrationTrackerProps {
  waterGlasses: number;
  onSetGlasses: (count: number) => void;
  onIncrement: () => void;
}

export function HydrationTracker({
  waterGlasses,
  onSetGlasses,
  onIncrement,
}: HydrationTrackerProps) {
  const totalGlasses = 8;
  const targetLiters = ((waterGlasses * 250) / 1000).toFixed(1);

  return (
    <Card variant="dark" padding="md" rounded="2xl" className="mb-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xl">💧</span>
          <div>
            <span className="text-white font-semibold text-sm">Hydration Intake</span>
            <span className="text-gray-500 text-xs block -mt-0.5">{targetLiters}L / 2.0L Target</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-gray-400 text-xs font-semibold">
            {waterGlasses}/{totalGlasses} glasses
          </span>
          <button
            onClick={onIncrement}
            disabled={waterGlasses >= totalGlasses}
            className="w-6 h-6 rounded-lg bg-[#0A84FF]/20 text-[#0A84FF] flex items-center justify-center cursor-pointer hover:bg-[#0A84FF]/30 disabled:opacity-30"
            title="Log glass"
          >
            <PlusIcon size={12} />
          </button>
        </div>
      </div>

      {/* Interactive Water Pillars */}
      <div className="flex gap-2">
        {Array.from({ length: totalGlasses }).map((_, i) => {
          const isFilled = i < waterGlasses;
          return (
            <button
              key={i}
              onClick={() => onSetGlasses(i + 1)}
              className="flex-1 h-7 rounded-lg transition-all duration-300 cursor-pointer active:scale-95"
              style={{
                background: isFilled
                  ? "linear-gradient(180deg, #0A84FF 0%, #0066CC 100%)"
                  : "rgba(255, 255, 255, 0.08)",
                transform: isFilled ? "scaleY(1.05)" : "scaleY(1)",
                boxShadow: isFilled ? "0 0 8px rgba(10, 132, 255, 0.4)" : "none",
              }}
              aria-label={`Set water intake to ${i + 1} glasses`}
            />
          );
        })}
      </div>
    </Card>
  );
}

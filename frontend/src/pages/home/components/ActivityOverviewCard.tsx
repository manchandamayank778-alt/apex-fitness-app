import React from "react";
import { Card } from "../../../components/ui/Card";
import { ProgressRing } from "../../../components/ui/ProgressRing";
import { DailyActivitySummary } from "../../../types/activity";

interface ActivityOverviewCardProps {
  activity: DailyActivitySummary | null;
  onClick: () => void;
}

export function ActivityOverviewCard({ activity, onClick }: ActivityOverviewCardProps) {
  const pct = activity?.progressPercentage || 78;
  const cals = activity?.caloriesBurned || 487;
  const steps = activity?.steps ? activity.steps.toLocaleString() : "8,240";

  return (
    <Card
      variant="gradient-red"
      padding="lg"
      rounded="3xl"
      className="mb-4 cursor-pointer active:scale-[0.99] transition-transform"
      onClick={onClick}
    >
      <div
        className="absolute top-0 right-0 w-44 h-44 rounded-full opacity-15 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #FF3B30 0%, transparent 70%)",
          transform: "translate(25%, -25%)",
        }}
      />
      <div className="flex items-center justify-between relative z-10">
        <div>
          <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1">
            Today's Activity
          </p>
          <h2 className="text-white font-bold text-3xl font-display">{pct}%</h2>
          <p className="text-gray-400 text-xs mt-1">of daily target reached</p>
          <div className="flex gap-4 mt-4">
            <div className="flex items-center gap-1.5">
              <span className="text-base">🔥</span>
              <span className="text-white font-bold text-sm font-display">{cals}</span>
              <span className="text-gray-500 text-xs">kcal</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-base">👣</span>
              <span className="text-white font-bold text-sm font-display">{steps}</span>
              <span className="text-gray-500 text-xs">steps</span>
            </div>
          </div>
        </div>
        <ProgressRing progress={pct} size={106} strokeWidth={9} />
      </div>
    </Card>
  );
}

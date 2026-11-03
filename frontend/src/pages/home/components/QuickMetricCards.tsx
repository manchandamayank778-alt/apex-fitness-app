import React from "react";
import { StatTile } from "../../../components/ui/StatTile";
import { HeartIcon, SleepIcon } from "../../../components/icons/Icons";
import { DailyActivitySummary } from "../../../types/activity";

interface QuickMetricCardsProps {
  activity: DailyActivitySummary | null;
  onActivityClick: () => void;
}

export function QuickMetricCards({ activity, onActivityClick }: QuickMetricCardsProps) {
  const hr = activity?.heartRate || 72;
  const sleep = activity?.sleepHours || 7.5;

  return (
    <div className="grid grid-cols-2 gap-3 mb-4">
      <StatTile
        icon={<HeartIcon size={14} color="#FF3B30" />}
        label="Heart Rate"
        value={hr}
        unit="bpm"
        subText="Resting • Normal"
        color="#FF3B30"
        onClick={onActivityClick}
      />
      <StatTile
        icon={<SleepIcon size={14} color="#0A84FF" />}
        label="Sleep"
        value={sleep}
        unit="hrs"
        subText="Deep 2.1h • Optimal"
        color="#0A84FF"
        onClick={onActivityClick}
      />
    </div>
  );
}

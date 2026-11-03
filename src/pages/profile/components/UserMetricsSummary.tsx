import React from "react";
import { UserProfile } from "../../../types/user";
import { Card } from "../../../components/ui/Card";

interface UserMetricsSummaryProps {
  user: UserProfile | null;
}

export function UserMetricsSummary({ user }: UserMetricsSummaryProps) {
  const stats = [
    { label: "Workouts", value: user?.stats.totalWorkouts || 128, emoji: "🏋️" },
    { label: "Streak", value: `${user?.stats.streakDays || 12}d`, emoji: "🔥" },
    { label: "Total km", value: user?.stats.totalDistanceKm || 142, emoji: "🏃" },
  ];

  return (
    <div className="px-5 mb-5">
      <div className="grid grid-cols-3 gap-3">
        {stats.map((s) => (
          <Card key={s.label} variant="dark" padding="sm" rounded="2xl" className="text-center py-3">
            <div className="text-2xl mb-1">{s.emoji}</div>
            <div className="text-white font-bold text-lg font-display">{s.value}</div>
            <div className="text-gray-500 text-[11px] font-medium">{s.label}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}

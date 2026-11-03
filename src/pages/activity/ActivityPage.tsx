import React, { useState, useEffect } from "react";
import { NavigationProps } from "../../types/navigation";
import { ActivityMetric, DailyActivitySummary } from "../../types/activity";
import { activityService } from "../../services/activityService";
import { ArrowLeftIcon } from "../../components/icons/Icons";
import { ActivityMetricsRings } from "./components/ActivityMetricsRings";
import { WeeklyBarChartDetail } from "./components/WeeklyBarChartDetail";
import { PerformanceTilesGrid } from "./components/PerformanceTilesGrid";
import { MonthlyBreakdownCard } from "./components/MonthlyBreakdownCard";

export function ActivityPage({ onNavigate }: NavigationProps) {
  const [metrics, setMetrics] = useState<ActivityMetric[]>([]);
  const [summary, setSummary] = useState<DailyActivitySummary | null>(null);

  useEffect(() => {
    async function loadActivityData() {
      const [mList, sData] = await Promise.all([
        activityService.getPerformanceMetrics(),
        activityService.getActivitySummary(),
      ]);
      setMetrics(mList);
      setSummary(sData);
    }
    loadActivityData();
  }, []);

  return (
    <div className="pb-8 animate-fade-in" style={{ background: "#080808", minHeight: "100%" }}>
      <div className="px-5 pt-4 mb-5">
        {/* Top Header */}
        <div className="flex items-center gap-3 mb-4 select-none">
          <button
            onClick={() => onNavigate("home")}
            className="w-9 h-9 rounded-full flex items-center justify-center bg-[#1a1a1a] text-white cursor-pointer active:scale-95 transition-transform"
            aria-label="Back to home"
          >
            <ArrowLeftIcon size={16} color="white" />
          </button>
          <div>
            <h1 className="text-white font-bold text-xl font-display">Biometric Activity</h1>
            <p className="text-gray-500 text-xs font-medium">Real-time daily exertion log</p>
          </div>
        </div>

        {/* 3 Activity Rings */}
        <ActivityMetricsRings metrics={metrics} />

        {/* Daily Breakdown Chart */}
        {summary?.weeklyCalories && (
          <WeeklyBarChartDetail data={summary.weeklyCalories} />
        )}

        {/* Performance Tiles */}
        <PerformanceTilesGrid />

        {/* Monthly Aggregate */}
        <MonthlyBreakdownCard />
      </div>
    </div>
  );
}

export default ActivityPage;

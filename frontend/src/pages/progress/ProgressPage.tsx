import React, { useState, useEffect } from "react";
import { NavigationProps } from "../../types/navigation";
import { ProgressPeriod, ProgressChartData, BodyStat, Achievement, StreakData } from "../../types/progress";
import { progressService } from "../../services/progressService";
import { PeriodSelector } from "./components/PeriodSelector";
import { WeightTrendChart } from "./components/WeightTrendChart";
import { BodyCompositionGrid } from "./components/BodyCompositionGrid";
import { StreakTrackerBanner } from "./components/StreakTrackerBanner";
import { MilestoneBadgesList } from "./components/MilestoneBadgesList";

export function ProgressPage({ onNavigate: _ }: NavigationProps) {
  const [period, setPeriod] = useState<ProgressPeriod>("week");
  const [chartData, setChartData] = useState<ProgressChartData | null>(null);
  const [bodyStats, setBodyStats] = useState<BodyStat[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [streak, setStreak] = useState<StreakData | null>(null);

  useEffect(() => {
    async function loadProgress() {
      const [chart, stats, achs, strk] = await Promise.all([
        progressService.getChartData(period),
        progressService.getBodyStats(),
        progressService.getAchievements(),
        progressService.getStreak(),
      ]);
      setChartData(chart);
      setBodyStats(stats);
      setAchievements(achs);
      setStreak(strk);
    }
    loadProgress();
  }, [period]);

  return (
    <div className="pb-8 animate-fade-in" style={{ background: "#080808", minHeight: "100%" }}>
      {/* Header */}
      <div className="px-5 pt-4 mb-4">
        <h1 className="text-white font-bold text-2xl font-display mb-1">Progress</h1>
        <p className="text-gray-500 text-xs font-medium">Biometric and strength progression</p>
        <div className="mt-3">
          <PeriodSelector period={period} onPeriodChange={setPeriod} />
        </div>
      </div>

      <div className="px-5">
        {/* Weight Trend Chart */}
        <WeightTrendChart chartData={chartData} />

        {/* Body Stats Analysis Grid */}
        <BodyCompositionGrid stats={bodyStats} />

        {/* Streak Tracking Banner */}
        <StreakTrackerBanner streak={streak} />

        {/* Milestone Badges */}
        <MilestoneBadgesList achievements={achievements} />
      </div>
    </div>
  );
}

export default ProgressPage;

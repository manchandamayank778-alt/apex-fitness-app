import { ProgressPeriod, ProgressChartData, BodyStat, Achievement, StreakData } from "../types/progress";
import { simulateApiCall } from "./apiClient";

export const weightHistoryMap: Record<ProgressPeriod, { labels: string[]; data: number[]; change: number }> = {
  week: {
    labels: ["M", "T", "W", "T", "F", "S", "S"],
    data: [78.4, 78.1, 77.9, 77.8, 77.5, 77.3, 77.1],
    change: -1.3,
  },
  month: {
    labels: ["W1", "W2", "W3", "W4"],
    data: [78.4, 77.9, 77.3, 77.1],
    change: -1.3,
  },
  year: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
    data: [82.0, 81.2, 80.0, 79.4, 79.0, 78.5, 78.0, 77.1],
    change: -4.9,
  },
};

export const initialBodyStats: BodyStat[] = [
  { label: "BMI", value: "24.2", status: "Normal", color: "#30D158", emoji: "📊" },
  { label: "Body Fat", value: "14.8%", status: "Athletic", color: "#0A84FF", emoji: "💪" },
  { label: "Muscle Mass", value: "62.1 kg", status: "+0.8 kg", color: "#FF3B30", emoji: "🏋️" },
  { label: "Metabolic Age", value: "24 yrs", status: "Optimal", color: "#FF9F0A", emoji: "⚡" },
];

export const initialAchievements: Achievement[] = [
  { id: "a1", emoji: "🏆", title: "Consistency Master", desc: "7 consecutive workout days completed", date: "Aug 14", unlocked: true },
  { id: "a2", emoji: "🎯", title: "Calorie Crusher", desc: "Burned 3,000+ kcal in a single week", date: "Aug 10", unlocked: true },
  { id: "a3", emoji: "💪", title: "Strength Milestone", desc: "Reached 80kg bench press 1RM", date: "Aug 7", unlocked: true },
  { id: "a4", emoji: "💧", title: "Hydration Hero", desc: "Hit 8 glasses/day for 14 straight days", date: "Aug 1", unlocked: true },
];

export const initialStreak: StreakData = {
  currentStreakDays: 12,
  bestStreakDays: 21,
  history: [true, true, true, true, true, true, true, true, true, true, true, true, false, false],
};

export const progressService = {
  async getChartData(period: ProgressPeriod): Promise<ProgressChartData> {
    const config = weightHistoryMap[period];
    return simulateApiCall({
      period,
      labels: config.labels,
      data: config.data,
      currentWeight: config.data[config.data.length - 1],
      weightChange: config.change,
      weightChangeDirection: config.change <= 0 ? "loss" : "gain",
    }, 50);
  },

  async getBodyStats(): Promise<BodyStat[]> {
    return simulateApiCall(initialBodyStats, 50);
  },

  async getAchievements(): Promise<Achievement[]> {
    return simulateApiCall(initialAchievements, 50);
  },

  async getStreak(): Promise<StreakData> {
    return simulateApiCall(initialStreak, 50);
  },
};

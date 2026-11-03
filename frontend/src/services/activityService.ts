import { DailyActivitySummary, ActivityMetric, DayCaloriePoint } from "../types/activity";
import { simulateApiCall, getStoredData, setStoredData, StorageKeys } from "./apiClient";

export const initialWeeklyCalories: DayCaloriePoint[] = [
  { day: "Mon", val: 420 },
  { day: "Tue", val: 380 },
  { day: "Wed", val: 510 },
  { day: "Thu", val: 290 },
  { day: "Fri", val: 620 },
  { day: "Sat", val: 480 },
  { day: "Sun", val: 487, isToday: true },
];

export const initialActivitySummary: DailyActivitySummary = {
  progressPercentage: 78,
  caloriesBurned: 487,
  calorieGoal: 650,
  steps: 8240,
  stepsGoal: 10000,
  activeMinutes: 47,
  activeMinutesGoal: 60,
  distanceKm: 6.2,
  distanceGoal: 8.0,
  heartRate: 72,
  sleepHours: 7.5,
  waterGlasses: 5,
  waterGlassesGoal: 8,
  weeklyCalories: initialWeeklyCalories,
};

export const activityService = {
  async getActivitySummary(): Promise<DailyActivitySummary> {
    const water = getStoredData<number>(StorageKeys.WATER_INTAKE, 5);
    return simulateApiCall({
      ...initialActivitySummary,
      waterGlasses: water,
    }, 50);
  },

  async setWaterIntake(glasses: number): Promise<number> {
    setStoredData(StorageKeys.WATER_INTAKE, glasses);
    return simulateApiCall(glasses, 30);
  },

  async getPerformanceMetrics(): Promise<ActivityMetric[]> {
    return simulateApiCall([
      { label: "Steps", value: "8,240", goal: "10,000", pct: 82, color: "#FF3B30", unit: "steps", icon: "👣" },
      { label: "Active Time", value: "47 min", goal: "60 min", pct: 78, color: "#FF9F0A", unit: "min", icon: "⚡" },
      { label: "Distance", value: "6.2 km", goal: "8.0 km", pct: 77, color: "#30D158", unit: "km", icon: "🏃" },
    ], 50);
  },
};

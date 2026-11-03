export interface ActivityMetric {
  label: string;
  value: string;
  goal: string;
  pct: number;
  color: string;
  unit?: string;
  icon?: string;
}

export interface DayCaloriePoint {
  day: string;
  val: number;
  isToday?: boolean;
}

export interface DailyActivitySummary {
  progressPercentage: number;
  caloriesBurned: number;
  calorieGoal: number;
  steps: number;
  stepsGoal: number;
  activeMinutes: number;
  activeMinutesGoal: number;
  distanceKm: number;
  distanceGoal: number;
  heartRate: number;
  sleepHours: number;
  waterGlasses: number;
  waterGlassesGoal: number;
  weeklyCalories: DayCaloriePoint[];
}

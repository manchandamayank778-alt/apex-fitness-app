export type ProgressPeriod = "week" | "month" | "year";

export interface ProgressChartData {
  period: ProgressPeriod;
  labels: string[];
  data: number[];
  currentWeight: number;
  weightChange: number;
  weightChangeDirection: "loss" | "gain" | "neutral";
}

export interface BodyStat {
  label: string;
  value: string;
  status: string;
  color: string;
  emoji: string;
}

export interface Achievement {
  id: string;
  emoji: string;
  title: string;
  desc: string;
  date: string;
  unlocked: boolean;
}

export interface StreakData {
  currentStreakDays: number;
  bestStreakDays: number;
  history: boolean[];
}

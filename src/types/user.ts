export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  isPremium: boolean;
  fitnessScore: number;
  fitnessScoreMonthlyChange: number;
  stats: {
    totalWorkouts: number;
    streakDays: number;
    totalDistanceKm: number;
  };
  bodyInfo: {
    height: string;
    weight: string;
    age: number;
    targetWeight: string;
    primaryGoal: string;
    activityLevel: string;
  };
  settings: {
    darkMode: boolean;
    notifications: boolean;
    aiInsights: boolean;
  };
}

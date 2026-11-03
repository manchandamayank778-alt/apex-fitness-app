import { UserProfile } from "../types/user";
import { simulateApiCall, getStoredData, setStoredData, StorageKeys } from "./apiClient";

export const initialUserProfile: UserProfile = {
  id: "u_apex_01",
  name: "Mayank",
  email: "Mayank24@gmail.com",
  avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&auto=format",
  isPremium: true,
  fitnessScore: 847,
  fitnessScoreMonthlyChange: 24,
  stats: {
    totalWorkouts: 128,
    streakDays: 12,
    totalDistanceKm: 142,
  },
  bodyInfo: {
    height: "178 cm",
    weight: "77.1 kg",
    age: 26,
    targetWeight: "75.0 kg",
    primaryGoal: "Lean Muscle & Power",
    activityLevel: "Very Active (5+ days/week)",
  },
  settings: {
    darkMode: true,
    notifications: true,
    aiInsights: true,
  },
};

export const userService = {
  async getProfile(): Promise<UserProfile> {
    const cached = getStoredData<UserProfile>(StorageKeys.USER_PROFILE, initialUserProfile);
    return simulateApiCall(cached, 50);
  },

  async updateSettings(settings: Partial<UserProfile["settings"]>): Promise<UserProfile> {
    const profile = getStoredData<UserProfile>(StorageKeys.USER_PROFILE, initialUserProfile);
    const updated = {
      ...profile,
      settings: { ...profile.settings, ...settings },
    };
    setStoredData(StorageKeys.USER_PROFILE, updated);
    return simulateApiCall(updated, 30);
  },
};

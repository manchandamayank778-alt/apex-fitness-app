import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { UserProfile } from "../types/user";
import { Meal, MacroTarget } from "../types/diet";
import { DailyActivitySummary } from "../types/activity";
import { Workout } from "../types/workout";
import { userService } from "../services/userService";
import { dietService } from "../services/dietService";
import { activityService } from "../services/activityService";
import { workoutService } from "../services/workoutService";

interface FitnessContextType {
  user: UserProfile | null;
  activitySummary: DailyActivitySummary | null;
  meals: Meal[];
  nutrition: { totalTarget: number; consumed: number; remaining: number; macros: MacroTarget[] } | null;
  activeWorkout: Workout | null;
  isLoading: boolean;
  waterGlasses: number;
  setWaterGlasses: (glasses: number) => void;
  incrementWater: () => void;
  decrementWater: () => void;
  toggleMealLogged: (mealType: string) => Promise<void>;
  updateUserSettings: (settings: Partial<UserProfile["settings"]>) => Promise<void>;
  setActiveWorkout: (workout: Workout | null) => void;
}

const FitnessContext = createContext<FitnessContextType | undefined>(undefined);

export function FitnessProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [activitySummary, setActivitySummary] = useState<DailyActivitySummary | null>(null);
  const [meals, setMeals] = useState<Meal[]>([]);
  const [nutrition, setNutrition] = useState<{ totalTarget: number; consumed: number; remaining: number; macros: MacroTarget[] } | null>(null);
  const [activeWorkout, setActiveWorkout] = useState<Workout | null>(null);
  const [waterGlasses, setWaterGlassesState] = useState<number>(5);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    async function loadInitialData() {
      try {
        const [profileData, actData, mealsData, nutritionData] = await Promise.all([
          userService.getProfile(),
          activityService.getActivitySummary(),
          dietService.getTodayMeals(),
          dietService.getNutritionSummary(),
        ]);
        setUser(profileData);
        setActivitySummary(actData);
        setMeals(mealsData);
        setNutrition(nutritionData);
        setWaterGlassesState(actData.waterGlasses);
      } catch (e) {
        console.error("Failed to load initial fitness data", e);
      } finally {
        setIsLoading(false);
      }
    }
    loadInitialData();
  }, []);

  const setWaterGlasses = async (count: number) => {
    const val = Math.max(0, Math.min(8, count));
    setWaterGlassesState(val);
    await activityService.setWaterIntake(val);
  };

  const incrementWater = async () => {
    if (waterGlasses < 8) {
      await setWaterGlasses(waterGlasses + 1);
    }
  };

  const decrementWater = async () => {
    if (waterGlasses > 0) {
      await setWaterGlasses(waterGlasses - 1);
    }
  };

  const toggleMealLogged = async (mealType: string) => {
    const updatedMeals = await dietService.toggleMealLogged(mealType);
    setMeals(updatedMeals);
    const updatedNutrition = await dietService.getNutritionSummary();
    setNutrition(updatedNutrition);
  };

  const updateUserSettings = async (settings: Partial<UserProfile["settings"]>) => {
    const updated = await userService.updateSettings(settings);
    setUser(updated);
  };

  return (
    <FitnessContext.Provider
      value={{
        user,
        activitySummary,
        meals,
        nutrition,
        activeWorkout,
        isLoading,
        waterGlasses,
        setWaterGlasses,
        incrementWater,
        decrementWater,
        toggleMealLogged,
        updateUserSettings,
        setActiveWorkout,
      }}
    >
      {children}
    </FitnessContext.Provider>
  );
}

export function useFitness(): FitnessContextType {
  const context = useContext(FitnessContext);
  if (!context) {
    throw new Error("useFitness must be used within a FitnessProvider");
  }
  return context;
}

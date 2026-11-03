export type MealType = "Breakfast" | "Lunch" | "Snack" | "Dinner";

export interface Meal {
  id?: string;
  type: MealType;
  emoji: string;
  time: string;
  name: string;
  calories: number;
  image: string;
  items: string[];
  protein: number;
  carbs: number;
  fat: number;
  logged: boolean;
}

export interface MacroTarget {
  label: string;
  value: number;
  goal: number;
  color: string;
  unit: string;
}

export interface Recipe {
  id: string;
  name: string;
  time: string;
  cals: number;
  tag: string;
  image: string;
  ingredients?: string[];
  instructions?: string[];
}

export interface DailyMealPlan {
  dayName: string;
  dayNumber: number;
  meals: Meal[];
}

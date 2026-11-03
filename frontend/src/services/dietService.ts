import { Meal, Recipe, DailyMealPlan, MacroTarget } from "../types/diet";
import { simulateApiCall, getStoredData, setStoredData, StorageKeys } from "./apiClient";

export const initialMeals: Meal[] = [
  {
    id: "m1",
    type: "Breakfast",
    emoji: "🌅",
    time: "7:30 AM",
    name: "Greek Yogurt Berry Crunch",
    calories: 340,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=260&fit=crop&auto=format",
    items: ["Greek Yogurt 200g", "Mixed Berries 80g", "Almond Granola 40g", "Wild Honey 10g", "Chia Seeds 5g"],
    protein: 24,
    carbs: 42,
    fat: 8,
    logged: true,
  },
  {
    id: "m2",
    type: "Lunch",
    emoji: "☀️",
    time: "12:30 PM",
    name: "Grilled Chicken & Quinoa Salad",
    calories: 520,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=260&fit=crop&auto=format",
    items: ["Chicken Breast 180g", "Tricolor Quinoa 70g", "Romaine & Arugula 100g", "Cherry Tomatoes 80g", "Extra Virgin Olive Oil 15ml"],
    protein: 48,
    carbs: 28,
    fat: 16,
    logged: true,
  },
  {
    id: "m3",
    type: "Snack",
    emoji: "🍎",
    time: "3:00 PM",
    name: "Crisp Apple & Raw Almonds",
    calories: 210,
    image: "https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=400&h=260&fit=crop&auto=format",
    items: ["Honeycrisp Apple 1 medium", "Raw California Almonds 30g"],
    protein: 6,
    carbs: 32,
    fat: 14,
    logged: false,
  },
  {
    id: "m4",
    type: "Dinner",
    emoji: "🌙",
    time: "7:00 PM",
    name: "Wild Atlantic Salmon & Steamed Broccoli",
    calories: 680,
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=260&fit=crop&auto=format",
    items: ["Wild Salmon Fillet 200g", "Steamed Organic Broccoli 150g", "Brown Rice 100g", "Lemon Herb Vinaigrette 15ml"],
    protein: 52,
    carbs: 48,
    fat: 22,
    logged: false,
  },
];

export const initialRecipes: Recipe[] = [
  {
    id: "r1",
    name: "Protein Power Pancakes",
    time: "15 min",
    cals: 380,
    tag: "Breakfast",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400&h=260&fit=crop&auto=format",
    ingredients: ["Oats 50g", "Whey Isolate 1 scoop", "Egg Whites 100ml", "Almond Milk 50ml", "Blueberries 30g"],
  },
  {
    id: "r2",
    name: "Sourdough Avocado Toast & Egg",
    time: "10 min",
    cals: 290,
    tag: "Breakfast",
    image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=400&h=260&fit=crop&auto=format",
    ingredients: ["Artisan Sourdough 1 slice", "Hass Avocado 1/2", "Poached Organic Egg", "Chili Flakes"],
  },
  {
    id: "r3",
    name: "Mediterranean Macro Bowl",
    time: "20 min",
    cals: 480,
    tag: "Lunch",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=260&fit=crop&auto=format",
    ingredients: ["Spiced Chickpeas 120g", "Roasted Sweet Potato", "Kale", "Tahini Lemon Dressing"],
  },
  {
    id: "r4",
    name: "Pan-Seared Teriyaki Salmon",
    time: "25 min",
    cals: 560,
    tag: "Dinner",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=260&fit=crop&auto=format",
    ingredients: ["Atlantic Salmon 180g", "Low-Sodium Teriyaki Glaze", "Jasmine Rice 80g", "Sesame Bok Choy"],
  },
];

export const dietService = {
  async getTodayMeals(): Promise<Meal[]> {
    const cached = getStoredData<Meal[]>(StorageKeys.LOGGED_MEALS, initialMeals);
    return simulateApiCall(cached, 50);
  },

  async toggleMealLogged(mealType: string): Promise<Meal[]> {
    const meals = getStoredData<Meal[]>(StorageKeys.LOGGED_MEALS, initialMeals);
    const updated = meals.map((m) =>
      m.type === mealType ? { ...m, logged: !m.logged } : m
    );
    setStoredData(StorageKeys.LOGGED_MEALS, updated);
    return simulateApiCall(updated, 50);
  },

  async getNutritionSummary(): Promise<{ totalTarget: number; consumed: number; remaining: number; macros: MacroTarget[] }> {
    const meals = getStoredData<Meal[]>(StorageKeys.LOGGED_MEALS, initialMeals);
    const loggedMeals = meals.filter((m) => m.logged);
    const consumed = loggedMeals.reduce((acc, m) => acc + m.calories, 0);
    const totalTarget = 2380;
    const proteinConsumed = loggedMeals.reduce((acc, m) => acc + m.protein, 0);
    const carbsConsumed = loggedMeals.reduce((acc, m) => acc + m.carbs, 0);
    const fatConsumed = loggedMeals.reduce((acc, m) => acc + m.fat, 0);

    const macros: MacroTarget[] = [
      { label: "Protein", value: proteinConsumed || 74, goal: 160, color: "#FF3B30", unit: "g" },
      { label: "Carbs", value: carbsConsumed || 92, goal: 250, color: "#FF9F0A", unit: "g" },
      { label: "Fat", value: fatConsumed || 24, goal: 65, color: "#0A84FF", unit: "g" },
    ];

    return simulateApiCall({
      totalTarget,
      consumed: consumed || 860,
      remaining: totalTarget - (consumed || 860),
      macros,
    }, 50);
  },

  async getRecipes(): Promise<Recipe[]> {
    return simulateApiCall(initialRecipes, 50);
  },
};

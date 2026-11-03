import React, { useState, useEffect } from "react";
import { NavigationProps } from "../../types/navigation";
import { Recipe } from "../../types/diet";
import { useFitness } from "../../context/FitnessContext";
import { dietService } from "../../services/dietService";
import { DietTabSelector, DietTab } from "./components/DietTabSelector";
import { CalorieMacroSummary } from "./components/CalorieMacroSummary";
import { MealTimelineCard } from "./components/MealTimelineCard";
import { WeeklyMealPlanner } from "./components/WeeklyMealPlanner";
import { HealthyRecipeCatalog } from "./components/HealthyRecipeCatalog";
import { LogMealModal } from "./components/LogMealModal";
import { PlusIcon } from "../../components/icons/Icons";

export function DietPage({ onNavigate: _ }: NavigationProps) {
  const { meals, nutrition, toggleMealLogged } = useFitness();
  const [activeTab, setActiveTab] = useState<DietTab>("today");
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLogModalOpen, setIsLogModalOpen] = useState(false);

  useEffect(() => {
    async function loadRecipes() {
      const data = await dietService.getRecipes();
      setRecipes(data);
    }
    loadRecipes();
  }, []);

  const totalCals = nutrition?.totalTarget || 2380;
  const consumed = nutrition?.consumed || 860;
  const remaining = nutrition?.remaining || totalCals - consumed;
  const macros = nutrition?.macros || [
    { label: "Protein", value: 74, goal: 160, color: "#FF3B30", unit: "g" },
    { label: "Carbs", value: 92, goal: 250, color: "#FF9F0A", unit: "g" },
    { label: "Fat", value: 24, goal: 65, color: "#0A84FF", unit: "g" },
  ];

  return (
    <div className="pb-8 animate-fade-in" style={{ background: "#080808", minHeight: "100%" }}>
      {/* Header */}
      <div className="px-5 pt-4 mb-3">
        <h1 className="text-white font-bold text-2xl font-display mb-1">Nutrition</h1>
        <p className="text-gray-500 text-xs font-medium">Biometric calorie & macro distribution</p>
      </div>

      {/* Tabs */}
      <div className="px-5">
        <DietTabSelector activeTab={activeTab} onTabChange={setActiveTab} />
      </div>

      {/* Today's View */}
      {activeTab === "today" && (
        <div className="px-5">
          <CalorieMacroSummary
            consumed={consumed}
            remaining={remaining}
            totalTarget={totalCals}
            macros={macros}
          />

          <div className="flex items-center justify-between mb-3 mt-5">
            <h3 className="text-white font-semibold text-sm font-display">Logged Meals</h3>
            <button
              onClick={() => setIsLogModalOpen(true)}
              className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all active:scale-95 cursor-pointer"
              style={{ background: "rgba(255, 59, 48, 0.15)", color: "#FF3B30" }}
            >
              <PlusIcon size={12} /> Log Meal
            </button>
          </div>

          <div className="flex flex-col gap-3">
            {meals.map((meal) => (
              <MealTimelineCard
                key={meal.type}
                meal={meal}
                onToggleLogged={toggleMealLogged}
              />
            ))}
          </div>
        </div>
      )}

      {/* Meal Plan View */}
      {activeTab === "plan" && <WeeklyMealPlanner meals={meals} />}

      {/* Recipes View */}
      {activeTab === "recipes" && <HealthyRecipeCatalog recipes={recipes} />}

      {/* Log Meal Custom Modal */}
      <LogMealModal
        isOpen={isLogModalOpen}
        onClose={() => setIsLogModalOpen(false)}
        onLog={(_name, _calories) => {
          // Trigger meal logged
        }}
      />
    </div>
  );
}

export default DietPage;

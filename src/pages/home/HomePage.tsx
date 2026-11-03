import React from "react";
import { NavigationProps } from "../../types/navigation";
import { useFitness } from "../../context/FitnessContext";
import { HomeHeader } from "./components/HomeHeader";
import { ActivityOverviewCard } from "./components/ActivityOverviewCard";
import { QuickMetricCards } from "./components/QuickMetricCards";
import { HydrationTracker } from "./components/HydrationTracker";
import { FeaturedWorkoutHero } from "./components/FeaturedWorkoutHero";
import { AICoachWidget } from "./components/AICoachWidget";
import { WeeklyCalorieBarChart } from "./components/WeeklyCalorieBarChart";
import { Workout } from "../../types/workout";

export function HomePage({ onNavigate }: NavigationProps) {
  const {
    user,
    activitySummary,
    waterGlasses,
    setWaterGlasses,
    incrementWater,
    setActiveWorkout,
  } = useFitness();

  const handleStartWorkout = (workout: Workout) => {
    setActiveWorkout(workout);
    onNavigate("workouts");
  };

  return (
    <div className="px-5 pt-4 pb-6 animate-fade-in" style={{ background: "#080808", minHeight: "100%" }}>
      {/* Top Header */}
      <HomeHeader user={user} onProfileClick={() => onNavigate("profile")} />

      {/* Activity Ring Hero */}
      <ActivityOverviewCard
        activity={activitySummary}
        onClick={() => onNavigate("activity")}
      />

      {/* Heart Rate & Sleep Grid */}
      <QuickMetricCards
        activity={activitySummary}
        onActivityClick={() => onNavigate("activity")}
      />

      {/* Dynamic Water Tracker */}
      <HydrationTracker
        waterGlasses={waterGlasses}
        onSetGlasses={setWaterGlasses}
        onIncrement={incrementWater}
      />

      {/* Today's Workout */}
      <FeaturedWorkoutHero
        onSeeAll={() => onNavigate("workouts")}
        onStart={handleStartWorkout}
      />

      {/* AI Coach Banner */}
      <AICoachWidget onChatClick={() => onNavigate("ai-coach")} />

      {/* Weekly Calorie Burn Chart */}
      {activitySummary?.weeklyCalories && (
        <WeeklyCalorieBarChart
          data={activitySummary.weeklyCalories}
          onViewReport={() => onNavigate("progress")}
        />
      )}

      {/* Motivational Daily Quote */}
      <div
        className="rounded-2xl p-4 mt-2"
        style={{ background: "rgba(255,59,48,0.08)", border: "1px solid rgba(255,59,48,0.15)" }}
      >
        <p className="text-gray-300 text-xs italic leading-relaxed" style={{ fontFamily: "Inter, sans-serif" }}>
          "The body achieves what the mind believes. Consistency beats intensity every single time."
        </p>
        <p className="text-[#FF3B30] text-[11px] font-bold mt-2 uppercase tracking-wider">
          — Daily Apex Directive
        </p>
      </div>
    </div>
  );
}

export default HomePage;

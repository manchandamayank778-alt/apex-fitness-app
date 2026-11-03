import React, { useState, useEffect } from "react";
import { NavigationProps } from "../../types/navigation";
import { Workout, WorkoutCategory } from "../../types/workout";
import { workoutService, workoutCategories } from "../../services/workoutService";
import { useFitness } from "../../context/FitnessContext";
import { SearchBar } from "../../components/ui/SearchBar";
import { WorkoutCategoryTabs } from "./components/WorkoutCategoryTabs";
import { FeaturedWorkoutBanner } from "./components/FeaturedWorkoutBanner";
import { WorkoutListItem } from "./components/WorkoutListItem";
import { WorkoutDetailModal } from "./components/WorkoutDetailModal";
import { ActiveWorkoutSession } from "./components/ActiveWorkoutSession";

export function WorkoutsPage({ onNavigate: _ }: NavigationProps) {
  const { activeWorkout, setActiveWorkout } = useFitness();
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [activeCategory, setActiveCategory] = useState<WorkoutCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedWorkout, setSelectedWorkout] = useState<Workout | null>(null);
  const [isLiveSessionActive, setIsLiveSessionActive] = useState<boolean>(false);

  useEffect(() => {
    async function fetchWorkouts() {
      const data = await workoutService.getWorkouts(activeCategory, searchQuery);
      setWorkouts(data);
    }
    fetchWorkouts();
  }, [activeCategory, searchQuery]);

  // Handle passed-in active workout from home page
  useEffect(() => {
    if (activeWorkout) {
      setSelectedWorkout(activeWorkout);
    }
  }, [activeWorkout]);

  if (isLiveSessionActive && selectedWorkout) {
    return (
      <ActiveWorkoutSession
        workout={selectedWorkout}
        onFinish={() => {
          setIsLiveSessionActive(false);
          setSelectedWorkout(null);
          setActiveWorkout(null);
        }}
      />
    );
  }

  if (selectedWorkout) {
    return (
      <WorkoutDetailModal
        workout={selectedWorkout}
        onBack={() => {
          setSelectedWorkout(null);
          setActiveWorkout(null);
        }}
        onStartSession={() => setIsLiveSessionActive(true)}
      />
    );
  }

  const featured = workouts.find((w) => w.featured) || workouts[0];

  return (
    <div className="pb-8 animate-fade-in" style={{ background: "#080808", minHeight: "100%" }}>
      {/* Header & Search */}
      <div className="px-5 pt-4 mb-4">
        <h1 className="text-white font-bold text-2xl font-display mb-1">Workouts</h1>
        <p className="text-gray-500 text-xs font-medium">Find your progressive training plan</p>
        <div className="mt-3">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search exercises, HIIT, Strength..."
          />
        </div>
      </div>

      {/* Category Pills */}
      <WorkoutCategoryTabs
        categories={workoutCategories}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      {/* Featured Workout Card */}
      {activeCategory === "All" && !searchQuery && featured && (
        <FeaturedWorkoutBanner
          workout={featured}
          onClick={() => setSelectedWorkout(featured)}
        />
      )}

      {/* Workouts Grid List */}
      <div className="px-5 flex flex-col gap-3">
        <div className="flex items-center justify-between mb-0.5">
          <h3 className="text-white font-semibold text-sm font-display">
            {activeCategory === "All" ? "All Programs" : `${activeCategory} Workouts`}
          </h3>
          <span className="text-gray-600 text-xs font-semibold">{workouts.length} available</span>
        </div>

        {workouts.length === 0 ? (
          <div className="rounded-2xl p-8 text-center bg-[#111111] text-gray-500 text-sm">
            No routines found matching "{searchQuery}"
          </div>
        ) : (
          workouts.map((w) => (
            <WorkoutListItem
              key={w.id}
              workout={w}
              onClick={() => setSelectedWorkout(w)}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default WorkoutsPage;

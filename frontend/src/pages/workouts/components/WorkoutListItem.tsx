import React from "react";
import { Workout } from "../../../types/workout";

interface WorkoutListItemProps {
  workout: Workout;
  onClick: () => void;
}

export function WorkoutListItem({ workout, onClick }: WorkoutListItemProps) {
  const diffColors: Record<string, string> = {
    Beginner: "#30D158",
    Intermediate: "#FF9F0A",
    Advanced: "#FF3B30",
  };
  const diffColor = diffColors[workout.difficulty] || "#FF3B30";

  return (
    <div
      className="rounded-2xl overflow-hidden flex gap-0 cursor-pointer active:scale-[0.99] transition-transform hover:border-white/20"
      style={{ background: "#111111", border: "1px solid rgba(255, 255, 255, 0.06)" }}
      onClick={onClick}
    >
      <div className="w-24 h-24 flex-shrink-0 overflow-hidden relative">
        <img
          src={workout.image}
          alt={workout.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 p-3 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-gray-500 text-[10px] uppercase tracking-wider font-semibold">
              {workout.category}
            </span>
            <span
              className="text-[10px] px-2 py-0.5 rounded-full font-bold"
              style={{ background: `${diffColor}20`, color: diffColor }}
            >
              {workout.difficulty}
            </span>
          </div>
          <h4 className="text-white font-semibold text-sm mt-1 font-display leading-snug">
            {workout.name}
          </h4>
        </div>

        <div className="flex items-center gap-3 text-gray-500 text-xs font-medium">
          <span>⏱ {workout.duration}</span>
          <span>🔥 {workout.calories} kcal</span>
          <span>🏋️ {workout.equipment}</span>
        </div>
      </div>
    </div>
  );
}

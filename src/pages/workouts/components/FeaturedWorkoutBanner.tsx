import React from "react";
import { Workout } from "../../../types/workout";
import { PlayIcon } from "../../../components/icons/Icons";

interface FeaturedWorkoutBannerProps {
  workout: Workout;
  onClick: () => void;
}

export function FeaturedWorkoutBanner({ workout, onClick }: FeaturedWorkoutBannerProps) {
  return (
    <div className="px-5 mb-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-white font-semibold text-sm font-display">Featured Routine</h3>
        <span
          className="text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider"
          style={{ background: "rgba(255, 59, 48, 0.15)", color: "#FF3B30" }}
        >
          AI Top Pick
        </span>
      </div>

      <div
        className="rounded-3xl overflow-hidden relative cursor-pointer active:scale-[0.98] transition-transform group"
        style={{ height: "185px", border: "1px solid rgba(255, 255, 255, 0.08)" }}
        onClick={onClick}
      >
        <img
          src={workout.image}
          alt={workout.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.1) 100%)",
          }}
        />

        <div className="absolute inset-0 p-5 flex flex-col justify-between">
          <div className="flex gap-2">
            <span
              className="px-2.5 py-1 rounded-xl text-white text-[11px] font-bold"
              style={{ background: "rgba(255, 59, 48, 0.9)" }}
            >
              {workout.category}
            </span>
          </div>

          <div>
            <h3 className="text-white font-bold text-xl font-display">{workout.name}</h3>
            <div className="flex items-center gap-3 mt-1.5 font-medium">
              <span className="text-gray-300 text-xs">⏱ {workout.duration}</span>
              <span className="text-gray-300 text-xs">🔥 {workout.calories} kcal</span>
              <span className="text-gray-300 text-xs">💪 {workout.difficulty}</span>
            </div>
          </div>
        </div>

        <button
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center glow-red cursor-pointer transition-transform hover:scale-110 active:scale-95"
          style={{ background: "linear-gradient(135deg, #FF3B30, #FF5C35)" }}
          aria-label="Start featured workout"
        >
          <PlayIcon size={18} color="white" />
        </button>
      </div>
    </div>
  );
}

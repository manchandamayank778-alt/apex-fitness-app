import React from "react";
import { Workout } from "../../../types/workout";
import { ArrowLeftIcon } from "../../../components/icons/Icons";
import { Button } from "../../../components/ui/Button";

interface WorkoutDetailModalProps {
  workout: Workout;
  onBack: () => void;
  onStartSession: (workout: Workout) => void;
}

export function WorkoutDetailModal({
  workout,
  onBack,
  onStartSession,
}: WorkoutDetailModalProps) {
  return (
    <div className="animate-fade-in pb-10" style={{ background: "#080808", minHeight: "100%" }}>
      {/* Hero Header */}
      <div className="relative" style={{ height: "230px" }}>
        <img
          src={workout.image}
          alt={workout.name}
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(8,8,8,0.3) 50%, rgba(8,8,8,1) 100%)",
          }}
        />

        <button
          onClick={onBack}
          className="absolute top-4 left-4 w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-transform active:scale-90"
          style={{
            background: "rgba(0,0,0,0.6)",
            backdropFilter: "blur(12px)",
            border: "1px solid rgba(255,255,255,0.15)",
          }}
          aria-label="Go back"
        >
          <ArrowLeftIcon size={18} color="white" />
        </button>
      </div>

      <div className="px-5 -mt-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <span
              className="text-xs px-2.5 py-1 rounded-full font-bold uppercase tracking-wider"
              style={{ background: "rgba(255,59,48,0.2)", color: "#FF3B30" }}
            >
              {workout.category}
            </span>
            <h2 className="text-white font-bold text-2xl font-display mt-2 leading-tight">
              {workout.name}
            </h2>
            {workout.description && (
              <p className="text-gray-400 text-xs mt-2 leading-relaxed font-normal">
                {workout.description}
              </p>
            )}
          </div>
        </div>

        {/* 4 Metric Stats Grid */}
        <div className="grid grid-cols-4 gap-2 mb-6">
          {[
            { icon: "⏱", label: "Duration", value: workout.duration },
            { icon: "🔥", label: "Calories", value: `${workout.calories}` },
            { icon: "💪", label: "Level", value: workout.difficulty },
            { icon: "🏋️", label: "Gear", value: workout.equipment },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-2xl p-2.5 text-center"
              style={{ background: "#111111", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div className="text-base mb-0.5">{s.icon}</div>
              <div className="text-white font-bold text-[11px] truncate">{s.value}</div>
              <div className="text-gray-500 text-[9px] uppercase tracking-wider font-medium">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* Exercises List */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-white font-semibold text-base font-display">
              Routine Circuit ({workout.exercises.length})
            </h3>
            <span className="text-gray-500 text-xs font-medium">Auto-timed rest</span>
          </div>

          <div className="flex flex-col gap-2">
            {workout.exercises.map((ex, i) => {
              const isWarmOrCool = i === 0 || i === workout.exercises.length - 1;
              return (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3.5 rounded-2xl"
                  style={{ background: "#111111", border: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-xs font-bold"
                    style={{
                      background: isWarmOrCool ? "rgba(48,209,88,0.15)" : "rgba(255,59,48,0.15)",
                      color: isWarmOrCool ? "#30D158" : "#FF3B30",
                    }}
                  >
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-white text-xs font-semibold truncate">{ex.name}</div>
                    <div className="text-gray-500 text-[11px] mt-0.5 font-medium">
                      {ex.sets} sets × {ex.reps}
                    </div>
                  </div>
                  <div className="text-gray-500 text-xs font-medium">
                    {ex.rest !== "—" ? `Rest ${ex.rest}` : "Continuous"}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Start Workout Button */}
        <Button
          variant="primary"
          size="lg"
          glow
          fullWidth
          onClick={() => onStartSession(workout)}
        >
          Start Active Session
        </Button>
      </div>
    </div>
  );
}

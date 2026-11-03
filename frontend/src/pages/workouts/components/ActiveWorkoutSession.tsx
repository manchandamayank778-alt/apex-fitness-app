import React, { useState, useEffect } from "react";
import { Workout } from "../../../types/workout";
import { Button } from "../../../components/ui/Button";
import { CheckIcon } from "../../../components/icons/Icons";

interface ActiveWorkoutSessionProps {
  workout: Workout;
  onFinish: () => void;
}

export function ActiveWorkoutSession({ workout, onFinish }: ActiveWorkoutSessionProps) {
  const [currentExIndex, setCurrentExIndex] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(true);

  useEffect(() => {
    let timer: any = null;
    if (isActive) {
      timer = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isActive]);

  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const currentExercise = workout.exercises[currentExIndex] || workout.exercises[0];
  const burnedEst = Math.round((seconds / 60) * 11.5);

  const handleNext = () => {
    if (currentExIndex < workout.exercises.length - 1) {
      setCurrentExIndex((prev) => prev + 1);
    } else {
      onFinish();
    }
  };

  return (
    <div className="px-5 pt-4 pb-8 flex flex-col justify-between h-full min-h-[720px] animate-fade-in" style={{ background: "#080808" }}>
      {/* Top Session Bar */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <span className="text-[#FF3B30] text-xs font-bold uppercase tracking-wider">
              Live Session
            </span>
            <h2 className="text-white font-bold text-xl font-display">{workout.name}</h2>
          </div>
          <button
            onClick={onFinish}
            className="px-3 py-1.5 rounded-xl bg-white/10 text-gray-400 hover:text-white text-xs font-semibold cursor-pointer"
          >
            End Early
          </button>
        </div>

        {/* Big Stopwatch Display */}
        <div
          className="rounded-3xl p-6 text-center mb-6 relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #1c0807 0%, #120505 100%)",
            border: "1px solid rgba(255, 59, 48, 0.3)",
            boxShadow: "0 0 30px rgba(255, 59, 48, 0.2)",
          }}
        >
          <div className="text-gray-400 text-xs font-semibold uppercase tracking-widest mb-1">
            Elapsed Time
          </div>
          <div className="text-white font-black text-5xl font-display tracking-tight my-2">
            {formatTime(seconds)}
          </div>
          <div className="flex items-center justify-center gap-6 mt-4 pt-3 border-t border-white/10">
            <div>
              <div className="text-gray-500 text-[10px] uppercase font-semibold">Calories</div>
              <div className="text-white font-bold text-base font-display">🔥 {burnedEst} kcal</div>
            </div>
            <div>
              <div className="text-gray-500 text-[10px] uppercase font-semibold">Heart Rate</div>
              <div className="text-[#FF3B30] font-bold text-base font-display">❤️ 138 bpm</div>
            </div>
          </div>
        </div>

        {/* Current Active Exercise Card */}
        <div
          className="rounded-3xl p-5 mb-4"
          style={{ background: "#111111", border: "1px solid rgba(255, 255, 255, 0.08)" }}
        >
          <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
            <span>
              Exercise {currentExIndex + 1} of {workout.exercises.length}
            </span>
            <span className="text-[#FF3B30] font-semibold">{currentExercise.rest !== "—" ? `Rest: ${currentExercise.rest}` : "Continuous"}</span>
          </div>

          <h3 className="text-white font-bold text-2xl font-display mb-2">
            {currentExercise.name}
          </h3>

          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-xl bg-white/10 text-white font-semibold text-xs">
              {currentExercise.sets} Sets
            </span>
            <span className="px-3 py-1 rounded-xl bg-[#FF3B30]/20 text-[#FF3B30] font-semibold text-xs">
              {currentExercise.reps}
            </span>
          </div>
        </div>
      </div>

      {/* Action Controls */}
      <div className="flex gap-3">
        <Button
          variant="secondary"
          size="lg"
          className="w-1/3"
          onClick={() => setIsActive(!isActive)}
        >
          {isActive ? "Pause" : "Resume"}
        </Button>
        <Button
          variant="primary"
          size="lg"
          glow
          className="w-2/3"
          onClick={handleNext}
        >
          <span className="flex items-center gap-2">
            <CheckIcon size={16} />
            {currentExIndex === workout.exercises.length - 1 ? "Complete Workout" : "Next Exercise"}
          </span>
        </Button>
      </div>
    </div>
  );
}

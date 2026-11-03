import React from "react";
import { Badge } from "../../../components/ui/Badge";
import { PlayIcon } from "../../../components/icons/Icons";
import { Workout } from "../../../types/workout";

interface FeaturedWorkoutHeroProps {
  workout?: Workout | null;
  onSeeAll: () => void;
  onStart: (workout: Workout) => void;
}

export function FeaturedWorkoutHero({ workout, onSeeAll, onStart }: FeaturedWorkoutHeroProps) {
  const defaultWorkout: Workout = {
    id: 1,
    name: "Full Body Blast",
    category: "HIIT",
    duration: "35 min",
    calories: 420,
    difficulty: "Intermediate",
    equipment: "Dumbbells",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=350&fit=crop&auto=format",
    exercises: [],
  };

  const item = workout || defaultWorkout;

  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-white font-semibold text-base font-display">Today's Workout</h3>
        <button
          onClick={onSeeAll}
          className="text-[#FF3B30] text-xs font-semibold cursor-pointer hover:underline"
        >
          See all
        </button>
      </div>

      <div
        className="rounded-2xl overflow-hidden relative cursor-pointer group active:scale-[0.99] transition-all"
        style={{ height: "148px", border: "1px solid rgba(255, 255, 255, 0.08)" }}
        onClick={() => onStart(item)}
      >
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 60%, rgba(0,0,0,0.2) 100%)",
          }}
        />

        {/* Workout Details */}
        <div className="absolute inset-0 p-4 flex flex-col justify-between">
          <div className="flex gap-2">
            <Badge variant="primary" size="sm">
              {item.category}
            </Badge>
            <Badge variant="neutral" size="sm">
              ⏱ {item.duration}
            </Badge>
          </div>
          <div>
            <h4 className="text-white font-bold text-lg font-display leading-tight">{item.name}</h4>
            <p className="text-gray-300 text-xs mt-0.5 font-medium">
              🔥 {item.calories} kcal • {item.difficulty}
            </p>
          </div>
        </div>

        {/* Play Action Trigger */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onStart(item);
          }}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full flex items-center justify-center glow-red cursor-pointer transition-transform hover:scale-110 active:scale-95"
          style={{ background: "linear-gradient(135deg, #FF3B30, #FF5C35)" }}
          aria-label="Start workout"
        >
          <PlayIcon size={16} color="white" />
        </button>
      </div>
    </div>
  );
}

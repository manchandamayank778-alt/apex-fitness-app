import React, { useState } from "react";
import { Meal } from "../../../types/diet";
import { ChevronDownIcon, CheckIcon } from "../../../components/icons/Icons";

interface MealTimelineCardProps {
  meal: Meal;
  onToggleLogged: (mealType: string) => void;
}

export function MealTimelineCard({ meal, onToggleLogged }: MealTimelineCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="rounded-2xl overflow-hidden cursor-pointer transition-all duration-200"
      style={{
        background: "#111111",
        border: `1px solid ${
          meal.logged ? "rgba(48, 209, 88, 0.25)" : "rgba(255, 255, 255, 0.06)"
        }`,
      }}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="flex items-center gap-3 p-3">
        <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 relative">
          <img
            src={meal.image}
            alt={meal.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-gray-500 text-[11px] font-medium">
              {meal.emoji} {meal.type} · {meal.time}
            </span>
            {meal.logged && (
              <span
                className="text-[9px] px-1.5 py-0.5 rounded-md font-bold tracking-wide flex items-center gap-0.5"
                style={{ background: "rgba(48, 209, 88, 0.15)", color: "#30D158" }}
              >
                <CheckIcon size={10} /> Logged
              </span>
            )}
          </div>
          <div className="text-white font-semibold text-xs truncate font-display">{meal.name}</div>
          <div className="text-gray-500 text-[11px] mt-0.5 font-medium">
            {meal.calories} kcal · P:{meal.protein}g · C:{meal.carbs}g · F:{meal.fat}g
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleLogged(meal.type);
            }}
            className={`w-7 h-7 rounded-xl flex items-center justify-center cursor-pointer transition-transform active:scale-90 ${
              meal.logged
                ? "bg-[#30D158] text-black"
                : "bg-white/10 text-gray-400 hover:text-white"
            }`}
            title={meal.logged ? "Mark unlogged" : "Mark logged"}
          >
            <CheckIcon size={14} />
          </button>
          <div
            className="text-gray-500 transition-transform duration-200"
            style={{ transform: expanded ? "rotate(180deg)" : "rotate(0)" }}
          >
            <ChevronDownIcon size={16} />
          </div>
        </div>
      </div>

      {expanded && (
        <div
          className="px-4 pb-3.5 pt-2 border-t animate-slide-up"
          style={{ borderColor: "rgba(255, 255, 255, 0.05)" }}
        >
          <div className="text-gray-400 text-[11px] font-semibold uppercase tracking-wider mb-2">
            Ingredients & Macros
          </div>
          <div className="flex flex-col gap-1.5">
            {meal.items.map((item, i) => (
              <div key={i} className="flex items-center gap-2 text-xs text-gray-300">
                <div className="w-1.5 h-1.5 rounded-full bg-[#FF3B30]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

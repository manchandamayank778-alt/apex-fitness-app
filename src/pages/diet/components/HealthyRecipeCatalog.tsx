import React from "react";
import { Recipe } from "../../../types/diet";

interface HealthyRecipeCatalogProps {
  recipes: Recipe[];
}

export function HealthyRecipeCatalog({ recipes }: HealthyRecipeCatalogProps) {
  return (
    <div className="px-5">
      <div className="grid grid-cols-2 gap-3">
        {recipes.map((r) => (
          <div
            key={r.name}
            className="rounded-2xl overflow-hidden cursor-pointer active:scale-95 transition-transform group"
            style={{ background: "#111111", border: "1px solid rgba(255, 255, 255, 0.06)" }}
          >
            <div className="h-28 overflow-hidden relative">
              <img
                src={r.image}
                alt={r.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <span
                className="absolute top-2 left-2 px-2 py-0.5 rounded-lg text-[9px] font-bold text-white uppercase tracking-wider"
                style={{ background: "rgba(255, 59, 48, 0.85)" }}
              >
                {r.tag}
              </span>
            </div>
            <div className="p-3">
              <div className="text-white font-semibold text-xs leading-snug font-display truncate">
                {r.name}
              </div>
              <div className="flex items-center gap-2 mt-1.5 font-medium">
                <span className="text-gray-500 text-[10px]">⏱ {r.time}</span>
                <span className="text-gray-500 text-[10px]">🔥 {r.cals} kcal</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

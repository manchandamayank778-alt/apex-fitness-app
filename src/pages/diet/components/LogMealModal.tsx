import React, { useState } from "react";
import { Modal } from "../../../components/ui/Modal";
import { Button } from "../../../components/ui/Button";

interface LogMealModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLog: (mealName: string, calories: number) => void;
}

export function LogMealModal({ isOpen, onClose, onLog }: LogMealModalProps) {
  const [mealName, setMealName] = useState("");
  const [calories, setCalories] = useState("");
  const [mealType, setMealType] = useState("Snack");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mealName.trim() || !calories) return;
    onLog(mealName, parseInt(calories, 10));
    setMealName("");
    setCalories("");
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Log Custom Meal">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="text-gray-400 text-xs font-semibold block mb-1.5">Meal Type</label>
          <div className="grid grid-cols-4 gap-2">
            {["Breakfast", "Lunch", "Snack", "Dinner"].map((type) => (
              <button
                type="button"
                key={type}
                onClick={() => setMealType(type)}
                className={`py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                  mealType === type
                    ? "bg-[#FF3B30] text-white"
                    : "bg-[#1a1a1a] text-gray-400 hover:text-white"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-gray-400 text-xs font-semibold block mb-1.5">Food / Dish Name</label>
          <input
            type="text"
            required
            value={mealName}
            onChange={(e) => setMealName(e.target.value)}
            placeholder="e.g. Avocado Toast with Poached Eggs"
            className="w-full px-4 py-3 rounded-2xl bg-[#1a1a1a] border border-white/10 text-white text-sm outline-none focus:border-[#FF3B30]"
          />
        </div>

        <div>
          <label className="text-gray-400 text-xs font-semibold block mb-1.5">Estimated Calories (kcal)</label>
          <input
            type="number"
            required
            min="10"
            max="3000"
            value={calories}
            onChange={(e) => setCalories(e.target.value)}
            placeholder="e.g. 450"
            className="w-full px-4 py-3 rounded-2xl bg-[#1a1a1a] border border-white/10 text-white text-sm outline-none focus:border-[#FF3B30]"
          />
        </div>

        <Button type="submit" variant="primary" size="lg" glow fullWidth className="mt-2">
          Save to Daily Log
        </Button>
      </form>
    </Modal>
  );
}

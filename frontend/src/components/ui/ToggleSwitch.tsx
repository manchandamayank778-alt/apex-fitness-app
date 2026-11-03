import React from "react";

interface ToggleSwitchProps {
  active: boolean;
  onToggle: () => void;
  disabled?: boolean;
}

export function ToggleSwitch({ active, onToggle, disabled = false }: ToggleSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={active}
      disabled={disabled}
      onClick={onToggle}
      className={`relative w-12 h-6 rounded-full transition-all duration-300 flex-shrink-0 cursor-pointer disabled:opacity-50 ${
        active ? "bg-gradient-to-r from-[#FF3B30] to-[#FF6B35]" : "bg-white/15"
      }`}
      style={{
        boxShadow: active ? "0 0 10px rgba(255, 59, 48, 0.35)" : "none",
      }}
    >
      <div
        className="absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-300 ease-out"
        style={{
          left: active ? "calc(100% - 1.25rem)" : "0.25rem",
          boxShadow: "0 1px 4px rgba(0,0,0,0.5)",
        }}
      />
    </button>
  );
}

import React from "react";
import { ArrowLeftIcon } from "../../../components/icons/Icons";

interface CoachChatHeaderProps {
  onBack: () => void;
}

export function CoachChatHeader({ onBack }: CoachChatHeaderProps) {
  return (
    <div
      className="flex items-center gap-3 px-5 py-3.5 flex-shrink-0 select-none"
      style={{ borderBottom: "1px solid rgba(255, 255, 255, 0.08)" }}
    >
      <button
        onClick={onBack}
        className="w-9 h-9 rounded-full flex items-center justify-center bg-[#1a1a1a] text-white cursor-pointer active:scale-95 transition-transform"
        aria-label="Back to home"
      >
        <ArrowLeftIcon size={16} color="white" />
      </button>

      <div
        className="w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md"
        style={{ background: "linear-gradient(135deg, #FF3B30, #FF6B35)" }}
      >
        <span className="text-xl">🤖</span>
      </div>

      <div className="flex-1 min-w-0">
        <div className="text-white font-bold text-sm font-display truncate">Apex AI Coach</div>
        <div className="flex items-center gap-1.5 mt-0.5">
          <div className="w-1.5 h-1.5 rounded-full bg-[#30D158] animate-pulse" />
          <span className="text-[#30D158] text-[11px] font-semibold">Online & Biometrics Synced</span>
        </div>
      </div>
    </div>
  );
}

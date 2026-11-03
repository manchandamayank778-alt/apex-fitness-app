import React from "react";
import { GoogleIcon, AppleIcon } from "../../../components/icons/Icons";

interface SocialAuthButtonsProps {
  onSuccess: () => void;
}

export function SocialAuthButtons({ onSuccess }: SocialAuthButtonsProps) {
  return (
    <div className="flex gap-3 mt-1">
      <button
        onClick={onSuccess}
        className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl transition-all active:scale-95 cursor-pointer hover:bg-white/10"
        style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
      >
        <GoogleIcon size={16} />
        <span className="text-white text-[13px] font-medium" style={{ fontFamily: "Inter, sans-serif" }}>
          Google
        </span>
      </button>

      <button
        onClick={onSuccess}
        className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl transition-all active:scale-95 cursor-pointer hover:bg-white/10"
        style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
      >
        <AppleIcon size={16} />
        <span className="text-white text-[13px] font-medium" style={{ fontFamily: "Inter, sans-serif" }}>
          Apple
        </span>
      </button>
    </div>
  );
}

import React from "react";
import { BellIcon } from "../../../components/icons/Icons";
import { UserProfile } from "../../../types/user";

interface HomeHeaderProps {
  user: UserProfile | null;
  onProfileClick: () => void;
}

export function HomeHeader({ user, onProfileClick }: HomeHeaderProps) {
  return (
    <header className="flex items-center justify-between mb-5">
      <div>
        <p className="text-gray-500 text-xs font-medium" style={{ fontFamily: "Inter, sans-serif" }}>
          Good morning,
        </p>
        <h1 className="text-white font-bold text-2xl font-display">
          {user?.name || "Mayank"} 👋
        </h1>
      </div>
      <div className="flex items-center gap-3">
        {/* Notification Bell */}
        <button
          className="w-10 h-10 rounded-full flex items-center justify-center relative cursor-pointer active:scale-95 transition-transform"
          style={{ background: "#1a1a1a", border: "1px solid rgba(255, 255, 255, 0.08)" }}
          aria-label="Notifications"
        >
          <BellIcon size={18} color="#bbb" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#FF3B30] animate-pulse" />
        </button>

        {/* User Avatar */}
        <button
          onClick={onProfileClick}
          className="w-10 h-10 rounded-full overflow-hidden cursor-pointer transition-transform hover:scale-105"
          style={{ border: "2px solid #FF3B30", boxShadow: "0 0 10px rgba(255, 59, 48, 0.35)" }}
          aria-label="View Profile"
        >
          <img
            src={
              user?.avatarUrl ||
              "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format"
            }
            alt="Profile avatar"
            className="w-full h-full object-cover"
          />
        </button>
      </div>
    </header>
  );
}

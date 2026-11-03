import React from "react";
import { UserProfile } from "../../../types/user";
import { FitnessScoreGauge } from "./FitnessScoreGauge";

interface ProfileHeaderCardProps {
  user: UserProfile | null;
  onEditProfile?: () => void;
}

export function ProfileHeaderCard({ user }: ProfileHeaderCardProps) {
  const score = user?.fitnessScore || 847;
  const change = user?.fitnessScoreMonthlyChange || 24;

  return (
    <div
      className="relative px-5 pt-6 pb-6 select-none"
      style={{ background: "linear-gradient(180deg, #140505 0%, #080808 100%)" }}
    >
      {/* Header title */}
      <div className="flex items-start justify-between mb-5">
        <div>
          <h1 className="text-white font-bold text-2xl font-display">Profile</h1>
          <p className="text-gray-500 text-xs font-medium">Personal athletic telemetry</p>
        </div>
        <div
          className="px-3 py-1 rounded-xl flex items-center gap-1.5"
          style={{ background: "rgba(255, 159, 10, 0.15)", border: "1px solid rgba(255, 159, 10, 0.25)" }}
        >
          <span className="text-sm">⭐</span>
          <span className="text-[#FF9F0A] text-xs font-bold uppercase tracking-wider">
            Premium Pro
          </span>
        </div>
      </div>

      {/* Avatar & User Details */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <div
            className="w-20 h-20 rounded-3xl overflow-hidden shadow-lg"
            style={{ border: "2px solid #FF3B30", boxShadow: "0 0 16px rgba(255, 59, 48, 0.35)" }}
          >
            <img
              src={
                user?.avatarUrl ||
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&auto=format"
              }
              alt={user?.name || "Athlete"}
              className="w-full h-full object-cover"
            />
          </div>
          <div
            className="absolute -bottom-1 -right-1 w-7 h-7 rounded-xl flex items-center justify-center shadow-md cursor-pointer"
            style={{ background: "linear-gradient(135deg, #FF3B30, #FF5C35)" }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" stroke="white" strokeWidth="2" strokeLinecap="round" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        <div>
          <h2 className="text-white font-bold text-xl font-display">{user?.name || "Mayank"}</h2>
          <p className="text-gray-500 text-xs font-medium">{user?.email || "Mayank24@gmail.com"}</p>
          <div className="text-gray-400 text-xs mt-1 font-medium">
            🎯 {user?.bodyInfo.primaryGoal || "Lean Muscle & Power"}
          </div>
        </div>
      </div>

      {/* Fitness Score Card */}
      <div
        className="mt-5 rounded-2xl p-4"
        style={{ background: "rgba(255, 59, 48, 0.08)", border: "1px solid rgba(255, 59, 48, 0.18)" }}
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="text-gray-400 text-xs font-semibold">Apex Fitness Index</div>
            <div className="text-white font-bold text-3xl font-display mt-0.5">{score}</div>
            <div className="text-[#30D158] text-xs font-semibold">+{change} points this month 📈</div>
          </div>
          <FitnessScoreGauge score={score} />
        </div>
      </div>
    </div>
  );
}

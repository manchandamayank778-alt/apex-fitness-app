import React from "react";
import { NavigationProps } from "../../types/navigation";
import { useFitness } from "../../context/FitnessContext";
import { ProfileHeaderCard } from "./components/ProfileHeaderCard";
import { UserMetricsSummary } from "./components/UserMetricsSummary";
import { BodyProfileDetails } from "./components/BodyProfileDetails";
import { AppSettingsList } from "./components/AppSettingsList";
import { AccountActions } from "./components/AccountActions";

export function ProfilePage({ onNavigate }: NavigationProps) {
  const { user, updateUserSettings } = useFitness();

  return (
    <div className="pb-8 animate-fade-in" style={{ background: "#080808", minHeight: "100%" }}>
      {/* Header telemetry and score */}
      <ProfileHeaderCard user={user} />

      {/* 3 Metric Tiles */}
      <UserMetricsSummary user={user} />

      {/* Biometric info */}
      <BodyProfileDetails user={user} />

      {/* App toggles */}
      <AppSettingsList user={user} onUpdateSettings={updateUserSettings} />

      {/* Settings links and sign out */}
      <AccountActions onSignOut={() => onNavigate("welcome")} />
    </div>
  );
}

export default ProfilePage;

import React from "react";
import { UserProfile } from "../../../types/user";
import { Card } from "../../../components/ui/Card";

interface BodyProfileDetailsProps {
  user: UserProfile | null;
}

export function BodyProfileDetails({ user }: BodyProfileDetailsProps) {
  const fields = [
    { label: "Height", value: user?.bodyInfo.height || "178 cm" },
    { label: "Current Weight", value: user?.bodyInfo.weight || "77.1 kg" },
    { label: "Age", value: `${user?.bodyInfo.age || 26} years` },
    { label: "Target Weight", value: user?.bodyInfo.targetWeight || "75.0 kg" },
    { label: "Primary Goal", value: user?.bodyInfo.primaryGoal || "Build Muscle" },
    { label: "Activity Level", value: user?.bodyInfo.activityLevel || "Very Active" },
  ];

  return (
    <div className="px-5 mb-5">
      <h3 className="text-white font-semibold text-sm font-display mb-3">
        Biometric Profile & Goals
      </h3>
      <Card variant="dark" padding="md" rounded="2xl">
        <div className="grid grid-cols-2 gap-4">
          {fields.map((f) => (
            <div key={f.label}>
              <div className="text-gray-500 text-[11px] font-medium mb-0.5">{f.label}</div>
              <div className="text-white font-semibold text-xs font-display">{f.value}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

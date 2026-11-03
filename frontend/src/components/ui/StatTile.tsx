import React, { ReactNode } from "react";
import { Card } from "./Card";

interface StatTileProps {
  icon: ReactNode;
  label: string;
  value: string | number;
  unit?: string;
  subText?: string;
  color?: string;
  onClick?: () => void;
}

export function StatTile({
  icon,
  label,
  value,
  unit,
  subText,
  color = "#FF3B30",
  onClick,
}: StatTileProps) {
  return (
    <Card
      variant="dark"
      padding="md"
      rounded="2xl"
      className={onClick ? "cursor-pointer active:scale-98 transition-transform" : ""}
      onClick={onClick}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-gray-500 text-xs font-medium">{label}</span>
        <div
          className="w-7 h-7 rounded-xl flex items-center justify-center"
          style={{ background: `${color}20` }}
        >
          {icon}
        </div>
      </div>
      <div className="flex items-end gap-1">
        <span className="text-white font-bold text-2xl font-display">{value}</span>
        {unit && <span className="text-gray-500 text-xs mb-1">{unit}</span>}
      </div>
      {subText && <span className="text-gray-600 text-xs mt-0.5 block">{subText}</span>}
    </Card>
  );
}

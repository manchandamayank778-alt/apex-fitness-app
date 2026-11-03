import React from "react";
import { Card } from "../../../components/ui/Card";

export function MonthlyBreakdownCard() {
  return (
    <Card variant="dark" padding="md" rounded="2xl">
      <h3 className="text-white font-semibold text-xs font-display mb-3">
        Monthly Aggregate — Active Cycle
      </h3>
      <div className="flex justify-between">
        <div>
          <div className="text-gray-500 text-[10px] font-semibold uppercase">Total Sessions</div>
          <div className="text-white font-bold text-xl font-display mt-0.5">18</div>
        </div>
        <div>
          <div className="text-gray-500 text-[10px] font-semibold uppercase">Total Burned</div>
          <div className="text-white font-bold text-xl font-display mt-0.5">9,240</div>
        </div>
        <div>
          <div className="text-gray-500 text-[10px] font-semibold uppercase">Active Days</div>
          <div className="text-white font-bold text-xl font-display mt-0.5">22/31</div>
        </div>
      </div>
    </Card>
  );
}

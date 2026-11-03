import React from "react";
import { Card } from "../../../components/ui/Card";
import { ProgressChartData } from "../../../types/progress";

interface WeightTrendChartProps {
  chartData: ProgressChartData | null;
}

export function WeightTrendChart({ chartData }: WeightTrendChartProps) {
  const data = chartData?.data || [78.4, 78.1, 77.9, 77.8, 77.5, 77.3, 77.1];
  const labels = chartData?.labels || ["M", "T", "W", "T", "F", "S", "S"];
  const currentWeight = chartData?.currentWeight || 77.1;
  const change = chartData?.weightChange || -1.3;
  const period = chartData?.period || "week";

  const min = Math.min(...data);
  const max = Math.max(...data);
  const svgW = 320;
  const svgH = 80;

  const pts = data.map((v, i) => {
    const x = (i / (data.length - 1 || 1)) * svgW;
    const y = svgH - ((v - min) / (max - min || 1)) * (svgH - 14) - 7;
    return `${x},${y}`;
  });

  const pathD = `M ${pts.join(" L ")}`;
  const areaD = `M 0,${svgH} L ${pts.join(" L ")} L ${svgW},${svgH} Z`;

  return (
    <Card variant="dark" padding="lg" rounded="3xl" className="mb-4">
      <div className="flex items-center justify-between mb-2">
        <div>
          <div className="text-gray-500 text-xs font-medium">Body Weight Trend</div>
          <div className="flex items-end gap-1 mt-0.5">
            <span className="text-white font-bold text-3xl font-display">{currentWeight}</span>
            <span className="text-gray-500 text-xs mb-1 font-medium">kg</span>
          </div>
        </div>
        <div className="text-right">
          <div
            className="font-bold text-sm font-display flex items-center gap-0.5 justify-end"
            style={{ color: change <= 0 ? "#30D158" : "#FF3B30" }}
          >
            {change <= 0 ? `${change} kg` : `+${change} kg`}
          </div>
          <div className="text-gray-500 text-[11px]">this {period}</div>
        </div>
      </div>

      {/* SVG Smooth Curve */}
      <div className="mt-3">
        <svg
          width="100%"
          viewBox={`0 0 ${svgW} ${svgH + 10}`}
          preserveAspectRatio="none"
          style={{ height: "85px" }}
        >
          <defs>
            <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF3B30" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#FF3B30" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path d={areaD} fill="url(#areaGradient)" />
          <path
            d={pathD}
            stroke="#FF3B30"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {data.map((v, i) => {
            const x = (i / (data.length - 1 || 1)) * svgW;
            const y = svgH - ((v - min) / (max - min || 1)) * (svgH - 14) - 7;
            const isLast = i === data.length - 1;
            return isLast ? (
              <circle
                key={i}
                cx={x}
                cy={y}
                r="5.5"
                fill="#FF3B30"
                stroke="#080808"
                strokeWidth="2.5"
              />
            ) : null;
          })}
        </svg>

        {/* Labels below chart */}
        <div className="flex justify-between mt-1 px-1">
          {labels.map((l, i) => (
            <span key={i} className="text-gray-600 text-[10px] font-semibold">
              {l}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
}

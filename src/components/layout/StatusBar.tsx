import React, { useEffect, useState } from "react";
import { SignalIcon, WifiIcon, BatteryIcon } from "../icons/Icons";

interface StatusBarProps {
  time?: string;
}

export function StatusBar({ time: initialTime }: StatusBarProps) {
  const [time, setTime] = useState(
    initialTime ||
      new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false })
  );

  useEffect(() => {
    if (!initialTime) {
      const interval = setInterval(() => {
        setTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }));
      }, 30000);
      return () => clearInterval(interval);
    }
  }, [initialTime]);

  return (
    <div className="flex items-center justify-between px-6 pt-3 pb-1 z-50 relative select-none">
      <span className="text-white text-xs font-semibold tracking-tight" style={{ fontFamily: "Inter, sans-serif" }}>
        {time}
      </span>
      {/* Dynamic Island Notch */}
      <div className="absolute left-1/2 -translate-x-1/2 top-2.5 w-24 h-5 bg-black rounded-full shadow-inner border border-white/5 flex items-center justify-center">
        <div className="w-2.5 h-2.5 rounded-full bg-[#111] border border-[#222] mr-auto ml-2" />
        <div className="w-2 h-2 rounded-full bg-[#111] mr-2" />
      </div>
      <div className="flex items-center gap-1.5 text-white">
        <SignalIcon size={15} />
        <WifiIcon size={14} />
        <BatteryIcon size={22} />
      </div>
    </div>
  );
}

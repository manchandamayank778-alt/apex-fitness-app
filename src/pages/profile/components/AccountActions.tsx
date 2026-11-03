import React from "react";
import { ChevronRightIcon } from "../../../components/icons/Icons";
import { Button } from "../../../components/ui/Button";

interface AccountActionsProps {
  onSignOut: () => void;
}

export function AccountActions({ onSignOut }: AccountActionsProps) {
  const links = [
    { label: "Connected Smart Devices", icon: "⌚" },
    { label: "Privacy & Biometric Data Security", icon: "🔒" },
    { label: "Apex Concierge & Support", icon: "💬" },
    { label: "Rate Apex Performance App", icon: "⭐" },
  ];

  return (
    <div className="px-5">
      <div
        className="rounded-2xl overflow-hidden mb-5"
        style={{ background: "#111111", border: "1px solid rgba(255, 255, 255, 0.06)" }}
      >
        {links.map((item, i) => (
          <div
            key={item.label}
            className="flex items-center justify-between px-4 py-3.5 cursor-pointer hover:bg-white/5 active:bg-white/10 transition-colors"
            style={{ borderBottom: i < links.length - 1 ? "1px solid rgba(255, 255, 255, 0.05)" : "none" }}
          >
            <div className="flex items-center gap-3">
              <span className="text-base">{item.icon}</span>
              <span className="text-white text-xs font-semibold font-display">{item.label}</span>
            </div>
            <ChevronRightIcon size={14} color="#666" />
          </div>
        ))}
      </div>

      <Button
        variant="danger"
        size="lg"
        fullWidth
        onClick={onSignOut}
        className="font-bold tracking-wide uppercase text-xs"
      >
        Sign Out of Apex
      </Button>
    </div>
  );
}

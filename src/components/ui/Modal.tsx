import React, { useEffect, ReactNode } from "react";
import { CloseIcon } from "../icons/Icons";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-h-[85%] overflow-y-auto rounded-t-[32px] p-6 animate-slide-up flex flex-col"
        style={{
          background: "#111111",
          borderTop: "1px solid rgba(255, 255, 255, 0.1)",
          boxShadow: "0 -20px 50px rgba(0,0,0,0.8)",
          scrollbarWidth: "none",
        }}
      >
        {/* Handle bar */}
        <div className="w-12 h-1.5 bg-white/20 rounded-full mx-auto mb-4" />

        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          {title && <h3 className="text-white font-bold text-lg font-display">{title}</h3>}
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center bg-white/10 text-gray-400 hover:text-white transition-colors ml-auto cursor-pointer"
          >
            <CloseIcon size={14} />
          </button>
        </div>

        {/* Modal content */}
        <div className="flex-1 pb-4">{children}</div>
      </div>
    </div>
  );
}

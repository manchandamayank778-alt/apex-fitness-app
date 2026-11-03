import React from "react";
import { NavigationProps } from "../../types/navigation";
import { Button } from "../../components/ui/Button";
import { TrustMetrics } from "./components/TrustMetrics";
import { SocialAuthButtons } from "./components/SocialAuthButtons";
import { LightningIcon } from "../../components/icons/Icons";

export function WelcomePage({ onNavigate }: NavigationProps) {
  return (
    <div className="relative w-full h-full overflow-hidden flex flex-col justify-between" style={{ background: "#080808", minHeight: "100%" }}>
      {/* Dynamic Background Image with Depth Vignette */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&h=1300&fit=crop&auto=format"
          alt="Athletic motivation"
          className="w-full h-full object-cover"
          style={{ opacity: 0.38 }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(8,8,8,0.4) 0%, rgba(8,8,8,0.15) 25%, rgba(8,8,8,0.85) 60%, #080808 100%)",
          }}
        />
      </div>

      {/* Content Layer */}
      <div className="relative z-10 flex flex-col justify-between h-full px-7 pt-14 pb-8 min-h-[800px]">
        {/* Brand Header */}
        <div className="flex items-center gap-2.5 animate-fade-in">
          <div
            className="w-10 h-10 rounded-2xl flex items-center justify-center glow-red-sm shadow-lg"
            style={{ background: "linear-gradient(135deg, #FF3B30, #FF6B35)" }}
          >
            <LightningIcon size={20} color="white" />
          </div>
          <div>
            <span className="text-white font-black text-2xl tracking-wider font-display">APEX</span>
            <span className="text-[#FF3B30] text-xs font-bold block -mt-1 tracking-widest uppercase">Performance</span>
          </div>
        </div>

        {/* Hero Copy */}
        <div className="mt-auto mb-6 animate-slide-up">
          <div
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4"
            style={{ background: "rgba(255,59,48,0.15)", border: "1px solid rgba(255,59,48,0.3)" }}
          >
            <div className="w-2 h-2 rounded-full bg-[#FF3B30] animate-pulse" />
            <span className="text-[#FF3B30] text-xs font-semibold tracking-wider uppercase">
              Next-Gen Fitness Engine
            </span>
          </div>

          <h1 className="font-display font-extrabold leading-[1.08] text-white mb-3 text-4xl">
            Train Smarter.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF3B30] to-[#FF8C35]">
              Live Better.
            </span>
          </h1>

          <p className="text-gray-400 text-sm leading-relaxed max-w-[320px]" style={{ fontFamily: "Inter, sans-serif" }}>
            AI-powered biomechanical coaching, dynamic macro plans, and continuous biometric tracking — unified.
          </p>
        </div>

        {/* Social Proof Stats */}
        <TrustMetrics />

        {/* Call to Actions */}
        <div className="flex flex-col gap-3">
          <Button
            variant="primary"
            size="lg"
            glow
            fullWidth
            onClick={() => onNavigate("home")}
          >
            Get Started Free
          </Button>

          <Button
            variant="secondary"
            size="lg"
            fullWidth
            onClick={() => onNavigate("home")}
          >
            Sign In with Email
          </Button>

          <SocialAuthButtons onSuccess={() => onNavigate("home")} />
        </div>

        {/* Legal Micro-copy */}
        <p className="text-center text-gray-600 text-[11px] mt-4">
          By continuing, you agree to our Terms of Service & Privacy Policy
        </p>
      </div>
    </div>
  );
}

export default WelcomePage;

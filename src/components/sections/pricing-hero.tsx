"use client";

import React, { useState } from "react";
import { Sparkles } from "lucide-react";

/**
 * PricingHero Component
 * 
 * Clones the pricing hero section with the "Pricing Plan" badge,
 * main headline, and billing toggle.
 */
interface PricingHeroProps {
  billingCycle: "monthly" | "annually";
  setBillingCycle: (cycle: "monthly" | "annually") => void;
}

const PricingHero: React.FC<PricingHeroProps> = ({ billingCycle, setBillingCycle }) => {

  return (
    <section className="relative w-full pt-16 pb-12 overflow-hidden bg-white">
      {/* Background Grid Pattern - Replicating the 'grid-pattern' from globals.css */}
      <div 
        className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#e0e0e0 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="container relative mx-auto px-6 text-center z-10">
        <div className="flex flex-col items-center justify-center max-w-4xl mx-auto">
          
          {/* Badge - "Pricing Plan" */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full border border-[#E5E5E5] bg-white shadow-sm ring-1 ring-black/5">
            <Sparkles className="w-4 h-4 text-[#9D7BFF] fill-[#9D7BFF]" />
            <span className="text-[14px] font-medium text-black">Pricing Plan</span>
            <Sparkles className="w-4 h-4 text-[#9D7BFF] fill-[#9D7BFF]" />
          </div>

          {/* Headline */}
          <h1 className="text-[48px] md:text-[64px] font-bold text-black leading-[1.1] tracking-tight mb-12 max-w-2xl text-balance">
            Enjoy all features and unlimited bookmarks.
          </h1>

          {/* Billing Toggle Section */}
          <div className="flex items-center gap-4 mb-4">
            <div className="relative flex p-1.5 bg-[#F8F8F8] rounded-full border border-[#E5E5E5] w-[260px]">
              {/* Sliding Active State Indicator */}
              <div 
                className={`absolute h-[calc(100%-12px)] top-1.5 bg-white rounded-full shadow-md transition-all duration-300 ease-in-out ${
                  billingCycle === "monthly" 
                    ? "left-1.5 w-[calc(50%-12px)]" 
                    : "left-[calc(50%+6px)] w-[calc(50%-12px)]"
                }`}
              />
              
              <button
                onClick={() => setBillingCycle("monthly")}
                className={`relative z-10 flex-1 py-2 text-[16px] font-semibold transition-colors duration-200 ${
                  billingCycle === "monthly" ? "text-black" : "text-[#666666]"
                }`}
              >
                Monthly
              </button>
              
              <button
                onClick={() => setBillingCycle("annually")}
                className={`relative z-10 flex-1 py-2 text-[16px] font-semibold transition-colors duration-200 ${
                  billingCycle === "annually" ? "text-black" : "text-[#666666]"
                }`}
              >
                Annually
              </button>
            </div>

            {/* Save 20% Callout Badge */}
            <div className="bg-[#9D7BFF] text-white text-[12px] md:text-[14px] font-semibold px-3 py-1 rounded-full shadow-sm animate-bounce-subtle">
              Save 20%
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes bounce-subtle {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-4px);
          }
        }
        .animate-bounce-subtle {
          animation: bounce-subtle 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default PricingHero;
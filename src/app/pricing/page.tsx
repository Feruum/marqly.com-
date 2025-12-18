"use client";

import React, { useState } from "react";
import Navbar from "@/components/sections/navbar";
import PricingHero from "@/components/sections/pricing-hero";
import PricingCards from "@/components/sections/pricing-cards";
import FAQSection from "@/components/sections/faq";
import DeviceSync from "@/components/sections/device-sync";
import Footer from "@/components/sections/footer";

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annually">("annually");

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-[88px]">
        <PricingHero billingCycle={billingCycle} setBillingCycle={setBillingCycle} />
        <PricingCards billingCycle={billingCycle} />
        <FAQSection />
        <DeviceSync />
        <Footer />
      </div>
    </div>
  );
}

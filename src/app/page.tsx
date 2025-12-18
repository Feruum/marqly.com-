"use client";

import Navigation from "@/components/sections/navigation";
import HeroSection from "@/components/sections/hero";
import FeaturesIntro from "@/components/sections/features-intro";
import FeaturesGrid from "@/components/sections/features-grid";
import MobileExperience from "@/components/sections/mobile-experience";
import Testimonials from "@/components/sections/testimonials";
import BrowserSupport from "@/components/sections/browser-support";
import Footer from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      <FeaturesIntro />
      <FeaturesGrid />
      <MobileExperience />
      <Testimonials />
      <BrowserSupport />
      <Footer />
    </div>
  );
}

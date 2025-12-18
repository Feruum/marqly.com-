"use client";

import Navbar from "@/components/sections/navbar";
import ExtensionHero from "@/components/sections/extension-hero";
import DownloadCards from "@/components/sections/download-cards";
import Footer from "@/components/sections/footer";

export default function ExtensionPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-[64px]">
        <ExtensionHero />
        <DownloadCards />
        <Footer />
      </div>
    </div>
  );
}

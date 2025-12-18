import React from 'react';
import { Bookmark } from 'lucide-react';

const FeaturesIntro = () => {
  return (
    <section className="flex flex-col items-center justify-center pt-[120px] pb-[60px] px-6 text-center bg-white">
      {/* Centered Bookmark Icon */}
      <div className="flex items-center justify-center w-[64px] h-[64px] mb-8 rounded-[20px] bg-[#f0f7ff] border border-[rgba(41,151,255,0.1)] transition-transform duration-300 hover:scale-105">
        <Bookmark 
          className="text-[#2997ff] fill-[#2997ff]" 
          size={32} 
          strokeWidth={2.5}
        />
      </div>

      {/* Main Headline */}
      <div className="max-w-[800px] mb-4">
        <h2 className="text-[56px] font-bold leading-[1.1] tracking-[-0.01em] text-black sm:text-[48px] md:text-[56px]">
          The all-in-one<br className="hidden md:block" /> bookmark manager
        </h2>
      </div>

      {/* Subheading */}
      <div className="max-w-[600px]">
        <p className="text-[20px] leading-[1.5] text-[#666666] font-normal">
          Save and Organize Your Web Finds Seamlessly
        </p>
      </div>

      {/* Optional: Add a subtle spacer or divider if needed to match the original whitespace flow */}
      <div className="h-16" />
    </section>
  );
};

export default FeaturesIntro;
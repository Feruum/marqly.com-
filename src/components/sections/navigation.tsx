import React from 'react';
import Image from 'next/image';

const Navigation = () => {
  return (
    <header className="sticky top-0 z-50 w-full glass-nav">
      <div className="container mx-auto px-6 lg:px-10">
        <nav className="flex items-center justify-between h-[80px] w-full">
          {/* Left: Menu Items */}
          <div className="flex items-center gap-8 flex-1">
            <a 
              href="/" 
              className="text-[14px] font-medium transition-colors bg-[#f5f5f5] px-4 py-2 rounded-full text-black"
              aria-current="page"
            >
              Home
            </a>
            <a 
              href="/pricing" 
              className="text-[14px] font-medium text-[#666666] hover:text-black transition-colors"
            >
              Pricing
            </a>
            <a 
              href="/extension" 
              className="text-[14px] font-medium text-[#666666] hover:text-black transition-colors"
            >
              Extension
            </a>
            <a 
              href="/help" 
              className="text-[14px] font-medium text-[#666666] hover:text-black transition-colors"
            >
              Help
            </a>
            <a 
              href="/blog" 
              className="text-[14px] font-medium text-[#666666] hover:text-black transition-colors"
            >
              Blog
            </a>
          </div>

          {/* Center: Logo */}
          <div className="flex justify-center flex-shrink-0">
            <a href="/" className="inline-block">
              <Image 
                src="https://framerusercontent.com/images/hkZ7o9s2iJ5UbKZGZTPxMKTSQ.svg" 
                alt="Marqly Logo" 
                width={69} 
                height={32}
                priority
              />
            </a>
          </div>

          {/* Right: Action Buttons */}
          <div className="flex items-center justify-end gap-4 flex-1">
            <a 
              href="https://chrome.google.com/webstore/detail/marqly/kcadneobjofkppmekgadodnaojoehemc/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[14px] font-semibold text-[#2997ff] border border-[rgba(41,151,255,0.2)] px-6 py-[10px] rounded-full hover:bg-[#f0f7ff] transition-all"
            >
              Install Extension
            </a>
            <a 
              href="https://app.marqly.com"
              className="text-[14px] font-semibold text-white bg-[#2997ff] px-6 py-[10px] rounded-full hover:shadow-lg hover:shadow-[rgba(41,151,255,0.3)] transition-all"
            >
              Sign in
            </a>
          </div>
        </nav>
      </div>

      <style jsx global>{`
        .glass-nav {
          background-color: rgba(255, 255, 255, 0.82);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }
      `}</style>
    </header>
  );
};

export default Navigation;
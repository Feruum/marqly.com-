import React from 'react';
import Image from 'next/image';

const DeviceSync = () => {
  const platforms = [
    { label: 'macOS', icon: '/assets/images/macos.svg' },
    { label: 'Windows', icon: '/assets/images/windows.svg' },
    { label: 'iOS', icon: '/assets/images/ios.svg' },
    { label: 'Android', icon: '/assets/images/android.svg' },
    { label: 'Web', icon: '/assets/images/web.svg' },
  ];

  return (
    <section className="bg-white py-[100px] px-4">
      <div className="container max-w-[1440px] mx-auto">
        <div className="bg-[#F8F8F8] rounded-[40px] py-[100px] px-6 text-center relative overflow-hidden">
          {/* Subtle Grid Pattern Overlay */}
          <div className="absolute inset-0 opacity-10 pointer-events-none grid-pattern"></div>

          <div className="relative z-10 flex flex-col items-center">
            {/* Platforms Badge Row */}
            <div className="flex flex-wrap justify-center gap-6 mb-8">
              {platforms.map((platform) => (
                <div 
                  key={platform.label} 
                  className="flex items-center gap-2 group cursor-default"
                >
                  <div className="w-6 h-6 flex items-center justify-center opacity-60 group-hover:opacity-100 transition-opacity">
                    {/* Fallback for icons since specific SVGs weren't provided in assets but listed in content */}
                    {platform.label === 'macOS' && (
                       <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.411 0-8-3.589-8-8s3.589-8 8-8 8 3.589 8 8-3.589 8-8 8z"/></svg>
                    )}
                    {platform.label === 'Windows' && (
                       <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h8v8H3zm10 0h8v8h-8zM3 13h8v8H3zm10 0h8v8h-8z"/></svg>
                    )}
                    {platform.label === 'iOS' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17 2H7c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-5 18c-.83 0-1.5-.67-1.5-1.5S11.17 17 12 17s1.5.67 1.5 1.5S12.83 20 12 20z"/></svg>
                    )}
                    {platform.label === 'Android' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 1h-11c-1.4 0-2.5 1.1-2.5 2.5v17c0 1.4 1.1 2.5 2.5 2.5h11c1.4 0 2.5-1.1 2.5-2.5v-17c0-1.4-1.1-2.5-2.5-2.5zm-5.5 20c-.8 0-1.5-.7-1.5-1.5s.7-1.5 1.5-1.5 1.5.7 1.5 1.5-.7 1.5-1.5 1.5z"/></svg>
                    )}
                    {platform.label === 'Web' && (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
                    )}
                  </div>
                  <span className="text-[14px] font-medium text-[#666666] uppercase tracking-wider">
                    {platform.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Main Content */}
            <h2 className="text-[48px] md:text-[56px] font-bold text-black mb-6 leading-[1.1] max-w-[800px]">
              Connect it anywhere, <br /> anytime.
            </h2>
            
            <p className="text-[20px] text-[#666666] mb-12 max-w-[600px] leading-[1.6]">
              Access your bookmarks seamlessly across all your devices.
            </p>

            {/* CTA Button */}
            <div className="flex flex-col items-center gap-6">
              <a 
                href="https://app.marqly.com" 
                className="inline-flex items-center justify-center bg-[#2096ED] text-white px-10 py-5 rounded-full text-[18px] font-semibold transition-all duration-200 hover:opacity-90 hover:-translate-y-1 shadow-lg shadow-[#2096ED33]"
              >
                Start for Free
              </a>
              
              <a 
                href="/download" 
                className="flex items-center gap-2 text-[#666666] font-medium hover:text-[#2096ED] transition-colors"
              >
                Download page 
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>

            {/* Device Visual Mockup Area */}
            <div className="mt-20 w-full max-w-[1000px] flex justify-center items-end h-[300px] md:h-[400px] relative pointer-events-none select-none overflow-hidden">
               {/* Using provided assets from the list */}
               <div className="flex gap-4 items-end translate-y-20">
                 <Image 
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/xbyq5th0ElMr3gO26hQUFGfN30-2.png" 
                    alt="Device Mockup 1"
                    width={500}
                    height={350}
                    className="object-contain"
                 />
                 <Image 
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/u16L7qOfPdkvz9oyzDha1Ua9EW4-3.png" 
                    alt="Device Mockup 2"
                    width={220}
                    height={400}
                    className="object-contain"
                 />
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeviceSync;
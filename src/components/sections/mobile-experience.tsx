import React from 'react';
import Image from 'next/image';

const MobileExperience = () => {
  return (
    <section 
      id="mobile-experience"
      className="relative w-full overflow-hidden bg-[#f0f7ff] py-20 px-6 sm:px-8 lg:px-24"
      style={{
        borderRadius: "48px",
        margin: "0 auto",
        maxWidth: "1440px",
      }}
    >
      <div className="container mx-auto max-w-[1200px]">
        <div className="flex flex-col items-center lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          
          {/* Left Side: iPhone Mockup */}
          <div className="relative order-2 mt-12 w-full max-w-[400px] lg:order-1 lg:mt-0 lg:w-1/2">
            <div className="relative aspect-[450/910] w-full transform transition-transform duration-700 hover:scale-[1.02]">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/QupTxcgtZ3DtoXAOcqQxS11ic-7.png"
                alt="Marqly Mobile Experience App Mockup"
                fill
                className="object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.1)]"
                priority
              />
              
              {/* Floating Element: Folder Icon */}
              <div className="absolute -top-4 -left-8 h-16 w-16 animate-float md:-left-12">
                <div className="flex h-full w-full items-center justify-center rounded-2xl bg-white shadow-lg border border-[rgba(0,0,0,0.05)]">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 18H4V8H20V18ZM20 6H12L10 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V8C22 6.9 21.1 6 20 6Z" fill="#2997ff" />
                  </svg>
                </div>
              </div>

              {/* Floating Element: Circle/Dot */}
              <div className="absolute top-1/2 -right-6 h-8 w-8 animate-float delay-1000">
                <div className="h-full w-full rounded-full bg-[#f1fbf4] border border-[rgba(0,0,0,0.05)] flex items-center justify-center">
                   <div className="w-2 h-2 rounded-full bg-[#2ecc71]" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Content */}
          <div className="order-1 flex w-full flex-col items-center text-center lg:order-2 lg:w-1/2 lg:items-start lg:text-left">
            <div 
              className="mb-6 inline-flex items-center justify-center rounded-full border border-badge-border bg-white px-6 py-2 shadow-sm"
              style={{ padding: "8px 20px" }}
            >
              <span className="text-[14px] font-semibold text-primary">Anywhere, Anytime.</span>
            </div>

            <h2 
              className="mb-6 max-w-[600px] text-[40px] font-bold leading-[1.1] text-foreground sm:text-[56px]"
              style={{ letterSpacing: "-0.01em" }}
            >
              Mobile Experience
            </h2>

            <p className="mb-10 max-w-[500px] text-[18px] leading-[1.6] text-muted-foreground lg:text-[20px]">
              Access Marqly seamlessly on the go. Enjoy a great experience on mobile devices, ensuring your bookmarks are always at your fingertips.
            </p>

            <a
              href="https://app.marqly.com"
              className="group flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-center text-[16px] font-bold text-white transition-all hover:bg-black hover:scale-105 active:scale-95"
              style={{ height: "50px", minWidth: "180px" }}
            >
              Try Marqly Now
              <span className="transition-transform group-hover:translate-x-1">-&gt;</span>
            </a>
          </div>

        </div>
      </div>
      
      {/* Decorative Background Elements */}
      <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white opacity-20 blur-3xl pointer-events-none" />
      <div className="absolute top-10 right-10 h-32 w-32 rounded-full bg-blue-200 opacity-20 blur-2xl pointer-events-none" />
    </section>
  );
};

export default MobileExperience;
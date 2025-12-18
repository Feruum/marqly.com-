import React from 'react';
import Image from 'next/image';

const BrowserSupport: React.FC = () => {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-6 md:px-10 py-8">
      <div className="relative overflow-hidden rounded-[20px] md:rounded-[32px] bg-[#7fd1ff] min-h-[420px] md:min-h-[520px]">
        {/* Top notch */}
        <div className="absolute left-1/2 -translate-x-1/2 -top-6 w-[140px] h-[40px] bg-white rounded-b-full z-20 shadow-sm" />

        {/* Background sky (single image covers) */}
        <Image
            src="https://framerusercontent.com/images/CRYdEsbP8f95pFTmjg4v89xo09M.png"
          alt="sky"
          fill
          priority
          className="object-cover opacity-95"
        />

        {/* Floating clouds (partially outside) */}
        <div className="absolute top-[20%] left-[-6%] w-[420px] pointer-events-none">
          <div className="relative w-full h-[220px]">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/I4LDmoZObWqBB8SyJOdCdiThQ-12.png"
              alt=""
              fill
              className="object-contain animate-[float_6s_ease-in-out_infinite]"
              style={{ animationDelay: '0s' }}
            />
          </div>
        </div>

        <div className="absolute top-[6%] right-[-6%] w-[300px] pointer-events-none">
          <div className="relative w-full h-[180px]">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/I4LDmoZObWqBB8SyJOdCdiThQ-12.png"
              alt=""
              fill
              className="object-contain animate-[float_6s_ease-in-out_infinite]"
              style={{ animationDelay: '0.8s' }}
            />
          </div>
        </div>

        <div className="absolute bottom-[-8%] right-[10%] w-[260px] pointer-events-none">
          <div className="relative w-full h-[160px]">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/CRYdEsbP8f95pFTmjg4v89xo09M-13.png"
              alt=""
              fill
              className="object-contain animate-[float_6s_ease-in-out_infinite]"
              style={{ animationDelay: '1.4s' }}
            />
          </div>
        </div>

        {/* Content */}
        <div className="relative z-30 flex flex-col items-center text-center px-6 py-20 md:py-28">
          <div className="mb-8 w-[260px] h-[70px] relative">
            <Image
              src="https://framerusercontent.com/images/I4LDmoZObWqBB8SyJOdCdiThQ.png"
              alt="Browsers"
              fill
              className="object-contain"
              priority
            />
          </div>

          <h2 className="text-white text-[30px] md:text-[44px] lg:text-[56px] font-bold leading-[1.03] mb-4">
            Surf the Clouds
            <br />
            Marqly on Every Browser
          </h2>

          <p className="text-white/90 max-w-[760px] text-sm md:text-base lg:text-lg leading-relaxed mb-8">
            Access Marqly through Chrome, Firefox, Safari, and Edge extensions,
            enabling you to effortlessly save and organize all your crucial web pages and information.
          </p>

          <button
            className="relative z-40 inline-flex items-center justify-center bg-white/90 px-6 md:px-10 py-2.5 rounded-full border-[3px] border-white/70 shadow-sm hover:scale-[1.02] transition-transform"
            aria-label="Install Extension"
          >
            <span className="text-[#1b9bff] font-semibold">Install Extension →</span>
          </button>
        </div>

        {/* soft overlay to slightly mute edges */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-transparent to-white/0 mix-blend-normal opacity-10" />
      </div>

      {/* local animation style (tailwind arbitrary used above, but keep float fallback) */}
      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-12px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default BrowserSupport;

import React from 'react';
import Image from 'next/image';

const BrowserSupport = () => {
  // Assets provided in the prompt
  // https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/P3wW5LIoCzcNGuEW8AuF4IamFTE-11.png -> Browser Icons Group
  // https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/I4LDmoZObWqBB8SyJOdCdiThQ-12.png -> Cloud Image 1
  // https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/CRYdEsbP8f95pFTmjg4v89xo09M-13.png -> Cloud Image 2

  return (
    <section className="relative w-full max-w-[1440px] mx-auto px-6 md:px-10 py-[80px] md:py-[120px]">
      <div 
        className="relative overflow-hidden w-full bg-[#80c8ff] rounded-[48px] flex flex-col items-center justify-center text-center px-6 py-20 min-h-[600px]"
        style={{
          boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.05)'
        }}
      >
        {/* Background Clouds */}
        <div className="absolute top-[10%] left-[-5%] w-[300px] h-[180px] opacity-100 pointer-events-none animate-float" style={{ animationDelay: '0s' }}>
          <Image 
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/I4LDmoZObWqBB8SyJOdCdiThQ-12.png"
            alt=""
            fill
            className="object-contain"
          />
        </div>
        <div className="absolute top-[5%] right-[-2%] w-[350px] h-[220px] opacity-100 pointer-events-none animate-float" style={{ animationDelay: '1s' }}>
          <Image 
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/I4LDmoZObWqBB8SyJOdCdiThQ-12.png"
            alt=""
            fill
            className="object-contain"
          />
        </div>
        <div className="absolute bottom-[15%] right-[5%] w-[280px] h-[160px] opacity-100 pointer-events-none animate-float" style={{ animationDelay: '2s' }}>
          <Image 
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/CRYdEsbP8f95pFTmjg4v89xo09M-13.png"
            alt=""
            fill
            className="object-contain"
          />
        </div>
        <div className="absolute bottom-[5%] left-[20%] w-[180px] h-[100px] opacity-100 pointer-events-none animate-float" style={{ animationDelay: '0.5s' }}>
          <Image 
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/CRYdEsbP8f95pFTmjg4v89xo09M-13.png"
            alt=""
            fill
            className="object-contain"
          />
        </div>

        {/* Content Container */}
        <div className="relative z-10 flex flex-col items-center max-w-[700px]">
          {/* Browser Logos */}
          <div className="mb-8 w-[240px] h-[64px] relative">
            <Image 
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/P3wW5LIoCzcNGuEW8AuF4IamFTE-11.png"
              alt="Browser Support Logos"
              fill
              className="object-contain"
              priority
            />
          </div>

          <h2 className="text-white text-[48px] md:text-[56px] leading-[1.1] mb-6 font-bold tracking-tight">
            Surf the Clouds<br />Marqly on Every Browser
          </h2>

          <p className="text-white/90 text-center text-base md:text-[18px] leading-relaxed mb-10 max-w-[640px]">
            Access Marqly through Chrome, Firefox, Safari, and Edge extensions, 
            enabling you to effortlessly save and organize all your crucial web pages and information.
          </p>

          <div 
            className="bg-white/90 backdrop-blur-sm border border-white/20 px-8 py-3 rounded-full shadow-sm"
          >
            <span className="text-[#2997ff] font-semibold text-base">Coming Soon</span>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default BrowserSupport;
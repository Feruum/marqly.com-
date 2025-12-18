import React from 'react';
import Image from 'next/image';

const BrowserSupport: React.FC = () => {
  return (
    <section className="w-full max-w-[1440px] mx-auto px-4 md:px-10 py-12">
      <div className="relative overflow-hidden rounded-[40px] bg-[#89d6ff] min-h-[500px] md:min-h-[600px] flex flex-col items-center justify-center text-center">
        {/* Top white notch/tab */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[160px] h-[32px] bg-white rounded-b-[24px] z-20" />

        {/* Floating Clouds - Left */}
        <div className="absolute left-[-40px] top-[35%] w-[320px] md:w-[480px] h-[300px] pointer-events-none z-10">
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/I4LDmoZObWqBB8SyJOdCdiThQ-12.png"
            alt=""
            fill
            className="object-contain opacity-90 animate-float"
          />
        </div>

        {/* Floating Clouds - Right Cluster */}
        <div className="absolute right-[-40px] top-[10%] w-[300px] md:w-[450px] h-[350px] pointer-events-none z-10">
          {/* Top small right */}
          <div className="absolute top-0 right-[40px] w-[150px] md:w-[220px] h-[120px]">
             <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/I4LDmoZObWqBB8SyJOdCdiThQ-12.png"
              alt=""
              fill
              className="object-contain opacity-70 animate-float-slow"
            />
          </div>
          {/* Middle medium right */}
          <div className="absolute top-[30%] right-[-20px] w-[220px] md:w-[320px] h-[180px]">
             <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/I4LDmoZObWqBB8SyJOdCdiThQ-12.png"
              alt=""
              fill
              className="object-contain opacity-100 animate-float"
            />
          </div>
          {/* Bottom small right */}
          <div className="absolute top-[65%] right-[20px] w-[180px] md:w-[280px] h-[150px]">
             <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/I4LDmoZObWqBB8SyJOdCdiThQ-12.png"
              alt=""
              fill
              className="object-contain opacity-80 animate-float-fast"
            />
          </div>
        </div>

        {/* Bottom Cloud */}
        <div className="absolute right-[25%] bottom-[-20px] w-[200px] md:w-[300px] h-[150px] pointer-events-none z-10">
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/I4LDmoZObWqBB8SyJOdCdiThQ-12.png"
            alt=""
            fill
            className="object-contain opacity-60 animate-float"
          />
        </div>

        {/* Main Content */}
        <div className="relative z-30 flex flex-col items-center px-6 max-w-[900px]">
          {/* Browser Icons */}
          <div className="mb-8 w-[280px] md:w-[360px] h-[80px] relative">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/P3wW5LIoCzcNGuEW8AuF4IamFTE-11.png"
              alt="Supported Browsers"
              fill
              className="object-contain"
              priority
            />
          </div>

          <h2 className="text-white text-[32px] md:text-[48px] lg:text-[64px] font-bold leading-[1.1] mb-6">
            Surf the Clouds
            <br />
            Marqly on Every Browser
          </h2>

          <p className="text-white/95 text-base md:text-lg lg:text-xl max-w-[700px] leading-relaxed mb-10">
            Access Marqly through Chrome, Firefox, Safari, and Edge extensions,
            enabling you to effortlessly save and organize all your crucial web pages and information.
          </p>

          <button className="bg-white hover:bg-white/95 text-[#00a3ff] font-bold px-10 py-4 rounded-full shadow-lg transition-all transform hover:scale-105 flex items-center gap-2">
            <span>Install Extension</span>
            <span className="text-xl">→</span>
          </button>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes float-fast {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-slow {
          animation: float-slow 8s ease-in-out infinite;
        }
        .animate-float-fast {
          animation: float-fast 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default BrowserSupport;

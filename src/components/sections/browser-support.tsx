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
className="relative overflow-hidden w-full bg-[#8ccdfa] rounded-[48px] flex flex-col items-center justify-center text-center px-6 py-20 min-h-[600px]"
style={{
boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.05)'
}}
>
{/* Top Notch */}
<div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[30px] bg-white rounded-b-[24px] z-20" />

{/* Background Clouds */}
{/* Left Cloud */}
<div className="absolute top-[35%] left-[-8%] md:left-[5%] w-[280px] md:w-[400px] h-[240px] opacity-100 pointer-events-none animate-float" style={{ animationDelay: '0s' }}>
<Image 
src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/I4LDmoZObWqBB8SyJOdCdiThQ-12.png"
alt=""
fill
className="object-contain"
/>
</div>

{/* Right Cloud Cluster */}
<div className="absolute top-[5%] right-[-10%] md:right-[-2%] w-[250px] md:w-[320px] h-[200px] opacity-100 pointer-events-none animate-float" style={{ animationDelay: '1s' }}>
<Image 
src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/I4LDmoZObWqBB8SyJOdCdiThQ-12.png"
alt=""
fill
className="object-contain"
/>
</div>
<div className="absolute top-[30%] right-[10%] md:right-[15%] w-[180px] md:w-[250px] h-[150px] opacity-100 pointer-events-none animate-float" style={{ animationDelay: '1.5s' }}>
<Image 
src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/CRYdEsbP8f95pFTmjg4v89xo09M-13.png"
alt=""
fill
className="object-contain"
/>
</div>
<div className="absolute top-[55%] right-[-5%] md:right-[2%] w-[280px] md:w-[380px] h-[220px] opacity-100 pointer-events-none animate-float" style={{ animationDelay: '2s' }}>
<Image 
src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/CRYdEsbP8f95pFTmjg4v89xo09M-13.png"
alt=""
fill
className="object-contain"
/>
</div>

{/* Bottom Right Cloud */}
<div className="absolute bottom-[5%] right-[15%] md:right-[25%] w-[150px] md:w-[250px] h-[150px] opacity-100 pointer-events-none animate-float" style={{ animationDelay: '0.5s' }}>
<Image 
src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/CRYdEsbP8f95pFTmjg4v89xo09M-13.png"
alt=""
fill
className="object-contain"
/>
</div>

{/* Content Container */}
<div className="relative z-10 flex flex-col items-center max-w-[750px]">
{/* Browser Logos */}
<div className="mb-10 w-[260px] h-[100px] relative">
<Image 
src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/P3wW5LIoCzcNGuEW8AuF4IamFTE-11.png"
alt="Browser Support Logos"
fill
className="object-contain"
priority
/>
</div>

<h2 className="text-white text-[48px] md:text-[64px] leading-[1.05] mb-6 font-bold tracking-tight">
Surf the Clouds<br />Marqly on Every Browser
</h2>

<p className="text-white/95 text-center text-base md:text-[20px] leading-relaxed mb-12 max-w-[680px]">
Access Marqly through Chrome, Firefox, Safari, and Edge extensions, 
enabling you to effortlessly save and organize all your crucial web pages and information.
</p>

<button 
className="bg-[#E8F5FF] hover:bg-white px-8 py-4 rounded-full shadow-sm transition-all duration-300 flex items-center gap-2 group"
>
<span className="text-[#2997ff] font-bold text-lg">Install Extension</span>
<svg 
className="w-5 h-5 text-[#2997ff] group-hover:translate-x-1 transition-transform" 
fill="none" 
stroke="currentColor" 
viewBox="0 0 24 24"
>
<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
</svg>
</button>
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
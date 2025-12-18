import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <section className="relative w-full px-[30px] pt-6 pb-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mx-auto max-w-[1440px] bg-[#F7F7F7] rounded-[40px] overflow-hidden"
      >
        <div className="relative pt-[80px] pb-0 flex flex-col items-center text-center px-6">
          
          {/* Floating Icons Background Layer */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
            {/* Firefox - Top Left */}
            <motion.div 
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.2, duration: 0.5, type: "spring" }}
              className="absolute left-[8%] top-[10%] w-[100px] h-[100px] bg-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.05)] z-10"
            >
              <img src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/RK9r1piz1ZeW95Hd1IEST6XQ0qA-1.png" alt="Firefox" className="w-[60px] h-auto" />
            </motion.div>
            
            {/* Safari - Middle Left */}
            <motion.div 
              initial={{ scale: 0, rotate: 15 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3, duration: 0.5, type: "spring" }}
              className="absolute left-[20%] top-[30%] w-[80px] h-[80px] bg-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.05)] z-10"
            >
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" fill="#00AEEF" />
                <path d="M16 8L13 13L8 16L11 11L16 8Z" fill="white" />
              </svg>
            </motion.div>

            {/* Arc - Bottom Left */}
            <motion.div 
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.4, duration: 0.5, type: "spring" }}
              className="absolute left-[10%] top-[55%] w-[88px] h-[88px] bg-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.05)] z-10"
            >
              <img src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/7utSLxLIFJkekppWESrjbxZmXaU-2.png" alt="Arc" className="w-[52px] h-auto" />
            </motion.div>

            {/* Chrome - Top Right */}
            <motion.div 
              initial={{ scale: 0, rotate: 20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.25, duration: 0.5, type: "spring" }}
              className="absolute right-[10%] top-[12%] w-[94px] h-[94px] bg-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.05)] z-10"
            >
              <svg width="56" height="56" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 0C7.163 0 0 7.163 0 16s7.163 16 16 16 16-7.163 16-16S24.837 0 16 0z" fill="#E2E2E2" />
                <path d="M16 7a9 9 0 1 1 0 18 9 9 0 0 1 0-18z" fill="#fff" />
                <path d="M16 10a6 6 0 1 0 0 12 6 6 0 0 0 0-12z" fill="#4285F4" />
                <path d="M16 7c2.146 0 4.097.75 5.626 2L17.5 16h-3L8.5 10.5A8.955 8.955 0 0 1 16 7z" fill="#EA4335" />
                <path d="M25 16a9 9 0 0 1-3.374 7l-4.126-7.126L21.626 9A8.964 8.964 0 0 1 25 16z" fill="#FBBC05" />
                <path d="M16 25a9 9 0 0 1-7.5-3.5L13 16h5l3.374 5.874A8.964 8.964 0 0 1 16 25z" fill="#34A853" />
              </svg>
            </motion.div>

            {/* Edge - Middle Right */}
            <motion.div 
              initial={{ scale: 0, rotate: -15 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.35, duration: 0.5, type: "spring" }}
              className="absolute right-[22%] top-[30%] w-[84px] h-[84px] bg-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.05)] z-10"
            >
              <img src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/72Lg2Ng27xPPP5z2sSy3poSHQ-3.png" alt="Edge" className="w-[48px] h-auto" />
            </motion.div>

            {/* Brave - Bottom Right */}
            <motion.div 
              initial={{ scale: 0, rotate: 10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.45, duration: 0.5, type: "spring" }}
              className="absolute right-[12%] top-[54%] w-[90px] h-[90px] bg-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.05)] z-10"
            >
              <svg width="54" height="54" viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M64 0C28.656 0 0 28.656 0 64s28.656 64 64 64 64-28.656 64-64S99.344 0 64 0z" fill="#FF1B2D" />
                <path d="M84 40l-20 20-20-20L32 64l32 32 32-32L84 40z" fill="white" />
              </svg>
            </motion.div>
          </div>

          {/* Available Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#F2EBFF] rounded-full mb-8 z-20"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5L6 0Z" fill="#8C65F7" />
            </svg>
            <span className="text-[14px] font-medium text-[#8C65F7] tracking-tight">Available Now</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform rotate-180">
              <path d="M6 0L7.5 4.5L12 6L7.5 7.5L6 12L4.5 7.5L0 6L4.5 4.5L6 0Z" fill="#8C65F7" />
            </svg>
          </motion.div>

          {/* Main Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-[80px] font-[800] leading-[1.1] tracking-[-0.02em] text-[#000000] max-w-[800px] mb-6 z-20"
          >
            Access Marqly<br />anywhere.
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="text-[20px] leading-[1.6] text-[#666666] max-w-[500px] mb-10 z-20"
          >
            Collect and browse bookmarks you like more easily accessible
          </motion.p>

          {/* CTA Button */}
          <motion.a 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, type: "spring" }}
            href="https://chromewebstore.google.com/detail/marqly-all-in-one-bookmar/kcadneobjofkppmekgadodnaojoehemc"
            className="inline-flex items-center justify-center bg-[#38A6F0] hover:bg-[#2d95db] text-white text-[18px] font-semibold py-[16px] px-[40px] rounded-full transition-all duration-200 z-20 shadow-lg shadow-blue-500/20"
          >
            Start for Free
          </motion.a>

          {/* Mockup Display */}
          <div className="relative mt-16 w-full flex justify-center items-end">
            <div className="max-w-[1100px] w-full relative">
              {/* MacBook Mockup */}
              <motion.img 
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 16 }}
                transition={{ delay: 1, duration: 1, ease: "easeOut" }}
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/bv4GiSyLCNdDgxNJAQ10wDg9rGs-4.png" 
                alt="Marqly MacBook App Interface" 
                className="w-full h-auto object-contain block"
              />
              
              {/* iPhone Mockup - Positioned relative to MacBook */}
              <motion.div 
                initial={{ opacity: 0, x: 40, y: 40 }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                transition={{ delay: 1.2, duration: 1, ease: "easeOut" }}
                className="absolute bottom-0 right-[-10px] w-[26%] max-w-[280px] z-30"
              >
                <div className="relative w-full aspect-[430/870]">
                  {/* iPhone Frame */}
                  <div className="absolute inset-0 bg-[#000000] rounded-[55px] border-[12px] border-[#1a1a1a] shadow-2xl overflow-hidden">
                    <img 
                      src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/d3tcSS0oVtm6udsbdaJ6uRrnk-5.png" 
                      alt="Marqly iPhone App Interface" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {/* iPhone Notch */}
                  <div className="absolute top-[18px] left-1/2 -translate-x-1/2 w-[35%] h-[28px] bg-[#000000] rounded-full z-40"></div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
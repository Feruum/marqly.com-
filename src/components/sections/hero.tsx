"use client";

import React from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <section className="relative w-full bg-white pt-20 pb-0 overflow-hidden">
      <div className="mx-auto max-w-[1200px] px-6">
        
        {/* Decorative Elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Top left blue blob */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.6, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="absolute left-[-100px] top-[60px] w-[200px] h-[200px] bg-[#E8F4FC] rounded-full blur-[60px]"
          />
          {/* Top right pink blob */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.5, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="absolute right-[-50px] top-[100px] w-[180px] h-[180px] bg-[#FCE8F4] rounded-full blur-[50px]"
          />
          
          {/* Floating decorative icons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="absolute left-[5%] top-[15%] w-[60px] h-[60px]"
          >
            <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="30" cy="30" r="28" fill="#E3F2FD" stroke="#90CAF9" strokeWidth="2"/>
              <path d="M25 35L30 25L35 35H25Z" fill="#42A5F5"/>
            </svg>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="absolute right-[8%] top-[20%] w-[50px] h-[50px]"
          >
            <svg viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="5" y="5" width="40" height="40" rx="10" fill="#FFF3E0" stroke="#FFB74D" strokeWidth="2"/>
              <circle cx="25" cy="25" r="8" fill="#FF9800"/>
            </svg>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="absolute left-[12%] bottom-[40%] w-[45px] h-[45px]"
          >
            <svg viewBox="0 0 45 45" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="22.5" cy="22.5" r="20" fill="#F3E5F5" stroke="#CE93D8" strokeWidth="2"/>
              <rect x="15" y="15" width="15" height="15" rx="3" fill="#AB47BC"/>
            </svg>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="absolute right-[10%] bottom-[35%] w-[55px] h-[55px]"
          >
            <svg viewBox="0 0 55 55" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="5" y="5" width="45" height="45" rx="12" fill="#E8F5E9" stroke="#81C784" strokeWidth="2"/>
              <path d="M20 27.5L25 32.5L35 22.5" stroke="#4CAF50" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.div>
        </div>

        {/* Content */}
        <div className="relative flex flex-col items-center text-center z-10">
          
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 border border-[#E0E0E0] rounded-full mb-8"
          >
            <span className="text-[14px] text-[#666]">Introducing Marqly 3.0</span>
          </motion.div>

          {/* Main Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="text-[48px] md:text-[64px] font-bold leading-[1.1] tracking-[-0.02em] text-[#1a1a1a] max-w-[700px] mb-4"
          >
            Bookmark manager,
            <br />
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-[#38A6F0] italic font-serif"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              revolutionized.
            </motion.span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="text-[18px] leading-[1.6] text-[#666] max-w-[500px] mb-8"
          >
            Easy-to-use, Marqly lets you save, customize, and manage all your bookmarks and texts online like a breeze.
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="flex flex-col items-center gap-3"
          >
            <a 
              href="https://chromewebstore.google.com/detail/marqly-all-in-one-bookmar/kcadneobjofkppmekgadodnaojoehemc"
              className="inline-flex items-center justify-center gap-2 bg-[#38A6F0] hover:bg-[#2d95db] text-white text-[16px] font-semibold py-[14px] px-[28px] rounded-full transition-all duration-200 shadow-lg shadow-blue-500/20"
            >
              Get Started for Free
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <span className="text-[13px] text-[#999]">No card required</span>
          </motion.div>

          {/* App Screenshot */}
          <motion.div 
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1, ease: "easeOut" }}
            className="relative mt-12 w-full max-w-[1100px]"
          >
            <div className="relative rounded-[16px] overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.12)] border border-[#E5E5E5]">
              <img 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/bv4GiSyLCNdDgxNJAQ10wDg9rGs-4.png" 
                alt="Marqly App Interface" 
                className="w-full h-auto"
              />
            </div>

            {/* Floating card - Install Extension */}
            <motion.div
              initial={{ opacity: 0, x: 30, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="absolute top-[10%] right-[-20px] bg-white rounded-xl shadow-lg border border-[#E5E5E5] p-3 flex items-center gap-2"
            >
              <div className="w-8 h-8 bg-[#38A6F0] rounded-lg flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 2V14M2 8H14" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <span className="text-[13px] font-medium text-[#333] pr-2">Install extension</span>
            </motion.div>

            {/* Floating decorative blob */}
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.4, duration: 0.6, type: "spring" }}
              className="absolute bottom-[20%] left-[-30px] w-[80px] h-[80px]"
            >
              <svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="40" cy="40" r="35" fill="#E3F2FD"/>
                <circle cx="40" cy="40" r="20" fill="#38A6F0" fillOpacity="0.3"/>
              </svg>
            </motion.div>

            {/* Decorative small elements */}
            <motion.div
              initial={{ opacity: 0, rotate: -20 }}
              animate={{ opacity: 1, rotate: 0 }}
              transition={{ delay: 1.3, duration: 0.6 }}
              className="absolute bottom-[10%] right-[5%] w-[40px] h-[40px]"
            >
              <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="5" y="5" width="30" height="30" rx="8" fill="#FCE4EC" stroke="#F48FB1" strokeWidth="2"/>
              </svg>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

"use client";

import React from 'react';
import { motion } from 'framer-motion';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen w-full bg-white overflow-hidden">
      {/* Background grid pattern */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Decorative elements */}
      {/* Top left - blue circle */}
      <motion.div
        className="absolute left-[8%] top-[18%] w-12 h-12"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 48 48" fill="none">
            <circle cx="24" cy="24" r="20" fill="#DBEAFE" stroke="#93C5FD" strokeWidth="1"/>
            <path d="M20 28L24 20L28 28H20Z" fill="#3B82F6"/>
          </svg>
        </motion.div>
      </motion.div>

      {/* Top right - orange/yellow shape */}
      <motion.div
        className="absolute right-[10%] top-[15%] w-10 h-10"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <motion.div
          animate={{ y: [0, 6, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <svg viewBox="0 0 40 40" fill="none">
            <rect x="4" y="4" width="32" height="32" rx="8" fill="#FEF3C7" stroke="#FCD34D" strokeWidth="1"/>
            <circle cx="20" cy="20" r="6" fill="#F59E0B"/>
          </svg>
        </motion.div>
      </motion.div>

      {/* Left side - purple circle */}
      <motion.div
        className="absolute left-[5%] top-[45%] w-11 h-11"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
      >
        <motion.div
          animate={{ x: [0, 5, 0], y: [0, -4, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg viewBox="0 0 44 44" fill="none">
            <circle cx="22" cy="22" r="18" fill="#F3E8FF" stroke="#D8B4FE" strokeWidth="1"/>
            <rect x="14" y="14" width="16" height="16" rx="3" fill="#A855F7"/>
          </svg>
        </motion.div>
      </motion.div>

      {/* Right side - green check */}
      <motion.div
        className="absolute right-[6%] top-[50%] w-10 h-10"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
      >
        <motion.div
          animate={{ rotate: [0, 8, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
        >
          <svg viewBox="0 0 40 40" fill="none">
            <rect x="4" y="4" width="32" height="32" rx="8" fill="#DCFCE7" stroke="#86EFAC" strokeWidth="1"/>
            <path d="M14 20L18 24L26 16" stroke="#22C55E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>
      </motion.div>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center justify-start pt-32 md:pt-40 px-6">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-full bg-white text-sm text-gray-600 font-medium shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Introducing Marqly 3.0
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1 
          className="mt-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="block text-[clamp(2.5rem,6vw,4.5rem)] font-bold leading-[1.1] tracking-[-0.02em] text-gray-900">
            Bookmark manager,
          </span>
          <motion.span 
            className="block text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.1] tracking-[-0.01em] text-[#38A6F0]"
            style={{ 
              fontFamily: "Georgia, 'Times New Roman', serif",
              fontStyle: 'italic',
              fontWeight: 400
            }}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
          >
            revolutionized.
          </motion.span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          className="mt-6 text-center text-lg md:text-xl text-gray-500 max-w-lg leading-relaxed"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          Easy-to-use, Marqly lets you save, customize, and manage all your bookmarks and texts online like a breeze.
        </motion.p>

        {/* CTA */}
        <motion.div 
          className="mt-8 flex flex-col items-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          <motion.a 
            href="https://chromewebstore.google.com/detail/marqly-all-in-one-bookmar/kcadneobjofkppmekgadodnaojoehemc"
            className="group inline-flex items-center justify-center gap-2 bg-[#38A6F0] text-white text-base font-semibold py-3.5 px-8 rounded-full shadow-lg shadow-blue-400/25 hover:shadow-xl hover:shadow-blue-400/35 hover:bg-[#2d95db] transition-all duration-300"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
          >
            Get Started for Free
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="transition-transform group-hover:translate-x-0.5">
              <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.a>
          <motion.span 
            className="text-sm text-gray-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            No card required
          </motion.span>
        </motion.div>

        {/* Screenshot */}
        <motion.div 
          className="relative mt-16 w-full max-w-5xl px-4"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Shadow */}
          <motion.div 
            className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-[85%] h-12 bg-black/8 rounded-[50%] blur-2xl"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.1, duration: 0.6 }}
          />
          
          {/* Main screenshot container */}
          <motion.div 
            className="relative rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-2xl"
            style={{
              boxShadow: '0 25px 100px -12px rgba(0, 0, 0, 0.12), 0 10px 40px -10px rgba(0, 0, 0, 0.08)'
            }}
            initial={{ rotateX: 8 }}
            animate={{ rotateX: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <img 
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/bv4GiSyLCNdDgxNJAQ10wDg9rGs-4.png" 
              alt="Marqly App Interface"
              className="w-full h-auto"
              loading="eager"
            />
          </motion.div>

          {/* Floating card - right */}
          <motion.div 
            className="absolute top-[10%] right-[-10px] md:right-[2%] hidden sm:block"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <motion.div 
              className="bg-white rounded-xl shadow-lg border border-gray-100 p-3 flex items-center gap-3"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="w-9 h-9 bg-gradient-to-br from-[#38A6F0] to-[#2d8fd6] rounded-lg flex items-center justify-center">
                <svg width="18" height="18" viewBox="0 0 16 16" fill="none">
                  <path d="M8 2V14M2 8H14" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <span className="text-sm font-medium text-gray-700 pr-2">Install extension</span>
            </motion.div>
          </motion.div>

          {/* Small floating element - bottom left */}
          <motion.div
            className="absolute bottom-[12%] left-[-15px] md:left-[3%] hidden sm:block"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4, duration: 0.4, type: "spring" }}
          >
            <motion.div
              className="w-14 h-14"
              animate={{ rotate: [0, 5, 0], scale: [1, 1.05, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <svg viewBox="0 0 56 56" fill="none">
                <circle cx="28" cy="28" r="24" fill="#DBEAFE"/>
                <circle cx="28" cy="28" r="12" fill="#38A6F0" fillOpacity="0.3"/>
                <circle cx="28" cy="28" r="6" fill="#38A6F0" fillOpacity="0.6"/>
              </svg>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const DownloadCards = () => {
  return (
    <section className="bg-white py-20 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-12">
          {/* Badge */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center bg-white border border-[#e5e5e5] rounded-full px-4 py-2 mb-6 gap-2"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 0L7.34708 4.65292L12 6L7.34708 7.34708L6 12L4.65292 7.34708L0 6L4.65292 4.65292L6 0Z" fill="#8C65F7" />
            </svg>
            <span className="text-[14px] font-medium text-black">Install Marqly</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 0L7.34708 4.65292L12 6L7.34708 7.34708L6 12L4.65292 7.34708L0 6L4.65292 4.65292L6 0Z" fill="#8C65F7" />
            </svg>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-[48px] font-bold text-black leading-[1.2] mb-4"
          >
            Access Marqly<br />on any device
          </motion.h2>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 pb-20">
          {/* Website Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            whileHover={{ y: -5 }}
            className="bg-[#FFFFFF] border border-[#e5e5e5] rounded-[40px] pt-12 px-12 overflow-hidden flex flex-col justify-between shadow-sm"
          >
            <div>
              <h3 className="text-[36px] font-bold text-black mb-2">Website</h3>
              <p className="text-[18px] text-[#666666] mb-8">Access it from any browser</p>
              
              <a 
                href="https://chromewebstore.google.com/detail/marqly-all-in-one-bookmar/kcadneobjofkppmekgadodnaojoehemc"
                className="inline-flex items-center bg-black text-white rounded-full px-6 py-3 text-[16px] font-semibold gap-2 transition hover:opacity-90"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Install Extension
              </a>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-12 -mb-2 relative h-[280px] w-full"
            >
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/yxAMM3uZZWqRi0LbDytp6RePVtE-6.png" 
                alt="Marqly Desktop Interface" 
                fill
                className="object-contain object-bottom"
              />
            </motion.div>
          </motion.div>

            {/* Mobile App Card */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="bg-[#FFFFFF] border border-[#e5e5e5] rounded-[40px] pt-12 px-12 overflow-hidden flex flex-col justify-between shadow-sm"
            >
              <div>
                <h3 className="text-[36px] font-bold text-black mb-2">Mobile App</h3>
                <p className="text-[18px] text-[#666666] mb-8">Available for iOS</p>
                
                <div className="flex gap-3">
                  <a 
                    href="https://apps.apple.com/us/app/marqly-bookmark-manager/id6467652278"
                    className="inline-flex items-center bg-black text-white rounded-full px-6 py-3 text-[16px] font-semibold gap-2 transition hover:opacity-90"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.05 20.28c-.98.95-2.05 1.72-3.23 1.72s-1.55-.71-2.92-.71-1.78.71-2.92.71-2.28-.79-3.26-1.72c-1.95-1.91-3.41-5.38-3.41-8.52 0-3.08 1.63-5.28 3.32-5.28 1.25 0 2.21.78 2.92.78.73 0 1.84-.78 3.12-.78 1.1 0 2.45.54 3.23 1.71-2.61 1.54-2.19 5.09.43 6.13-.91 2.31-2.02 4.19-3.28 5.48zM12.03 5.07c-.45-3.01 2.13-5.12 4.96-5.07.13 3.11-2.73 5.42-4.96 5.07z" />
                    </svg>
                    iOS
                  </a>
                  <button 
                    disabled
                    className="inline-flex items-center bg-[#e8e8e8] text-[#888888] rounded-full px-6 py-3 text-[16px] font-semibold gap-2 cursor-not-allowed"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.523 15.3414C17.0673 15.3414 16.6971 14.9712 16.6971 14.5155C16.6971 14.0598 17.0673 13.6896 17.523 13.6896C17.9787 13.6896 18.3489 14.0598 18.3489 14.5155C18.3489 14.9712 17.9787 15.3414 17.523 15.3414ZM6.477 15.3414C6.0213 15.3414 5.6511 14.9712 5.6511 14.5155C5.6511 14.0598 6.0213 13.6896 6.477 13.6896C6.9327 13.6896 7.3029 14.0598 7.3029 14.5155C7.3029 14.9712 6.9327 15.3414 6.477 15.3414ZM17.892 10.3601L19.7915 7.0701C19.9298 6.8374 19.8519 6.5358 19.6192 6.3975C19.3865 6.2592 19.0849 6.3371 18.9466 6.5698L17.025 9.8967C15.5344 9.2155 13.8587 8.8413 12 8.8413C10.1413 8.8413 8.4656 9.2155 6.975 9.8967L5.0534 6.5698C4.9151 6.3371 4.6135 6.2592 4.3808 6.3975C4.1481 6.5358 4.0702 6.8374 4.2085 7.0701L6.108 10.3601C3.3915 11.8344 1.5543 14.6185 1.5034 17.8427H22.4966C22.4457 14.6185 20.6085 11.8344 17.892 10.3601Z" />
                    </svg>
                    Android
                  </button>
                </div>
              </div>
              
              <div className="mt-12 flex items-end justify-center relative h-[280px] w-full">
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="absolute left-1/2 -translate-x-[70%] bottom-0 w-[140px] h-[280px] z-10"
                >
                  <div className="relative w-full h-full rounded-[24px] border-[3px] border-[#1a1a1a] bg-white overflow-hidden">
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-12 h-3 bg-black rounded-full z-20" />
                    <Image 
                      src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/zRXWPqMQq4Kz3PQOJzlCotFl304-8.png" 
                      alt="Marqly App Mockup iOS" 
                      fill
                      className="object-cover"
                    />
                  </div>
                </motion.div>
                <motion.div 
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="absolute left-1/2 -translate-x-[30%] bottom-0 w-[120px] h-[240px] z-0"
                >
                  <div className="relative w-full h-full rounded-[20px] border-[3px] border-[#1a1a1a] bg-white overflow-hidden">
                    <Image 
                      src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/igCPRNh8kJjaXnkMiLC3Gpbko4-7.png" 
                      alt="Marqly App Mockup Android" 
                      fill
                      className="object-cover"
                    />
                  </div>
                </motion.div>
              </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default DownloadCards;
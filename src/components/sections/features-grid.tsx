import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const FeaturesGrid = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="features1" className="py-24 sm:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Section Heading */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-20"
        >
          <div className="w-16 h-16 bg-soft-blue border border-badge-border rounded-2xl flex items-center justify-center mb-8">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 5C5 3.89543 5.89543 3 7 3H17C18.1046 3 19 3.89543 19 5V21L12 17.5L5 21V5Z" fill="#2997ff" />
            </svg>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-black mb-6">
            The all-in-one<br />bookmark manager
          </h2>
          <p className="text-xl text-muted-foreground">
            Save and Organize Your Web Finds Seamlessly
          </p>
        </motion.div>

        {/* Features Grid Layout */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[minmax(0,auto)]"
        >
          
          {/* Card 1: Organize Like a Pro (Large Vertical) */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-4 bg-[#F8F9FA] rounded-[48px] border border-black/[0.05] p-10 flex flex-col justify-between overflow-hidden relative min-h-[600px]"
          >
            <div className="relative z-10 mb-8">
              <h3 className="text-2xl font-bold text-black mb-2">Organize Like a Pro</h3>
              <p className="text-[#666666]">Effortless organization, unmatched simplicity.</p>
            </div>
            <motion.div 
              whileHover={{ y: -10 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="flex-1 relative -mb-10 -mx-10 mt-4 rounded-tl-3xl border-t border-l border-black/[0.05] bg-white shadow-2xl overflow-hidden"
            >
              <Image 
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/X6Aa5sOkKY6vUFuanAadvnhD5z4-2.png" 
                alt="App Interface Mockup"
                width={2420}
                height={2668}
                className="w-full h-auto object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Right Column Grid (Remaining 8 columns) */}
          <div className="md:col-span-8 flex flex-col gap-6">
            
            {/* Card 2: Customizable Views (Wide Horizontal) */}
            <motion.div 
              variants={itemVariants}
              className="bg-[#f0f7ff] rounded-[48px] border border-black/[0.05] p-10 flex flex-col overflow-hidden min-h-[400px]"
            >
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-black mb-2">Customizable Views</h3>
                <p className="text-[#666666]">View your bookmarks your way</p>
              </div>
              <div className="relative flex-1 flex items-center justify-center mt-4">
                <div className="relative w-full max-w-[500px] h-full flex items-center">
                  {/* Stacked Cards Mockup */}
                  <motion.div 
                    initial={{ rotate: -5 }}
                    whileHover={{ rotate: -8, scale: 1.05, zIndex: 30 }}
                    className="absolute left-0 top-0 transition-all cursor-pointer"
                  >
                    <Image 
                      src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/xgEeUNcyWsNF0ZcWGZET9AERRCQ-3.png" 
                      alt="View 1"
                      width={500}
                      height={300}
                      className="card-shadow rounded-2xl"
                    />
                  </motion.div>
                  <motion.div 
                    initial={{ rotate: 2, x: "10%", y: "10%" }}
                    whileHover={{ rotate: 0, scale: 1.05, zIndex: 30 }}
                    className="absolute left-0 top-0 transition-all cursor-pointer"
                  >
                    <Image 
                      src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/iSA1SceunIgOPc9Vlzd59CikCdo-4.png" 
                      alt="View 2"
                      width={500}
                      height={300}
                      className="card-shadow rounded-2xl"
                    />
                  </motion.div>
                  <motion.div 
                    initial={{ rotate: -3, x: "20%", y: "20%" }}
                    whileHover={{ rotate: -5, scale: 1.05, zIndex: 30 }}
                    className="absolute left-0 top-0 transition-all cursor-pointer"
                  >
                    <Image 
                      src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/mzi8yIIlC650xtT7yYfrrERMjJg-5.png" 
                      alt="View 3"
                      width={500}
                      height={300}
                      className="card-shadow rounded-2xl"
                    />
                  </motion.div>
                  <motion.div 
                    initial={{ rotate: 4, x: "30%", y: "30%" }}
                    whileHover={{ rotate: 2, scale: 1.05, zIndex: 30 }}
                    className="absolute left-0 top-0 transition-all cursor-pointer"
                  >
                    <Image 
                      src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/tJPQbhR5NpiuNudEI8KRKL05Lc-6.png" 
                      alt="View 4"
                      width={500}
                      height={300}
                      className="card-shadow rounded-2xl"
                    />
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Bottom Row (2 Equal Cards) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1">
              
              {/* Card 3: Personalize (Square) */}
              <motion.div 
                variants={itemVariants}
                className="bg-[#f1fbf4] rounded-[48px] border border-black/[0.05] p-10 flex flex-col justify-between overflow-hidden min-h-[350px]"
              >
                <div className="flex gap-4 mb-8">
                  {[1, 2, 3].map((i) => (
                    <motion.div 
                      key={i}
                      whileHover={{ y: -5, scale: 1.1 }}
                      className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center border border-black/[0.03]"
                    >
                      <div className={`w-6 h-6 rounded-md ${i === 1 ? 'bg-[#A7F3D0]' : i === 2 ? 'bg-[#C4B5FD]' : 'bg-[#BAE6FD]'}`}></div>
                    </motion.div>
                  ))}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-black mb-2">Personalize to Your Liking</h3>
                  <p className="text-[#666666] text-sm leading-relaxed">
                    Tailored experience: custom boards, icons, a seamless browsing experience
                  </p>
                </div>
              </motion.div>

              {/* Card 4: Highlights (Square - Notebook Style) */}
              <motion.div 
                variants={itemVariants}
                className="bg-[#f8f6ff] rounded-[48px] border border-black/[0.05] p-10 flex flex-col justify-between overflow-hidden min-h-[350px] relative"
              >
                <div>
                  <h3 className="text-2xl font-bold text-black mb-2">Highlights</h3>
                  <p className="text-[#666666] text-sm mb-6">Highlight and save texts on the web, easily.</p>
                </div>
                
                {/* Notebook Paper UI */}
                <motion.div 
                  whileHover={{ rotate: 0, scale: 1.02 }}
                  className="relative bg-white rounded-xl p-6 shadow-sm border border-black/[0.05] rotate-[2deg] transform-gpu transition-transform"
                >
                  <div className="absolute top-0 bottom-0 left-6 w-[1px] bg-red-200"></div>
                  <div className="space-y-4 pt-2">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="h-[1px] bg-blue-100 w-full"></div>
                    ))}
                  </div>
                  <div className="relative mt-2">
                    <p className="font-medium text-black text-sm leading-relaxed py-1 italic relative inline">
                      <motion.span 
                        initial={{ backgroundSize: "0% 100%" }}
                        whileInView={{ backgroundSize: "100% 100%" }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="bg-pink-100/60 relative z-10 px-1 bg-no-repeat bg-left"
                      >
                        Everyone thinks of changing the world, but no one thinks of changing himself.
                      </motion.span>
                    </p>
                    <p className="text-right text-xs text-muted-foreground mt-4">— Tolstoy</p>
                  </div>
                </motion.div>
              </motion.div>
              
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesGrid;
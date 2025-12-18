import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const DownloadCards: React.FC = () => {
  return (
    <section className="bg-white py-20 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 border border-[#e5e5e5] rounded-full px-4 py-2 mb-6"
          >
            ✨ Install Marqly
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[48px] font-bold leading-tight text-black"
          >
            Access Marqly<br />on any device
          </motion.h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6">

          {/* Website Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="bg-white border border-[#e5e5e5] rounded-[40px] p-12 flex flex-col justify-between overflow-hidden"
          >
            <div>
              <h3 className="text-[36px] font-bold mb-2 text-black">
                Website
              </h3>
              <p className="text-[18px] text-[#666] mb-8">
                Access it from any browser
              </p>

              <a
                href="https://chromewebstore.google.com/detail/marqly-all-in-one-bookmar/kcadneobjofkppmekgadodnaojoehemc"
                className="inline-flex bg-black text-white rounded-full px-6 py-3 font-semibold"
              >
                Install Extension
              </a>
            </div>

            <div className="mt-12 relative h-[280px]">
              <Image
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/yxAMM3uZZWqRi0LbDytp6RePVtE-6.png"
                alt="Marqly Website"
                fill
                className="object-contain object-bottom"
              />
            </div>
          </motion.div>

          {/* Mobile App Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            whileHover={{ y: -5 }}
            className="bg-white border border-[#e5e5e5] rounded-[40px] p-12 flex flex-col justify-between overflow-hidden"
          >
            <div>
              <h3 className="text-[36px] font-bold mb-2 text-black">
                Mobile App
              </h3>
              <p className="text-[18px] text-[#666] mb-8">
                Available for iOS
              </p>

              <div className="flex gap-3">
                <a
                  href="https://apps.apple.com/us/app/marqly-bookmark-manager/id6467652278"
                  className="inline-flex items-center bg-black text-white rounded-full px-6 py-3 font-semibold"
                >
                  iOS
                </a>

                <button
                  disabled
                  className="inline-flex items-center bg-[#f1f1f1] text-[#999] rounded-full px-6 py-3 font-semibold cursor-not-allowed"
                >
                  Android
                </button>
              </div>
            </div>

            {/* Phones (cut by card bottom) */}
            <div className="relative mt-12 h-[360px] w-full">

              {/* Back phone */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 }}
                className="absolute left-1/2 -translate-x-[52%] bottom-[-80px] w-[190px] h-[300px] z-0"
              >
                <div className="relative w-full h-full rounded-[26px] border-[3px] border-black bg-white overflow-hidden">
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-12 h-3 bg-black rounded-full z-20" />
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/zRXWPqMQq4Kz3PQOJzlCotFl304-8.png"
                    alt="Marqly App Back"
                    fill
                    className="object-cover"
                  />
                </div>
              </motion.div>

              {/* Front phone */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 }}
                className="absolute left-1/2 -translate-x-[32%] bottom-[-110px] w-[165px] h-[260px] z-10"
              >
                <div className="relative w-full h-full rounded-[22px] border-[3px] border-black bg-white overflow-hidden">
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-14 h-4 bg-black rounded-full z-20" />
                  <Image
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/igCPRNh8kJjaXnkMiLC3Gpbko4-7.png"
                    alt="Marqly App Front"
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

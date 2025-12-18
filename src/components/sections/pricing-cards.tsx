import React from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

interface PricingCardsProps {
  billingCycle: "monthly" | "annually";
}

const PricingCards: React.FC<PricingCardsProps> = ({ billingCycle }) => {
  const freeFeatures = [
    "Up to 50 bookmarks",
    "Basic Search",
    "Bookmark Preview",
    "Bookmark Tags",
    "Access on Mobile, Tablet",
    "Unlimited Devices",
  ];

  const proFeatures = [
    "Unlimited bookmarks",
    "Super Fast Search",
    "Fast Web Preview",
    "Bookmark Preview",
    "Bookmark Tags",
    "Boards / Collections",
    "Highlights & Notes",
    "Read Mode",
    "Smart Sorting",
    "Unlimited Devices",
    "Access anywhere",
    "Priority support by email",
  ];

  return (
    <section className="w-full bg-white py-10 md:py-20 flex justify-center px-6">
      <div className="w-full max-w-[1440px] grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Free Plan Card */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          whileHover={{ y: -5 }}
          className="bg-white rounded-[24px] border border-[#E5E5E5] p-10 flex flex-col h-full shadow-[0px_10px_30px_rgba(0,0,0,0.05)]"
        >
          <div className="flex flex-col gap-4 mb-8">
            <div className="flex flex-col gap-2">
              <h3 className="text-[32px] font-semibold font-display text-black leading-[1.3]">
                Free Plan
              </h3>
              <div className="text-[48px] font-bold font-display text-black leading-[1.2]">
                $0
              </div>
            </div>
            <a
              href="https://app.marqly.com"
              className="mt-4 w-full bg-white border border-[#E5E5E5] text-black font-semibold py-4 px-6 rounded-[12px] text-center btn-transition hover:bg-gray-50 flex items-center justify-center text-[16px]"
            >
              Start for Free
            </a>
          </div>

          <div className="flex flex-col gap-4">
            {freeFeatures.map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                className="flex items-center gap-3"
              >
                <div className="w-5 h-5 flex items-center justify-center rounded-full bg-[#E8F5E9] flex-shrink-0">
                  <Check className="w-3 h-3 text-[#4CAF50] stroke-[3]" />
                </div>
                <span className="text-[16px] text-[#666666] leading-[1.6]">
                  {feature}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Pro Plan Card */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          whileHover={{ y: -5 }}
          className="bg-white rounded-[24px] border border-[#E5E5E5] p-10 flex flex-col h-full shadow-[0px_10px_30px_rgba(0,0,0,0.05)]"
        >
          <div className="flex flex-col gap-4 mb-8">
            <div className="flex flex-col gap-2">
              <h3 className="text-[32px] font-semibold font-display text-black leading-[1.3]">
                Pro Plan
              </h3>
                <div className="text-[48px] font-bold font-display text-black leading-[1.2]">
                  ${billingCycle === "monthly" ? "8" : "69"}
                  <span className="text-[20px] font-normal text-[#666666]">
                    /{billingCycle === "monthly" ? "month" : "year"}
                  </span>
                </div>
            </div>
            <a
              href="https://app.marqly.com"
              className="mt-4 w-full bg-[#2096ED] text-white font-semibold py-4 px-6 rounded-[12px] text-center btn-transition hover:opacity-90 flex items-center justify-center text-[16px]"
            >
              Get Started
            </a>
          </div>

          <div className="flex flex-col gap-4">
            {proFeatures.map((feature, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * index }}
                className="flex items-center gap-3"
              >
                <div className="w-5 h-5 flex items-center justify-center rounded-full bg-[#E8F5E9] flex-shrink-0">
                  <Check className="w-3 h-3 text-[#4CAF50] stroke-[3]" />
                </div>
                <span className="text-[16px] text-[#666666] leading-[1.6]">
                  {feature}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingCards;
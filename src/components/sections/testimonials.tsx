import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: 'Adrian',
    text: 'Fantastic way to organize bookmarks. Highly recommended!',
    avatar:
      'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/HdxMAOjEJY0eVOjFiSGiXFoi5vA-8.png',
    bgColor: '#e8f5ff',
  },
  {
    name: 'Chenten',
    text:
      'Great bookmarking tool with a user friendly interface, absolutely a great way to save your bookmarks.',
    avatar:
      'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/QN0uDRAZHZ9OUKufDBNiN6DlP4w-9.png',
    bgColor: '#e1f6e6',
  },
  {
    name: 'Tina',
    text:
      'I love the simplicity of Marqly. It allows me to manage all of my bookmarks in a single place.',
    avatar:
      'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/Rc5TvNDrbvc1LvIuCtrkhLh4uoQ-10.png',
    bgColor: '#ffe4e9',
  },
];

// делаем длинную ленту
const items = [...testimonials, ...testimonials, ...testimonials, ...testimonials];

const Testimonials = () => {
  return (
    <section className="bg-[#f1fbf4] py-[120px] overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6 text-center">
        <h2 className="text-[56px] font-bold mb-4">Loved by people.</h2>
        <p className="text-[#666] mb-12">
          What do people think about our product
        </p>

        <a
          href="https://app.marqly.com"
          className="inline-flex items-center justify-center mb-20 px-8 h-[50px] rounded-full bg-[#2997ff] text-white font-semibold"
        >
          Sign up now →
        </a>
      </div>

      {/* SLIDER */}
      <div className="relative w-full overflow-hidden">
        {/* fade edges */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-[120px] bg-gradient-to-r from-[#f1fbf4] to-transparent z-10" />
        <div className="pointer-events-none absolute right-0 top-0 h-full w-[120px] bg-gradient-to-l from-[#f1fbf4] to-transparent z-10" />

        <motion.div
          className="flex gap-8"
          animate={{ x: ['0%', '-50%'] }}
          transition={{
            duration: 35,
            ease: 'linear',
            repeat: Infinity,
          }}
          style={{ width: 'max-content' }}
        >
          {items.map((t, i) => (
            <div
              key={i}
              className="w-[480px] shrink-0 bg-white rounded-[40px] p-10 flex gap-6 shadow-[0_10px_40px_rgba(0,0,0,0.04)]"
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center shrink-0"
                style={{ backgroundColor: t.bgColor }}
              >
                <Image
                  src={t.avatar}
                  alt={t.name}
                  width={80}
                  height={80}
                />
              </div>

              <div>
                <p className="italic text-[#444] text-[18px] leading-[1.6] mb-2 line-clamp-3">
                  “{t.text}”
                </p>
                <span className="font-bold text-[18px]">{t.name}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;

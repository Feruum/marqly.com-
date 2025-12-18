import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const testimonials = [
  {
    name: "Adrian",
    text: "Fantastic way to organize bookmarks. Highly recommended!",
    avatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/HdxMAOjEJY0eVOjFiSGiXFoi5vA-8.png",
  },
  {
    name: "Chenten",
    text: "Great bookmarking tool with a user friendly interface , Absolutely a great way to save your bookmarks",
    avatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/QN0uDRAZHZ9OUKufDBNiN6DlP4w-9.png",
  },
  {
    name: "Tina",
    text: "I love the simplicity of Marqly. It allows me to manage all of my bookmarks in a single place.",
    avatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/Rc5TvNDrbvc1LvIuCtrkhLh4uoQ-10.png",
  },
];

const Testimonials = () => {
  // Triple the testimonials for a seamless infinite loop
  const duplicatedTestimonials = [...testimonials, ...testimonials, ...testimonials];

  return (
    <section className="bg-[#f1fbf4] py-[120px] px-6 overflow-hidden">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col items-center text-center">
          <h2 className="text-[56px] font-bold text-black mb-4 leading-[1.2] tracking-[-0.01em]">
            Loved by people.
          </h2>
          <p className="text-[16px] text-[#666666] mb-8 leading-[1.6]">
            What do people think about our product
          </p>
          
          <a
            href="https://app.marqly.com"
            className="bg-[#2997ff] text-white text-[16px] font-semibold px-8 py-3 rounded-full hover:opacity-90 transition-opacity mb-16 flex items-center justify-center h-[50px] min-w-[160px]"
          >
            Sign up now -&gt;
          </a>

          <div className="w-screen relative left-[50%] right-[50%] ml-[-50vw] mr-[-50vw] overflow-hidden">
            <motion.div 
              className="flex gap-6 py-4"
              animate={{
                x: ["-33.33%", "0%"]
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{ width: "fit-content" }}
            >
              {duplicatedTestimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="w-[350px] flex-shrink-0 bg-white p-6 rounded-[24px] flex items-center gap-4 text-left shadow-[0px_4px_20px_rgba(0,0,0,0.05)] border border-[rgba(0,0,0,0.08)]"
                >
                  <div className="flex-shrink-0 w-12 h-12 relative overflow-hidden rounded-full bg-[#f1fbf4]">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      width={48}
                      height={48}
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <p className="text-[14px] text-[#666666] leading-[1.5] line-clamp-2 italic">
                      {testimonial.text}
                    </p>
                    <span className="text-[14px] font-bold text-black mt-1">
                      {testimonial.name}
                    </span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
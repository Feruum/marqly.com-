import React from 'react';

const BlogHeader = () => {
  return (
    <section className="w-full bg-white pt-[120px] pb-[60px] flex flex-col items-center justify-center">
      <div className="container mx-auto px-6 max-w-[1200px]">
        <div className="flex flex-col items-center">
          <h1 
            className="text-[64px] font-[800] leading-[1.1] tracking-[-0.02em] text-black text-center m-0"
            style={{ 
              fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
              WebkitFontSmoothing: 'antialiased'
            }}
          >
            Blog
          </h1>
        </div>
      </div>
    </section>
  );
};

export default BlogHeader;
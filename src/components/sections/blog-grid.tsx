import React from 'react';
import Image from 'next/image';

const BLOG_POSTS = [
  {
    id: 1,
    title: 'Beyond Browser Bookmarks: Why a Dedicated Manager Like Marqly is Your Productivity Secret Weapon',
    date: 'Apr 13, 2025',
    tags: ['Basics', 'Pro Tips'],
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/tpET11TER3W7hcbflBWuHhy5AUU-1.png',
    link: '/blog/beyond-browser-bookmarks-why-a-dedicated-manager-like-marqly-is-your-productivity-secret-weapon',
  },
  {
    id: 2,
    title: 'How to Manage Your Internet Info Like a Pro in 2025',
    date: 'Apr 13, 2025',
    tags: ['Basics', 'Pro Tips'],
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/DfYGjSmPYoDciQsZumxqh3vWok-2.png',
    link: '/blog/how-to-manage-your-internet-info-like-a-pro-in-2025',
  },
  {
    id: 3,
    title: 'How to Manage Bookmarks Efficiently: A Step-by-Step Guide',
    date: 'Apr 13, 2025',
    tags: ['Basics', 'Pro Tips'],
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/x4KbEzY0tScD7DFMcGDVfpjYrIg-3.jpg',
    link: '/blog/how-to-manage-bookmarks-efficiently-a-step-by-step-guide',
  },
  {
    id: 4,
    title: 'Why Marqly is the Best Bookmark Manager for 2025',
    date: 'Apr 13, 2025',
    tags: ['Basics'],
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/crmZQR872axTSgHpxtUrfsZjl1Y-4.jpg',
    link: '/blog/why-marqly-is-the-best-bookmark-manager-for-2025',
  },
  {
    id: 5,
    title: 'Top 5 Bookmark Managers in 2025',
    date: 'Dec 14, 2024',
    tags: ['Pro Tips'],
    image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-marqly-com/assets/images/taM6b9A4Ts2lnBZkUFBG6cZmk-5.webp',
    link: '/blog/top-5-bookmark-managers-in-2025',
  },
];

const BlogGrid = () => {
  return (
    <section className="bg-white py-[80px] px-5 sm:px-10 lg:px-20">
      <div className="container mx-auto max-w-[900px]">
        {/* Section Heading */}
        <div className="mb-12">
          <h1 className="text-[48px] font-[800] leading-[1.1] tracking-[-0.02em] text-black">
            Blog
          </h1>
        </div>

        {/* Blog Posts List */}
        <div className="flex flex-col gap-8">
          {BLOG_POSTS.map((post) => (
            <a
              key={post.id}
              href={post.link}
              className="group flex items-start gap-6 cursor-pointer transition-all duration-200"
            >
              {/* Thumbnail */}
              <div className="relative w-[180px] h-[120px] flex-shrink-0 overflow-hidden rounded-[12px] border border-[#EEEEEE]">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  style={{ objectFit: 'cover' }}
                  className="transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>

              {/* Text Content */}
              <div className="flex-1 flex flex-col justify-center min-h-[120px]">
                {/* Title */}
                <h6 className="text-[18px] font-[700] leading-[1.4] text-black mb-1 line-clamp-3 transition-colors duration-200 group-hover:text-[#2196F3]">
                  {post.title}
                </h6>
                
                {/* Date */}
                <span className="text-[14px] leading-[1.6] text-[#9E896A]">
                  {post.date}
                </span>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 items-center flex-shrink-0">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-[#F5F5F5] text-[#666666] text-[13px] font-[500] px-4 py-2 rounded-[8px] transition-colors duration-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogGrid;
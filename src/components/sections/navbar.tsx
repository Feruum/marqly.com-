import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const pathname = usePathname();

  return (
    <header className="relative w-full h-[64px] flex items-center justify-center bg-white z-50">
      <div className="w-full max-w-[1440px] px-10 flex items-center justify-between">
        {/* Navigation Left Items */}
        <nav className="flex items-center gap-[32px]">
          <Link 
            href="/" 
            className={`text-[14px] font-medium transition-colors ${pathname === '/' ? 'text-black' : 'text-[#666666] hover:text-[#000000]'}`}
          >
            Home
          </Link>
          <Link 
            href="/pricing" 
            className={`text-[14px] font-medium transition-colors ${pathname === '/pricing' ? 'text-black' : 'text-[#666666] hover:text-[#000000]'}`}
          >
            Pricing
          </Link>
          <Link 
            href="/extension" 
            className={`text-[14px] font-medium px-4 py-2 rounded-full transition-colors ${pathname === '/extension' ? 'bg-[#F2F2F2] text-black' : 'text-[#666666] hover:text-[#000000]'}`}
          >
            Extension
          </Link>
          <a 
            href="#" 
            className="text-[14px] font-medium text-[#666666] hover:text-[#000000] transition-colors"
          >
            Help
          </a>
          <Link 
            href="/blog" 
            className={`text-[14px] font-medium transition-colors ${pathname === '/blog' ? 'text-black' : 'text-[#666666] hover:text-[#000000]'}`}
          >
            Blog
          </Link>
        </nav>

        {/* Centered Logo */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <Link href="/" className="block">
            <Image 
              src="https://framerusercontent.com/images/hkZ7o9s2iJ5UbKZGZTPxMKTSQ.svg" 
              alt="Marqly Logo" 
              width={69} 
              height={32}
              priority
            />
          </Link>
        </div>

        {/* Navigation Right Items (CTAs) */}
        <div className="flex items-center gap-[12px]">
          <a 
            href="https://chromewebstore.google.com/detail/marqly-all-in-one-bookmar/kcadneobjofkppmekgadodnaojoehemc" 
            target="_blank"
            rel="noopener noreferrer"
            className="text-[14px] font-semibold text-[#000000] border border-[#e5e5e5] px-[24px] py-[10px] rounded-full hover:bg-[#f7f7f7] transition-all"
          >
            Install Extension
          </a>
          <Link 
            href="/signin" 
            className="text-[14px] font-semibold text-white bg-[#38A6F0] px-[24px] py-[10px] rounded-full hover:brightness-110 transition-all"
          >
            Sign in
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
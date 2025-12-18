import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="w-full bg-white pt-20">
      <div className="container max-w-[1440px] px-10 mx-auto">
        {/* Main Footer Block */}
        <div className="bg-[#050505] rounded-[40px] px-[80px] py-[80px] text-white flex flex-col md:flex-row justify-between items-start gap-12">
          
          {/* Brand Column */}
          <div className="flex flex-col gap-8 max-w-[280px]">
            <div className="flex flex-col gap-4">
              <div className="w-[120px] h-auto">
                <Link href="/">
                  <img 
                    src="https://framerusercontent.com/images/ZrIeQyF9PKldcjj5pZPDamKvJDg.svg" 
                    alt="Marqly Logo" 
                    className="w-full h-auto brightness-0 invert"
                  />
                </Link>
              </div>
              <p className="text-[18px] leading-[1.6] text-white font-normal">
                Save and organize the web.
              </p>
            </div>
            
            {/* Social Icons */}
            <div className="flex items-center gap-4">
              <a 
                href="https://twitter.com/getmarqly" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-[#38a6f0] transition-colors duration-200"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a 
                href="https://www.facebook.com/profile.php?id=100088234261663" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 hover:bg-[#38a6f0] transition-colors duration-200 overflow-hidden relative"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.325v21.351C0 23.403.597 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.728 0 1.325-.597 1.325-1.324V1.325C24 .597 23.403 0 22.675 0z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Links Columns Container */}
          <div className="flex flex-col sm:flex-row gap-20 lg:gap-32">
            {/* Category: Marqly */}
            <div className="flex flex-col gap-6">
              <h4 className="text-[16px] font-bold tracking-tight text-white">Marqly</h4>
              <ul className="flex flex-col gap-4">
                <li>
                  <Link href="/#features1" className="text-[14px] text-white/70 hover:text-white transition-colors duration-200">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="/pricing" className="text-[14px] text-white/70 hover:text-white transition-colors duration-200">
                    Pricing
                  </Link>
                </li>
                <li>
                  <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors duration-200">
                    Contact us
                  </a>
                </li>
              </ul>
            </div>

            {/* Category: Download */}
            <div className="flex flex-col gap-6">
              <h4 className="text-[16px] font-bold tracking-tight text-white">Download</h4>
              <ul className="flex flex-col gap-4">
                <li>
                  <Link href="/extension" className="text-[14px] text-white/70 hover:text-white transition-colors duration-200">
                    Browser extension
                  </Link>
                </li>
                <li>
                  <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors duration-200">
                    Firefox extension
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors duration-200">
                    Edge extension
                  </a>
                </li>
                <li>
                  <a href="#" className="text-[14px] text-white/70 hover:text-white transition-colors duration-200">
                    Safari extension
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="py-10 flex flex-col md:flex-row justify-between items-center bg-white">
          <p className="text-[14px] text-[#666666]">
            © 2024 Marqly.com All rights reserved.
          </p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <a href="#" className="text-[14px] text-[#000000] hover:text-[#38a6f0] transition-colors duration-200 underline underline-offset-4 decoration-black/10">
              Terms of Use
            </a>
            <a href="#" className="text-[14px] text-[#000000] hover:text-[#38a6f0] transition-colors duration-200 underline underline-offset-4 decoration-black/10">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
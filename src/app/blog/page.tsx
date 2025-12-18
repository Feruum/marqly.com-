"use client";

import Navbar from "@/components/sections/navbar";
import BlogGrid from "@/components/sections/blog-grid";
import Footer from "@/components/sections/footer";

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="pt-[80px]">
        <BlogGrid />
        <Footer />
      </div>
    </div>
  );
}

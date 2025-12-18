import React from 'react';
import Image from 'next/image';

const SignInCard = () => {
  return (
    <div className="flex items-center justify-center min-h-screen mesh-gradient font-sans">
      {/* Top right sign up button */}
      <a
        href="/signup"
        className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-white border border-[#e2e8f0] px-4 py-2 text-sm font-normal text-foreground absolute right-4 top-4 md:right-8 md:top-8 transition-colors hover:bg-[#f8fafc]"
      >
        Sign up
      </a>

      {/* Main Login Card */}
      <div className="ContentMain bg-white border border-[#e2e8f0] w-full max-w-[480px] p-12 px-16 rounded-[20px] shadow-lg ring-[8px] ring-white/40 flex flex-col items-center">
        
        {/* Marqly Blue Bookmark Icon Container */}
        <div className="mb-6">
          <Image
            src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-app-marqly-com/assets/icons/fav_large-2.png"
            alt="Marqly Logo"
            width={36}
            height={36}
            className="object-contain"
          />
        </div>

        {/* Header Section */}
        <div className="flex flex-col text-center space-y-2 mb-8">
          <h1 className="text-2xl font-semibold tracking-tight text-[#020617]">Log In</h1>
          <p className="text-sm text-[#64748b]">Save and Organize the Web</p>
        </div>

        {/* Content Section */}
        <div className="w-full sm:w-[350px] space-y-6">
          {/* Social Auth Group */}
          <div className="grid gap-2">
            <button className="capsule-button w-full border border-[#e2e8f0] bg-white text-sm font-normal text-[#020617] hover:bg-[#f8fafc]">
              <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
              </svg>
              Continue with Google
            </button>
            <button className="capsule-button w-full border border-[#e2e8f0] bg-white text-sm font-normal text-[#020617] hover:bg-[#f8fafc]">
              <svg className="w-4 h-4 mr-2" viewBox="0 0 384 512" fill="currentColor">
                <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 21.8-88.5 21.8-11.4 0-51.1-20.8-83.6-20.8-42.3 0-82.9 24.5-104.5 62.4-44.5 78.1-11.4 193.3 32.6 256.3 21.5 31 46.4 65.4 79.8 64.3 32.2-1.1 44.5-21.3 83.8-21.3 38.4 0 49.3 21.3 83.1 20.6 33.6-.7 55.4-30.8 76.9-61.6 25.1-36.1 35.1-71.1 35.4-72.9-.8-.4-68.4-26.1-68.7-104zM224 81c14.2-17.7 23.8-42.3 21.2-66.7-21.1 1-46.6 14.3-61.8 32-13.6 15.6-25.5 40.5-22.3 64.1 23.5 1.9 47.1-11.6 62.9-29.4z" />
              </svg>
              Continue with Apple
            </button>
          </div>

          {/* Separator */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-[#e2e8f0]"></span>
            </div>
            <div className="relative flex justify-center text-[10px] uppercase font-medium tracking-wider">
              <span className="bg-white px-2 text-[#64748b]">Or continue with email</span>
            </div>
          </div>

          {/* Form */}
          <form id="user-form" className="grid gap-4">
            <div className="grid gap-1">
              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                className="flex h-10 w-full rounded-lg border border-[#e2e8f0] bg-white px-3 py-2 text-sm text-[#020617] font-light outline-none ring-offset-background placeholder:text-[#64748b] focus:border-slate-400 focus:shadow-sm"
              />
            </div>
            <button
              type="submit"
              className="capsule-button w-full bg-[#1d9bf0] text-white text-sm font-medium hover:bg-[#1a8cd8] transition-colors"
            >
              Sign in with email
            </button>
            <div className="text-center pt-2">
              <a
                href="/forgot-password"
                className="text-sm text-[#64748b] hover:text-[#1d9bf0] transition-colors underline-offset-4 hover:underline"
              >
                Forgot password?
              </a>
            </div>
          </form>

          {/* Legal Footer */}
          <p className="text-center text-xs text-[#64748b] leading-relaxed">
            By clicking continue, you agree to our{' '}
            <a href="https://marqly.com/terms-of-use/" className="underline underline-offset-4 hover:text-[#1d9bf0]">
              Terms of Service
            </a>{' '}
            and{' '}
            <a href="https://marqly.com/terms-of-use/" className="underline underline-offset-4 hover:text-[#1d9bf0]">
              Privacy Policy
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignInCard;
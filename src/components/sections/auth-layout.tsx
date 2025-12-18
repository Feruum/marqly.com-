import React from 'react';
import Image from 'next/image';

const AuthLayout = () => {
  return (
    <div className="mesh-gradient relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Top Right Navigation Overlay */}
      <a
        href="/signup"
        className="absolute top-4 right-4 md:top-8 md:right-8 bg-white border border-border px-4 py-2 rounded-full text-[16px] font-normal hover:bg-slate-50 transition-colors z-50 flex items-center justify-center min-w-[91px] h-[40px]"
      >
        Sign up
      </a>

      {/* Main Authentication Card */}
      <div 
        className="ContentMain relative z-10 bg-white border border-slate-200 w-full max-w-[480px] p-12 px-16 rounded-[20px] shadow-lg ring-[8px] ring-white ring-opacity-40 animate-in fade-in zoom-in duration-300 mx-4"
        style={{
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
        }}
      >
        {/* Brand Logo Section */}
        <div className="relative z-20 flex items-center justify-center mx-auto mb-6 gap-2">
          <div className="w-[36px] h-[36px] relative">
            <Image
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/526e5f86-85da-4f97-8d7f-1a189719b202-app-marqly-com/assets/icons/fav-1.png"
              alt="Marqly Logo"
              width={36}
              height={36}
              priority
            />
          </div>
        </div>

        {/* Content Section */}
        <div className="mx-auto w-full max-w-[350px] flex flex-col items-center">
          <div className="flex flex-col text-center space-y-2 mb-8">
            <h1 className="text-[24px] font-semibold tracking-tight text-[#020617]">Log In</h1>
            <p className="text-[14px] text-slate-500">Save and Organize the Web</p>
          </div>

          <div className="grid gap-6 w-full">
            {/* Social Group */}
            <div className="grid gap-2">
              <button className="capsule-button w-full border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center gap-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="currentColor"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                  />
                  <path
                    fill="currentColor"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Continue with Google
              </button>
              <button className="capsule-button w-full border border-slate-200 bg-white hover:bg-slate-50 flex items-center justify-center gap-2">
                <svg className="w-5 h-5 mb-0.5" viewBox="0 0 24 24">
                  <path
                    fill="currentColor"
                    d="M17.05 20.28c-.96.95-2.04 1.72-3.23 1.72-1.16 0-1.54-.73-2.92-.73-1.36 0-1.84.71-2.92.73-1.12 0-2.31-.83-3.27-1.78C2.7 18.2 1.5 15.65 1.5 12.86c0-4.32 2.75-6.68 5.4-6.68 1.45 0 2.44.8 3.23.8.76 0 2-.85 3.52-.85 1.45 0 3.55.53 4.85 2.22-3.15 1.6-2.63 6.13.25 7.42-.64 1.75-1.7 3.51-3.2 4.51zM11.97 5.75c-.17-1.78 1.15-3.5 2.8-4.25.18 1.78-1.18 3.44-2.8 4.25z"
                  />
                </svg>
                Continue with Apple
              </button>
            </div>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-slate-200"></span>
              </div>
              <div className="relative flex justify-center text-[12px] uppercase">
                <span className="px-2 bg-white text-slate-500 font-medium tracking-wide">
                  Or continue with email
                </span>
              </div>
            </div>

            {/* Email Form */}
            <form id="user-form" className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                className="flex h-10 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-[14px] font-light outline-none ring-offset-background transition-all placeholder:text-slate-400 focus:border-slate-400 focus:shadow-sm disabled:cursor-not-allowed disabled:opacity-50"
                required
              />
              <button
                type="submit"
                className="capsule-button w-full bg-[#1d9bf0] text-white hover:bg-[#1a8cd8] text-[14px] font-medium"
              >
                Sign in with email
              </button>
              
              <div className="w-full flex justify-center mt-2">
                <a
                  href="/forgot-password"
                  className="text-[14px] text-slate-500 hover:text-[#1d9bf0] hover:underline underline-offset-4 transition-colors px-4 py-2"
                >
                  Forgot password?
                </a>
              </div>
            </form>
          </div>

          {/* Legal Footer */}
          <p className="px-8 mt-8 text-[12px] text-center text-slate-500 leading-relaxed">
            By clicking continue, you agree to our{' '}
            <a
              className="underline underline-offset-4 hover:text-[#1d9bf0] transition-colors"
              href="https://marqly.com/terms-of-use/"
            >
              Terms of Service
            </a>{' '}
            and{' '}
            <a
              className="underline underline-offset-4 hover:text-[#1d9bf0] transition-colors"
              href="https://marqly.com/terms-of-use/"
            >
              Privacy Policy
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
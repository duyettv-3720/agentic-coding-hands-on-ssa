'use client';

import { useState } from 'react';
import Image from 'next/image';
import { createClient } from '@/lib/supabase/client';
import { ROUTES } from '@/lib/routes';
import type { LoginButtonProps } from '@/types/login';

export default function LoginButton({ disabled = false }: LoginButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = async () => {
    if (isLoading || disabled) return;
    setIsLoading(true);
    try {
      const supabase = createClient();
      await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}${ROUTES.AUTH_CALLBACK}`,
        },
      });
    } catch {
      setIsLoading(false);
    }
  };

  const isDisabled = isLoading || disabled;

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isDisabled}
      aria-label="Login with Google"
      className={[
        'w-full lg:w-76.25 h-15 rounded-lg flex flex-row items-center gap-2 px-6 py-4',
        'bg-[#FFEA9E]',
        'hover:bg-[#FFE070] active:bg-[#FFD84D]',
        'focus:outline-2 focus:outline-[#FFEA9E] focus:outline-offset-2',
        'transition-colors',
        isDisabled
          ? 'opacity-70 cursor-not-allowed pointer-events-none'
          : 'cursor-pointer',
      ].join(' ')}
    >
      {/* Label */}
      <span
        className="w-56.25 text-[#00101A] text-[22px] font-bold leading-7 tracking-normal text-center"
        style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
      >
        LOGIN With Google
      </span>

      {/* Google icon / spinner */}
      {isLoading ? (
        <svg
          aria-hidden="true"
          className="w-6 h-6 animate-spin text-[#00101A]"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z"
          />
        </svg>
      ) : (
        <Image
          src="/login/icons/google.png"
          alt=""
          aria-hidden="true"
          width={24}
          height={24}
          className="shrink-0"
        />
      )}
    </button>
  );
}

import Image from 'next/image';
import LoginButton from './LoginButton';
import ErrorMessage from './ErrorMessage';
import type { LoginCoverContentProps } from '@/types/login';

const CONTENT = {
  VN: {
    tagline1: 'Bắt đầu hành trình của bạn cùng SAA 2025.',
    tagline2: 'Đăng nhập để khám phá!',
  },
  EN: {
    tagline1: 'Start your journey with SAA 2025.',
    tagline2: 'Log in to explore!',
  },
};

const ERROR_MESSAGES: Record<string, string> = {
  auth_failed: 'Login failed. Please try again.',
};

export default function LoginCoverContent({ locale, errorMessage }: LoginCoverContentProps) {
  const content = CONTENT[locale];
  const displayError = errorMessage ? (ERROR_MESSAGES[errorMessage] ?? errorMessage) : undefined;

  return (
    <section
      aria-label="Login content"
      className="absolute top-22 left-0 w-full flex flex-col gap-30 pt-24 px-4 md:px-12 lg:px-36 z-5"
    >
      {/* [B.1] ROOT FURTHER logo */}
      <Image
        src="/login/images/root-further-logo.png"
        alt="Root Further"
        width={451}
        height={200}
        className="object-cover max-w-full"
        style={{ aspectRatio: '115 / 51' }}
        priority
      />

      {/* [B.2] Tagline + [B.3] Login Button + Error */}
      <div className="flex flex-col gap-6 pl-4">
        <p
          className="w-full max-w-120 text-white text-base lg:text-[20px] font-bold leading-10 tracking-[0.5px]"
          style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
        >
          {content.tagline1}
          <br />
          {content.tagline2}
        </p>

        <LoginButton />

        {displayError && <ErrorMessage message={displayError} />}
      </div>
    </section>
  );
}

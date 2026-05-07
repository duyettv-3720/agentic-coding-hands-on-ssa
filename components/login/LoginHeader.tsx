import Image from 'next/image';
import LanguageSelector from './LanguageSelector';
import type { LoginHeaderProps } from '@/types/login';

export default function LoginHeader({ locale }: LoginHeaderProps) {
  return (
    <header className="absolute top-0 left-0 w-full h-20 bg-[rgba(11,15,18,0.8)] flex justify-between items-center px-4 md:px-16 lg:px-36 py-3 z-10">
      {/* [A.1] Logo — display only, not clickable */}
      <div className="pointer-events-none" aria-label="Sun Annual Awards logo" tabIndex={-1}>
        <Image
          src="/login/icons/logo.png"
          alt="Sun Annual Awards logo"
          width={52}
          height={48}
          className="object-cover"
          priority
        />
      </div>

      {/* [A.2] Language Selector */}
      <LanguageSelector locale={locale} />
    </header>
  );
}

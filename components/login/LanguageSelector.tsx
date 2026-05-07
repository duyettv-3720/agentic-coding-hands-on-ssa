'use client';

import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { setLocaleCookie } from '@/lib/actions/locale';
import type { LanguageSelectorProps } from '@/types/login';
import type { Locale } from '@/types/i18n';

const OPTIONS: { locale: Locale; label: string; flagSrc: string; flagAlt: string }[] = [
  { locale: 'VN', label: 'VN', flagSrc: '/login/icons/flag-vn.png', flagAlt: 'Vietnam flag' },
  { locale: 'EN', label: 'EN', flagSrc: '/login/icons/flag-en.svg', flagAlt: 'United Kingdom flag' },
];

export default function LanguageSelector({ locale }: LanguageSelectorProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const activeOption = OPTIONS.find(o => o.locale === locale) ?? OPTIONS[0];

  // Close on outside click
  useEffect(() => {
    const handleMouseDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleMouseDown);
    return () => document.removeEventListener('mousedown', handleMouseDown);
  }, []);

  const handleSelect = async (selectedLocale: Locale) => {
    await setLocaleCookie(selectedLocale);
    setIsOpen(false);
    triggerRef.current?.focus();
    router.refresh();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setIsOpen(true);
        setActiveIndex(OPTIONS.findIndex(o => o.locale === locale));
      }
      return;
    }
    if (e.key === 'Escape') {
      setIsOpen(false);
      triggerRef.current?.focus();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (activeIndex + 1) % OPTIONS.length;
      setActiveIndex(next);
      optionRefs.current[next]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (activeIndex - 1 + OPTIONS.length) % OPTIONS.length;
      setActiveIndex(prev);
      optionRefs.current[prev]?.focus();
    }
  };

  return (
    <div ref={containerRef} className="relative" onKeyDown={handleKeyDown}>
      {/* Trigger button */}
      <button
        ref={triggerRef}
        type="button"
        aria-label="Select language"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen(prev => !prev)}
        className="w-27 h-14 px-4 rounded flex flex-row items-center gap-1 cursor-pointer transition-colors hover:bg-white/8 active:bg-white/12"
      >
        <Image
          src={activeOption.flagSrc}
          alt={activeOption.flagAlt}
          width={24}
          height={24}
          className="shrink-0"
        />
        <span
          className="w-6.25 text-white text-[16px] font-bold leading-6 tracking-[0.15px]"
          style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
        >
          {activeOption.label}
        </span>
        <Image
          src="/login/icons/chevron-down.png"
          alt=""
          aria-hidden="true"
          width={24}
          height={24}
          className="shrink-0"
        />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <ul
          role="listbox"
          aria-label="Language options"
          className="absolute right-0 top-full mt-1 bg-[rgba(11,15,18,0.95)] border border-white/10 rounded overflow-hidden min-w-full z-50"
        >
          {OPTIONS.map((option, idx) => (
            <li key={option.locale} role="presentation">
              <button
                ref={el => { optionRefs.current[idx] = el; }}
                type="button"
                role="option"
                aria-selected={option.locale === locale}
                onClick={() => handleSelect(option.locale)}
                className="w-full flex flex-row items-center gap-1 px-4 py-3 cursor-pointer hover:bg-white/8 focus:bg-white/8 outline-none"
              >
                <Image
                  src={option.flagSrc}
                  alt={option.flagAlt}
                  width={24}
                  height={24}
                  className="shrink-0"
                />
                <span
                  className="w-6.25 text-white text-[16px] font-bold leading-6"
                  style={{ fontFamily: 'var(--font-montserrat), sans-serif' }}
                >
                  {option.label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

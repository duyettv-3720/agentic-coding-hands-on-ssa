'use client';

import type { ErrorMessageProps } from '@/types/login';

export default function ErrorMessage({ message }: ErrorMessageProps) {
  if (!message) return null;

  return (
    <div
      role="alert"
      aria-live="polite"
      className="flex items-center gap-2 mt-2 text-sm text-white bg-red-500/20 border border-red-400/40 rounded px-3 py-2 max-w-76.25"
    >
      <svg
        aria-hidden="true"
        className="w-4 h-4 shrink-0 text-red-400"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path
          fillRule="evenodd"
          d="M10 18a8 8 0 100-16 8 8 0 000 16zm-.75-9.25a.75.75 0 011.5 0v3.5a.75.75 0 01-1.5 0v-3.5zm.75 6.5a.875.875 0 100-1.75.875.875 0 000 1.75z"
          clipRule="evenodd"
        />
      </svg>
      <span>{message}</span>
    </div>
  );
}

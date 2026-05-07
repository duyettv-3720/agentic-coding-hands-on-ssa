import type { Locale } from "./i18n";

export interface LoginButtonProps {
  disabled?: boolean;
}

export interface LanguageSelectorProps {
  locale: Locale;
}

export interface LoginCoverContentProps {
  locale: Locale;
  errorMessage?: string;
}

export interface LoginHeaderProps {
  locale: Locale;
}

export interface LoginFooterProps {
  locale: Locale;
}

export interface ErrorMessageProps {
  message?: string;
}

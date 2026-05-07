import type { LoginFooterProps } from '@/types/login';

const CONTENT = {
  VN: { copyright: 'Bản quyền thuộc về Sun* © 2025' },
  EN: { copyright: 'Copyright © Sun* 2025' },
};

export default function LoginFooter({ locale }: LoginFooterProps) {
  const content = CONTENT[locale];

  return (
    <footer className="absolute bottom-0 left-0 w-full border-t border-[#2E3940] py-10 px-4 md:px-16 lg:px-22.5 flex justify-center items-center z-10">
      <p
        className="text-white text-[16px] font-bold leading-6"
        style={{ fontFamily: 'var(--font-montserrat-alt), sans-serif' }}
      >
        {content.copyright}
      </p>
    </footer>
  );
}

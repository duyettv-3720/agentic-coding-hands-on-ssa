import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import LoginBackground from '@/components/login/LoginBackground';
import LoginHeader from '@/components/login/LoginHeader';
import LoginCoverContent from '@/components/login/LoginCoverContent';
import LoginFooter from '@/components/login/LoginFooter';
import { createClient } from '@/lib/supabase/server';
import { loginSearchParamsSchema } from '@/lib/schemas/login';
import { ROUTES } from '@/lib/routes';
import type { Locale } from '@/types/i18n';

interface LoginPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  // Auth guard: redirect authenticated users to dashboard
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) {
    redirect(ROUTES.DASHBOARD);
  }

  // Read and validate ?error search param
  const rawParams = await searchParams;
  const parsed = loginSearchParamsSchema.safeParse(rawParams);
  const errorCode = parsed.success ? parsed.data.error : undefined;

  // Read locale cookie
  const cookieStore = await cookies();
  const localeCookie = cookieStore.get('locale')?.value;
  const locale: Locale = localeCookie === 'EN' ? 'EN' : 'VN';

  return (
    <main className="relative w-full h-screen overflow-hidden bg-[#00101A]">
      <LoginBackground />
      <LoginHeader locale={locale} />
      <LoginCoverContent locale={locale} errorMessage={errorCode} />
      <LoginFooter locale={locale} />
    </main>
  );
}

'use client';

import { Logo } from '@ascisindan/ui';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'tr';

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b">
        <div className="container h-16 flex items-center">
          <Link href={`/${locale}`}>
            <Logo size="sm" />
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md">{children}</div>
      </main>

      <footer className="border-t">
        <div className="container py-4 text-center text-sm text-muted-foreground">
          © 2024 Aşçısından.{' '}
          {locale === 'tr' ? 'Tüm hakları saklıdır.' : 'All rights reserved.'}
        </div>
      </footer>
    </div>
  );
}

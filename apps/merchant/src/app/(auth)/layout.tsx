'use client';

import { Logo } from '@ascisindan/ui';
import Link from 'next/link';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <header className="border-b bg-background">
        <div className="container h-16 flex items-center">
          <Link href="/">
            <Logo size="sm" />
          </Link>
          <span className="ml-2 text-sm text-muted-foreground">| Satıcı Paneli</span>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-lg">{children}</div>
      </main>

      <footer className="border-t bg-background">
        <div className="container py-4 text-center text-sm text-muted-foreground">
          © 2024 Aşçısından. Tüm hakları saklıdır.
        </div>
      </footer>
    </div>
  );
}

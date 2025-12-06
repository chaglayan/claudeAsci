'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  LayoutDashboard,
  ShoppingBag,
  ChefHat,
  User,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Truck,
  MapPin,
} from 'lucide-react';
import { Logo, Button, Avatar, AvatarFallback, Badge } from '@ascisindan/ui';
import { cn } from '@ascisindan/ui';

// Mock user data
const mockUser = {
  firstName: 'Ayşe',
  lastName: 'Yılmaz',
  role: 'COOK' as const, // or 'COURIER' or 'COOK_AND_COURIER'
  isApproved: true,
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifications] = useState(3);

  const isCook = mockUser.role === 'COOK' || mockUser.role === 'COOK_AND_COURIER';
  const isCourier = mockUser.role === 'COURIER' || mockUser.role === 'COOK_AND_COURIER';

  const navItems = [
    { href: '/panel', label: 'Panel', icon: LayoutDashboard },
    { href: '/panel/siparisler', label: 'Siparişler', icon: ShoppingBag, show: isCook },
    { href: '/panel/menu', label: 'Menü', icon: ChefHat, show: isCook },
    { href: '/panel/teslimatlar', label: 'Teslimatlar', icon: Truck, show: isCourier },
    { href: '/panel/bolgeler', label: 'Teslimat Bölgeleri', icon: MapPin, show: isCourier },
    { href: '/panel/profil', label: 'Profil', icon: User },
    { href: '/panel/ayarlar', label: 'Ayarlar', icon: Settings },
  ].filter((item) => item.show !== false);

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-64 bg-background border-r transform transition-transform duration-200 ease-in-out lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-4 border-b">
            <Link href="/panel" className="flex items-center gap-2">
              <Logo size="sm" showText={false} />
              <div>
                <span className="font-bold text-primary">Aşçısından</span>
                <span className="block text-xs text-muted-foreground">
                  Satıcı Paneli
                </span>
              </div>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors',
                  pathname === item.href
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            ))}
          </nav>

          {/* User */}
          <div className="p-4 border-t">
            <div className="flex items-center gap-3 mb-4">
              <Avatar>
                <AvatarFallback className="bg-primary/10 text-primary">
                  {mockUser.firstName.charAt(0)}
                  {mockUser.lastName.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">
                  {mockUser.firstName} {mockUser.lastName}
                </p>
                <p className="text-xs text-muted-foreground">
                  {mockUser.role === 'COOK'
                    ? 'Aşçı'
                    : mockUser.role === 'COURIER'
                    ? 'Kurye'
                    : 'Aşçı & Kurye'}
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => (window.location.href = '/giris')}
            >
              <LogOut className="h-4 w-4 mr-2" />
              Çıkış Yap
            </Button>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-background border-b">
          <div className="flex items-center justify-between h-16 px-4">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>

            <div className="flex-1 lg:flex-none" />

            <div className="flex items-center gap-4">
              {!mockUser.isApproved && (
                <Badge variant="warning">Onay Bekliyor</Badge>
              )}
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                {notifications > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-destructive text-[10px] font-medium text-destructive-foreground flex items-center justify-center">
                    {notifications}
                  </span>
                )}
              </Button>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-4 md:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}

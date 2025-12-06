'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag, ChevronRight } from 'lucide-react';
import {
  Button,
  Card,
  CardContent,
  Avatar,
  AvatarFallback,
  OrderStatusBadge,
} from '@ascisindan/ui';
import { formatPrice, formatDateTime } from '@ascisindan/utils';

// Mock orders data
const mockOrders = [
  {
    id: '1',
    orderNumber: 'AS-ABC123-XYZ',
    status: 'DELIVERED' as const,
    total: 265,
    currency: 'TRY',
    createdAt: '2024-01-20T14:30:00Z',
    cook: {
      firstName: 'Ayşe',
      profilePictureUrl: null,
    },
    items: [
      { name: 'Karnıyarık', quantity: 2 },
      { name: 'Mantı', quantity: 1 },
    ],
  },
  {
    id: '2',
    orderNumber: 'AS-DEF456-UVW',
    status: 'PREPARING' as const,
    total: 150,
    currency: 'TRY',
    createdAt: '2024-01-22T12:00:00Z',
    cook: {
      firstName: 'Fatma',
      profilePictureUrl: null,
    },
    items: [
      { name: 'İmam Bayıldı', quantity: 1 },
      { name: 'Mercimek Çorbası', quantity: 2 },
    ],
  },
  {
    id: '3',
    orderNumber: 'AS-GHI789-RST',
    status: 'PENDING' as const,
    total: 95,
    currency: 'TRY',
    createdAt: '2024-01-22T15:30:00Z',
    cook: {
      firstName: 'Zeynep',
      profilePictureUrl: null,
    },
    items: [{ name: 'Mantı', quantity: 1 }],
  },
];

export default function OrdersPage() {
  const t = useTranslations();
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'tr';

  const getStatusLabel = (status: string) => {
    const statusKey = status.toLowerCase().replace(/_/g, '') as keyof typeof statusLabels;
    const statusLabels = {
      pending: t('orders.status.pending'),
      approved: t('orders.status.approved'),
      rejected: t('orders.status.rejected'),
      preparing: t('orders.status.preparing'),
      readyforpickup: t('orders.status.readyForPickup'),
      outfordelivery: t('orders.status.outForDelivery'),
      delivered: t('orders.status.delivered'),
      cancelled: t('orders.status.cancelled'),
    };
    return statusLabels[statusKey] || status;
  };

  if (mockOrders.length === 0) {
    return (
      <div className="container py-16">
        <div className="max-w-md mx-auto text-center">
          <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold mb-2">{t('orders.empty')}</h1>
          <p className="text-muted-foreground mb-6">
            {locale === 'tr'
              ? 'Henüz sipariş vermediniz'
              : "You haven't placed any orders yet"}
          </p>
          <Link href={`/${locale}/cooks`}>
            <Button>
              {locale === 'tr' ? 'Aşçıları Keşfet' : 'Explore Cooks'}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-8">{t('orders.title')}</h1>

      <div className="space-y-4">
        {mockOrders.map((order) => (
          <Link key={order.id} href={`/${locale}/orders/${order.id}`}>
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {order.cook.firstName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-medium">{order.cook.firstName}</h3>
                      <OrderStatusBadge
                        status={order.status}
                        label={getStatusLabel(order.status)}
                      />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {order.items.map((i) => `${i.quantity}x ${i.name}`).join(', ')}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-muted-foreground">
                        {formatDateTime(order.createdAt, locale as 'tr' | 'en')}
                      </span>
                      <span className="font-semibold text-primary">
                        {formatPrice(order.total, order.currency)}
                      </span>
                    </div>
                  </div>

                  <ChevronRight className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

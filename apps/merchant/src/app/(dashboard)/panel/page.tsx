'use client';

import {
  ShoppingBag,
  TrendingUp,
  Star,
  Clock,
  CheckCircle,
  XCircle,
  ChefHat,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Button,
  Badge,
  Avatar,
  AvatarFallback,
} from '@ascisindan/ui';
import { formatPrice, formatDateTime } from '@ascisindan/utils';

// Mock data
const stats = [
  {
    label: 'Bugünkü Siparişler',
    value: '12',
    icon: ShoppingBag,
    change: '+3',
    changeType: 'positive' as const,
  },
  {
    label: 'Bugünkü Gelir',
    value: '₺1,845',
    icon: TrendingUp,
    change: '+15%',
    changeType: 'positive' as const,
  },
  {
    label: 'Ortalama Puan',
    value: '4.8',
    icon: Star,
    change: '+0.2',
    changeType: 'positive' as const,
  },
  {
    label: 'Bekleyen Sipariş',
    value: '3',
    icon: Clock,
    change: '',
    changeType: 'neutral' as const,
  },
];

const recentOrders = [
  {
    id: '1',
    orderNumber: 'AS-ABC123',
    customer: 'Mehmet K.',
    items: ['2x Karnıyarık', '1x Mantı'],
    total: 265,
    status: 'PENDING',
    time: '5 dk önce',
  },
  {
    id: '2',
    orderNumber: 'AS-DEF456',
    customer: 'Zeynep A.',
    items: ['1x İmam Bayıldı', '2x Mercimek Çorbası'],
    total: 135,
    status: 'PREPARING',
    time: '15 dk önce',
  },
  {
    id: '3',
    orderNumber: 'AS-GHI789',
    customer: 'Ali B.',
    items: ['1x Mantı'],
    total: 95,
    status: 'READY_FOR_PICKUP',
    time: '30 dk önce',
  },
];

const statusLabels: Record<string, { label: string; variant: 'default' | 'warning' | 'info' | 'success' }> = {
  PENDING: { label: 'Bekliyor', variant: 'warning' },
  APPROVED: { label: 'Onaylandı', variant: 'info' },
  PREPARING: { label: 'Hazırlanıyor', variant: 'info' },
  READY_FOR_PICKUP: { label: 'Hazır', variant: 'success' },
  DELIVERED: { label: 'Teslim Edildi', variant: 'success' },
};

export default function PanelPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Hoş Geldiniz, Ayşe!</h1>
        <p className="text-muted-foreground">İşte bugünkü durumunuz</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div
                  className={`p-2 rounded-lg ${
                    stat.changeType === 'positive'
                      ? 'bg-green-100 text-green-600'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  <stat.icon className="h-5 w-5" />
                </div>
                {stat.change && (
                  <span
                    className={`text-sm font-medium ${
                      stat.changeType === 'positive'
                        ? 'text-green-600'
                        : 'text-muted-foreground'
                    }`}
                  >
                    {stat.change}
                  </span>
                )}
              </div>
              <div className="mt-4">
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Orders */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Son Siparişler</CardTitle>
          <Button variant="outline" size="sm">
            Tümünü Gör
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="flex items-center justify-between p-4 rounded-lg border bg-card"
              >
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {order.customer.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{order.orderNumber}</span>
                      <Badge variant={statusLabels[order.status]?.variant || 'default'}>
                        {statusLabels[order.status]?.label || order.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {order.customer} • {order.items.join(', ')}
                    </p>
                    <p className="text-xs text-muted-foreground">{order.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{formatPrice(order.total, 'TRY')}</p>
                  {order.status === 'PENDING' && (
                    <div className="flex gap-2 mt-2">
                      <Button size="sm" variant="outline">
                        <XCircle className="h-4 w-4 mr-1" />
                        Reddet
                      </Button>
                      <Button size="sm">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Onayla
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ChefHat className="h-5 w-5" />
              Menü Yönetimi
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Menünüzü güncelleyin, yeni yemekler ekleyin veya fiyatları değiştirin.
            </p>
            <Button className="w-full">Menüyü Düzenle</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Müsaitlik Durumu
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Şu an sipariş almaya <span className="text-green-600 font-medium">açıksınız</span>.
            </p>
            <div className="flex gap-2">
              <Button variant="outline" className="flex-1">
                Kapat
              </Button>
              <Button variant="outline" className="flex-1">
                Tatil Modu
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

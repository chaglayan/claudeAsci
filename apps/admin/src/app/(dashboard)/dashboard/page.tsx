'use client';

import {
  Users,
  ChefHat,
  Truck,
  ShoppingBag,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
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
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@ascisindan/ui';
import { formatPrice } from '@ascisindan/utils';

// Mock statistics
const stats = [
  {
    label: 'Toplam Müşteri',
    value: '2,847',
    icon: Users,
    change: '+12%',
    changeType: 'positive' as const,
  },
  {
    label: 'Aktif Aşçı',
    value: '156',
    icon: ChefHat,
    change: '+8',
    changeType: 'positive' as const,
  },
  {
    label: 'Aktif Kurye',
    value: '89',
    icon: Truck,
    change: '+5',
    changeType: 'positive' as const,
  },
  {
    label: 'Bugünkü Sipariş',
    value: '324',
    icon: ShoppingBag,
    change: '+23%',
    changeType: 'positive' as const,
  },
  {
    label: 'Bugünkü Gelir',
    value: '₺45,230',
    icon: TrendingUp,
    change: '+15%',
    changeType: 'positive' as const,
  },
  {
    label: 'Onay Bekleyen',
    value: '12',
    icon: Clock,
    change: '',
    changeType: 'neutral' as const,
  },
];

const pendingApprovals = [
  {
    id: '1',
    type: 'cook',
    name: 'Hatice Şahin',
    email: 'hatice@email.com',
    date: '2024-01-22',
    specialty: 'Türk Mutfağı',
  },
  {
    id: '2',
    type: 'courier',
    name: 'Ahmet Yıldız',
    email: 'ahmet@email.com',
    date: '2024-01-22',
    vehicleType: 'Motosiklet',
  },
  {
    id: '3',
    type: 'cook',
    name: 'Fatma Arslan',
    email: 'fatma@email.com',
    date: '2024-01-21',
    specialty: 'Vejetaryen',
  },
];

const recentOrders = [
  {
    id: '1',
    orderNumber: 'AS-ABC123',
    customer: 'Mehmet K.',
    cook: 'Ayşe Y.',
    total: 265,
    status: 'DELIVERED',
  },
  {
    id: '2',
    orderNumber: 'AS-DEF456',
    customer: 'Zeynep A.',
    cook: 'Fatma K.',
    total: 135,
    status: 'PREPARING',
  },
  {
    id: '3',
    orderNumber: 'AS-GHI789',
    customer: 'Ali B.',
    cook: 'Zeynep D.',
    total: 95,
    status: 'PENDING',
  },
  {
    id: '4',
    orderNumber: 'AS-JKL012',
    customer: 'Selin T.',
    cook: 'Ayşe Y.',
    total: 180,
    status: 'OUT_FOR_DELIVERY',
  },
];

const statusConfig: Record<
  string,
  { label: string; variant: 'default' | 'warning' | 'info' | 'success' | 'destructive' }
> = {
  PENDING: { label: 'Bekliyor', variant: 'warning' },
  APPROVED: { label: 'Onaylandı', variant: 'info' },
  PREPARING: { label: 'Hazırlanıyor', variant: 'info' },
  READY_FOR_PICKUP: { label: 'Hazır', variant: 'info' },
  OUT_FOR_DELIVERY: { label: 'Yolda', variant: 'info' },
  DELIVERED: { label: 'Teslim Edildi', variant: 'success' },
  CANCELLED: { label: 'İptal', variant: 'destructive' },
};

export default function DashboardPage() {
  const handleApprove = (id: string, type: string) => {
    console.log('Onaylandı:', id, type);
  };

  const handleReject = (id: string, type: string) => {
    console.log('Reddedildi:', id, type);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">Platform genel bakış</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div
                  className={`p-2 rounded-lg ${
                    stat.changeType === 'positive'
                      ? 'bg-green-100 text-green-600'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  <stat.icon className="h-4 w-4" />
                </div>
                {stat.change && (
                  <span
                    className={`text-xs font-medium ${
                      stat.changeType === 'positive'
                        ? 'text-green-600'
                        : stat.changeType === 'negative'
                        ? 'text-red-600'
                        : 'text-muted-foreground'
                    }`}
                  >
                    {stat.change}
                  </span>
                )}
              </div>
              <p className="text-xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Pending Approvals */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-yellow-500" />
              Onay Bekleyenler
            </CardTitle>
            <Button variant="outline" size="sm">
              Tümünü Gör
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {pendingApprovals.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-3 rounded-lg border"
              >
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback
                      className={
                        item.type === 'cook'
                          ? 'bg-orange-100 text-orange-600'
                          : 'bg-blue-100 text-blue-600'
                      }
                    >
                      {item.type === 'cook' ? (
                        <ChefHat className="h-4 w-4" />
                      ) : (
                        <Truck className="h-4 w-4" />
                      )}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.type === 'cook' ? item.specialty : item.vehicleType}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-destructive hover:text-destructive"
                    onClick={() => handleReject(item.id, item.type)}
                  >
                    <XCircle className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-green-600 hover:text-green-600"
                    onClick={() => handleApprove(item.id, item.type)}
                  >
                    <CheckCircle className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Orders */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Son Siparişler</CardTitle>
            <Button variant="outline" size="sm">
              Tümünü Gör
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentOrders.map((order) => (
                <div
                  key={order.id}
                  className="flex items-center justify-between p-3 rounded-lg border"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-medium">
                        {order.orderNumber}
                      </span>
                      <Badge variant={statusConfig[order.status]?.variant}>
                        {statusConfig[order.status]?.label}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {order.customer} → {order.cook}
                    </p>
                  </div>
                  <span className="font-semibold">
                    {formatPrice(order.total, 'TRY')}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Hızlı İşlemler</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto py-4 flex-col gap-2">
              <Users className="h-6 w-6" />
              <span>Müşteri Ekle</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2">
              <ChefHat className="h-6 w-6" />
              <span>Aşçı Ekle</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2">
              <Truck className="h-6 w-6" />
              <span>Kurye Ekle</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex-col gap-2">
              <TrendingUp className="h-6 w-6" />
              <span>Rapor Oluştur</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

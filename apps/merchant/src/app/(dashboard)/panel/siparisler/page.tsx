'use client';

import { useState } from 'react';
import {
  CheckCircle,
  XCircle,
  Clock,
  ChefHat,
  Truck,
  MapPin,
  Phone,
  MessageSquare,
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
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  Separator,
} from '@ascisindan/ui';
import { formatPrice } from '@ascisindan/utils';

// Mock orders data
const mockOrders = [
  {
    id: '1',
    orderNumber: 'AS-ABC123',
    status: 'PENDING',
    customer: {
      name: 'Mehmet Kaya',
      phone: '0532 XXX XX XX',
      address: 'Atatürk Mah. Cumhuriyet Cad. No:15, Kadıköy/İstanbul',
    },
    items: [
      { name: 'Karnıyarık', quantity: 2, price: 85, notes: '' },
      { name: 'Mantı', quantity: 1, price: 95, notes: 'Az baharatlı olsun' },
    ],
    subtotal: 265,
    deliveryFee: 15,
    total: 280,
    deliveryType: 'COURIER_DELIVERY',
    expectedTimeStart: '12:00',
    expectedTimeEnd: '13:00',
    customerNotes: 'Kapıyı çalmayın, bebek uyuyor',
    createdAt: '2024-01-22T10:30:00Z',
  },
  {
    id: '2',
    orderNumber: 'AS-DEF456',
    status: 'PREPARING',
    customer: {
      name: 'Zeynep Arslan',
      phone: '0535 XXX XX XX',
      address: 'Levent Mah. İş Merkezi No:42, Beşiktaş/İstanbul',
    },
    items: [
      { name: 'İmam Bayıldı', quantity: 1, price: 65, notes: '' },
      { name: 'Mercimek Çorbası', quantity: 2, price: 35, notes: '' },
    ],
    subtotal: 135,
    deliveryFee: 0,
    total: 135,
    deliveryType: 'NO_DELIVERY',
    expectedTimeStart: '13:00',
    expectedTimeEnd: '14:00',
    customerNotes: '',
    createdAt: '2024-01-22T10:15:00Z',
  },
  {
    id: '3',
    orderNumber: 'AS-GHI789',
    status: 'READY_FOR_PICKUP',
    customer: {
      name: 'Ali Bulut',
      phone: '0544 XXX XX XX',
      address: 'Merkez Mah. Ana Cad. No:8, Üsküdar/İstanbul',
    },
    items: [{ name: 'Mantı', quantity: 1, price: 95, notes: '' }],
    subtotal: 95,
    deliveryFee: 15,
    total: 110,
    deliveryType: 'COOK_DELIVERY',
    expectedTimeStart: '14:00',
    expectedTimeEnd: '15:00',
    customerNotes: '',
    createdAt: '2024-01-22T09:45:00Z',
  },
];

const statusConfig: Record<
  string,
  { label: string; variant: 'default' | 'warning' | 'info' | 'success' | 'destructive' }
> = {
  PENDING: { label: 'Onay Bekliyor', variant: 'warning' },
  APPROVED: { label: 'Onaylandı', variant: 'info' },
  PREPARING: { label: 'Hazırlanıyor', variant: 'info' },
  READY_FOR_PICKUP: { label: 'Teslime Hazır', variant: 'success' },
  OUT_FOR_DELIVERY: { label: 'Yolda', variant: 'info' },
  DELIVERED: { label: 'Teslim Edildi', variant: 'success' },
  REJECTED: { label: 'Reddedildi', variant: 'destructive' },
  CANCELLED: { label: 'İptal', variant: 'destructive' },
};

const deliveryTypeLabels: Record<string, string> = {
  NO_DELIVERY: 'Gel Al',
  COOK_DELIVERY: 'Ben Teslim Edeceğim',
  COURIER_DELIVERY: 'Kurye ile Teslimat',
};

export default function SiparislerPage() {
  const [selectedOrder, setSelectedOrder] = useState<(typeof mockOrders)[0] | null>(null);
  const [showRejectDialog, setShowRejectDialog] = useState(false);
  const [rejectReason, setRejectReason] = useState('');

  const pendingOrders = mockOrders.filter((o) => o.status === 'PENDING');
  const activeOrders = mockOrders.filter((o) =>
    ['APPROVED', 'PREPARING', 'READY_FOR_PICKUP', 'OUT_FOR_DELIVERY'].includes(o.status)
  );

  const handleApprove = (order: typeof mockOrders[0]) => {
    console.log('Sipariş onaylandı:', order.id);
    // TODO: API call
  };

  const handleReject = () => {
    console.log('Sipariş reddedildi:', selectedOrder?.id, rejectReason);
    setShowRejectDialog(false);
    setRejectReason('');
    // TODO: API call
  };

  const handleStatusChange = (orderId: string, newStatus: string) => {
    console.log('Durum değişti:', orderId, newStatus);
    // TODO: API call
  };

  const OrderCard = ({ order }: { order: typeof mockOrders[0] }) => (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold">{order.orderNumber}</span>
            <Badge variant={statusConfig[order.status]?.variant}>
              {statusConfig[order.status]?.label}
            </Badge>
          </div>
          <Badge variant="outline">{deliveryTypeLabels[order.deliveryType]}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Customer */}
        <div className="flex items-center gap-3">
          <Avatar>
            <AvatarFallback className="bg-primary/10 text-primary">
              {order.customer.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="font-medium">{order.customer.name}</p>
            <p className="text-sm text-muted-foreground flex items-center gap-1">
              <Phone className="h-3 w-3" />
              {order.customer.phone}
            </p>
          </div>
        </div>

        {/* Items */}
        <div className="space-y-2">
          {order.items.map((item, index) => (
            <div key={index} className="flex justify-between text-sm">
              <span>
                {item.quantity}x {item.name}
                {item.notes && (
                  <span className="text-muted-foreground ml-1">({item.notes})</span>
                )}
              </span>
              <span>{formatPrice(item.price * item.quantity, 'TRY')}</span>
            </div>
          ))}
          <Separator />
          <div className="flex justify-between font-semibold">
            <span>Toplam</span>
            <span className="text-primary">{formatPrice(order.total, 'TRY')}</span>
          </div>
        </div>

        {/* Delivery Info */}
        {order.deliveryType !== 'NO_DELIVERY' && (
          <div className="text-sm space-y-1">
            <div className="flex items-start gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4 shrink-0 mt-0.5" />
              <span>{order.customer.address}</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>
                Beklenen: {order.expectedTimeStart} - {order.expectedTimeEnd}
              </span>
            </div>
          </div>
        )}

        {/* Customer Notes */}
        {order.customerNotes && (
          <div className="p-3 rounded-lg bg-muted/50 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <MessageSquare className="h-4 w-4" />
              <span>Müşteri Notu:</span>
            </div>
            <p>{order.customerNotes}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2">
          {order.status === 'PENDING' && (
            <>
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setSelectedOrder(order);
                  setShowRejectDialog(true);
                }}
              >
                <XCircle className="h-4 w-4 mr-2" />
                Reddet
              </Button>
              <Button className="flex-1" onClick={() => handleApprove(order)}>
                <CheckCircle className="h-4 w-4 mr-2" />
                Onayla
              </Button>
            </>
          )}
          {order.status === 'APPROVED' && (
            <Button
              className="w-full"
              onClick={() => handleStatusChange(order.id, 'PREPARING')}
            >
              <ChefHat className="h-4 w-4 mr-2" />
              Hazırlamaya Başla
            </Button>
          )}
          {order.status === 'PREPARING' && (
            <Button
              className="w-full"
              onClick={() => handleStatusChange(order.id, 'READY_FOR_PICKUP')}
            >
              <CheckCircle className="h-4 w-4 mr-2" />
              Hazır
            </Button>
          )}
          {order.status === 'READY_FOR_PICKUP' && order.deliveryType === 'COOK_DELIVERY' && (
            <Button
              className="w-full"
              onClick={() => handleStatusChange(order.id, 'OUT_FOR_DELIVERY')}
            >
              <Truck className="h-4 w-4 mr-2" />
              Teslimata Çıktım
            </Button>
          )}
          {order.status === 'READY_FOR_PICKUP' && order.deliveryType === 'COURIER_DELIVERY' && (
            <div className="w-full text-center text-sm text-muted-foreground">
              Kurye bekleniyor...
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Siparişler</h1>
        <p className="text-muted-foreground">Gelen siparişleri yönetin</p>
      </div>

      <Tabs defaultValue="pending">
        <TabsList>
          <TabsTrigger value="pending" className="gap-2">
            Bekleyen
            {pendingOrders.length > 0 && (
              <Badge variant="destructive" className="h-5 w-5 p-0 justify-center">
                {pendingOrders.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="active" className="gap-2">
            Aktif
            {activeOrders.length > 0 && (
              <Badge variant="secondary" className="h-5 w-5 p-0 justify-center">
                {activeOrders.length}
              </Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="all">Tümü</TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="mt-6">
          {pendingOrders.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {pendingOrders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center text-muted-foreground">
                Bekleyen sipariş yok
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="active" className="mt-6">
          {activeOrders.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {activeOrders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="py-12 text-center text-muted-foreground">
                Aktif sipariş yok
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="all" className="mt-6">
          <div className="grid gap-4 md:grid-cols-2">
            {mockOrders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Reject Dialog */}
      <Dialog open={showRejectDialog} onOpenChange={setShowRejectDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Siparişi Reddet</DialogTitle>
            <DialogDescription>
              Lütfen reddetme nedeninizi belirtin. Bu bilgi müşteriye iletilecektir.
            </DialogDescription>
          </DialogHeader>
          <textarea
            className="w-full min-h-[100px] p-3 rounded-lg border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="Reddetme nedeni..."
            value={rejectReason}
            onChange={(e) => setRejectReason(e.target.value)}
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRejectDialog(false)}>
              İptal
            </Button>
            <Button variant="destructive" onClick={handleReject}>
              Reddet
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

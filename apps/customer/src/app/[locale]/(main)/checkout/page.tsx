'use client';

import { useTranslations } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import {
  MapPin,
  Clock,
  CreditCard,
  Banknote,
  Truck,
  ChefHat,
  Store,
  Calendar,
} from 'lucide-react';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Label,
  Separator,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@ascisindan/ui';
import { formatPrice } from '@ascisindan/utils';

// Mock data
const mockAddresses = [
  {
    id: '1',
    label: 'Ev',
    fullAddress: 'Atatürk Mah. Cumhuriyet Cad. No:15',
    district: 'Kadıköy',
    city: 'İstanbul',
    isDefault: true,
  },
  {
    id: '2',
    label: 'İş',
    fullAddress: 'Levent Mah. Business Plaza No:42',
    district: 'Beşiktaş',
    city: 'İstanbul',
    isDefault: false,
  },
];

const mockCartSummary = {
  cookName: 'Ayşe',
  items: [
    { name: 'Karnıyarık', quantity: 2, price: 85 },
    { name: 'Mantı', quantity: 1, price: 95 },
  ],
  subtotal: 265,
  deliveryFee: 15,
  serviceFee: 13.25,
  total: 293.25,
};

type DeliveryType = 'NO_DELIVERY' | 'COOK_DELIVERY' | 'COURIER_DELIVERY';
type PaymentMethod = 'CREDIT_CARD' | 'DEBIT_CARD' | 'ONLINE_PAYMENT' | 'CASH';

export default function CheckoutPage() {
  const t = useTranslations('order');
  const pathname = usePathname();
  const router = useRouter();
  const locale = pathname.split('/')[1] || 'tr';

  const [deliveryType, setDeliveryType] = useState<DeliveryType>('COURIER_DELIVERY');
  const [selectedAddress, setSelectedAddress] = useState(mockAddresses[0].id);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('CREDIT_CARD');
  const [isScheduled, setIsScheduled] = useState(false);
  const [scheduledDate, setScheduledDate] = useState('');
  const [timeRangeStart, setTimeRangeStart] = useState('12:00');
  const [timeRangeEnd, setTimeRangeEnd] = useState('13:00');
  const [orderNotes, setOrderNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // TODO: Implement order submission
      await new Promise((resolve) => setTimeout(resolve, 1500));
      router.push(`/${locale}/orders/success`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-8">{t('title')}</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Checkout Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Delivery Type */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="h-5 w-5" />
                {t('deliveryType')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={() => setDeliveryType('NO_DELIVERY')}
                  className={`p-4 rounded-lg border-2 text-center transition-colors ${
                    deliveryType === 'NO_DELIVERY'
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <Store className="h-6 w-6 mx-auto mb-2" />
                  <span className="text-sm font-medium">{t('noDelivery')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryType('COOK_DELIVERY')}
                  className={`p-4 rounded-lg border-2 text-center transition-colors ${
                    deliveryType === 'COOK_DELIVERY'
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <ChefHat className="h-6 w-6 mx-auto mb-2" />
                  <span className="text-sm font-medium">{t('cookDelivery')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setDeliveryType('COURIER_DELIVERY')}
                  className={`p-4 rounded-lg border-2 text-center transition-colors ${
                    deliveryType === 'COURIER_DELIVERY'
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <Truck className="h-6 w-6 mx-auto mb-2" />
                  <span className="text-sm font-medium">{t('courierDelivery')}</span>
                </button>
              </div>
            </CardContent>
          </Card>

          {/* Delivery Address */}
          {deliveryType !== 'NO_DELIVERY' && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  {t('deliveryAddress')}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-3">
                  {mockAddresses.map((address) => (
                    <button
                      key={address.id}
                      type="button"
                      onClick={() => setSelectedAddress(address.id)}
                      className={`p-4 rounded-lg border-2 text-left transition-colors ${
                        selectedAddress === address.id
                          ? 'border-primary bg-primary/5'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium">{address.label}</span>
                        {address.isDefault && (
                          <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded">
                            {locale === 'tr' ? 'Varsayılan' : 'Default'}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {address.fullAddress}, {address.district}/{address.city}
                      </p>
                    </button>
                  ))}
                </div>
                <Button variant="outline" className="w-full">
                  {t('addNewAddress')}
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Scheduled Delivery */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                {t('expectedTime')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setIsScheduled(false)}
                  className={`flex-1 p-4 rounded-lg border-2 text-center transition-colors ${
                    !isScheduled
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <span className="font-medium">{t('asap')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsScheduled(true)}
                  className={`flex-1 p-4 rounded-lg border-2 text-center transition-colors ${
                    isScheduled
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <Calendar className="h-5 w-5 mx-auto mb-1" />
                  <span className="font-medium">{t('scheduleFor')}</span>
                </button>
              </div>

              {isScheduled && (
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label>{locale === 'tr' ? 'Tarih' : 'Date'}</Label>
                    <Input
                      type="date"
                      value={scheduledDate}
                      onChange={(e) => setScheduledDate(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>{t('timeRangeStart')}</Label>
                    <Input
                      type="time"
                      value={timeRangeStart}
                      onChange={(e) => setTimeRangeStart(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>{t('timeRangeEnd')}</Label>
                    <Input
                      type="time"
                      value={timeRangeEnd}
                      onChange={(e) => setTimeRangeEnd(e.target.value)}
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Payment Method */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                {t('paymentMethod')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('CREDIT_CARD')}
                  className={`p-4 rounded-lg border-2 text-center transition-colors ${
                    paymentMethod === 'CREDIT_CARD'
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <CreditCard className="h-6 w-6 mx-auto mb-2" />
                  <span className="text-sm font-medium">{t('creditCard')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('CASH')}
                  className={`p-4 rounded-lg border-2 text-center transition-colors ${
                    paymentMethod === 'CASH'
                      ? 'border-primary bg-primary/5'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <Banknote className="h-6 w-6 mx-auto mb-2" />
                  <span className="text-sm font-medium">{t('cash')}</span>
                </button>
              </div>
            </CardContent>
          </Card>

          {/* Order Notes */}
          <Card>
            <CardHeader>
              <CardTitle>{t('orderNotes')}</CardTitle>
            </CardHeader>
            <CardContent>
              <textarea
                className="w-full min-h-[100px] p-3 rounded-lg border border-input bg-background text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder={
                  locale === 'tr'
                    ? 'Siparişiniz için eklemek istediğiniz notlar...'
                    : 'Any notes for your order...'
                }
                value={orderNotes}
                onChange={(e) => setOrderNotes(e.target.value)}
              />
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>
                {locale === 'tr' ? 'Sipariş Özeti' : 'Order Summary'}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm text-muted-foreground">
                {locale === 'tr' ? 'Aşçı' : 'Cook'}: {mockCartSummary.cookName}
              </div>

              <div className="space-y-2">
                {mockCartSummary.items.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span>
                      {item.quantity}x {item.name}
                    </span>
                    <span>{formatPrice(item.price * item.quantity, 'TRY')}</span>
                  </div>
                ))}
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {locale === 'tr' ? 'Ara Toplam' : 'Subtotal'}
                  </span>
                  <span>{formatPrice(mockCartSummary.subtotal, 'TRY')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {locale === 'tr' ? 'Teslimat' : 'Delivery'}
                  </span>
                  <span>{formatPrice(mockCartSummary.deliveryFee, 'TRY')}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    {locale === 'tr' ? 'Hizmet Bedeli' : 'Service Fee'}
                  </span>
                  <span>{formatPrice(mockCartSummary.serviceFee, 'TRY')}</span>
                </div>
              </div>

              <Separator />

              <div className="flex justify-between text-lg font-semibold">
                <span>{locale === 'tr' ? 'Toplam' : 'Total'}</span>
                <span className="text-primary">
                  {formatPrice(mockCartSummary.total, 'TRY')}
                </span>
              </div>

              <Button
                size="lg"
                className="w-full"
                onClick={handleSubmit}
                loading={isSubmitting}
              >
                {t('placeOrder')}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Separator,
} from '@ascisindan/ui';
import { formatPrice } from '@ascisindan/utils';

// Mock cart data
const initialCartItems = [
  {
    id: '1',
    menuItemId: '1',
    name: 'Karnıyarık',
    price: 85,
    quantity: 2,
    notes: '',
    cook: { firstName: 'Ayşe', id: '1' },
  },
  {
    id: '2',
    menuItemId: '2',
    name: 'Mantı',
    price: 95,
    quantity: 1,
    notes: 'Az baharatlı olsun',
    cook: { firstName: 'Ayşe', id: '1' },
  },
];

export default function CartPage() {
  const t = useTranslations('cart');
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'tr';

  const [cartItems, setCartItems] = useState(initialCartItems);

  const updateQuantity = (id: string, delta: number) => {
    setCartItems((items) =>
      items
        .map((item) =>
          item.id === id
            ? { ...item, quantity: Math.max(0, item.quantity + delta) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: string) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const updateNotes = (id: string, notes: string) => {
    setCartItems((items) =>
      items.map((item) => (item.id === id ? { ...item, notes } : item))
    );
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryFee = 15;
  const serviceFee = subtotal * 0.05;
  const total = subtotal + deliveryFee + serviceFee;

  if (cartItems.length === 0) {
    return (
      <div className="container py-16">
        <div className="max-w-md mx-auto text-center">
          <ShoppingBag className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
          <h1 className="text-2xl font-bold mb-2">{t('empty')}</h1>
          <p className="text-muted-foreground mb-6">
            {locale === 'tr'
              ? 'Sepetinize ürün ekleyerek başlayın'
              : 'Start by adding items to your cart'}
          </p>
          <Link href={`/${locale}/cooks`}>
            <Button>{t('continueShopping')}</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <h1 className="text-3xl font-bold mb-8">{t('title')}</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-4">
                <div className="flex gap-4">
                  {/* Item image placeholder */}
                  <div className="w-20 h-20 bg-muted rounded-lg shrink-0" />

                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium">{item.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {locale === 'tr' ? 'Aşçı' : 'Cook'}:{' '}
                          {item.cook.firstName}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeItem(item.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          <Minus className="h-4 w-4" />
                        </Button>
                        <span className="w-8 text-center font-medium">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                      <span className="font-semibold">
                        {formatPrice(item.price * item.quantity, 'TRY')}
                      </span>
                    </div>

                    <Input
                      className="mt-3"
                      placeholder={t('addNotes')}
                      value={item.notes}
                      onChange={(e) => updateNotes(item.id, e.target.value)}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}

          <Link href={`/${locale}/cooks`}>
            <Button variant="outline" className="w-full">
              {t('continueShopping')}
            </Button>
          </Link>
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
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t('subtotal')}</span>
                <span>{formatPrice(subtotal, 'TRY')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t('deliveryFee')}</span>
                <span>{formatPrice(deliveryFee, 'TRY')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">{t('serviceFee')}</span>
                <span>{formatPrice(serviceFee, 'TRY')}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-lg font-semibold">
                <span>{t('total')}</span>
                <span className="text-primary">{formatPrice(total, 'TRY')}</span>
              </div>

              <Link href={`/${locale}/checkout`} className="block">
                <Button size="lg" className="w-full">
                  {t('checkout')}
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

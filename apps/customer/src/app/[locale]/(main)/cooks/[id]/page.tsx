'use client';

import { useTranslations } from 'next-intl';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import {
  MapPin,
  Clock,
  Star,
  Heart,
  Share2,
  Play,
  ChefHat,
  Truck,
} from 'lucide-react';
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Badge,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  RatingStars,
  MenuItemCard,
  Separator,
} from '@ascisindan/ui';
import { formatPrice } from '@ascisindan/utils';

// Mock data
const mockCook = {
  id: '1',
  firstName: 'Ayşe',
  lastName: 'Yılmaz',
  profilePictureUrl: null,
  specialty: 'Türk Mutfağı',
  avgRating: 4.8,
  totalRatings: 124,
  isAvailable: true,
  canDeliver: true,
  biography:
    'Merhaba! Ben Ayşe. 20 yıldır mutfakta yemek yapmanın keyfini çıkarıyorum. Annemden ve büyükannemden öğrendiğim tarifleri sizlerle paylaşmak için buradayım. Ev yapımı, doğal malzemelerle hazırlanan yemeklerimle damak zevkinize hitap etmeyi hedefliyorum.',
  workingHours: [
    { day: 'Pazartesi-Cuma', hours: '10:00 - 20:00' },
    { day: 'Cumartesi', hours: '11:00 - 18:00' },
    { day: 'Pazar', hours: 'Kapalı' },
  ],
};

const mockMenuItems = [
  {
    id: '1',
    name: 'Karnıyarık',
    description: 'Patlıcan içi kıymalı geleneksel Türk yemeği. Pilav ile servis edilir.',
    price: 85,
    currency: 'TRY',
    preparationTime: 45,
    servingSize: '2 kişilik',
    imageUrl: null,
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: true,
    isAvailable: true,
  },
  {
    id: '2',
    name: 'Mantı',
    description: 'El açması mantı, sarımsaklı yoğurt ve tereyağlı sos ile.',
    price: 95,
    currency: 'TRY',
    preparationTime: 60,
    servingSize: '1 kişilik',
    imageUrl: null,
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: false,
    isAvailable: true,
  },
  {
    id: '3',
    name: 'İmam Bayıldı',
    description: 'Zeytinyağlı patlıcan yemeği, soğan ve domates ile.',
    price: 65,
    currency: 'TRY',
    preparationTime: 40,
    servingSize: '2 kişilik',
    imageUrl: null,
    isVegetarian: true,
    isVegan: true,
    isGlutenFree: true,
    isAvailable: true,
  },
  {
    id: '4',
    name: 'Mercimek Çorbası',
    description: 'Geleneksel kırmızı mercimek çorbası, limon ve kruton ile.',
    price: 35,
    currency: 'TRY',
    preparationTime: 20,
    servingSize: '1 kişilik',
    imageUrl: null,
    isVegetarian: true,
    isVegan: true,
    isGlutenFree: false,
    isAvailable: true,
  },
];

const mockReviews = [
  {
    id: '1',
    rating: 5,
    review: 'Muhteşem lezzetler! Karnıyarık tam annemin yaptığı gibi olmuş.',
    customer: { firstName: 'Mehmet', lastName: 'K.' },
    createdAt: '2024-01-15',
  },
  {
    id: '2',
    rating: 4,
    review: 'Çok lezzetli, teslimat biraz geç oldu ama yemekler sıcacıktı.',
    customer: { firstName: 'Zeynep', lastName: 'A.' },
    createdAt: '2024-01-10',
  },
];

export default function CookDetailPage({ params }: { params: { id: string } }) {
  const t = useTranslations();
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'tr';
  const [isFavorite, setIsFavorite] = useState(false);

  const initials = `${mockCook.firstName.charAt(0)}${mockCook.lastName.charAt(0)}`;

  const menuLabels = {
    addToCart: t('menu.addToCart'),
    outOfStock: t('menu.outOfStock'),
    minutes: t('menu.minutes'),
    vegetarian: t('menu.vegetarian'),
    vegan: t('menu.vegan'),
    glutenFree: t('menu.glutenFree'),
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-background">
        <div className="container py-8">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Profile Info */}
            <div className="flex flex-col items-center md:items-start gap-4">
              <Avatar className="h-32 w-32 border-4 border-background shadow-xl">
                <AvatarImage src={mockCook.profilePictureUrl || undefined} />
                <AvatarFallback className="text-4xl bg-primary text-primary-foreground">
                  {initials}
                </AvatarFallback>
              </Avatar>

              <div className="text-center md:text-left">
                <h1 className="text-3xl font-bold">{mockCook.firstName}</h1>
                <p className="text-muted-foreground">{mockCook.specialty}</p>
              </div>

              <div className="flex items-center gap-4">
                <RatingStars
                  rating={mockCook.avgRating}
                  showValue
                  totalRatings={mockCook.totalRatings}
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {mockCook.isAvailable ? (
                  <Badge variant="success">{t('cook.available')}</Badge>
                ) : (
                  <Badge variant="secondary">{t('cook.unavailable')}</Badge>
                )}
                {mockCook.canDeliver && (
                  <Badge variant="info">
                    <Truck className="h-3 w-3 mr-1" />
                    {t('cook.delivery')}
                  </Badge>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="flex-1 flex flex-col md:flex-row md:justify-end gap-4">
              <Button
                variant="outline"
                size="lg"
                onClick={() => setIsFavorite(!isFavorite)}
              >
                <Heart
                  className={`h-5 w-5 mr-2 ${
                    isFavorite ? 'fill-red-500 text-red-500' : ''
                  }`}
                />
                {locale === 'tr' ? 'Favorilere Ekle' : 'Add to Favorites'}
              </Button>
              <Button variant="outline" size="lg">
                <Share2 className="h-5 w-5 mr-2" />
                {locale === 'tr' ? 'Paylaş' : 'Share'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container py-8">
        <Tabs defaultValue="menu" className="space-y-6">
          <TabsList className="w-full md:w-auto">
            <TabsTrigger value="menu" className="flex-1 md:flex-none">
              <ChefHat className="h-4 w-4 mr-2" />
              {t('cook.menu')}
            </TabsTrigger>
            <TabsTrigger value="about" className="flex-1 md:flex-none">
              {t('cook.biography')}
            </TabsTrigger>
            <TabsTrigger value="kitchen" className="flex-1 md:flex-none">
              {t('cook.kitchen')}
            </TabsTrigger>
            <TabsTrigger value="reviews" className="flex-1 md:flex-none">
              {t('cook.reviews') || 'Reviews'}
            </TabsTrigger>
          </TabsList>

          {/* Menu Tab */}
          <TabsContent value="menu" className="space-y-4">
            <div className="grid gap-4">
              {mockMenuItems.map((item) => (
                <MenuItemCard
                  key={item.id}
                  {...item}
                  labels={menuLabels}
                  formatPrice={formatPrice}
                  onAddToCart={() => console.log('Add to cart:', item.id)}
                  onViewDetails={() => console.log('View details:', item.id)}
                />
              ))}
            </div>
          </TabsContent>

          {/* About Tab */}
          <TabsContent value="about">
            <Card>
              <CardHeader>
                <CardTitle>{t('cook.biography')}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-muted-foreground leading-relaxed">
                  {mockCook.biography}
                </p>

                <Separator />

                <div>
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    {locale === 'tr' ? 'Çalışma Saatleri' : 'Working Hours'}
                  </h3>
                  <div className="space-y-2">
                    {mockCook.workingHours.map((wh, index) => (
                      <div
                        key={index}
                        className="flex justify-between text-sm"
                      >
                        <span>{wh.day}</span>
                        <span className="text-muted-foreground">{wh.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Kitchen Tab */}
          <TabsContent value="kitchen">
            <Card>
              <CardHeader>
                <CardTitle>{t('cook.kitchen')}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div
                      key={i}
                      className="aspect-square bg-muted rounded-lg flex items-center justify-center"
                    >
                      <div className="text-center text-muted-foreground">
                        <Play className="h-8 w-8 mx-auto mb-2" />
                        <span className="text-sm">
                          {locale === 'tr' ? 'Video' : 'Video'} {i}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Star className="h-5 w-5 text-yellow-500" />
                  {mockCook.avgRating.toFixed(1)} ({mockCook.totalRatings}{' '}
                  {t('cook.reviews')})
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {mockReviews.map((review) => (
                  <div key={review.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>
                            {review.customer.firstName.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium">
                          {review.customer.firstName} {review.customer.lastName}
                        </span>
                      </div>
                      <RatingStars rating={review.rating} size="sm" />
                    </div>
                    <p className="text-muted-foreground">{review.review}</p>
                    <p className="text-xs text-muted-foreground">
                      {review.createdAt}
                    </p>
                    <Separator />
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

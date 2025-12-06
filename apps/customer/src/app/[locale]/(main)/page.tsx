'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, ChefHat, UtensilsCrossed, Salad, Cake, Coffee } from 'lucide-react';
import { Button, Card, CardContent, CookCard } from '@ascisindan/ui';

// Mock data for demo
const mockCooks = [
  {
    id: '1',
    firstName: 'Ayşe',
    lastName: 'Yılmaz',
    profilePictureUrl: null,
    specialty: 'Türk Mutfağı',
    avgRating: 4.8,
    totalRatings: 124,
    isAvailable: true,
    canDeliver: true,
    distance: 1.2,
  },
  {
    id: '2',
    firstName: 'Fatma',
    lastName: 'Kaya',
    profilePictureUrl: null,
    specialty: 'Ev Yemekleri',
    avgRating: 4.6,
    totalRatings: 89,
    isAvailable: true,
    canDeliver: false,
    distance: 0.8,
  },
  {
    id: '3',
    firstName: 'Zeynep',
    lastName: 'Demir',
    profilePictureUrl: null,
    specialty: 'Vejetaryen',
    avgRating: 4.9,
    totalRatings: 56,
    isAvailable: true,
    canDeliver: true,
    distance: 2.1,
  },
  {
    id: '4',
    firstName: 'Mehmet',
    lastName: 'Özkan',
    profilePictureUrl: null,
    specialty: 'Tatlılar',
    avgRating: 4.7,
    totalRatings: 203,
    isAvailable: false,
    canDeliver: true,
    distance: 1.5,
  },
];

export default function HomePage() {
  const t = useTranslations();
  const pathname = usePathname();
  const locale = pathname.split('/')[1] || 'tr';

  const categories = [
    { id: 'turkish', icon: UtensilsCrossed, label: t('home.categories.turkish') },
    { id: 'homemade', icon: ChefHat, label: t('home.categories.homemade') },
    { id: 'vegetarian', icon: Salad, label: t('home.categories.vegetarian') },
    { id: 'desserts', icon: Cake, label: t('home.categories.desserts') },
    { id: 'breakfast', icon: Coffee, label: t('home.categories.breakfast') },
  ];

  const cookLabels = {
    available: t('cook.available'),
    unavailable: t('cook.unavailable'),
    delivery: t('cook.delivery'),
    km: t('cook.km'),
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-primary/5 to-background py-20 md:py-32">
        <div className="container">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              {t('home.hero.title')}
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground">
              {t('home.hero.subtitle')}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link href={`/${locale}/cooks`}>
                <Button size="xl" className="w-full sm:w-auto">
                  {t('home.hero.cta')}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute right-0 top-0 -z-10 h-full w-1/2 bg-gradient-to-l from-primary/5 to-transparent" />
      </section>

      {/* Categories */}
      <section className="py-12 border-b">
        <div className="container">
          <h2 className="text-2xl font-bold mb-6">{t('home.categories.title')}</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 -mx-4 px-4 md:mx-0 md:px-0">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/${locale}/cooks?category=${category.id}`}
                className="flex-shrink-0"
              >
                <Card className="hover:border-primary transition-colors cursor-pointer">
                  <CardContent className="flex flex-col items-center p-6 min-w-[120px]">
                    <category.icon className="h-8 w-8 text-primary mb-2" />
                    <span className="text-sm font-medium text-center">
                      {category.label}
                    </span>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Nearby Cooks */}
      <section className="py-12">
        <div className="container">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">{t('home.nearby.title')}</h2>
            <Link href={`/${locale}/cooks`}>
              <Button variant="ghost">
                {t('home.nearby.viewAll')}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockCooks.map((cook) => (
              <Link key={cook.id} href={`/${locale}/cooks/${cook.id}`}>
                <CookCard {...cook} labels={cookLabels} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">
            {locale === 'tr' ? 'Aşçı Olmak İster Misiniz?' : 'Want to Become a Cook?'}
          </h2>
          <p className="text-lg mb-8 opacity-90">
            {locale === 'tr'
              ? 'Yemek yapma tutkunuzu gelire dönüştürün'
              : 'Turn your cooking passion into income'}
          </p>
          <Link href="/merchant">
            <Button size="lg" variant="secondary">
              {locale === 'tr' ? 'Hemen Başla' : 'Get Started'}
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

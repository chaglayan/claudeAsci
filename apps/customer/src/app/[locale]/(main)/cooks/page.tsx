'use client';

import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useState } from 'react';
import { Search, Filter, MapPin, Star } from 'lucide-react';
import {
  Button,
  Input,
  CookCard,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Badge,
} from '@ascisindan/ui';

// Mock data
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
  {
    id: '5',
    firstName: 'Sultan',
    lastName: 'Aydın',
    profilePictureUrl: null,
    specialty: 'Kahvaltı',
    avgRating: 4.5,
    totalRatings: 67,
    isAvailable: true,
    canDeliver: true,
    distance: 3.0,
  },
  {
    id: '6',
    firstName: 'Hatice',
    lastName: 'Şahin',
    profilePictureUrl: null,
    specialty: 'Osmanlı Mutfağı',
    avgRating: 4.9,
    totalRatings: 142,
    isAvailable: true,
    canDeliver: false,
    distance: 1.8,
  },
];

const specialties = [
  { value: 'all', labelTr: 'Tümü', labelEn: 'All' },
  { value: 'turkish', labelTr: 'Türk Mutfağı', labelEn: 'Turkish Cuisine' },
  { value: 'homemade', labelTr: 'Ev Yemekleri', labelEn: 'Home Cooking' },
  { value: 'vegetarian', labelTr: 'Vejetaryen', labelEn: 'Vegetarian' },
  { value: 'desserts', labelTr: 'Tatlılar', labelEn: 'Desserts' },
  { value: 'breakfast', labelTr: 'Kahvaltı', labelEn: 'Breakfast' },
];

export default function CooksPage() {
  const t = useTranslations();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const locale = pathname.split('/')[1] || 'tr';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [sortBy, setSortBy] = useState('distance');
  const [showAvailableOnly, setShowAvailableOnly] = useState(false);

  const cookLabels = {
    available: t('cook.available'),
    unavailable: t('cook.unavailable'),
    delivery: t('cook.delivery'),
    km: t('cook.km'),
  };

  // Filter and sort cooks
  const filteredCooks = mockCooks
    .filter((cook) => {
      if (showAvailableOnly && !cook.isAvailable) return false;
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          cook.firstName.toLowerCase().includes(query) ||
          cook.specialty?.toLowerCase().includes(query)
        );
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === 'distance') return (a.distance || 0) - (b.distance || 0);
      if (sortBy === 'rating') return b.avgRating - a.avgRating;
      if (sortBy === 'reviews') return b.totalRatings - a.totalRatings;
      return 0;
    });

  return (
    <div className="container py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold">{t('nav.cooks')}</h1>
        <p className="text-muted-foreground mt-2">
          {locale === 'tr'
            ? 'Yakınındaki ev aşçılarını keşfet'
            : 'Discover home cooks near you'}
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Input
            placeholder={t('common.search')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            icon={<Search className="h-4 w-4" />}
          />
        </div>

        <Select value={selectedSpecialty} onValueChange={setSelectedSpecialty}>
          <SelectTrigger className="w-full md:w-[200px]">
            <SelectValue placeholder={t('cook.specialty')} />
          </SelectTrigger>
          <SelectContent>
            {specialties.map((s) => (
              <SelectItem key={s.value} value={s.value}>
                {locale === 'tr' ? s.labelTr : s.labelEn}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder={t('common.sort')} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="distance">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                {locale === 'tr' ? 'Mesafe' : 'Distance'}
              </div>
            </SelectItem>
            <SelectItem value="rating">
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4" />
                {locale === 'tr' ? 'Puan' : 'Rating'}
              </div>
            </SelectItem>
            <SelectItem value="reviews">
              {locale === 'tr' ? 'Değerlendirme Sayısı' : 'Most Reviews'}
            </SelectItem>
          </SelectContent>
        </Select>

        <Button
          variant={showAvailableOnly ? 'default' : 'outline'}
          onClick={() => setShowAvailableOnly(!showAvailableOnly)}
        >
          <Filter className="h-4 w-4 mr-2" />
          {locale === 'tr' ? 'Sadece Müsait' : 'Available Only'}
        </Button>
      </div>

      {/* Results count */}
      <div className="mb-6 flex items-center gap-2">
        <Badge variant="secondary">
          {filteredCooks.length} {locale === 'tr' ? 'aşçı bulundu' : 'cooks found'}
        </Badge>
      </div>

      {/* Cooks Grid */}
      {filteredCooks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredCooks.map((cook) => (
            <Link key={cook.id} href={`/${locale}/cooks/${cook.id}`}>
              <CookCard {...cook} labels={cookLabels} />
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-muted-foreground">{t('home.nearby.empty')}</p>
        </div>
      )}
    </div>
  );
}

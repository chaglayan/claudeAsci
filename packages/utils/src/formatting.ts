import { format, formatDistanceToNow, parseISO } from 'date-fns';
import { tr, enUS } from 'date-fns/locale';

// ============================================
// Currency Formatting
// ============================================

export function formatCurrency(
  amount: number,
  currency: string = 'TRY',
  locale: string = 'tr-TR'
): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatPrice(price: number, currency: string = 'TRY'): string {
  if (currency === 'TRY') {
    return `₺${price.toFixed(2)}`;
  }
  return formatCurrency(price, currency);
}

// ============================================
// Date Formatting
// ============================================

type LocaleCode = 'tr' | 'en';

const locales = {
  tr: tr,
  en: enUS,
};

export function formatDate(
  date: string | Date,
  formatStr: string = 'dd MMMM yyyy',
  locale: LocaleCode = 'tr'
): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, formatStr, { locale: locales[locale] });
}

export function formatDateTime(
  date: string | Date,
  locale: LocaleCode = 'tr'
): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'dd MMMM yyyy HH:mm', { locale: locales[locale] });
}

export function formatTime(date: string | Date): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return format(dateObj, 'HH:mm');
}

export function formatRelativeTime(
  date: string | Date,
  locale: LocaleCode = 'tr'
): string {
  const dateObj = typeof date === 'string' ? parseISO(date) : date;
  return formatDistanceToNow(dateObj, { addSuffix: true, locale: locales[locale] });
}

export function formatTimeRange(
  start: string | Date,
  end: string | Date
): string {
  return `${formatTime(start)} - ${formatTime(end)}`;
}

// ============================================
// Number Formatting
// ============================================

export function formatNumber(
  value: number,
  locale: string = 'tr-TR'
): string {
  return new Intl.NumberFormat(locale).format(value);
}

export function formatDistance(km: number, locale: LocaleCode = 'tr'): string {
  if (km < 1) {
    const meters = Math.round(km * 1000);
    return locale === 'tr' ? `${meters} m` : `${meters} m`;
  }
  return locale === 'tr' ? `${km.toFixed(1)} km` : `${km.toFixed(1)} km`;
}

export function formatDuration(minutes: number, locale: LocaleCode = 'tr'): string {
  if (minutes < 60) {
    return locale === 'tr' ? `${minutes} dk` : `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (mins === 0) {
    return locale === 'tr' ? `${hours} saat` : `${hours} hour${hours > 1 ? 's' : ''}`;
  }
  return locale === 'tr'
    ? `${hours} saat ${mins} dk`
    : `${hours}h ${mins}min`;
}

// ============================================
// Rating Formatting
// ============================================

export function formatRating(rating: number): string {
  return rating.toFixed(1);
}

export function getRatingLabel(rating: number, locale: LocaleCode = 'tr'): string {
  const labels = {
    tr: {
      5: 'Mükemmel',
      4: 'Çok İyi',
      3: 'İyi',
      2: 'Orta',
      1: 'Kötü',
    },
    en: {
      5: 'Excellent',
      4: 'Very Good',
      3: 'Good',
      2: 'Fair',
      1: 'Poor',
    },
  };
  const roundedRating = Math.round(rating) as 1 | 2 | 3 | 4 | 5;
  return labels[locale][roundedRating] || '';
}

// ============================================
// Phone Formatting
// ============================================

export function formatPhone(phone: string): string {
  // Format Turkish phone numbers
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)} ${cleaned.slice(6, 8)} ${cleaned.slice(8)}`;
  }
  if (cleaned.length === 11 && cleaned.startsWith('0')) {
    return `(${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)} ${cleaned.slice(7, 9)} ${cleaned.slice(9)}`;
  }
  return phone;
}

// ============================================
// Order Number Formatting
// ============================================

export function generateOrderNumber(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `AS-${timestamp}-${random}`;
}

// ============================================
// Name Formatting
// ============================================

export function formatFullName(firstName: string, lastName: string): string {
  return `${firstName} ${lastName}`;
}

export function formatInitials(firstName: string, lastName: string): string {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase();
}

export function maskName(firstName: string): string {
  if (firstName.length <= 2) return firstName;
  return `${firstName.slice(0, 2)}${'*'.repeat(firstName.length - 2)}`;
}

// ============================================
// Address Formatting
// ============================================

export function formatShortAddress(
  mahalle?: string | null,
  district?: string,
  city?: string
): string {
  const parts = [mahalle, district, city].filter(Boolean);
  return parts.join(', ');
}

export function formatFullAddress(address: {
  fullAddress: string;
  buildingNo?: string | null;
  floor?: string | null;
  apartmentNo?: string | null;
}): string {
  let result = address.fullAddress;
  const details = [];
  if (address.buildingNo) details.push(`No: ${address.buildingNo}`);
  if (address.floor) details.push(`Kat: ${address.floor}`);
  if (address.apartmentNo) details.push(`Daire: ${address.apartmentNo}`);
  if (details.length > 0) {
    result += ` (${details.join(', ')})`;
  }
  return result;
}

// ============================================
// Aşçısından - Constants
// ============================================

// ============================================
// Days of Week
// ============================================

export const DAYS_OF_WEEK = {
  tr: ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
} as const;

export const DAYS_OF_WEEK_SHORT = {
  tr: ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'],
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
} as const;

// ============================================
// Order Status Labels
// ============================================

export const ORDER_STATUS_LABELS = {
  tr: {
    PENDING: 'Beklemede',
    APPROVED: 'Onaylandı',
    REJECTED: 'Reddedildi',
    PREPARING: 'Hazırlanıyor',
    READY_FOR_PICKUP: 'Teslim Alınmaya Hazır',
    OUT_FOR_DELIVERY: 'Yolda',
    DELIVERED: 'Teslim Edildi',
    CANCELLED: 'İptal Edildi',
  },
  en: {
    PENDING: 'Pending',
    APPROVED: 'Approved',
    REJECTED: 'Rejected',
    PREPARING: 'Preparing',
    READY_FOR_PICKUP: 'Ready for Pickup',
    OUT_FOR_DELIVERY: 'Out for Delivery',
    DELIVERED: 'Delivered',
    CANCELLED: 'Cancelled',
  },
} as const;

export const ORDER_STATUS_COLORS: Record<string, string> = {
  PENDING: 'yellow',
  APPROVED: 'blue',
  REJECTED: 'red',
  PREPARING: 'orange',
  READY_FOR_PICKUP: 'purple',
  OUT_FOR_DELIVERY: 'indigo',
  DELIVERED: 'green',
  CANCELLED: 'gray',
};

// ============================================
// Delivery Type Labels
// ============================================

export const DELIVERY_TYPE_LABELS = {
  tr: {
    NO_DELIVERY: 'Gel Al',
    COOK_DELIVERY: 'Aşçı Teslimi',
    COURIER_DELIVERY: 'Kurye ile Teslimat',
  },
  en: {
    NO_DELIVERY: 'Pickup',
    COOK_DELIVERY: 'Cook Delivery',
    COURIER_DELIVERY: 'Courier Delivery',
  },
} as const;

// ============================================
// Payment Method Labels
// ============================================

export const PAYMENT_METHOD_LABELS = {
  tr: {
    CREDIT_CARD: 'Kredi Kartı',
    DEBIT_CARD: 'Banka Kartı',
    ONLINE_PAYMENT: 'Online Ödeme',
    CASH: 'Nakit',
  },
  en: {
    CREDIT_CARD: 'Credit Card',
    DEBIT_CARD: 'Debit Card',
    ONLINE_PAYMENT: 'Online Payment',
    CASH: 'Cash',
  },
} as const;

export const PAYMENT_STATUS_LABELS = {
  tr: {
    PENDING: 'Beklemede',
    COMPLETED: 'Tamamlandı',
    FAILED: 'Başarısız',
    REFUNDED: 'İade Edildi',
  },
  en: {
    PENDING: 'Pending',
    COMPLETED: 'Completed',
    FAILED: 'Failed',
    REFUNDED: 'Refunded',
  },
} as const;

// ============================================
// User Role Labels
// ============================================

export const USER_ROLE_LABELS = {
  tr: {
    CUSTOMER: 'Müşteri',
    COOK: 'Aşçı',
    COURIER: 'Kurye',
    COOK_AND_COURIER: 'Aşçı & Kurye',
    ADMIN: 'Yönetici',
  },
  en: {
    CUSTOMER: 'Customer',
    COOK: 'Cook',
    COURIER: 'Courier',
    COOK_AND_COURIER: 'Cook & Courier',
    ADMIN: 'Admin',
  },
} as const;

export const MERCHANT_ROLE_OPTIONS = [
  { value: 'COOK', labelTr: 'Aşçı', labelEn: 'Cook' },
  { value: 'COURIER', labelTr: 'Kurye', labelEn: 'Courier' },
  { value: 'COOK_AND_COURIER', labelTr: 'İkisi de', labelEn: 'Both' },
] as const;

// ============================================
// User Status Labels
// ============================================

export const USER_STATUS_LABELS = {
  tr: {
    PENDING: 'Onay Bekliyor',
    ACTIVE: 'Aktif',
    BLOCKED: 'Engellendi',
    SUSPENDED: 'Askıya Alındı',
  },
  en: {
    PENDING: 'Pending Approval',
    ACTIVE: 'Active',
    BLOCKED: 'Blocked',
    SUSPENDED: 'Suspended',
  },
} as const;

// ============================================
// Specialty Options
// ============================================

export const SPECIALTY_OPTIONS = [
  { value: 'turkish', labelTr: 'Türk Mutfağı', labelEn: 'Turkish Cuisine' },
  { value: 'ottoman', labelTr: 'Osmanlı Mutfağı', labelEn: 'Ottoman Cuisine' },
  { value: 'mediterranean', labelTr: 'Akdeniz Mutfağı', labelEn: 'Mediterranean' },
  { value: 'asian', labelTr: 'Asya Mutfağı', labelEn: 'Asian Cuisine' },
  { value: 'italian', labelTr: 'İtalyan Mutfağı', labelEn: 'Italian Cuisine' },
  { value: 'vegetarian', labelTr: 'Vejetaryen', labelEn: 'Vegetarian' },
  { value: 'vegan', labelTr: 'Vegan', labelEn: 'Vegan' },
  { value: 'desserts', labelTr: 'Tatlılar', labelEn: 'Desserts' },
  { value: 'pastry', labelTr: 'Pastane & Hamur İşleri', labelEn: 'Pastry & Baked Goods' },
  { value: 'breakfast', labelTr: 'Kahvaltı', labelEn: 'Breakfast' },
  { value: 'homemade', labelTr: 'Ev Yemekleri', labelEn: 'Home Cooking' },
  { value: 'regional', labelTr: 'Yöresel Lezzetler', labelEn: 'Regional Dishes' },
] as const;

// ============================================
// Allergen Labels
// ============================================

export const ALLERGEN_OPTIONS = [
  { value: 'gluten', labelTr: 'Gluten', labelEn: 'Gluten' },
  { value: 'dairy', labelTr: 'Süt Ürünleri', labelEn: 'Dairy' },
  { value: 'eggs', labelTr: 'Yumurta', labelEn: 'Eggs' },
  { value: 'nuts', labelTr: 'Kuruyemiş', labelEn: 'Nuts' },
  { value: 'peanuts', labelTr: 'Fıstık', labelEn: 'Peanuts' },
  { value: 'soy', labelTr: 'Soya', labelEn: 'Soy' },
  { value: 'fish', labelTr: 'Balık', labelEn: 'Fish' },
  { value: 'shellfish', labelTr: 'Kabuklu Deniz Ürünleri', labelEn: 'Shellfish' },
  { value: 'sesame', labelTr: 'Susam', labelEn: 'Sesame' },
] as const;

// ============================================
// Vehicle Types
// ============================================

export const VEHICLE_TYPE_OPTIONS = [
  { value: 'bicycle', labelTr: 'Bisiklet', labelEn: 'Bicycle' },
  { value: 'motorcycle', labelTr: 'Motosiklet', labelEn: 'Motorcycle' },
  { value: 'car', labelTr: 'Araba', labelEn: 'Car' },
] as const;

// ============================================
// Turkish Cities
// ============================================

export const TURKISH_CITIES = [
  'Adana', 'Adıyaman', 'Afyonkarahisar', 'Ağrı', 'Aksaray', 'Amasya', 'Ankara',
  'Antalya', 'Ardahan', 'Artvin', 'Aydın', 'Balıkesir', 'Bartın', 'Batman',
  'Bayburt', 'Bilecik', 'Bingöl', 'Bitlis', 'Bolu', 'Burdur', 'Bursa',
  'Çanakkale', 'Çankırı', 'Çorum', 'Denizli', 'Diyarbakır', 'Düzce', 'Edirne',
  'Elazığ', 'Erzincan', 'Erzurum', 'Eskişehir', 'Gaziantep', 'Giresun',
  'Gümüşhane', 'Hakkari', 'Hatay', 'Iğdır', 'Isparta', 'İstanbul', 'İzmir',
  'Kahramanmaraş', 'Karabük', 'Karaman', 'Kars', 'Kastamonu', 'Kayseri',
  'Kırıkkale', 'Kırklareli', 'Kırşehir', 'Kilis', 'Kocaeli', 'Konya', 'Kütahya',
  'Malatya', 'Manisa', 'Mardin', 'Mersin', 'Muğla', 'Muş', 'Nevşehir', 'Niğde',
  'Ordu', 'Osmaniye', 'Rize', 'Sakarya', 'Samsun', 'Şanlıurfa', 'Siirt',
  'Sinop', 'Şırnak', 'Sivas', 'Tekirdağ', 'Tokat', 'Trabzon', 'Tunceli',
  'Uşak', 'Van', 'Yalova', 'Yozgat', 'Zonguldak',
] as const;

// ============================================
// API Limits & Defaults
// ============================================

export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
export const MAX_VIDEO_SIZE = 100 * 1024 * 1024; // 100MB

export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const ALLOWED_VIDEO_TYPES = ['video/mp4', 'video/webm', 'video/quicktime'];

export const MIN_BIOGRAPHY_LENGTH = 10;
export const MAX_BIOGRAPHY_LENGTH = 2000;

export const MIN_PASSWORD_LENGTH = 8;
export const MAX_DISTANCE_KM = 50;

// ============================================
// Currency
// ============================================

export const DEFAULT_CURRENCY = 'TRY';
export const SUPPORTED_CURRENCIES = ['TRY', 'EUR', 'USD'] as const;

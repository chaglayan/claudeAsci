import { z } from 'zod';

// ============================================
// Authentication Schemas
// ============================================

export const loginSchema = z.object({
  email: z.string().email('Geçerli bir e-posta adresi giriniz'),
  password: z.string().min(8, 'Şifre en az 8 karakter olmalıdır'),
});

export const registerCustomerSchema = z.object({
  email: z.string().email('Geçerli bir e-posta adresi giriniz'),
  password: z
    .string()
    .min(8, 'Şifre en az 8 karakter olmalıdır')
    .regex(/[A-Z]/, 'Şifre en az bir büyük harf içermelidir')
    .regex(/[a-z]/, 'Şifre en az bir küçük harf içermelidir')
    .regex(/[0-9]/, 'Şifre en az bir rakam içermelidir'),
  confirmPassword: z.string(),
  firstName: z.string().min(2, 'İsim en az 2 karakter olmalıdır').max(50),
  lastName: z.string().min(2, 'Soyisim en az 2 karakter olmalıdır').max(50),
  phone: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Şifreler eşleşmiyor',
  path: ['confirmPassword'],
});

export const registerMerchantSchema = z.object({
  email: z.string().email('Geçerli bir e-posta adresi giriniz'),
  password: z
    .string()
    .min(8, 'Şifre en az 8 karakter olmalıdır')
    .regex(/[A-Z]/, 'Şifre en az bir büyük harf içermelidir')
    .regex(/[a-z]/, 'Şifre en az bir küçük harf içermelidir')
    .regex(/[0-9]/, 'Şifre en az bir rakam içermelidir'),
  confirmPassword: z.string(),
  firstName: z.string().min(2, 'İsim en az 2 karakter olmalıdır').max(50),
  lastName: z.string().min(2, 'Soyisim en az 2 karakter olmalıdır').max(50),
  phone: z.string().optional(),
  role: z.enum(['COOK', 'COURIER', 'COOK_AND_COURIER'], {
    errorMap: () => ({ message: 'Lütfen bir rol seçiniz' }),
  }),
  biography: z
    .string()
    .min(10, 'Biyografi en az 10 karakter olmalıdır')
    .max(2000, 'Biyografi en fazla 2000 karakter olabilir')
    .optional(),
  // Tax info
  companyName: z.string().optional(),
  taxOffice: z.string().optional(),
  taxNumber: z.string().optional(),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Şifreler eşleşmiyor',
  path: ['confirmPassword'],
});

// ============================================
// Address Schemas
// ============================================

export const addressSchema = z.object({
  label: z.string().max(50).optional(),
  fullAddress: z.string().min(10, 'Adres en az 10 karakter olmalıdır').max(500),
  street: z.string().optional(),
  buildingNo: z.string().optional(),
  floor: z.string().optional(),
  apartmentNo: z.string().optional(),
  mahalle: z.string().optional(),
  district: z.string().min(2, 'İlçe giriniz'),
  city: z.string().min(2, 'Şehir giriniz'),
  postalCode: z.string().optional(),
  latitude: z.number().optional(),
  longitude: z.number().optional(),
  directions: z.string().max(500).optional(),
  isDefault: z.boolean().optional(),
});

// ============================================
// Menu Item Schemas
// ============================================

export const menuItemSchema = z.object({
  name: z.string().min(2, 'Yemek adı en az 2 karakter olmalıdır').max(100),
  nameTr: z.string().min(2, 'Türkçe isim en az 2 karakter olmalıdır').max(100),
  nameEn: z.string().max(100).optional(),
  description: z.string().max(1000).optional(),
  descriptionTr: z.string().max(1000).optional(),
  descriptionEn: z.string().max(1000).optional(),
  price: z.number().min(0.01, 'Fiyat 0\'dan büyük olmalıdır'),
  currency: z.string().default('TRY'),
  preparationTime: z.number().int().positive().optional(),
  servingSize: z.string().optional(),
  calories: z.number().int().positive().optional(),
  allergens: z.array(z.string()).default([]),
  isVegetarian: z.boolean().default(false),
  isVegan: z.boolean().default(false),
  isGlutenFree: z.boolean().default(false),
  isAvailable: z.boolean().default(true),
  availableDays: z.array(z.number().int().min(0).max(6)).default([0, 1, 2, 3, 4, 5, 6]),
  maxOrdersPerDay: z.number().int().positive().optional(),
});

export const menuSchema = z.object({
  name: z.string().min(2, 'Menü adı en az 2 karakter olmalıdır').max(100),
  description: z.string().max(500).optional(),
  weekStart: z.string().optional(),
  weekEnd: z.string().optional(),
  isActive: z.boolean().default(true),
});

// ============================================
// Order Schemas
// ============================================

export const orderItemSchema = z.object({
  menuItemId: z.string().cuid(),
  quantity: z.number().int().min(1, 'Miktar en az 1 olmalıdır'),
  notes: z.string().max(500).optional(),
});

export const createOrderSchema = z.object({
  cookId: z.string().cuid(),
  items: z.array(orderItemSchema).min(1, 'En az bir ürün eklemelisiniz'),
  deliveryType: z.enum(['NO_DELIVERY', 'COOK_DELIVERY', 'COURIER_DELIVERY']),
  deliveryAddressId: z.string().cuid().optional(),
  scheduledDate: z.string().optional(),
  expectedDeliveryStart: z.string().optional(),
  expectedDeliveryEnd: z.string().optional(),
  customerNotes: z.string().max(1000).optional(),
  paymentMethod: z.enum(['CREDIT_CARD', 'DEBIT_CARD', 'ONLINE_PAYMENT', 'CASH']),
}).refine(
  (data) => {
    if (data.deliveryType !== 'NO_DELIVERY' && !data.deliveryAddressId) {
      return false;
    }
    return true;
  },
  {
    message: 'Teslimat için adres seçmelisiniz',
    path: ['deliveryAddressId'],
  }
);

// ============================================
// Rating Schemas
// ============================================

export const ratingSchema = z.object({
  orderId: z.string().cuid(),
  rating: z.number().int().min(1).max(5),
  review: z.string().max(1000).optional(),
});

// ============================================
// Delivery Zone Schema
// ============================================

export const deliveryZoneSchema = z.object({
  mahalle: z.string().min(2, 'Mahalle adı giriniz'),
  district: z.string().min(2, 'İlçe giriniz'),
  city: z.string().min(2, 'Şehir giriniz'),
});

// ============================================
// Delivery Bid Schema
// ============================================

export const deliveryBidSchema = z.object({
  orderId: z.string().cuid(),
  proposedPrice: z.number().min(0),
  estimatedTime: z.number().int().min(1, 'Tahmini süre en az 1 dakika olmalıdır'),
  notes: z.string().max(500).optional(),
});

// ============================================
// Type exports
// ============================================

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterCustomerInput = z.infer<typeof registerCustomerSchema>;
export type RegisterMerchantInput = z.infer<typeof registerMerchantSchema>;
export type AddressInput = z.infer<typeof addressSchema>;
export type MenuItemInput = z.infer<typeof menuItemSchema>;
export type MenuInput = z.infer<typeof menuSchema>;
export type OrderItemInput = z.infer<typeof orderItemSchema>;
export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type RatingInput = z.infer<typeof ratingSchema>;
export type DeliveryZoneInput = z.infer<typeof deliveryZoneSchema>;
export type DeliveryBidInput = z.infer<typeof deliveryBidSchema>;

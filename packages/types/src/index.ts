// ============================================
// Aşçısından - Shared Types
// ============================================

// Re-export Prisma types
export type {
  User,
  UserRole,
  UserStatus,
  Customer,
  Merchant,
  Cook,
  Courier,
  Menu,
  MenuItem,
  Order,
  OrderStatus,
  OrderItem,
  Payment,
  PaymentMethod,
  PaymentStatus,
  Rating,
  Address,
  Notification,
  DeliveryType,
  DeliveryBid,
  DeliveryBidStatus,
  Delivery,
  DeliveryZone,
  Media,
  MediaType,
  MediaCategory,
  Language,
} from '@prisma/client';

// ============================================
// API Response Types
// ============================================

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: Record<string, string[]>;
  };
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
  };
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// ============================================
// Authentication Types
// ============================================

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCustomerData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

export interface RegisterMerchantData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
  role: 'COOK' | 'COURIER' | 'COOK_AND_COURIER';
  biography?: string;
  // Optional documents
  drivingLicenseUrl?: string;
  certificates?: { name: string; fileUrl: string }[];
  // Tax info
  companyName?: string;
  taxOffice?: string;
  taxNumber?: string;
}

export interface AuthUser {
  id: string;
  email: string;
  role: 'CUSTOMER' | 'COOK' | 'COURIER' | 'COOK_AND_COURIER' | 'ADMIN';
  status: 'PENDING' | 'ACTIVE' | 'BLOCKED' | 'SUSPENDED';
  preferredLanguage: 'TR' | 'EN';
  profile?: CustomerProfile | MerchantProfile;
}

export interface CustomerProfile {
  id: string;
  firstName: string;
  lastName: string;
  phone?: string | null;
  avatarUrl?: string | null;
}

export interface MerchantProfile {
  id: string;
  firstName: string;
  lastName: string;
  phone?: string | null;
  biography?: string | null;
  profilePictureUrl?: string | null;
  isApproved: boolean;
  cook?: CookProfile | null;
  courier?: CourierProfile | null;
}

export interface CookProfile {
  id: string;
  specialty?: string | null;
  avgRating: number;
  totalRatings: number;
  isAvailable: boolean;
  canDeliver: boolean;
}

export interface CourierProfile {
  id: string;
  vehicleType?: string | null;
  isAvailable: boolean;
  avgRating: number;
  totalDeliveries: number;
}

// ============================================
// Cook & Menu Types
// ============================================

export interface CookCard {
  id: string;
  merchantId: string;
  firstName: string;
  lastName: string;
  profilePictureUrl?: string | null;
  specialty?: string | null;
  avgRating: number;
  totalRatings: number;
  isAvailable: boolean;
  canDeliver: boolean;
  distance?: number; // km from customer
}

export interface CookDetail extends CookCard {
  biography?: string | null;
  media: MediaItem[];
  kitchenMedia: KitchenMediaItem[];
  menus: MenuSummary[];
  workingHours: WorkingHoursItem[];
  ratings: RatingItem[];
}

export interface MediaItem {
  id: string;
  type: 'IMAGE' | 'VIDEO';
  category: 'PROFILE' | 'BIOGRAPHY' | 'KITCHEN' | 'MENU_ITEM' | 'CERTIFICATE' | 'LICENSE';
  url: string;
  thumbnail?: string | null;
  caption?: string | null;
}

export interface KitchenMediaItem {
  id: string;
  type: 'IMAGE' | 'VIDEO';
  url: string;
  caption?: string | null;
}

export interface MenuSummary {
  id: string;
  name: string;
  description?: string | null;
  itemCount: number;
  isActive: boolean;
}

export interface MenuDetail {
  id: string;
  name: string;
  description?: string | null;
  weekStart?: string | null;
  weekEnd?: string | null;
  isActive: boolean;
  items: MenuItemDetail[];
}

export interface MenuItemDetail {
  id: string;
  name: string;
  nameTr: string;
  nameEn?: string | null;
  description?: string | null;
  descriptionTr?: string | null;
  descriptionEn?: string | null;
  price: number;
  currency: string;
  preparationTime?: number | null;
  servingSize?: string | null;
  calories?: number | null;
  allergens: string[];
  isVegetarian: boolean;
  isVegan: boolean;
  isGlutenFree: boolean;
  isAvailable: boolean;
  availableDays: number[];
  images: { id: string; url: string; isPrimary: boolean }[];
  videos: { id: string; url: string; thumbnail?: string | null; caption?: string | null }[];
}

export interface WorkingHoursItem {
  dayOfWeek: number;
  openTime: string;
  closeTime: string;
  isOpen: boolean;
}

// ============================================
// Order Types
// ============================================

export interface CreateOrderData {
  cookId: string;
  items: { menuItemId: string; quantity: number; notes?: string }[];
  deliveryType: 'NO_DELIVERY' | 'COOK_DELIVERY' | 'COURIER_DELIVERY';
  deliveryAddressId?: string;
  scheduledDate?: string;
  expectedDeliveryStart?: string;
  expectedDeliveryEnd?: string;
  customerNotes?: string;
  paymentMethod: 'CREDIT_CARD' | 'DEBIT_CARD' | 'ONLINE_PAYMENT' | 'CASH';
}

export interface OrderSummary {
  id: string;
  orderNumber: string;
  status: string;
  deliveryType: string;
  total: number;
  currency: string;
  scheduledDate?: string | null;
  expectedDeliveryStart?: string | null;
  expectedDeliveryEnd?: string | null;
  createdAt: string;
  cook: {
    id: string;
    firstName: string;
    lastName: string;
    profilePictureUrl?: string | null;
  };
  itemCount: number;
}

export interface OrderDetail extends OrderSummary {
  subtotal: number;
  deliveryFee: number;
  serviceFee: number;
  discount: number;
  customerNotes?: string | null;
  cookNotes?: string | null;
  rejectionReason?: string | null;
  estimatedReadyTime?: string | null;
  actualReadyTime?: string | null;
  deliveredAt?: string | null;
  items: OrderItemDetail[];
  deliveryAddress?: AddressDetail | null;
  payment?: PaymentDetail | null;
  delivery?: DeliveryDetail | null;
  rating?: RatingItem | null;
}

export interface OrderItemDetail {
  id: string;
  name: string;
  price: number;
  quantity: number;
  notes?: string | null;
}

export interface PaymentDetail {
  id: string;
  method: string;
  status: string;
  amount: number;
  currency: string;
  paidAt?: string | null;
}

export interface DeliveryDetail {
  id: string;
  deliveredByCook: boolean;
  pickedUpAt?: string | null;
  deliveredAt?: string | null;
  courier?: {
    id: string;
    firstName: string;
    lastName: string;
    phone?: string | null;
    vehicleType?: string | null;
  } | null;
}

// ============================================
// Rating Types
// ============================================

export interface RatingItem {
  id: string;
  rating: number;
  review?: string | null;
  response?: string | null;
  createdAt: string;
  customer?: {
    firstName: string;
    lastName: string;
  };
}

export interface CreateRatingData {
  orderId: string;
  rating: number;
  review?: string;
}

// ============================================
// Address Types
// ============================================

export interface AddressDetail {
  id: string;
  label?: string | null;
  fullAddress: string;
  street?: string | null;
  buildingNo?: string | null;
  floor?: string | null;
  apartmentNo?: string | null;
  mahalle?: string | null;
  district: string;
  city: string;
  postalCode?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  directions?: string | null;
  isDefault: boolean;
}

export interface CreateAddressData {
  label?: string;
  fullAddress: string;
  street?: string;
  buildingNo?: string;
  floor?: string;
  apartmentNo?: string;
  mahalle?: string;
  district: string;
  city: string;
  postalCode?: string;
  latitude?: number;
  longitude?: number;
  directions?: string;
  isDefault?: boolean;
}

// ============================================
// Delivery / Courier Types
// ============================================

export interface DeliveryBidData {
  orderId: string;
  proposedPrice: number;
  estimatedTime: number; // minutes
  notes?: string;
}

export interface DeliveryBidItem {
  id: string;
  status: string;
  proposedPrice: number;
  estimatedTime: number;
  notes?: string | null;
  isSubstitute: boolean;
  createdAt: string;
  courier: {
    id: string;
    firstName: string;
    lastName: string;
    vehicleType?: string | null;
    avgRating: number;
    totalDeliveries: number;
  };
}

export interface DeliveryZoneData {
  mahalle: string;
  district: string;
  city: string;
}

// ============================================
// Notification Types
// ============================================

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: string;
  data?: Record<string, unknown> | null;
  isRead: boolean;
  createdAt: string;
}

// ============================================
// Admin Types
// ============================================

export interface AdminDashboardStats {
  totalCustomers: number;
  totalCooks: number;
  totalCouriers: number;
  totalOrders: number;
  totalRevenue: number;
  pendingApprovals: number;
  ordersToday: number;
  revenueToday: number;
}

export interface AdminUserSummary {
  id: string;
  email: string;
  role: string;
  status: string;
  createdAt: string;
  profile?: {
    firstName: string;
    lastName: string;
    phone?: string | null;
    isApproved?: boolean;
  };
}

// ============================================
// Search & Filter Types
// ============================================

export interface CookSearchParams extends PaginationParams {
  query?: string;
  specialty?: string;
  minRating?: number;
  deliveryType?: 'all' | 'cook' | 'courier' | 'pickup';
  latitude?: number;
  longitude?: number;
  maxDistance?: number; // km
  isVegetarian?: boolean;
  isVegan?: boolean;
  isGlutenFree?: boolean;
}

export interface OrderFilterParams extends PaginationParams {
  status?: string;
  dateFrom?: string;
  dateTo?: string;
  cookId?: string;
  customerId?: string;
}

// ================================
// BELEZASTORE — Types TypeScript
// ================================

export interface User {
  id: string
  clerkId: string
  email: string
  name: string
  avatar?: string
  phone?: string
  role: 'customer' | 'seller' | 'admin'
  createdAt: Date
  updatedAt: Date
  lgpdConsent: boolean
  lgpdConsentDate?: Date
}

export interface Address {
  id: string
  userId: string
  name: string
  street: string
  number: string
  complement?: string
  neighborhood: string
  city: string
  state: string
  zipCode: string
  country: string
  isDefault: boolean
}

export interface Product {
  id: string
  sellerId: string
  sellerName: string
  name: string
  slug: string
  description: string
  category: string
  subcategory?: string
  images: string[]
  price: number
  originalPrice?: number
  discount?: number
  currency: 'BRL' | 'USD' | 'EUR'
  stock: number
  variants?: ProductVariant[]
  tags: string[]
  rating: number
  reviewCount: number
  sold: number
  isActive: boolean
  isFeatured: boolean
  createdAt: Date
  updatedAt: Date
}

export interface ProductVariant {
  id: string
  name: string
  options: VariantOption[]
}

export interface VariantOption {
  id: string
  label: string
  value: string
  stock: number
  priceModifier?: number
  imageIndex?: number
}

export interface CartItem {
  id: string
  productId: string
  name: string
  image: string
  price: number
  quantity: number
  sellerId: string
  selectedVariants?: Record<string, string>
}

export interface Cart {
  items: CartItem[]
  userId?: string
  updatedAt: Date
}

export type OrderStatus =
  | 'pending'
  | 'awaiting_payment'
  | 'paid'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled'
  | 'refunded'

export interface Order {
  id: string
  userId: string
  items: OrderItem[]
  shippingAddress: Address
  subtotal: number
  shippingCost: number
  discount: number
  total: number
  currency: string
  status: OrderStatus
  paymentMethod: 'pix' | 'credit_card' | 'debit_card'
  paymentId?: string
  pixCode?: string
  pixQrCode?: string
  pixExpiresAt?: Date
  notes?: string
  createdAt: Date
  updatedAt: Date
}

export interface OrderItem {
  productId: string
  name: string
  image: string
  price: number
  quantity: number
  sellerId: string
  selectedVariants?: Record<string, string>
}

export interface Seller {
  id: string
  userId: string
  storeName: string
  storeSlug: string
  logo?: string
  banner?: string
  description: string
  email: string
  phone: string
  cnpj?: string
  cpf?: string
  rating: number
  totalSales: number
  isVerified: boolean
  isActive: boolean
  createdAt: Date
}

export interface Review {
  id: string
  productId: string
  userId: string
  userName: string
  userAvatar?: string
  rating: number
  comment: string
  images?: string[]
  helpful: number
  createdAt: Date
}

export interface Category {
  id: string
  name: string
  slug: string
  icon?: string
  image?: string
  parentId?: string
  order: number
}

export interface ProductFilter {
  category?: string
  minPrice?: number
  maxPrice?: number
  rating?: number
  sortBy?: 'newest' | 'price_asc' | 'price_desc' | 'rating' | 'popular'
  search?: string
  page?: number
  limit?: number
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  hasMore: boolean
}

export type Currency = 'BRL' | 'USD' | 'EUR'
export type Locale = 'pt-BR' | 'en-US' | 'fr-FR'
export type Theme = 'light' | 'dark'
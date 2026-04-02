// User types
export interface User {
  id: number
  name: string
  email: string
  role: 'user' | 'admin'
  created_at: string
  updated_at: string
}

export interface UserWithPassword extends User {
  password: string
}

// Category types
export interface Category {
  id: number
  name: string
  slug: string
  description: string | null
  created_at: string
}

// Product types
export interface Product {
  id: number
  name: string
  slug: string
  description: string | null
  price: number
  image_url: string | null
  category_id: number | null
  category_name?: string
  stock: number
  featured: boolean
  created_at: string
  updated_at: string
}

// Cart types
export interface CartItem {
  product: Product
  quantity: number
}

export interface Cart {
  items: CartItem[]
  total: number
}

// Order types
export interface Order {
  id: number
  user_id: number
  total: number
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  shipping_name: string
  shipping_address: string
  shipping_phone: string
  created_at: string
  updated_at: string
  items?: OrderItem[]
  user_name?: string
  user_email?: string
}

export interface OrderItem {
  id: number
  order_id: number
  product_id: number
  quantity: number
  price: number
  product_name?: string
  product_image?: string
}

// API Response types
export interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  message?: string
  error?: string
}

// Auth types
export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  name: string
  email: string
  password: string
}

export interface AuthResponse {
  user: User
  token: string
}

// Mock Database for Blink E-Commerce
// This simulates MySQL data - replace with mysql2 package for production

import type { User, UserWithPassword, Product, Category, Order, OrderItem } from './types'
import bcrypt from 'bcryptjs'

// In-memory data stores (simulating MySQL tables)
const users: UserWithPassword[] = [
  {
    id: 1,
    name: 'Admin User',
    email: 'admin@blink.com',
    password: '$2a$10$rQxW3eNz0fDgC3HzHpW9m.hE0C7K5F.GNt8j5GC8cYQ3M1L8H9K2e', // admin123
    role: 'admin',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 2,
    name: 'John Doe',
    email: 'john@example.com',
    password: '$2a$10$rQxW3eNz0fDgC3HzHpW9m.hE0C7K5F.GNt8j5GC8cYQ3M1L8H9K2e', // password123
    role: 'user',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

const categories: Category[] = [
  { id: 1, name: 'Electronics', slug: 'electronics', description: 'Latest electronic devices and gadgets', created_at: new Date().toISOString() },
  { id: 2, name: 'Clothing', slug: 'clothing', description: 'Fashion and apparel for all', created_at: new Date().toISOString() },
  { id: 3, name: 'Home & Garden', slug: 'home-garden', description: 'Everything for your home', created_at: new Date().toISOString() },
  { id: 4, name: 'Sports', slug: 'sports', description: 'Sports equipment and accessories', created_at: new Date().toISOString() },
  { id: 5, name: 'Books', slug: 'books', description: 'Books and educational materials', created_at: new Date().toISOString() },
]

const products: Product[] = [
  { id: 1, name: 'Wireless Headphones', slug: 'wireless-headphones', description: 'High-quality wireless headphones with active noise cancellation. Perfect for music lovers and professionals who need crystal-clear audio.', price: 149.99, image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', category_id: 1, category_name: 'Electronics', stock: 50, featured: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 2, name: 'Smart Watch Pro', slug: 'smart-watch-pro', description: 'Advanced smartwatch with health monitoring, GPS tracking, and a stunning always-on display. Stay connected in style.', price: 299.99, image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500', category_id: 1, category_name: 'Electronics', stock: 30, featured: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 3, name: 'Running Shoes', slug: 'running-shoes', description: 'Comfortable and lightweight running shoes designed for professional athletes and everyday runners alike.', price: 129.99, image_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', category_id: 4, category_name: 'Sports', stock: 100, featured: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 4, name: 'Casual T-Shirt', slug: 'casual-tshirt', description: 'Premium cotton casual t-shirt with a comfortable fit. Available in multiple colors for everyday wear.', price: 29.99, image_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500', category_id: 2, category_name: 'Clothing', stock: 200, featured: false, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 5, name: 'Desk Lamp', slug: 'desk-lamp', description: 'Modern LED desk lamp with adjustable brightness levels and color temperature. Perfect for work or study.', price: 49.99, image_url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500', category_id: 3, category_name: 'Home & Garden', stock: 75, featured: false, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 6, name: 'Bluetooth Speaker', slug: 'bluetooth-speaker', description: 'Portable bluetooth speaker with 360-degree sound and 20-hour battery life. Take your music anywhere.', price: 79.99, image_url: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500', category_id: 1, category_name: 'Electronics', stock: 60, featured: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 7, name: 'Yoga Mat', slug: 'yoga-mat', description: 'Non-slip eco-friendly yoga mat for all fitness levels. Extra thick for comfort during your practice.', price: 34.99, image_url: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500', category_id: 4, category_name: 'Sports', stock: 150, featured: false, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 8, name: 'Coffee Maker', slug: 'coffee-maker', description: 'Automatic drip coffee maker with programmable timer and 12-cup capacity. Start your day right.', price: 89.99, image_url: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500', category_id: 3, category_name: 'Home & Garden', stock: 40, featured: false, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 9, name: 'Backpack', slug: 'backpack', description: 'Durable waterproof backpack with laptop compartment. Perfect for work, school, or travel.', price: 59.99, image_url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500', category_id: 2, category_name: 'Clothing', stock: 80, featured: true, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 10, name: 'Wireless Keyboard', slug: 'wireless-keyboard', description: 'Slim wireless keyboard with quiet keys and multi-device connectivity. Type comfortably anywhere.', price: 69.99, image_url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500', category_id: 1, category_name: 'Electronics', stock: 45, featured: false, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 11, name: 'Sunglasses', slug: 'sunglasses', description: 'Polarized sunglasses with UV protection. Classic design that goes with any outfit.', price: 89.99, image_url: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500', category_id: 2, category_name: 'Clothing', stock: 120, featured: false, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: 12, name: 'Plant Pot Set', slug: 'plant-pot-set', description: 'Set of 3 ceramic plant pots in different sizes. Modern design for indoor plants.', price: 39.99, image_url: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500', category_id: 3, category_name: 'Home & Garden', stock: 55, featured: false, created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
]

const orders: Order[] = []
const orderItems: OrderItem[] = []

let userIdCounter = 3
let productIdCounter = 13
let orderIdCounter = 1
let orderItemIdCounter = 1

// Database helper functions
export const db = {
  // Users
  users: {
    findByEmail: async (email: string): Promise<UserWithPassword | null> => {
      return users.find(u => u.email === email) || null
    },
    findById: async (id: number): Promise<User | null> => {
      const user = users.find(u => u.id === id)
      if (!user) return null
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password, ...userWithoutPassword } = user
      return userWithoutPassword
    },
    create: async (data: { name: string; email: string; password: string }): Promise<User> => {
      const hashedPassword = await bcrypt.hash(data.password, 10)
      const newUser: UserWithPassword = {
        id: userIdCounter++,
        name: data.name,
        email: data.email,
        password: hashedPassword,
        role: 'user',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }
      users.push(newUser)
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { password, ...userWithoutPassword } = newUser
      return userWithoutPassword
    },
    verifyPassword: async (plainPassword: string, hashedPassword: string): Promise<boolean> => {
      return bcrypt.compare(plainPassword, hashedPassword)
    },
    getAll: async (): Promise<User[]> => {
      return users.map(({ password, ...user }) => user)
    },
  },

  // Categories
  categories: {
    getAll: async (): Promise<Category[]> => {
      return categories
    },
    findById: async (id: number): Promise<Category | null> => {
      return categories.find(c => c.id === id) || null
    },
    findBySlug: async (slug: string): Promise<Category | null> => {
      return categories.find(c => c.slug === slug) || null
    },
  },

  // Products
  products: {
    getAll: async (options?: { categoryId?: number; search?: string; featured?: boolean }): Promise<Product[]> => {
      let result = [...products]

      if (options?.categoryId) {
        result = result.filter(p => p.category_id === options.categoryId)
      }

      if (options?.search) {
        const searchLower = options.search.toLowerCase()
        result = result.filter(p => 
          p.name.toLowerCase().includes(searchLower) ||
          p.description?.toLowerCase().includes(searchLower)
        )
      }

      if (options?.featured) {
        result = result.filter(p => p.featured)
      }

      return result
    },
    findById: async (id: number): Promise<Product | null> => {
      return products.find(p => p.id === id) || null
    },
    findBySlug: async (slug: string): Promise<Product | null> => {
      return products.find(p => p.slug === slug) || null
    },
    create: async (data: Omit<Product, 'id' | 'created_at' | 'updated_at'>): Promise<Product> => {
      const category = categories.find(c => c.id === data.category_id)
      const newProduct: Product = {
        ...data,
        id: productIdCounter++,
        category_name: category?.name,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }
      products.push(newProduct)
      return newProduct
    },
    update: async (id: number, data: Partial<Product>): Promise<Product | null> => {
      const index = products.findIndex(p => p.id === id)
      if (index === -1) return null
      
      const category = data.category_id ? categories.find(c => c.id === data.category_id) : null
      products[index] = {
        ...products[index],
        ...data,
        category_name: category?.name || products[index].category_name,
        updated_at: new Date().toISOString(),
      }
      return products[index]
    },
    delete: async (id: number): Promise<boolean> => {
      const index = products.findIndex(p => p.id === id)
      if (index === -1) return false
      products.splice(index, 1)
      return true
    },
  },

  // Orders
  orders: {
    create: async (data: {
      user_id: number
      total: number
      shipping_name: string
      shipping_address: string
      shipping_phone: string
      items: { product_id: number; quantity: number; price: number }[]
    }): Promise<Order> => {
      const newOrder: Order = {
        id: orderIdCounter++,
        user_id: data.user_id,
        total: data.total,
        status: 'pending',
        shipping_name: data.shipping_name,
        shipping_address: data.shipping_address,
        shipping_phone: data.shipping_phone,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }
      orders.push(newOrder)

      // Create order items
      const items: OrderItem[] = data.items.map(item => {
        const product = products.find(p => p.id === item.product_id)
        return {
          id: orderItemIdCounter++,
          order_id: newOrder.id,
          product_id: item.product_id,
          quantity: item.quantity,
          price: item.price,
          product_name: product?.name,
          product_image: product?.image_url || undefined,
        }
      })
      orderItems.push(...items)
      newOrder.items = items

      return newOrder
    },
    getAll: async (): Promise<Order[]> => {
      return orders.map(order => {
        const user = users.find(u => u.id === order.user_id)
        const items = orderItems.filter(item => item.order_id === order.id)
        return {
          ...order,
          items,
          user_name: user?.name,
          user_email: user?.email,
        }
      })
    },
    getByUserId: async (userId: number): Promise<Order[]> => {
      return orders
        .filter(o => o.user_id === userId)
        .map(order => ({
          ...order,
          items: orderItems.filter(item => item.order_id === order.id),
        }))
    },
    findById: async (id: number): Promise<Order | null> => {
      const order = orders.find(o => o.id === id)
      if (!order) return null
      
      const user = users.find(u => u.id === order.user_id)
      return {
        ...order,
        items: orderItems.filter(item => item.order_id === order.id),
        user_name: user?.name,
        user_email: user?.email,
      }
    },
    updateStatus: async (id: number, status: Order['status']): Promise<Order | null> => {
      const order = orders.find(o => o.id === id)
      if (!order) return null
      
      order.status = status
      order.updated_at = new Date().toISOString()
      return order
    },
  },
}

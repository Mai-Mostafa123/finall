-- Blink E-Commerce Database Schema
-- Run this in phpMyAdmin or MySQL CLI with XAMPP

-- Create database
CREATE DATABASE IF NOT EXISTS blink_ecommerce;
USE blink_ecommerce;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) NOT NULL UNIQUE,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Products table
CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL UNIQUE,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  image_url VARCHAR(500),
  category_id INT,
  stock INT DEFAULT 0,
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  total DECIMAL(10, 2) NOT NULL,
  status ENUM('pending', 'processing', 'shipped', 'delivered', 'cancelled') DEFAULT 'pending',
  shipping_name VARCHAR(100) NOT NULL,
  shipping_address TEXT NOT NULL,
  shipping_phone VARCHAR(20) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Order items table
CREATE TABLE IF NOT EXISTS order_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  order_id INT NOT NULL,
  product_id INT NOT NULL,
  quantity INT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
  FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE
);

-- Insert default categories
INSERT INTO categories (name, slug, description) VALUES
('Electronics', 'electronics', 'Latest electronic devices and gadgets'),
('Clothing', 'clothing', 'Fashion and apparel for all'),
('Home & Garden', 'home-garden', 'Everything for your home'),
('Sports', 'sports', 'Sports equipment and accessories'),
('Books', 'books', 'Books and educational materials');

-- Insert sample products
INSERT INTO products (name, slug, description, price, image_url, category_id, stock, featured) VALUES
('Wireless Headphones', 'wireless-headphones', 'High-quality wireless headphones with noise cancellation', 149.99, '/images/products/headphones.jpg', 1, 50, TRUE),
('Smart Watch Pro', 'smart-watch-pro', 'Advanced smartwatch with health monitoring features', 299.99, '/images/products/smartwatch.jpg', 1, 30, TRUE),
('Running Shoes', 'running-shoes', 'Comfortable running shoes for professional athletes', 129.99, '/images/products/shoes.jpg', 4, 100, TRUE),
('Casual T-Shirt', 'casual-tshirt', 'Premium cotton casual t-shirt', 29.99, '/images/products/tshirt.jpg', 2, 200, FALSE),
('Desk Lamp', 'desk-lamp', 'Modern LED desk lamp with adjustable brightness', 49.99, '/images/products/lamp.jpg', 3, 75, FALSE),
('Bluetooth Speaker', 'bluetooth-speaker', 'Portable bluetooth speaker with 360 sound', 79.99, '/images/products/speaker.jpg', 1, 60, TRUE),
('Yoga Mat', 'yoga-mat', 'Non-slip yoga mat for all fitness levels', 34.99, '/images/products/yogamat.jpg', 4, 150, FALSE),
('Coffee Maker', 'coffee-maker', 'Automatic coffee maker with timer', 89.99, '/images/products/coffeemaker.jpg', 3, 40, FALSE);

-- Insert admin user (password: admin123 - hashed with bcrypt)
-- Note: You should generate this hash in your application
INSERT INTO users (name, email, password, role) VALUES
('Admin User', 'admin@blink.com', '$2b$10$rQZ8K.5.Y5.5.5.5.5.5.5.5.5.5.5.5.5.5.5.5.5.5.5.5.5.5.5.5.', 'admin');

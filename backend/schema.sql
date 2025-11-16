-- backend/schema.sql

-- Products table
CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price REAL NOT NULL,
    description TEXT,
    image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    customer_name TEXT NOT NULL,
    customer_email TEXT NOT NULL,
    total_amount REAL NOT NULL,
    items TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample products
INSERT INTO products (name, price, description, image_url) VALUES
('Laptop', 999.99, 'High-performance laptop with 16GB RAM', 'https://via.placeholder.com/200x200?text=Laptop'),
('Smartphone', 699.99, 'Latest smartphone with amazing camera', 'https://via.placeholder.com/200x200?text=Phone'),
('Headphones', 149.99, 'Wireless noise-canceling headphones', 'https://via.placeholder.com/200x200?text=Headphones'),
('Smartwatch', 299.99, 'Fitness tracker with heart rate monitor', 'https://via.placeholder.com/200x200?text=Watch');
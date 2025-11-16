# 🛒 Simple E-Commerce Web Application

A beginner-friendly full-stack e-commerce application built with Flask (Python) and vanilla JavaScript. Perfect for learning web development fundamentals!

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [API Endpoints](#api-endpoints)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

- 📦 **Product Management**: Add new products with name, price, description, and image
- 🛍️ **Product Catalog**: Browse all available products with images
- 🛒 **Shopping Cart**: Add products to cart, view cart, and manage quantities
- 💳 **Order System**: Place orders with customer information
- 📊 **Order History**: View all placed orders with details
- 🎨 **Clean UI**: Simple and intuitive user interface
- 🚀 **No Authentication**: Simplified for learning purposes (no login required)

## 🛠️ Tech Stack

### Backend
- **Python 3.7+**
- **Flask 3.0.0** - Web framework
- **SQLite** - Database
- **Flask-CORS** - Cross-origin resource sharing

### Frontend
- **HTML5** - Structure
- **CSS3** - Styling
- **Vanilla JavaScript** - Logic and API calls
- **Fetch API** - HTTP requests

## 📁 Project Structure

```
simple_ecommerce/
│
├── backend/
│   ├── app.py              # Main Flask application
│   ├── db.py               # Database connection and initialization
│   ├── schema.sql          # Database schema with sample data
│   ├── requirements.txt    # Python dependencies
│   └── ecommerce.db        # SQLite database (created on first run)
│
└── frontend/
    ├── index.html          # Main HTML page
    └── script.js           # JavaScript logic
```

## 🚀 Installation

### Prerequisites
- Python 3.7 or higher
- pip (Python package installer)
- Modern web browser

### Step 1: Clone the Repository
```bash
git clone https://github.com/yourusername/simple-ecommerce.git
cd simple-ecommerce
```

### Step 2: Set Up Backend

#### Create Virtual Environment (Recommended)
```bash
cd backend
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate

# Mac/Linux:
source venv/bin/activate
```

#### Install Dependencies
```bash
pip install -r requirements.txt
```

### Step 3: Initialize Database
The database will be automatically created when you run the application for the first time. It includes 4 sample products (Laptop, Smartphone, Headphones, Smartwatch).

### Step 4: Run the Backend Server
```bash
python app.py
```

The server will start at `http://localhost:5000`

### Step 5: Open Frontend
Simply open `frontend/index.html` in your web browser:
- Double-click the file, or
- Right-click → Open with → Your browser

## 📖 Usage

### Dashboard
Add new products to your store with:
- Product name
- Price
- Description
- Image URL (or use default placeholder)

### Products Page
- View all available products
- Add products to shopping cart
- Each product displays image, name, description, and price

### Shopping Cart
- View all items in cart
- See quantity and total for each item
- Remove items from cart
- View total cart amount
- Proceed to checkout

### Checkout
- Enter customer name and email
- Place order
- Order is saved to database

### Orders Page
- View all orders placed
- See order details including:
  - Order ID
  - Customer information
  - Items ordered with quantities
  - Total amount
  - Order timestamp

## 🔌 API Endpoints

### Products

#### Get All Products
```http
GET /api/products
```
**Response:**
```json
[
  {
    "id": 1,
    "name": "Laptop",
    "price": 999.99,
    "description": "High-performance laptop",
    "image_url": "https://via.placeholder.com/200x200?text=Laptop",
    "created_at": "2025-01-15 10:30:00"
  }
]
```

#### Add New Product
```http
POST /api/products
Content-Type: application/json

{
  "name": "Product Name",
  "price": 99.99,
  "description": "Product description",
  "image_url": "https://example.com/image.jpg"
}
```

### Orders

#### Get All Orders
```http
GET /api/orders
```
**Response:**
```json
[
  {
    "id": 1,
    "customer_name": "John Doe",
    "customer_email": "john@example.com",
    "total_amount": 1299.98,
    "items": [
      {
        "id": 1,
        "name": "Laptop",
        "price": 999.99,
        "quantity": 1
      }
    ],
    "created_at": "2025-01-15 14:30:00"
  }
]
```

#### Place New Order
```http
POST /api/orders
Content-Type: application/json

{
  "customer_name": "John Doe",
  "customer_email": "john@example.com",
  "total_amount": 1299.98,
  "items": [
    {
      "id": 1,
      "name": "Laptop",
      "price": 999.99,
      "quantity": 1
    }
  ]
}
```

## 📸 Screenshots

### Dashboard
*Add products to your store*

### Products Page
*Browse available products*

### Shopping Cart
*Manage your cart and checkout*

### Orders History
*View all placed orders*

## 🗃️ Database Schema

### Products Table
| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary key (auto-increment) |
| name | TEXT | Product name |
| price | REAL | Product price |
| description | TEXT | Product description |
| image_url | TEXT | URL to product image |
| created_at | TIMESTAMP | Creation timestamp |

### Orders Table
| Column | Type | Description |
|--------|------|-------------|
| id | INTEGER | Primary key (auto-increment) |
| customer_name | TEXT | Customer's name |
| customer_email | TEXT | Customer's email |
| total_amount | REAL | Order total |
| items | TEXT | JSON string of order items |
| created_at | TIMESTAMP | Order timestamp |

## 🎨 Customization

### Change Product Images
The sample products use placeholder images. To use real images:

1. **Option 1: Use Image URLs**
   - Edit `backend/schema.sql`
   - Replace placeholder URLs with real image URLs
   - Delete `ecommerce.db` and restart the backend

2. **Option 2: Add via Dashboard**
   - Use the Dashboard to add products with real image URLs
   - Use services like Imgur, Cloudinary, or your own hosting

### Sample Image URLs
```sql
-- In schema.sql, replace placeholders with:
'https://images.unsplash.com/photo-laptop.jpg'
'https://images.unsplash.com/photo-smartphone.jpg'
'https://images.unsplash.com/photo-headphones.jpg'
'https://images.unsplash.com/photo-smartwatch.jpg'
```

### Modify Styling
Edit `frontend/index.html` within the `<style>` section to customize:
- Colors
- Fonts
- Layout
- Spacing

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🐛 Known Issues

- Cart data is not persisted (stored in memory only)
- No user authentication
- No payment integration
- Cart cleared on page refresh

## 🚀 Future Enhancements

- [ ] User authentication and login system
- [ ] Cart persistence using localStorage
- [ ] Product search and filtering
- [ ] Product categories
- [ ] Payment gateway integration
- [ ] Order status tracking
- [ ] Admin dashboard
- [ ] Product reviews and ratings
- [ ] Responsive mobile design
- [ ] Image upload functionality

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Your Name**
- Email: abbas.shah03343@gmail.com

## 🙏 Acknowledgments

- Flask documentation and community
- SQLite for the excellent lightweight database
- All contributors and testers

---

**⭐ If you found this project helpful, please give it a star!**

---

Made with ❤️ for learning web development

# backend/app.py

from flask import Flask, request, jsonify
from flask_cors import CORS
from db import get_db, init_db
import json

app = Flask(__name__)
CORS(app)

# Initialize database
init_db()

# Get all products
@app.route('/api/products', methods=['GET'])
def get_products():
    db = get_db()
    products = db.execute('SELECT * FROM products').fetchall()
    return jsonify([dict(row) for row in products])

# Add a new product
@app.route('/api/products', methods=['POST'])
def add_product():
    data = request.json
    db = get_db()
    db.execute(
        'INSERT INTO products (name, price, description, image_url) VALUES (?, ?, ?, ?)',
        (data['name'], data['price'], data['description'], data.get('image_url', ''))
    )
    db.commit()
    return jsonify({'message': 'Product added successfully'}), 201

# Place an order
@app.route('/api/orders', methods=['POST'])
def place_order():
    data = request.json
    db = get_db()
    
    # Insert order
    cursor = db.execute(
        'INSERT INTO orders (customer_name, customer_email, total_amount, items) VALUES (?, ?, ?, ?)',
        (data['customer_name'], data['customer_email'], data['total_amount'], json.dumps(data['items']))
    )
    db.commit()
    
    return jsonify({'message': 'Order placed successfully', 'order_id': cursor.lastrowid}), 201

# Get all orders
@app.route('/api/orders', methods=['GET'])
def get_orders():
    db = get_db()
    orders = db.execute('SELECT * FROM orders ORDER BY created_at DESC').fetchall()
    
    orders_list = []
    for row in orders:
        order_dict = dict(row)
        order_dict['items'] = json.loads(order_dict['items'])
        orders_list.append(order_dict)
    
    return jsonify(orders_list)

if __name__ == '__main__':
    app.run(debug=True, port=5000)
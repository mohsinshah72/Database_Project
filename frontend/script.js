// frontend/script.js

const API_URL = 'http://localhost:5000/api';
let cart = [];

// Navigation
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const section = btn.getAttribute('data-section');
        showSection(section);
    });
});

function showSection(sectionName) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    
    document.getElementById(sectionName).classList.add('active');
    document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');
    
    if (sectionName === 'products') loadProducts();
    if (sectionName === 'cart') displayCart();
    if (sectionName === 'orders') loadOrders();
}

// Add Product
document.getElementById('add-product-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const product = {
        name: document.getElementById('product-name').value,
        price: parseFloat(document.getElementById('product-price').value),
        description: document.getElementById('product-description').value,
        image_url: document.getElementById('product-image').value || 'https://via.placeholder.com/200'
    };
    
    try {
        const response = await fetch(`${API_URL}/products`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(product)
        });
        
        if (response.ok) {
            alert('Product added successfully!');
            e.target.reset();
        }
    } catch (error) {
        alert('Error adding product: ' + error.message);
    }
});

// Load Products
async function loadProducts() {
    try {
        const response = await fetch(`${API_URL}/products`);
        const products = await response.json();
        
        const productsList = document.getElementById('products-list');
        productsList.innerHTML = products.map(product => `
            <div class="product-card">
                <img src="${product.image_url}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.description || ''}</p>
                <div class="price">$${product.price.toFixed(2)}</div>
                <button onclick="addToCart(${product.id}, '${product.name}', ${product.price})">
                    Add to Cart
                </button>
            </div>
        `).join('');
    } catch (error) {
        alert('Error loading products: ' + error.message);
    }
}

// Add to Cart
function addToCart(id, name, price) {
    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }
    
    updateCartBadge();
    alert(`${name} added to cart!`);
}

// Update Cart Badge
function updateCartBadge() {
    const badge = document.getElementById('cart-badge');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (totalItems > 0) {
        badge.textContent = totalItems;
        badge.style.display = 'inline';
    } else {
        badge.style.display = 'none';
    }
}

// Display Cart
function displayCart() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty.</p>';
        cartTotal.innerHTML = '';
        return;
    }
    
    cartItems.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div>
                <strong>${item.name}</strong><br>
                $${item.price.toFixed(2)} x ${item.quantity}
            </div>
            <div>
                <strong>$${(item.price * item.quantity).toFixed(2)}</strong>
                <button onclick="removeFromCart(${index})">Remove</button>
            </div>
        </div>
    `).join('');
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.innerHTML = `Total: $${total.toFixed(2)}`;
}

// Remove from Cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartBadge();
    displayCart();
}

// Checkout
document.getElementById('checkout-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const order = {
        customer_name: document.getElementById('customer-name').value,
        customer_email: document.getElementById('customer-email').value,
        total_amount: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
        items: cart
    };
    
    try {
        const response = await fetch(`${API_URL}/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(order)
        });
        
        if (response.ok) {
            alert('Order placed successfully!');
            cart = [];
            updateCartBadge();
            e.target.reset();
            displayCart();
            showSection('orders');
        }
    } catch (error) {
        alert('Error placing order: ' + error.message);
    }
});

// Load Orders
async function loadOrders() {
    try {
        const response = await fetch(`${API_URL}/orders`);
        const orders = await response.json();
        
        const ordersList = document.getElementById('orders-list');
        
        if (orders.length === 0) {
            ordersList.innerHTML = '<p>No orders yet.</p>';
            return;
        }
        
        ordersList.innerHTML = orders.map(order => {
            const date = new Date(order.created_at).toLocaleString();
            const itemsHtml = order.items.map(item => 
                `<li>${item.name} x ${item.quantity} - $${(item.price * item.quantity).toFixed(2)}</li>`
            ).join('');
            
            return `
                <div class="order-card">
                    <div class="order-header">
                        <div>
                            <strong>Order #${order.id}</strong><br>
                            ${order.customer_name} (${order.customer_email})
                        </div>
                        <div>
                            <strong>$${order.total_amount.toFixed(2)}</strong><br>
                            <small>${date}</small>
                        </div>
                    </div>
                    <ul>${itemsHtml}</ul>
                </div>
            `;
        }).join('');
    } catch (error) {
        alert('Error loading orders: ' + error.message);
    }
}

// Load initial data
updateCartBadge();
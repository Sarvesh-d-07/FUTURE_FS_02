// Product data with realistic pricing and descriptions
const products = [
    {
        id: 1,
        name: "Wonder Nation Boys Kid Tough Short Sleeve T-Shirt",
        price: 3.98,
        originalPrice: 9.98,
        image: "assets/t-shirt.webp",
        category: "Clothing",
        options: "Options from $3.98 - $17.91"
    },
    {
        id: 2,
        name: "Wonder Nation Baby, Toddler, & Big Kids Casual Slip-On Sneakers",
        price: 8.98,
        originalPrice: null,
        image: "assets/sneakers.jpeg",
        category: "Footwear",
        options: "More options from $4.27"
    },
    {
        id: 3,
        name: "Wonder Nation Girls Vibes & Flowers Short Sleeve T-Shirt",
        price: 4.98,
        originalPrice: null,
        image: "assets/girls-tshirt.jpeg",
        category: "Clothing",
        options: "More options from $6.48"
    },
    {
        id: 4,
        name: "Wonder Nation Boys School Uniform Flat Front Shorts",
        price: 10.98,
        originalPrice: null,
        image: "assets/shorts.webp",
        category: "Clothing",
        options: "More options from $6.26"
    },
    {
        id: 5,
        name: "Wonder Nation Girl's Slip-On Sneakers",
        price: 7.48,
        originalPrice: 9.98,
        image: "assets/girls-shoe.avif",
        category: "Footwear",
        options: "More options from $29.99"
    },
    {
        id: 6,
        name: "3-Pack Girl's Stretch Pencil Skinny Uniform Pants",
        price: 34.97,
        originalPrice: 42.99,
        image: "assets/skinni-pants.jpeg",
        category: "Clothing",
        options: "More options from $29.99"
    },
    {
        id: 7,
        name: "iPhone 14 Pro Max",
        price: 1099.99,
        originalPrice: 1199.99,
        image: "assets/iphone14 pro.webp",
        category: "Electronics",
        options: "More options from $999.99"
    },
    {
        id: 8,
        name: "Samsung Galaxy S23 Ultra",
        price: 1199.99,
        originalPrice: null,
        image: "assets/samsung-galaxy-s23-ultra.webp",
        category: "Electronics",
        options: "More options from $899.99"
    },
    {
        id: 9,
        name: "MacBook Air M2",
        price: 1299.99,
        originalPrice: null,
        image: "assets/MacBook-Air-M2.webp",
        category: "Electronics",
        options: "More options from $1099.99"
    },
    {
        id: 10,
        name: "AirPods Pro 2nd Generation",
        price: 249.99,
        originalPrice: 299.99,
        image: "assets/airpods pro-2nd-gen.jpeg",
        category: "Electronics",
        options: "More options from $199.99"
    },
    {
        id: 11,
        name: "PlayStation 5 Console",
        price: 499.99,
        originalPrice: null,
        image: "assets/playstaion-5-console.webp",
        category: "Gaming",
        options: "More options from $399.99"
    },
    {
        id: 12,
        name: "Nintendo Switch OLED",
        price: 349.99,
        originalPrice: null,
        image: "assets/nintendo-switch-oled.jpg",
        category: "Gaming",
        options: "More options from $299.99"
    }
];

// Cart array to store items
let cart = [];

// DOM elements
const productsGrid = document.getElementById('productsGrid');
const cartModal = document.getElementById('cartModal');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const searchBar = document.querySelector('.search-bar');

// Initialize the page
function init() {
    renderProducts();
    updateCartUI();
    setupEventListeners();
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    searchBar.addEventListener('input', handleSearch);
    
    // Close cart when clicking outside
    cartModal.addEventListener('click', function(e) {
        if (e.target === cartModal) {
            toggleCart();
        }
    });
    
    // Close cart with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && cartModal.style.display === 'block') {
            toggleCart();
        }
    });
}

// Handle search
function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase();
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );
    
    renderProducts(filteredProducts);
}

// Render products
function renderProducts(productsToRender = products) {
    productsGrid.innerHTML = '';
    
    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        
        const priceHTML = product.originalPrice 
            ? `<div class="product-price now">Now $${product.price.toFixed(2)}</div>
               <div class="product-price original">$${product.originalPrice.toFixed(2)}</div>`
            : `<div class="product-price">$${product.price.toFixed(2)}</div>`;
        
        const buttonHTML = product.price < 10 
            ? `<button class="add-to-cart-btn" onclick="addToCart(${product.id})">+ Add</button>`
            : `<button class="options-btn" onclick="addToCart(${product.id})">Options</button>`;
        
        productCard.innerHTML = `
            <div class="product-image"><img src="${product.image}" alt="${product.name}" style="max-width: 100px; max-height: 100px; object-fit: contain;"></div>
            <div class="product-title">${product.name}</div>
            ${priceHTML}
            <div class="product-options">${product.options}</div>
            ${buttonHTML}
        `;
        
        productsGrid.appendChild(productCard);
    });
}

// Add item to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        // Check if item already exists in cart
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }
        
        updateCartUI();
        showAddToCartAnimation();
    }
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

// Update cart quantity
function updateCartQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = newQuantity;
            updateCartUI();
        }
    }
}

// Update cart UI
function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    
    // Update cart total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `$${total.toFixed(2)}`;
    
    // Update cart items
    renderCartItems();
}

// Render cart items
function renderCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">🛒</div>
                <p>Your cart is empty</p>
                <p>Add some items to get started!</p>
            </div>
        `;
        return;
    }

    const cartHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image"><img src="${item.image}" alt="${item.name}" style="max-width: 60px; max-height: 60px; object-fit: contain;"></div>
            <div class="cart-item-details">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity}</div>
                <div class="cart-item-total">$${(item.price * item.quantity).toFixed(2)}</div>
            </div>
            <div class="cart-item-actions">
                <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                <span class="quantity-display">${item.quantity}</span>
                <button class="quantity-btn" onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                <button class="remove-item" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    cartItems.innerHTML = `
        ${cartHTML}
        <div class="cart-total">
            <h4>Total: $${total.toFixed(2)}</h4>
            <button class="checkout-btn" onclick="checkout()">Proceed to Checkout</button>
        </div>
    `;
}

// Toggle cart modal
function toggleCart() {
    const isVisible = cartModal.style.display === 'block';
    cartModal.style.display = isVisible ? 'none' : 'block';
    
    if (!isVisible) {
        renderCartItems();
    }
}

// Show add to cart animation
function showAddToCartAnimation() {
    cartCount.style.transform = 'scale(1.3)';
    cartCount.style.backgroundColor = '#28a745';
    
    setTimeout(() => {
        cartCount.style.transform = 'scale(1)';
        cartCount.style.backgroundColor = '#ff4757';
    }, 300);
}

// Checkout function
function checkout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    // Save cart to localStorage
    localStorage.setItem('shopCart', JSON.stringify(cart));
    
    // Redirect to checkout page
    window.location.href = 'checkout.html';
}

// Add some CSS for cart quantity controls
const style = document.createElement('style');
style.textContent = `
    .cart-item-actions {
        display: flex;
        align-items: center;
        gap: 0.5rem;
    }
    
    .quantity-btn {
        background: #0071DC;
        color: white;
        border: none;
        width: 25px;
        height: 25px;
        border-radius: 50%;
        cursor: pointer;
        font-weight: bold;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background-color 0.3s ease;
    }
    
    .quantity-btn:hover {
        background: #0056b3;
    }
    
    .quantity-display {
        font-weight: 600;
        min-width: 20px;
        text-align: center;
    }
    
    .cart-item-total {
        font-size: 0.9rem;
        color: #0071DC;
        font-weight: 600;
    }
    
    .checkout-btn {
        background: #28a745;
        color: white;
        border: none;
        padding: 0.75rem 1.5rem;
        border-radius: 8px;
        font-weight: 600;
        cursor: pointer;
        margin-top: 1rem;
        width: 100%;
        transition: background-color 0.3s ease;
    }
    
    .checkout-btn:hover {
        background: #218838;
    }
`;
document.head.appendChild(style);

// Initialize the application
document.addEventListener('DOMContentLoaded', init);









// Get cart data from localStorage
let cart = [];
try {
    const savedCart = localStorage.getItem('shopCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
} catch (error) {
    console.error('Error loading cart data:', error);
}

// DOM elements
const checkoutForm = document.getElementById('checkoutForm');
const paymentMethodSelect = document.getElementById('paymentMethod');
const creditCardFields = document.getElementById('creditCardFields');
const orderItems = document.getElementById('orderItems');
const orderSubtotal = document.getElementById('orderSubtotal');
const orderShipping = document.getElementById('orderShipping');
const orderTax = document.getElementById('orderTax');
const orderTotal = document.getElementById('orderTotal');
const successModal = document.getElementById('successModal');
const loadingSpinner = document.getElementById('loadingSpinner');
const successOrderDetails = document.getElementById('successOrderDetails');
const successShippingDetails = document.getElementById('successShippingDetails');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');

// Initialize the page
function init() {
    // If cart is empty, redirect to home page
    if (!cart || cart.length === 0) {
        window.location.href = 'index.html';
        return;
    }
    
    // Update cart UI in header
    updateCartUI();
    
    // Render order summary
    renderOrderSummary();
    
    // Setup event listeners
    setupEventListeners();
}

// Setup event listeners
function setupEventListeners() {
    // Form submission
    checkoutForm.addEventListener('submit', handleFormSubmit);
    
    // Payment method change
    paymentMethodSelect.addEventListener('change', toggleCreditCardFields);
    
    // Input validation on blur
    const inputs = checkoutForm.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => {
            // Remove error styling when user starts typing
            input.classList.remove('error');
            const errorElement = document.getElementById(`${input.id}Error`);
            if (errorElement) {
                errorElement.textContent = '';
            }
        });
    });
}

// Toggle credit card fields based on payment method
function toggleCreditCardFields() {
    const selectedMethod = paymentMethodSelect.value;
    
    if (selectedMethod === 'creditCard') {
        creditCardFields.style.display = 'block';
        
        // Make credit card fields required
        document.getElementById('cardNumber').required = true;
        document.getElementById('expiryDate').required = true;
        document.getElementById('cvv').required = true;
    } else {
        creditCardFields.style.display = 'none';
        
        // Make credit card fields not required
        document.getElementById('cardNumber').required = false;
        document.getElementById('expiryDate').required = false;
        document.getElementById('cvv').required = false;
    }
}

// Validate a single field
function validateField(field) {
    const fieldName = field.id;
    const value = field.value.trim();
    const errorElement = document.getElementById(`${fieldName}Error`);
    
    // Reset error state
    field.classList.remove('error');
    errorElement.textContent = '';
    
    // Skip validation for non-required fields if they're empty
    if (!field.required && value === '') {
        return true;
    }
    
    // Required field validation
    if (field.required && value === '') {
        field.classList.add('error');
        errorElement.textContent = 'This field is required';
        return false;
    }
    
    // Field-specific validation
    switch (fieldName) {
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                field.classList.add('error');
                errorElement.textContent = 'Please enter a valid email address';
                return false;
            }
            break;
            
        case 'zipCode':
            const zipRegex = /^\d{5}(-\d{4})?$/;
            if (!zipRegex.test(value)) {
                field.classList.add('error');
                errorElement.textContent = 'Please enter a valid ZIP code';
                return false;
            }
            break;
            
        case 'cardNumber':
            if (field.required) {
                const cardNumberRegex = /^\d{4}\s?\d{4}\s?\d{4}\s?\d{4}$/;
                if (!cardNumberRegex.test(value.replace(/\s/g, ''))) {
                    field.classList.add('error');
                    errorElement.textContent = 'Please enter a valid 16-digit card number';
                    return false;
                }
            }
            break;
            
        case 'expiryDate':
            if (field.required) {
                const expiryRegex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
                if (!expiryRegex.test(value)) {
                    field.classList.add('error');
                    errorElement.textContent = 'Please enter a valid expiry date (MM/YY)';
                    return false;
                }
                
                // Check if card is expired
                const [month, year] = value.split('/');
                const expiryDate = new Date(2000 + parseInt(year), parseInt(month) - 1);
                const currentDate = new Date();
                
                if (expiryDate < currentDate) {
                    field.classList.add('error');
                    errorElement.textContent = 'Card has expired';
                    return false;
                }
            }
            break;
            
        case 'cvv':
            if (field.required) {
                const cvvRegex = /^\d{3,4}$/;
                if (!cvvRegex.test(value)) {
                    field.classList.add('error');
                    errorElement.textContent = 'Please enter a valid CVV (3 or 4 digits)';
                    return false;
                }
            }
            break;
    }
    
    return true;
}

// Validate the entire form
function validateForm() {
    const inputs = checkoutForm.querySelectorAll('input, select');
    let isValid = true;
    
    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });
    
    return isValid;
}

// Handle form submission
function handleFormSubmit(e) {
    e.preventDefault();
    
    // Validate form
    if (!validateForm()) {
        return;
    }
    
    // Show loading spinner
    loadingSpinner.style.display = 'flex';
    
    // Simulate payment processing (2 seconds)
    setTimeout(() => {
        // Hide loading spinner
        loadingSpinner.style.display = 'none';
        
        // Show success modal
        showSuccessModal();
        
        // Clear cart
        clearCart();
    }, 2000);
}

// Show success modal with order details
function showSuccessModal() {
    // Get form data
    const formData = new FormData(checkoutForm);
    const customerName = formData.get('fullName');
    const email = formData.get('email');
    const address = formData.get('address');
    const city = formData.get('city');
    const state = formData.get('state');
    const zipCode = formData.get('zipCode');
    const country = formData.get('country');
    const paymentMethod = formData.get('paymentMethod');
    
    // Calculate order totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 5.99;
    const tax = subtotal * 0.08; // 8% tax rate
    const total = subtotal + shipping + tax;
    
    // Generate order details HTML
    let orderDetailsHTML = `
        <h3>Order Details</h3>
        <p><strong>Order ID:</strong> ${generateOrderId()}</p>
        <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
        <p><strong>Payment Method:</strong> ${formatPaymentMethod(paymentMethod)}</p>
        <p><strong>Items:</strong> ${cart.reduce((sum, item) => sum + item.quantity, 0)}</p>
        <p><strong>Subtotal:</strong> $${subtotal.toFixed(2)}</p>
        <p><strong>Shipping:</strong> $${shipping.toFixed(2)}</p>
        <p><strong>Tax:</strong> $${tax.toFixed(2)}</p>
        <p><strong>Total:</strong> $${total.toFixed(2)}</p>
    `;
    
    // Generate shipping details HTML
    let shippingDetailsHTML = `
        <h3>Shipping Details</h3>
        <p><strong>Name:</strong> ${customerName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Address:</strong> ${address}</p>
        <p><strong>City:</strong> ${city}</p>
        <p><strong>State:</strong> ${state}</p>
        <p><strong>ZIP Code:</strong> ${zipCode}</p>
        <p><strong>Country:</strong> ${country}</p>
    `;
    
    // Update success modal content
    successOrderDetails.innerHTML = orderDetailsHTML;
    successShippingDetails.innerHTML = shippingDetailsHTML;
    
    // Show success modal
    successModal.style.display = 'block';
}

// Close success modal
function closeSuccessModal() {
    successModal.style.display = 'none';
    window.location.href = 'index.html';
}

// Generate a random order ID
function generateOrderId() {
    return 'ORD-' + Math.random().toString(36).substring(2, 10).toUpperCase();
}

// Format payment method for display
function formatPaymentMethod(method) {
    switch (method) {
        case 'creditCard':
            return 'Credit Card';
        case 'paypal':
            return 'PayPal';
        case 'cod':
            return 'Cash on Delivery';
        default:
            return method;
    }
}

// Render order summary
function renderOrderSummary() {
    // Calculate totals
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 5.99;
    const tax = subtotal * 0.08; // 8% tax rate
    const total = subtotal + shipping + tax;
    
    // Update totals in the UI
    orderSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    orderShipping.textContent = `$${shipping.toFixed(2)}`;
    orderTax.textContent = `$${tax.toFixed(2)}`;
    orderTotal.textContent = `$${total.toFixed(2)}`;
    
    // Generate order items HTML
    let orderItemsHTML = '';
    
    cart.forEach(item => {
        orderItemsHTML += `
            <div class="order-item">
                <div class="order-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="order-item-details">
                    <div class="order-item-title">${item.name}</div>
                    <div class="order-item-price">$${item.price.toFixed(2)}</div>
                    <div class="order-item-quantity">Quantity: ${item.quantity}</div>
                </div>
            </div>
        `;
    });
    
    // Update order items in the UI
    orderItems.innerHTML = orderItemsHTML;
}

// Update cart UI in header
function updateCartUI() {
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    
    // Update cart total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `$${total.toFixed(2)}`;
}

// Clear cart
function clearCart() {
    cart = [];
    localStorage.setItem('shopCart', JSON.stringify(cart));
}

// Initialize the application
document.addEventListener('DOMContentLoaded', init);
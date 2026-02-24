// =============================================
// Checkout Page JavaScript - Nora Collections UAE
// Cash on Delivery Only
// =============================================

// Cart Data
let cart = JSON.parse(localStorage.getItem('noraCart')) || [];

// Currency
const currencySymbol = 'AED ';

// DOM Elements
const summaryItems = document.getElementById('summaryItems');
const summarySubtotal = document.getElementById('summarySubtotal');
const summaryShipping = document.getElementById('summaryShipping');
const summaryTax = document.getElementById('summaryTax');
const summaryTotal = document.getElementById('summaryTotal');
const checkoutForm = document.getElementById('checkoutForm');
const successOverlay = document.getElementById('successOverlay');
const confirmEmail = document.getElementById('confirmEmail');
const orderNumber = document.getElementById('orderNumber');
const codNotice = document.getElementById('codNotice');
const codAmount = document.getElementById('codAmount');

// Payment Method - COD Only
const selectedPaymentMethod = 'cod';

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    if (cart.length === 0) {
        window.location.href = 'index.html';
        return;
    }
    
    renderOrderSummary();
    initFormValidation();
});

// Render Order Summary
function renderOrderSummary() {
    if (cart.length === 0) return;
    
    summaryItems.innerHTML = cart.map(item => `
        <div class="summary-item">
            <div class="summary-item-image">
                <img src="${item.image}" alt="${item.name}">
                <span class="summary-item-qty">${item.quantity}</span>
            </div>
            <div class="summary-item-details">
                <h4 class="summary-item-name">${item.name}</h4>
                <p class="summary-item-price">${currencySymbol}${(item.price * item.quantity).toFixed(2)}</p>
            </div>
        </div>
    `).join('');
    
    calculateTotals();
}

// Calculate Totals
function calculateTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = 0; // Free shipping in UAE
    const vatRate = 0.05; // 5% UAE VAT
    const vat = subtotal * vatRate;
    const total = subtotal + shipping + vat;
    
    summarySubtotal.textContent = `${currencySymbol}${subtotal.toFixed(2)}`;
    summaryShipping.textContent = shipping === 0 ? 'Free' : `${currencySymbol}${shipping.toFixed(2)}`;
    summaryTax.textContent = `${currencySymbol}${vat.toFixed(2)}`;
    summaryTotal.textContent = `${currencySymbol}${total.toFixed(2)}`;
    
    return total;
}

// Form Validation
function initFormValidation() {
    checkoutForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (validateForm()) {
            processOrder();
        }
    });
}

function validateForm() {
    const requiredFields = checkoutForm.querySelectorAll('input[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.style.borderColor = 'var(--error)';
            isValid = false;
        } else {
            field.style.borderColor = 'var(--border)';
        }
    });
    
    // Validate email
    const email = document.getElementById('email');
    if (email && !isValidEmail(email.value)) {
        email.style.borderColor = 'var(--error)';
        isValid = false;
    }
    
    return isValid;
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Process Order
function processOrder() {
    const email = document.getElementById('email').value;
    const total = calculateTotals();
    
    // Generate order number
    const orderId = 'NORA-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    
    // Show success modal
    confirmEmail.textContent = email;
    orderNumber.textContent = orderId;
    
    // COD Notice
    codNotice.style.display = 'block';
    codAmount.textContent = total.toFixed(2);
    
    successOverlay.classList.add('show');
    
    // Clear cart
    localStorage.removeItem('noraCart');
    cart = [];
}

// Close success modal
document.querySelector('.success-modal .btn')?.addEventListener('click', () => {
    successOverlay.classList.remove('show');
    window.location.href = 'index.html';
});

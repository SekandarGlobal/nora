// =============================================
// HAMID.ae - Premium Fashion UAE
// Main JavaScript File
// =============================================

// Product Data - Hijabs, T-Shirts, Dresses for UAE
const products = [
    {
        id: 1,
        name: "Premium Silk Hijab - Black",
        category: "Hijabs",
        price: 89.00,
        originalPrice: 120.00,
        badge: "Bestseller",
        image: "https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=600&h=800&fit=crop",
        description: "Luxurious premium silk hijab in classic black. Perfect for special occasions and everyday elegance.",
        fit: "One Size",
        material: "100% Premium Silk",
        shipping: "Free"
    },
    {
        id: 2,
        name: "Cotton Jersey Hijab - Nude",
        category: "Hijabs",
        price: 59.00,
        originalPrice: null,
        badge: "New",
        image: "https://images.unsplash.com/photo-1594634149122-52bf7c59b7c5?w=600&h=800&fit=crop",
        description: "Comfortable cotton jersey hijab perfect for daily wear. Breathable fabric with excellent coverage.",
        fit: "One Size",
        material: "95% Cotton, 5% Spandex",
        shipping: "Free"
    },
    {
        id: 3,
        name: "Modest Maxi Dress - Emerald",
        category: "Dresses",
        price: 299.00,
        originalPrice: 399.00,
        badge: "Sale",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=800&fit=crop",
        description: "Elegant modest maxi dress in stunning emerald green. Perfect for events and special occasions.",
        fit: "Regular",
        material: "100% Chiffon",
        shipping: "Free"
    },
    {
        id: 4,
        name: "Pleated Abaya Dress - Navy",
        category: "Dresses",
        price: 449.00,
        originalPrice: null,
        badge: null,
        image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&h=800&fit=crop",
        description: "Beautiful pleated abaya dress with intricate detailing. Traditional elegance meets modern style.",
        fit: "Loose",
        material: "Nidha Fabric",
        shipping: "Free"
    },
    {
        id: 5,
        name: "Premium Cotton T-Shirt - White",
        category: "T-Shirts",
        price: 79.00,
        originalPrice: null,
        badge: null,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=800&fit=crop",
        description: "Classic premium cotton t-shirt in crisp white. Comfortable, breathable, perfect for layering.",
        fit: "Regular",
        material: "100% Organic Cotton",
        shipping: "Free"
    },
    {
        id: 6,
        name: "Oversized T-Shirt - Black",
        category: "T-Shirts",
        price: 89.00,
        originalPrice: 110.00,
        badge: "Sale",
        image: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=600&h=800&fit=crop",
        description: "Trendy oversized t-shirt in classic black. Perfect for casual everyday wear.",
        fit: "Oversized",
        material: "100% Cotton",
        shipping: "Free"
    },
    {
        id: 7,
        name: "Embroidered Hijab Set",
        category: "Hijabs",
        price: 149.00,
        originalPrice: null,
        badge: "Premium",
        image: "https://images.unsplash.com/photo-1617112848923-cc5dd3829295?w=600&h=800&fit=crop",
        description: "Stunning embroidered hijab set with matching undercap. Perfect for special occasions.",
        fit: "One Size",
        material: "Soft Nidha",
        shipping: "Free"
    },
    {
        id: 8,
        name: "Evening Gown Dress - Gold",
        category: "Dresses",
        price: 599.00,
        originalPrice: 799.00,
        badge: "Luxury",
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600&h=800&fit=crop",
        description: "Stunning gold evening gown for special occasions. Features elegant sequin work.",
        fit: "Regular",
        material: "Sequin Fabric",
        shipping: "Free"
    }
];

// Currency - UAE Dirham (AED)
const currency = 'AED';
const currencySymbol = 'AED ';

// Cart State
let cart = JSON.parse(localStorage.getItem('noraCart')) || [];
let wishlist = JSON.parse(localStorage.getItem('noraWishlist')) || [];

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartItems = document.getElementById('cartItems');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartBadge = document.getElementById('cartBadge');
const wishlistBadge = document.getElementById('wishlistBadge');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
const searchBtn = document.getElementById('searchBtn');
const searchModal = document.getElementById('searchModal');
const searchClose = document.getElementById('searchClose');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const continueShopping = document.getElementById('continueShopping');
const newsletterForm = document.getElementById('newsletterForm');
const filterBtns = document.querySelectorAll('.filter-btn');

let productDetailOverlay;
let productDetailModal;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initLoader();
    initProductDetailModal();
    renderProducts();
    updateCartBadge();
    updateWishlistBadge();
    initEventListeners();
    initScrollAnimations();
    initCountUp();
});

// Loader
function initLoader() {
    const loader = document.getElementById('loader');
    const loaderProgress = document.getElementById('loaderProgress');
    
    window.addEventListener('load', () => {
        let progress = 0;
        const loadingInterval = setInterval(() => {
            progress += Math.random() * 12;
            if (progress >= 100) {
                progress = 100;
                clearInterval(loadingInterval);
                setTimeout(() => {
                    loader.classList.add('hidden');
                    document.body.style.overflow = 'auto';
                }, 600);
            }
            loaderProgress.style.width = progress + '%';
        }, 80);
    });
}

// Initialize Product Detail Modal
function initProductDetailModal() {
    const modalHTML = `
        <div class="product-detail-overlay" id="productDetailOverlay">
            <div class="product-detail-modal" id="productDetailModal">
                <button class="product-detail-close" id="productDetailClose">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
                <div class="product-detail-content">
                    <div class="product-detail-image">
                        <img id="detailImage" src="" alt="">
                    </div>
                    <div class="product-detail-info">
                        <p class="product-detail-category" id="detailCategory"></p>
                        <h2 class="product-detail-name" id="detailName"></h2>
                        <p class="product-detail-price" id="detailPrice"></p>
                        <p class="product-detail-description" id="detailDescription"></p>
                        <div class="product-detail-meta">
                            <div class="meta-item">
                                <label>Fit</label>
                                <span id="detailFit"></span>
                            </div>
                            <div class="meta-item">
                                <label>Material</label>
                                <span id="detailMaterial"></span>
                            </div>
                            <div class="meta-item">
                                <label>Shipping</label>
                                <span id="detailShipping"></span>
                            </div>
                        </div>
                        <div class="product-detail-quantity">
                            <label>Quantity:</label>
                            <div class="quantity-selector">
                                <button id="detailQtyMinus">-</button>
                                <span id="detailQtyValue">1</span>
                                <button id="detailQtyPlus">+</button>
                            </div>
                        </div>
                        <div class="product-detail-actions">
                            <button class="btn btn-primary" id="detailAddToCart">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                                    <line x1="3" y1="6" x2="21" y2="6"></line>
                                    <path d="M16 10a4 4 0 0 1-8 0"></path>
                                </svg>
                                <span>Add to Cart</span>
                            </button>
                            <button class="wishlist-btn-detail" id="detailWishlist">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    productDetailOverlay = document.getElementById('productDetailOverlay');
    productDetailModal = document.getElementById('productDetailModal');
    
    document.getElementById('productDetailClose').addEventListener('click', closeProductDetail);
    productDetailOverlay.addEventListener('click', (e) => {
        if (e.target === productDetailOverlay) {
            closeProductDetail();
        }
    });
}

// Render Products
function renderProducts(filter = 'all') {
    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => {
            const cat = p.category.toLowerCase();
            return cat === filter || 
                   (filter === 'hijabs' && cat === 'hijabs') ||
                   (filter === 'tshirts' && cat === 't-shirts') ||
                   (filter === 'dresses' && cat === 'dresses');
        });
    
    productsGrid.innerHTML = filteredProducts.map((product, index) => `
        <div class="product-card" data-id="${product.id}" style="animation-delay: ${index * 0.1}s">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                <div class="product-actions">
                    <button class="product-action-btn" onclick="openProductDetail(${product.id}); event.stopPropagation();">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="11" cy="11" r="8"></circle>
                            <path d="m21 21-4.35-4.35"></path>
                        </svg>
                    </button>
                    <button class="product-action-btn" onclick="toggleWishlist(${product.id}); event.stopPropagation();">
                        <svg viewBox="0 0 24 24" fill="${wishlist.includes(product.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">
                    ${currencySymbol}${product.price.toFixed(2)}
                    ${product.originalPrice ? `<span class="original-price">${currencySymbol}${product.originalPrice.toFixed(2)}</span>` : ''}
                </p>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id}); event.stopPropagation();">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <path d="M16 10a4 4 0 0 1-8 0"></path>
                    </svg>
                    Add to Cart
                </button>
            </div>
        </div>
    `).join('');
    
    document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (!e.target.closest('.add-to-cart-btn') && !e.target.closest('.product-action-btn')) {
                const productId = parseInt(card.dataset.id);
                openProductDetail(productId);
            }
        });
    });
}

// Product Detail Functions
function openProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    document.getElementById('detailImage').src = product.image;
    document.getElementById('detailCategory').textContent = product.category;
    document.getElementById('detailName').textContent = product.name;
    document.getElementById('detailPrice').innerHTML = `${currencySymbol}${product.price.toFixed(2)}` + 
        (product.originalPrice ? `<span class="original">${currencySymbol}${product.originalPrice.toFixed(2)}</span>` : '');
    document.getElementById('detailDescription').textContent = product.description;
    document.getElementById('detailFit').textContent = product.fit;
    document.getElementById('detailMaterial').textContent = product.material;
    document.getElementById('detailShipping').textContent = product.shipping;
    
    document.getElementById('detailQtyValue').textContent = '1';
    productDetailModal.dataset.productId = productId;
    
    productDetailOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeProductDetail() {
    productDetailOverlay.classList.remove('open');
    document.body.style.overflow = '';
}

// Cart Functions
function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantity
        });
    }
    
    saveCart();
    renderCartItems();
    updateCartBadge();
    showToast(`${product.name} added to cart!`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCartItems();
    updateCartBadge();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            renderCartItems();
            updateCartBadge();
        }
    }
}

function renderCartItems() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
                <p>Your cart is empty</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <p class="cart-item-price">${currencySymbol}${item.price.toFixed(2)}</p>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="16" height="16">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartSubtotal.textContent = `${currencySymbol}${subtotal.toFixed(2)}`;
}

function updateCartBadge() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;
    if (totalItems > 0) {
        cartBadge.classList.add('show');
    } else {
        cartBadge.classList.remove('show');
    }
}

function saveCart() {
    localStorage.setItem('noraCart', JSON.stringify(cart));
}

// Wishlist Functions
function toggleWishlist(productId) {
    const index = wishlist.indexOf(productId);
    if (index > -1) {
        wishlist.splice(index, 1);
        showToast('Removed from wishlist');
    } else {
        wishlist.push(productId);
        showToast('Added to wishlist');
    }
    localStorage.setItem('noraWishlist', JSON.stringify(wishlist));
    updateWishlistBadge();
    renderProducts(document.querySelector('.filter-btn.active')?.dataset.filter || 'all');
}

function updateWishlistBadge() {
    wishlistBadge.textContent = wishlist.length;
    if (wishlist.length > 0) {
        wishlistBadge.classList.add('show');
    } else {
        wishlistBadge.classList.remove('show');
    }
}

// Toast Notification
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 2500);
}

// Event Listeners
function initEventListeners() {
    cartBtn.addEventListener('click', () => {
        cartOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    });
    
    cartClose.addEventListener('click', () => {
        cartOverlay.classList.remove('open');
        document.body.style.overflow = '';
    });
    
    cartOverlay.addEventListener('click', (e) => {
        if (e.target === cartOverlay) {
            cartOverlay.classList.remove('open');
            document.body.style.overflow = '';
        }
    });
    
    continueShopping?.addEventListener('click', () => {
        cartOverlay.classList.remove('open');
        document.body.style.overflow = '';
    });
    
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenuBtn.classList.toggle('open');
        navLinks.classList.toggle('open');
    });
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenuBtn.classList.remove('open');
            navLinks.classList.remove('open');
        });
    });
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    searchBtn?.addEventListener('click', () => {
        searchModal.classList.add('open');
        document.body.style.overflow = 'hidden';
        setTimeout(() => searchInput.focus(), 300);
    });
    
    searchClose?.addEventListener('click', () => {
        searchModal.classList.remove('open');
        document.body.style.overflow = '';
        searchInput.value = '';
        searchResults.innerHTML = '';
    });
    
    searchModal?.addEventListener('click', (e) => {
        if (e.target === searchModal) {
            searchModal.classList.remove('open');
            document.body.style.overflow = '';
        }
    });
    
    searchInput?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        if (query.length > 1) {
            const results = products.filter(p => 
                p.name.toLowerCase().includes(query) || 
                p.category.toLowerCase().includes(query)
            );
            renderSearchResults(results);
        } else {
            searchResults.innerHTML = '';
        }
    });
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProducts(btn.dataset.filter);
        });
    });
    
    newsletterForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('newsletterEmail').value;
        if (email) {
            showToast('Thanks for subscribing!');
            document.getElementById('newsletterEmail').value = '';
        }
    });
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (searchModal?.classList.contains('open')) {
                searchModal.classList.remove('open');
                document.body.style.overflow = '';
            }
            if (cartOverlay?.classList.contains('open')) {
                cartOverlay.classList.remove('open');
                document.body.style.overflow = '';
            }
            if (productDetailOverlay?.classList.contains('open')) {
                closeProductDetail();
            }
        }
    });
    
    // Detail quantity buttons
    document.addEventListener('click', (e) => {
        if (e.target.id === 'detailQtyMinus') {
            const qtyEl = document.getElementById('detailQtyValue');
            const currentQty = parseInt(qtyEl.textContent);
            if (currentQty > 1) qtyEl.textContent = currentQty - 1;
        }
        if (e.target.id === 'detailQtyPlus') {
            const qtyEl = document.getElementById('detailQtyValue');
            qtyEl.textContent = parseInt(qtyEl.textContent) + 1;
        }
        if (e.target.closest('#detailAddToCart')) {
            const productId = parseInt(productDetailModal.dataset.productId);
            const qty = parseInt(document.getElementById('detailQtyValue').textContent);
            addToCart(productId, qty);
            closeProductDetail();
        }
    });
}

function renderSearchResults(results) {
    if (results.length === 0) {
        searchResults.innerHTML = '<p style="text-align: center; color: var(--text-secondary); padding: 2rem;">No products found</p>';
        return;
    }
    
    searchResults.innerHTML = results.map(product => `
        <div class="search-result-item" onclick="openProductDetail(${product.id}); searchModal.classList.remove('open'); document.body.style.overflow = '';">
            <div class="search-result-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="search-result-info">
                <h4>${product.name}</h4>
                <span>${currencySymbol}${product.price.toFixed(2)}</span>
            </div>
        </div>
    `).join('');
}

function initScrollAnimations() {
    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.product-card, .feature-card, .collection-card').forEach(el => {
        observer.observe(el);
    });
}

function initCountUp() {
    const stats = document.querySelectorAll('.stat-number');
    
    const countObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.count);
                animateCount(entry.target, target);
                countObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    stats.forEach(stat => countObserver.observe(stat));
}

function animateCount(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + (target > 10 ? 'K+' : '+');
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current) + (target > 10 ? 'K+' : '+');
        }
    }, 30);
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.toggleWishlist = toggleWishlist;
window.openProductDetail = openProductDetail;
window.closeProductDetail = closeProductDetail;

// --- MENU DATABASE ---
const MENU_ITEMS = [
  { id: 1, name: 'Classic Espresso', category: 'drinks', price: 120, desc: 'Rich and bold espresso shot made with freshly ground single-origin arabica beans.', rating: 5, emoji: '☕', gradient: 'linear-gradient(135deg, #3E2723, #1A0F0A)', badge: 'Signature' },
  { id: 2, name: 'Vanilla Latte', category: 'drinks', price: 180, desc: 'Smooth double shot espresso with velvety steamed milk and sweet vanilla bean syrup.', rating: 4, emoji: '🥛', gradient: 'linear-gradient(135deg, #8D6E63, #5D4037)' },
  { id: 3, name: 'Signature Cold Brew', category: 'drinks', price: 190, desc: 'Slow-steeped for 16 hours in cold mountain water, served crisp over ice.', rating: 5, emoji: '🧊', gradient: 'linear-gradient(135deg, #1A0F0A, #4E342E)', badge: 'Best Seller' },
  { id: 4, name: 'Caramel Macchiato', category: 'drinks', price: 210, desc: 'Steamed milk stained with espresso, marked with buttery house caramel drizzle.', rating: 4, emoji: '🍯', gradient: 'linear-gradient(135deg, #D7CCC8, #8D6E63)' },
  { id: 5, name: 'Butter Croissant', category: 'bites', price: 140, desc: 'Flaky, buttery multi-layered traditional French pastry, baked fresh every morning.', rating: 5, emoji: '🥐', gradient: 'linear-gradient(135deg, #F5D3A0, #C68B59)', badge: 'Freshly Baked' },
  { id: 6, name: 'Avocado Sourdough Toast', category: 'bites', price: 240, desc: 'Creamy smashed avocado, cherry tomatoes, and microgreens on toasted artisanal sourdough.', rating: 4, emoji: '🥑', gradient: 'linear-gradient(135deg, #A5D6A7, #558B2F)' },
  { id: 7, name: 'Lemon Tart', category: 'bites', price: 160, desc: 'Sweet and zesty lemon curd filling inside a crumbly, buttery shortbread crust.', rating: 5, emoji: '🍋', gradient: 'linear-gradient(135deg, #FFF59D, #FBC02D)' },
  { id: 8, name: 'Double Chocolate Muffin', category: 'bites', price: 150, desc: 'Decadent chocolate muffin loaded with rich dark chocolate chips and cocoa.', rating: 4, emoji: '🍫', gradient: 'linear-gradient(135deg, #4E342E, #3E2723)' }
];

// --- GALLERY DATABASE ---
const GALLERY_ITEMS = [
  { title: 'Espresso Bar', tag: 'Craft', gradient: 'linear-gradient(135deg, #4b3621, #7b583a)', emoji: '☕', image: 'https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=600&auto=format&fit=crop' },
  { title: 'Fresh Croissants', tag: 'Bakes', gradient: 'linear-gradient(135deg, #c68b59, #3c2f2f)', emoji: '🥐', image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop' },
  { title: 'Pour Over Corner', tag: 'Brewing', gradient: 'linear-gradient(135deg, #5c4033, #8b5e3c)', emoji: '🫖', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=600&auto=format&fit=crop' },
  { title: 'Cozy Nook', tag: 'Interior', gradient: 'linear-gradient(135deg, #8a7968, #3e2723)', emoji: '🪑', image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=600&auto=format&fit=crop' },
  { title: 'Matcha Latte', tag: 'Drinks', gradient: 'linear-gradient(135deg, #6d4c41, #a1887f)', emoji: '🍵', image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=600&auto=format&fit=crop' },
  { title: 'Artisanal Toast', tag: 'Bites', gradient: 'linear-gradient(135deg, #3e2723, #d7ccc8)', emoji: '🥑', image: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?q=80&w=600&auto=format&fit=crop' },
  { title: 'Roasting Process', tag: 'Beans', gradient: 'linear-gradient(135deg, #8c6239, #26140a)', emoji: '🔥', image: 'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?q=80&w=600&auto=format&fit=crop' },
  { title: 'Sweet Lemon Curd', tag: 'Bakes', gradient: 'linear-gradient(135deg, #bf8f54, #5c3a21)', emoji: '🍋', image: 'https://images.unsplash.com/photo-1519869325930-281384150729?q=80&w=600&auto=format&fit=crop' },
  { title: 'Cold Brew Bottle', tag: 'Bottled', gradient: 'linear-gradient(135deg, #503118, #aa7c4c)', emoji: '🍾', image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=600&auto=format&fit=crop' }
];

// --- REVIEWS DATABASE ---
const REVIEWS = [
  { name: 'Aarav Sharma', initials: 'AS', text: 'The Signature Cold Brew here is outstanding! Smooth, low acidity, and the vibe is perfect for working.', rating: 5 },
  { name: 'Priya Patel', initials: 'PP', text: 'Best butter croissants in town! They melt in your mouth. Light mode cream aesthetic is so beautiful.', rating: 5 },
  { name: 'Vikram Singh', initials: 'VS', text: 'I love their rewards program. Getting free coffee points while ordering online is a huge plus!', rating: 4 },
  { name: 'Ananya Rao', initials: 'AR', text: 'The magnetic buttons on the site caught my eye first, and the caramel macchiato kept me coming back!', rating: 5 },
  { name: 'Rohan Mehta', initials: 'RM', text: 'Cozy interiors, warm lights, and their avocado sourdough toast is seasoned to absolute perfection.', rating: 4 },
  { name: 'Kriti Sen', initials: 'KS', text: 'The page loading animation is so cute! Very premium web experience, and the ordering is seamless.', rating: 5 }
];

// --- STATE MANAGEMENT ---
let cart = JSON.parse(localStorage.getItem('cart_items')) || [];
let activeCategory = 'all';
let currentLightboxIndex = 0;
let isPromoApplied = false;
let prevItemsCount = 0;

// --- DOM ELEMENTS ---
const loader = document.getElementById('page-loader');
const themeToggle = document.getElementById('theme-toggle');
const closeBannerBtn = document.getElementById('close-banner');
const menuGrid = document.getElementById('menu-grid');
const menuTabBtns = document.querySelectorAll('.menu-tab-btn');
const reviewsMarquee = document.getElementById('reviews-marquee');

// Cart Drawer elements
const cartDrawer = document.getElementById('cart-drawer');
const cartDrawerOverlay = document.getElementById('cart-drawer-overlay');
const openCartBtn = document.getElementById('open-cart-btn');
const closeCartBtn = document.getElementById('close-cart-btn');
const cartItemsList = document.getElementById('cart-items-list');
const cartBadge = document.getElementById('cart-badge');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartGst = document.getElementById('cart-gst');
const cartPoints = document.getElementById('cart-points');
const cartTotal = document.getElementById('cart-total');
const goCheckoutBtn = document.getElementById('go-checkout-btn');
const floatingCartBtn = document.getElementById('floating-cart-btn');
const floatingCartBadge = document.getElementById('floating-cart-badge');

// Lightbox elements
const lightbox = document.getElementById('lightbox');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');
const lightboxImgPlaceholder = document.getElementById('lightbox-img-placeholder');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxDesc = document.getElementById('lightbox-desc');
const galleryItems = document.querySelectorAll('.gallery-item');

// Checkout modal elements
const checkoutModalOverlay = document.getElementById('checkout-modal-overlay');
const closeCheckoutBtn = document.getElementById('close-checkout-btn');
const checkoutSummaryItems = document.getElementById('checkout-summary-items');
const promoInput = document.getElementById('promo-input');
const applyPromoBtn = document.getElementById('apply-promo-btn');
const removePromoBtn = document.getElementById('remove-promo-btn');
const promoAppliedBadge = document.getElementById('promo-applied-badge');
const checkoutSubtotal = document.getElementById('checkout-subtotal');
const checkoutDiscountRow = document.getElementById('checkout-discount-row');
const checkoutDiscount = document.getElementById('checkout-discount');
const checkoutGst = document.getElementById('checkout-gst');
const checkoutTotal = document.getElementById('checkout-total');
const placeOrderBtn = document.getElementById('place-order-btn');
const checkoutMainState = document.getElementById('checkout-main-state');
const checkoutSuccessState = document.getElementById('checkout-success-state');
const successCloseBtn = document.getElementById('success-close-btn');
const successOrderId = document.getElementById('success-order-id');

// Promo popup elements
const promoPopupOverlay = document.getElementById('promo-popup-overlay');
const closePromoPopup = document.getElementById('close-promo-popup');
const promoEmailForm = document.getElementById('promo-email-form');
const promoEmailInput = document.getElementById('promo-email-input');
const promoPopupSignup = document.getElementById('promo-popup-signup');
const promoPopupSuccess = document.getElementById('promo-popup-success');
const couponCodeClick = document.getElementById('coupon-code-click');
const promoDoneBtn = document.getElementById('promo-done-btn');

// Toast notification element
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');

// --- PAGE INITIALIZATION ---

window.addEventListener('DOMContentLoaded', () => {
  // 1. Hide Page Loader after delay
  setTimeout(() => {
    loader.style.opacity = '0';
    loader.style.visibility = 'hidden';
  }, 1500);

  // 2. Initialize Theme Mode
  const savedTheme = localStorage.getItem('theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  themeToggle.checked = savedTheme === 'dark';

  // 3. Render Menu items
  renderMenu(activeCategory);

  // 4. Load & Setup Reviews Marquee (Duplicate items for continuous loop)
  renderReviews();

  // 5. Update cart components
  updateCart();

  // Initialize floating cart drawer trigger
  if (floatingCartBtn) {
    floatingCartBtn.addEventListener('click', () => {
      cartDrawer.classList.add('active');
      cartDrawerOverlay.classList.add('active');
    });
  }

  // 6. Trigger Promo Popup after 3s
  setTimeout(() => {
    const claimed = localStorage.getItem('promo_claimed');
    if (!claimed) {
      promoPopupOverlay.classList.add('active');
    }
  }, 3000);
});

// Theme Change Handler
themeToggle.addEventListener('change', () => {
  const nextTheme = themeToggle.checked ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', nextTheme);
  localStorage.setItem('theme', nextTheme);
  showToast(`Switched to ${nextTheme} theme`);
});

// Dismiss Sticky Rewards Banner
closeBannerBtn.addEventListener('click', () => {
  const banner = document.getElementById('rewards-banner');
  banner.style.transform = 'translateY(-100%)';
  document.body.classList.remove('has-banner');
  setTimeout(() => {
    banner.style.display = 'none';
  }, 400);
});

// Toast Helper
let toastTimeout;
function showToast(message) {
  clearTimeout(toastTimeout);
  toastMessage.textContent = message;
  toast.classList.add('active');
  toastTimeout = setTimeout(() => {
    toast.classList.remove('active');
  }, 2500);
}

// --- ORDERING SYSTEM LOGIC ---

// Render Menu Cards
function renderMenu(category) {
  menuGrid.style.opacity = '0';
  setTimeout(() => {
    menuGrid.innerHTML = '';
    const filteredItems = category === 'all' 
      ? MENU_ITEMS 
      : MENU_ITEMS.filter(item => item.category === category);
      
    filteredItems.forEach(item => {
      // Build rating stars
      let stars = '';
      for (let i = 0; i < 5; i++) {
        stars += i < item.rating ? '★' : '☆';
      }

      const card = document.createElement('div');
      card.className = 'menu-item-card';
      card.innerHTML = `
        <div class="menu-item-img-container" style="background: ${item.gradient};">
          <div class="menu-item-img-placeholder">${item.emoji}</div>
          ${item.badge ? `<span class="menu-item-badge">${item.badge}</span>` : ''}
        </div>
        <div class="menu-item-info">
          <div class="menu-item-header">
            <h3 class="menu-item-name">${item.name}</h3>
            <span class="menu-item-price">₹${item.price}</span>
          </div>
          <p class="menu-item-desc">${item.desc}</p>
          <div class="menu-item-footer">
            <div class="menu-item-rating">${stars}</div>
            <button class="add-to-cart-btn" onclick="addToCart(${item.id})">Add to Cart</button>
          </div>
        </div>
      `;
      menuGrid.appendChild(card);
    });
    menuGrid.style.opacity = '1';
  }, 200);
}

// Menu Tabs filter click
menuTabBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    menuTabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.getAttribute('data-category');
    renderMenu(activeCategory);
  });
});

// Cart Drawer open/close
openCartBtn.addEventListener('click', () => {
  cartDrawer.classList.add('active');
  cartDrawerOverlay.classList.add('active');
});

closeCartBtn.addEventListener('click', closeCart);
cartDrawerOverlay.addEventListener('click', closeCart);

function closeCart() {
  cartDrawer.classList.remove('active');
  cartDrawerOverlay.classList.remove('active');
}

// Add Item to Cart
window.addToCart = function(id) {
  const item = MENU_ITEMS.find(i => i.id === id);
  const cartItem = cart.find(i => i.id === id);
  
  if (cartItem) {
    cartItem.quantity += 1;
  } else {
    cart.push({ id, quantity: 1 });
  }
  
  updateCart();
  showToast(`${item.name} added to cart`);
};

// Quantity update triggers
window.changeQuantity = function(id, delta) {
  const cartItem = cart.find(i => i.id === id);
  if (!cartItem) return;
  
  cartItem.quantity += delta;
  if (cartItem.quantity <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  
  updateCart();
};

window.removeFromCart = function(id) {
  const item = MENU_ITEMS.find(i => i.id === id);
  cart = cart.filter(i => i.id !== id);
  updateCart();
  showToast(`${item.name} removed from cart`);
};

// Refresh Cart DOM and totals
function updateCart() {
  localStorage.setItem('cart_items', JSON.stringify(cart));
  cartItemsList.innerHTML = '';
  
  let subtotalVal = 0;
  let itemsCount = 0;
  
  if (cart.length === 0) {
    cartItemsList.innerHTML = `
      <div class="cart-empty-msg">
        <span class="cart-empty-icon">🛒</span>
        <p>Your cart is empty.</p>
        <button class="btn btn-primary" onclick="closeCart()" style="font-size:0.85rem; padding: 10px 20px;">Explore Menu</button>
      </div>
    `;
    goCheckoutBtn.style.display = 'none';
  } else {
    goCheckoutBtn.style.display = 'block';
    
    cart.forEach(cartItem => {
      const item = MENU_ITEMS.find(i => i.id === cartItem.id);
      if (!item) return;
      
      subtotalVal += item.price * cartItem.quantity;
      itemsCount += cartItem.quantity;
      
      const el = document.createElement('div');
      el.className = 'cart-item';
      el.innerHTML = `
        <div class="cart-item-placeholder" style="background: ${item.gradient};">${item.emoji}</div>
        <div class="cart-item-details">
          <div class="cart-item-name">${item.name}</div>
          <div class="cart-item-price">₹${item.price}</div>
          <div class="cart-item-controls">
            <div class="quantity-control">
              <button class="quantity-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
              <span class="quantity-val">${cartItem.quantity}</span>
              <button class="quantity-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
            </div>
            <button class="remove-item-btn" onclick="removeFromCart(${item.id})">Remove</button>
          </div>
        </div>
      `;
      cartItemsList.appendChild(el);
    });
  }
  
  // Badge
  cartBadge.textContent = itemsCount;
  if (itemsCount > 0) {
    cartBadge.classList.add('has-items');
  } else {
    cartBadge.classList.remove('has-items');
  }

  // Floating Cart Badge
  if (floatingCartBadge) {
    floatingCartBadge.textContent = itemsCount;
    if (itemsCount > 0) {
      floatingCartBadge.classList.add('has-items');
    } else {
      floatingCartBadge.classList.remove('has-items');
    }
  }

  // Pulse effect if items count increases
  if (itemsCount > prevItemsCount) {
    [cartBadge, floatingCartBadge, openCartBtn, floatingCartBtn].forEach(el => {
      if (el) {
        el.classList.remove('pulse');
        void el.offsetWidth; // trigger reflow
        el.classList.add('pulse');
        setTimeout(() => el.classList.remove('pulse'), 400);
      }
    });
  }
  prevItemsCount = itemsCount;
  
  // Calculations
  const gstVal = subtotalVal * 0.18;
  const totalVal = subtotalVal + gstVal;
  const pointsVal = Math.floor(totalVal / 10);
  
  cartSubtotal.textContent = `₹${subtotalVal.toFixed(2)}`;
  cartGst.textContent = `₹${gstVal.toFixed(2)}`;
  cartPoints.textContent = `${pointsVal} pts`;
  cartTotal.textContent = `₹${totalVal.toFixed(2)}`;
}

// --- CHECKOUT LOGIC ---

goCheckoutBtn.addEventListener('click', () => {
  closeCart();
  renderCheckout();
  checkoutModalOverlay.classList.add('active');
});

closeCheckoutBtn.addEventListener('click', closeCheckout);
successCloseBtn.addEventListener('click', closeCheckout);

function closeCheckout() {
  checkoutModalOverlay.classList.remove('active');
  // reset success states
  setTimeout(() => {
    checkoutMainState.style.display = 'block';
    checkoutSuccessState.style.display = 'none';
  }, 400);
}

function renderCheckout() {
  checkoutSummaryItems.innerHTML = '';
  let subtotalVal = 0;
  
  cart.forEach(cartItem => {
    const item = MENU_ITEMS.find(i => i.id === cartItem.id);
    if (!item) return;
    
    subtotalVal += item.price * cartItem.quantity;
    
    const row = document.createElement('div');
    row.className = 'checkout-summary-item';
    row.innerHTML = `
      <span>${item.name} <span class="checkout-item-qty">x${cartItem.quantity}</span></span>
      <span>₹${(item.price * cartItem.quantity).toFixed(2)}</span>
    `;
    checkoutSummaryItems.appendChild(row);
  });
  
  updateCheckoutTotals(subtotalVal);
}

function updateCheckoutTotals(subtotal) {
  let discountVal = 0;
  if (isPromoApplied) {
    discountVal = subtotal * 0.10; // 10%
    checkoutDiscountRow.style.display = 'flex';
    checkoutDiscount.textContent = `-₹${discountVal.toFixed(2)}`;
    promoAppliedBadge.style.display = 'flex';
    promoInput.style.display = 'none';
    applyPromoBtn.style.display = 'none';
  } else {
    checkoutDiscountRow.style.display = 'none';
    promoAppliedBadge.style.display = 'none';
    promoInput.style.display = 'block';
    applyPromoBtn.style.display = 'block';
  }
  
  const taxable = subtotal - discountVal;
  const gstVal = taxable * 0.18;
  const totalVal = taxable + gstVal;
  
  checkoutSubtotal.textContent = `₹${subtotal.toFixed(2)}`;
  checkoutGst.textContent = `₹${gstVal.toFixed(2)}`;
  checkoutTotal.textContent = `₹${totalVal.toFixed(2)}`;
}

// Promo Code Apply
applyPromoBtn.addEventListener('click', () => {
  const code = promoInput.value.trim().toUpperCase();
  if (code === 'BREW10') {
    isPromoApplied = true;
    showToast('Promo code applied successfully!');
    renderCheckout();
  } else {
    showToast('Invalid promo code');
  }
});

removePromoBtn.addEventListener('click', () => {
  isPromoApplied = false;
  promoInput.value = '';
  showToast('Promo code removed');
  renderCheckout();
});

// Place Order Transaction
placeOrderBtn.addEventListener('click', () => {
  // Generate random order id
  const randomId = Math.floor(1000 + Math.random() * 9000);
  successOrderId.textContent = `#BB-${randomId}`;
  
  // Clear cart
  cart = [];
  updateCart();
  
  // Trigger success state UI
  checkoutMainState.style.display = 'none';
  checkoutSuccessState.style.display = 'block';
  showToast('Order placed successfully!');
});

// --- PROMO POPUP LOGIC ---

closePromoPopup.addEventListener('click', () => {
  promoPopupOverlay.classList.remove('active');
});

promoDoneBtn.addEventListener('click', () => {
  promoPopupOverlay.classList.remove('active');
});

promoEmailForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = promoEmailInput.value.trim();
  if (email) {
    localStorage.setItem('promo_claimed', 'true');
    promoPopupSignup.style.display = 'none';
    promoPopupSuccess.style.display = 'block';
    showToast('Subscription successful!');
  }
});

// Copy coupon logic
couponCodeClick.addEventListener('click', () => {
  navigator.clipboard.writeText('BREW10').then(() => {
    showToast('Coupon code BREW10 copied to clipboard!');
  }).catch(() => {
    showToast('Could not copy code automatically.');
  });
});

// --- LIGHTBOX POPUP LOGIC ---

galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    const idx = parseInt(item.getAttribute('data-index'));
    openLightbox(idx);
  });
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
lightboxNext.addEventListener('click', () => navigateLightbox(1));

// Keyboard listeners for accessibility
window.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') navigateLightbox(-1);
  if (e.key === 'ArrowRight') navigateLightbox(1);
});

function openLightbox(index) {
  currentLightboxIndex = index;
  renderLightboxContent();
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden'; // Stop scroll
}

function closeLightbox() {
  lightbox.classList.remove('active');
  document.body.style.overflow = ''; // Resume scroll
}

function navigateLightbox(direction) {
  let nextIdx = currentLightboxIndex + direction;
  if (nextIdx < 0) nextIdx = GALLERY_ITEMS.length - 1;
  if (nextIdx >= GALLERY_ITEMS.length) nextIdx = 0;
  
  currentLightboxIndex = nextIdx;
  renderLightboxContent();
}

function renderLightboxContent() {
  const item = GALLERY_ITEMS[currentLightboxIndex];
  lightboxImgPlaceholder.style.background = `linear-gradient(to bottom, rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 0.45)), url('${item.image}') no-repeat center center / cover`;
  lightboxImgPlaceholder.innerHTML = ''; // Clear emoji text
  lightboxTitle.textContent = item.title;
  lightboxDesc.textContent = item.tag;
}

// --- REVIEWS CAROUSEL ---

function renderReviews() {
  reviewsMarquee.innerHTML = '';
  
  // Render cards twice to allow seamless linear marquee transition
  const duplicateReviews = [...REVIEWS, ...REVIEWS];
  
  duplicateReviews.forEach(item => {
    // Build rating stars
    let stars = '';
    for (let i = 0; i < 5; i++) {
      stars += i < item.rating ? '★' : '☆';
    }
    
    const card = document.createElement('div');
    card.className = 'review-card';
    card.innerHTML = `
      <div class="review-header">
        <div class="review-avatar">${item.initials}</div>
        <div class="review-user-info">
          <div class="review-name">${item.name}</div>
          <div class="review-rating">${stars}</div>
        </div>
      </div>
      <p class="review-text">"${item.text}"</p>
    `;
    reviewsMarquee.appendChild(card);
  });
}

// --- INTERACTIVE SCI-FI / MAGNETIC CTA BUTTONS ---

const magneticBtns = document.querySelectorAll('.magnetic-btn');

magneticBtns.forEach(btn => {
  btn.addEventListener('mousemove', (e) => {
    const bound = btn.getBoundingClientRect();
    const x = e.clientX - bound.left - (bound.width / 2);
    const y = e.clientY - bound.top - (bound.height / 2);
    
    // Magnetic pull effect: move button 30% of cursor offset
    btn.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
  });
  
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate(0px, 0px)';
  });
});

// --- PARALLAX SCROLL EFFECT & FLOATING CART VISIBILITY ---

window.addEventListener('scroll', () => {
  const scrollPos = window.pageYOffset || window.scrollY;
  const heroBg = document.getElementById('hero-bg');
  if (heroBg) {
    // Scroll background slower than content
    heroBg.style.transform = `translateY(${scrollPos * 0.3}px)`;
  }

  if (floatingCartBtn) {
    if (scrollPos > 300) {
      floatingCartBtn.classList.add('visible');
    } else {
      floatingCartBtn.classList.remove('visible');
    }
  }
});

// --- STATS COUNT UP ON SCROLL ANIMATION ---

const statNumbers = document.querySelectorAll('.stat-number');
const statObserverOptions = {
  root: null,
  threshold: 0.1,
  rootMargin: '0px'
};

const statObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const targetVal = parseInt(el.getAttribute('data-target'));
      animateCounter(el, targetVal);
      observer.unobserve(el); // Count only once
    }
  });
}, statObserverOptions);

statNumbers.forEach(num => statObserver.observe(num));

function animateCounter(element, target) {
  let count = 0;
  const duration = 2000; // 2 seconds
  const stepTime = Math.max(Math.floor(duration / target), 15);
  
  const timer = setInterval(() => {
    // Larger increments for large numbers to smooth the animation
    const increment = Math.ceil(target / (duration / stepTime));
    count += increment;
    
    if (count >= target) {
      element.textContent = target + '+';
      clearInterval(timer);
    } else {
      element.textContent = count + '+';
    }
  }, stepTime);
}

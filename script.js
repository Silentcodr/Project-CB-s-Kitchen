<<<<<<< HEAD
// Menu Data
const menuItems = [
  {
    id: 1,
    name: "Idly Podi",
    image: "./images/Idli podi.jpg",
    price: 40,
    category: "breakfast",
    description: "Soft idlies served with aromatic podi — simple, satisfying, and soulful."
  },
  {
    id: 2,
    name: "Millet Idly",
    image: "./images/Foxtail_Millet_Mini_Idli_Recipe_.jpg",
    price: 50,
    category: "breakfast",
    description: "Healthy and hearty — the taste of tradition with the goodness of millet."
  },
  {
    id: 3,
    name: "Mundhiri Kothu",
    image: "./images/munthiri-kothu-traditional.jpg",
    price: 150,
    category: "sweets",
    description: "Sweet, crunchy, and nostalgic — a Chettinad favorite you can’t resist!"
  },
  {
    id: 4,
    name: "Athirasam",
    image: "./images/Athirasam.jpg",
    price: 120,
    category: "sweets",
    description: "Golden-fried sweet made with jaggery and rice flour — pure bliss in a bite!"
  },
  {
    id: 5,
    name: "Achu Muruku",
    image: "./images/Achu_Muruku.jpg",
    price: 100,
    category: "sweets",
    description: "Crispy, rose-shaped sweet fried cookies, a crunchy traditional delight!"
  }
];

// Elements
const menuGrid = document.getElementById('menu-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('menu-search');

// Render Menu Function
function renderMenu(category = 'all', searchTerm = '') {
  menuGrid.innerHTML = ''; // Clear current menu

  let filtered = menuItems;

  // Filter by Category
  if (category !== 'all') {
    filtered = filtered.filter(item => item.category === category);
  }

  // Filter by Search
  if (searchTerm) {
    const term = searchTerm.toLowerCase();
    filtered = filtered.filter(item =>
      item.name.toLowerCase().includes(term) ||
      item.description.toLowerCase().includes(term)
    );
  }

  if (filtered.length === 0) {
    menuGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #888;">No items found matching your cravings! 😔</p>';
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement('div');
    card.classList.add('menu-card');
    card.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <h3>${item.name}</h3>
      <p>${item.description}</p>
      <div class="price-row">
        <span class="price">₹${item.price}</span>
        <button class="add-btn" onclick="addToCart(${item.id})">Add +</button>
      </div>
    `;
    menuGrid.appendChild(card);
  });
}

// Current Filter State
let currentCategory = 'all';

// Filter Button Click Event
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active class from all
    filterBtns.forEach(b => b.classList.remove('active'));
    // Add active class to clicked
    btn.classList.add('active');

    currentCategory = btn.dataset.filter;
    renderMenu(currentCategory, searchInput.value);
  });
});

// Search Input Event
searchInput.addEventListener('input', (e) => {
  renderMenu(currentCategory, e.target.value);
});

// Initial Render
renderMenu();

/* ===== Cart Logic ===== */
let cart = [];
const cartModal = document.getElementById('cart-modal');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalEl = document.getElementById('cart-total');
const cartCountEl = document.getElementById('cart-count');
const cartFloatBtn = document.getElementById('cart-float-btn');
const closeCartBtn = document.getElementById('close-cart');
const checkoutBtn = document.getElementById('checkout-btn');

// Add to Cart
function addToCart(id) {
  const item = menuItems.find(i => i.id === id);
  const existing = cart.find(i => i.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...item, quantity: 1 });
  }

  updateCartUI();
  showCartButton();
  showToast(`Added ${item.name} to cart! 🛒`);
}

// Update Cart UI
function updateCartUI() {
  cartItemsContainer.innerHTML = '';
  let total = 0;
  let count = 0;

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
  } else {
    cart.forEach(item => {
      total += item.price * item.quantity;
      count += item.quantity;

      const itemEl = document.createElement('div');
      itemEl.classList.add('cart-item');
      itemEl.innerHTML = `
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <p>₹${item.price}</p>
        </div>
        <div class="cart-controls">
          <button onclick="changeQty(${item.id}, -1)">-</button>
          <span>${item.quantity}</span>
          <button onclick="changeQty(${item.id}, 1)">+</button>
        </div>
      `;
      cartItemsContainer.appendChild(itemEl);
    });
  }

  cartTotalEl.innerText = '₹' + total;
  cartCountEl.innerText = count;
}

// Change Quantity
function changeQty(id, change) {
  const item = cart.find(i => i.id === id);
  if (item) {
    item.quantity += change;
    if (item.quantity <= 0) {
      cart = cart.filter(i => i.id !== id);
    }
    updateCartUI();
  }
}

// Show/Hide Cart Modal
cartFloatBtn.addEventListener('click', () => {
  cartModal.classList.remove('hidden');
});

closeCartBtn.addEventListener('click', () => {
  cartModal.classList.add('hidden');
});

// Show Floating Button Animation
function showCartButton() {
  cartFloatBtn.classList.remove('hidden');
  cartFloatBtn.style.transform = 'scale(1.2)';
  setTimeout(() => cartFloatBtn.style.transform = 'scale(1)', 200);
}

// Checkout via WhatsApp
checkoutBtn.addEventListener('click', () => {
  if (cart.length === 0) return alert('Your cart is empty!');

  let message = "Hello CB's Kitchen! 🍽️ I would like to order:\n\n";
  let total = 0;

  cart.forEach(item => {
    message += `• ${item.name} x ${item.quantity} - ₹${item.price * item.quantity}\n`;
    total += item.price * item.quantity;
  });

  message += `\n*Total Amount: ₹${total}*`;
  message += "\n\nPlease confirm my order! ✅";

  const encodedMessage = encodeURIComponent(message);
  window.open(`https://wa.me/918925409139?text=${encodedMessage}`, '_blank');
});

/* ===== Theme Toggle ===== */
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Check saved theme
if (localStorage.getItem('theme') === 'light') {
  body.classList.add('light-theme');
  themeToggle.textContent = '🌙';
}

themeToggle.addEventListener('click', () => {
  body.classList.toggle('light-theme');

  if (body.classList.contains('light-theme')) {
    themeToggle.textContent = '🌙';
    localStorage.setItem('theme', 'light');
  } else {
    themeToggle.textContent = '☀️';
    localStorage.setItem('theme', 'dark');
  }
});

=======
>>>>>>> dba88f9429da3ea13328c297ca34cdfbf8b890d5
// Fade-in animation for reviews
const reviews = document.querySelectorAll('.review-card');

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;
  reviews.forEach(card => {
    const top = card.getBoundingClientRect().top;
    if (top < triggerBottom) card.classList.add('visible');
  });
}

<<<<<<< HEAD
/* ===== Lightbox Logic ===== */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeLightbox = document.getElementById('close-lightbox');

menuGrid.addEventListener('click', (e) => {
  if (e.target.tagName === 'IMG') {
    lightboxImg.src = e.target.src;
    lightbox.classList.add('active');
  }
});

closeLightbox.addEventListener('click', () => {
  lightbox.classList.remove('active');
});

lightbox.addEventListener('click', (e) => {
  if (e.target !== lightboxImg) {
    lightbox.classList.remove('active');
  }
});

/* ===== Open/Closed Status ===== */
function updateStatus() {
  const now = new Date();
  const hour = now.getHours();
  const statusText = document.getElementById('status-text');
  const statusDot = document.getElementById('status-dot');

  // Open between 8 AM (8) and 9 PM (21)
  if (hour >= 8 && hour < 21) {
    statusText.textContent = "Open Now";
    statusDot.classList.add('open');
  } else {
    statusText.textContent = "Closed";
    statusDot.classList.remove('open');
  }
}

updateStatus();
setInterval(updateStatus, 60000); // Update every minute

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

/* ===== Testimonial Carousel ===== */
const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
const nextButton = document.querySelector('.next-btn');
const prevButton = document.querySelector('.prev-btn');

let currentSlideIndex = 0;

function updateCarousel() {
  const width = slides[0].clientWidth;
  track.style.transform = 'translateX(-' + (width * currentSlideIndex) + 'px)';
}

nextButton.addEventListener('click', () => {
  currentSlideIndex++;
  if (currentSlideIndex >= slides.length) {
    currentSlideIndex = 0;
  }
  updateCarousel();
});

prevButton.addEventListener('click', () => {
  currentSlideIndex--;
  if (currentSlideIndex < 0) {
    currentSlideIndex = slides.length - 1;
  }
  updateCarousel();
});

// Auto slide
setInterval(() => {
  currentSlideIndex++;
  if (currentSlideIndex >= slides.length) {
    currentSlideIndex = 0;
  }
  updateCarousel();
}, 5000);

// Handle resize
window.addEventListener('resize', updateCarousel);

/* ===== Toast Notification Logic ===== */
function showToast(message) {
  // Check if toast already exists, remove it
  const existingToast = document.querySelector('.toast-notification');
  if (existingToast) existingToast.remove();

  // Create new toast
  const toast = document.createElement('div');
  toast.classList.add('toast-notification');
  toast.innerHTML = `<span>✅</span> ${message}`;

  document.body.appendChild(toast);

  // Trigger animation
  setTimeout(() => {
    toast.classList.add('show');
  }, 100);

  // Remove after 3 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.remove();
    }, 500);
  }, 3000);
}
=======
window.addEventListener('scroll', revealOnScroll);
revealOnScroll();
>>>>>>> dba88f9429da3ea13328c297ca34cdfbf8b890d5

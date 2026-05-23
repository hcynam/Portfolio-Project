/* ========================================
   PERSONAL PORTFOLIO WEBSITE
   JavaScript - Interactivity & Logic
   ======================================== */

// ========================================
// MOBILE MENU TOGGLE
// ========================================
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');

if (mobileMenuBtn && navMenu) {
  mobileMenuBtn.addEventListener('click', function () {
    navMenu.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
  });
}

const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
  link.addEventListener('click', function () {
    navMenu?.classList.remove('active');
    mobileMenuBtn?.classList.remove('active');
  });
});

// ========================================
// PROJECT PRICE ESTIMATOR CALCULATOR
// ========================================
// === PRICE SETTINGS - CHANGE THESE TO ADJUST PRICING ===
const pricingRules = {
  websiteType: {
    landing: 1500,
    portfolio: 2000,
    business: 2500
  },
  pricePerPage: 200,
  complexity: {
    simple: 1.0,
    standard: 1.3,
    premium: 1.6
  },
  addOns: {
    contactFormAddon: 300,
    animations: 400,
    seoSetup: 250
  }
};

const websiteTypeSelect = document.getElementById('websiteType');
const pageCountInput = document.getElementById('pageCount');
const pageCountValue = document.getElementById('pageCountValue');
const complexityRadios = document.querySelectorAll('input[name="complexity"]');
const addOnCheckboxes = document.querySelectorAll('#contactFormAddon, #animations, #seoSetup');
const totalPriceDisplay = document.getElementById('totalPrice');

if (pageCountInput) {
  pageCountInput.addEventListener('input', function () {
    pageCountValue.textContent = this.value;
    calculatePrice();
  });
}

websiteTypeSelect?.addEventListener('change', calculatePrice);
complexityRadios.forEach(radio => radio.addEventListener('change', calculatePrice));
addOnCheckboxes.forEach(checkbox => checkbox.addEventListener('change', calculatePrice));

function calculatePrice() {
  if (!websiteTypeSelect || !pageCountInput || !totalPriceDisplay) return;

  const selectedType = websiteTypeSelect.value;
  const basePrice = pricingRules.websiteType[selectedType];

  const pageCount = parseInt(pageCountInput.value, 10);
  const pagePrice = (pageCount - 1) * pricingRules.pricePerPage;

  const selectedComplexity = document.querySelector('input[name="complexity"]:checked')?.value || 'simple';
  const complexityMultiplier = pricingRules.complexity[selectedComplexity];

  let addOnPrice = 0;
  if (document.getElementById('contactFormAddon')?.checked) {
    addOnPrice += pricingRules.addOns.contactFormAddon;
  }
  if (document.getElementById('animations')?.checked) {
    addOnPrice += pricingRules.addOns.animations;
  }
  if (document.getElementById('seoSetup')?.checked) {
    addOnPrice += pricingRules.addOns.seoSetup;
  }

  const subtotal = (basePrice + pagePrice) * complexityMultiplier;
  const total = subtotal + addOnPrice;

  totalPriceDisplay.textContent = '$' + Math.round(total).toLocaleString();
}

calculatePrice();

// ========================================
// CONTACT FORM SUBMISSION
// ========================================
const contactFormElement = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');
const contactNameInput = document.getElementById('contactName');
const contactEmailInput = document.getElementById('contactEmail');
const contactMessageInput = document.getElementById('contactMessage');

contactFormElement?.addEventListener('submit', function (e) {
  e.preventDefault();

  const name = contactNameInput.value.trim();
  const email = contactEmailInput.value.trim();
  const message = contactMessageInput.value.trim();

  if (name && email && message) {
    successMessage.classList.add('show');
    contactFormElement.reset();

    setTimeout(() => {
      successMessage.classList.remove('show');
    }, 5000);

    console.log('Form submitted:', { name, email, message });
  }
});

// ========================================
// SCROLL ANIMATION FOR CARDS
// ========================================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

const cardsToObserve = document.querySelectorAll('.about-card, .project-card, .skill-item, .stat-card');
cardsToObserve.forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px)';
  card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
  observer.observe(card);
});

// ========================================
// SMOOTH SCROLL BEHAVIOR FOR NAVIGATION
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');

    if (href !== '#' && document.querySelector(href)) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

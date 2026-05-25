// ========== HERO SLIDESHOW ==========
const slidesData = [
  { title: "⭐ Star9 Electrical Installations", subtitle: "Professional wiring, DB boards, geysers & stoves", bg: "url('https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=1600&auto=format')" },
  { title: "CCTV & Security Systems", subtitle: "HD cameras, alarms, remote viewing – total peace of mind", bg: "url('https://images.unsplash.com/photo-1558002038-1055907df827?w=1600&auto=format')" },
  { title: "Backup Power & Inverter Solutions", subtitle: "Load shedding solutions, inverters, batteries by Brian", bg: "url('https://images.unsplash.com/photo-1610792513107-5c967f546449?w=1600&auto=format')" }
];

let currentSlide = 0;
let slideInterval;
const slidesContainer = document.getElementById('slideshowContainer');
const heroTitle = document.getElementById('dynamicHeroTitle');
const heroSub = document.getElementById('dynamicHeroSub');
const dotsDiv = document.getElementById('slideDots');

function buildSlides() {
  slidesContainer.innerHTML = '';
  dotsDiv.innerHTML = '';
  slidesData.forEach((slide, idx) => {
    const slideDiv = document.createElement('div');
    slideDiv.className = `slide ${idx === 0 ? 'active' : ''}`;
    slideDiv.style.backgroundImage = slide.bg;
    slideDiv.style.backgroundSize = 'cover';
    slideDiv.style.backgroundPosition = 'center';
    slidesContainer.appendChild(slideDiv);
    
    const dot = document.createElement('div');
    dot.classList.add('dot');
    if (idx === 0) dot.classList.add('active-dot');
    dot.addEventListener('click', () => goToSlide(idx));
    dotsDiv.appendChild(dot);
  });
  updateHeroText(0);
}

function updateHeroText(index) {
  heroTitle.textContent = slidesData[index].title;
  heroSub.textContent = slidesData[index].subtitle;
  const dots = document.querySelectorAll('.dot');
  dots.forEach((dot, i) => {
    if (i === index) dot.classList.add('active-dot');
    else dot.classList.remove('active-dot');
  });
}

function goToSlide(index) {
  const allSlides = document.querySelectorAll('.slide');
  allSlides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
  currentSlide = index;
  updateHeroText(index);
  resetInterval();
}

function nextSlide() {
  const next = (currentSlide + 1) % slidesData.length;
  goToSlide(next);
}

function resetInterval() {
  if (slideInterval) clearInterval(slideInterval);
  slideInterval = setInterval(nextSlide, 5000);
}

buildSlides();
resetInterval();

// ========== HAMBURGER MENU ==========
const hamburger = document.getElementById('hamburger');
const navLinksDiv = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinksDiv.classList.toggle('active');
});
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinksDiv.classList.remove('active'));
});

// ========== TESTIMONIALS CAROUSEL ==========
const testimonials = [
  { name: "Linda Khumalo", text: "Brian responded fast, fixed my faulty wiring and installed CCTV. Highly professional!", rating: 5 },
  { name: "Thabo Nkosi", text: "Inverter installation done perfectly. Clean work, reasonable pricing.", rating: 5 },
  { name: "Sarah van der Merwe", text: "Excellent alarm and CCTV setup. He explained everything. Trustworthy.", rating: 5 }
];

const track = document.getElementById('testimonialTrack');
let testiIndex = 0;

function buildTestiCards() {
  track.innerHTML = '';
  testimonials.forEach(t => {
    const card = document.createElement('div');
    card.className = 'testimonial-card';
    card.innerHTML = `
      <i class="fas fa-user-circle fa-3x" style="color:#0D6EFD"></i>
      <h4>${t.name}</h4>
      ${'⭐'.repeat(t.rating)}
      <p>“${t.text}”</p>
    `;
    track.appendChild(card);
  });
}

function updateTestiCarousel() {
  track.style.transform = `translateX(-${testiIndex * 100}%)`;
}

document.getElementById('prevTesti')?.addEventListener('click', () => {
  testiIndex = (testiIndex - 1 + testimonials.length) % testimonials.length;
  updateTestiCarousel();
});
document.getElementById('nextTesti')?.addEventListener('click', () => {
  testiIndex = (testiIndex + 1) % testimonials.length;
  updateTestiCarousel();
});

buildTestiCards();

// ========== MODALS, POPUPS & TOAST ==========
const whatsappModal = document.getElementById('whatsappPopup');
const quoteModal = document.getElementById('quoteModal');
const toast = document.getElementById('toastNotification');

function showToast(message) {
  toast.textContent = message || "Message sent! Brian will reply ASAP.";
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// WhatsApp popup after 4.5 seconds (once)
setTimeout(() => {
  if (!localStorage.getItem('waPopup')) {
    whatsappModal.style.display = 'flex';
    localStorage.setItem('waPopup', 'true');
  }
}, 4500);

document.getElementById('closeWAPopup')?.addEventListener('click', () => {
  whatsappModal.style.display = 'none';
});

// Quote trigger buttons
document.querySelectorAll('.quote-trigger').forEach(btn => {
  btn.addEventListener('click', () => {
    quoteModal.style.display = 'flex';
  });
});

document.getElementById('closeQuoteModal')?.addEventListener('click', () => {
  quoteModal.style.display = 'none';
});

// Exit intent popup (desktop only)
document.addEventListener('mouseleave', (e) => {
  if (e.clientY <= 0 && window.innerWidth > 768 && !localStorage.getItem('exitPopup')) {
    quoteModal.style.display = 'flex';
    localStorage.setItem('exitPopup', 'true');
  }
});

// Quote form submission
const quoteForm = document.getElementById('quoteFormModal');
if (quoteForm) {
  quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    quoteModal.style.display = 'none';
    showToast("Quote request sent! Brian will contact you soon.");
    quoteForm.reset();
  });
}

// Quick contact form
const contactForm = document.getElementById('quickContactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast("Thank you! Brian will reply within hours.");
    contactForm.reset();
  });
}

// ========== SCROLL REVEAL ANIMATIONS (Intersection Observer) ==========
const fadeElements = document.querySelectorAll('.fade-up');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
    }
  });
}, { threshold: 0.1, rootMargin: "0px 0px -20px 0px" });

fadeElements.forEach(el => observer.observe(el));

// Also add fade-up to any dynamic element that might have been missed
document.querySelectorAll('.service-card, .why-content, .why-img, .about-card, .gallery-grid img, .emergency-banner, .contact-info, .contact-form').forEach(el => {
  if (!el.classList.contains('fade-up')) {
    el.classList.add('fade-up');
    observer.observe(el);
  }
});

// ========== STICKY NAVBAR SCROLL EFFECT ==========
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (window.scrollY > 50) {
    nav.style.background = 'white';
  } else {
    nav.style.background = 'rgba(255,255,255,0.97)';
  }
});
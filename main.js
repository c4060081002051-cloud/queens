// Header Scroll Effect & Active Link handling
const header = document.querySelector('header');
const navLinks = document.querySelectorAll('.nav-links a');

// Header Scroll Effect & Active Link handling
const sections = document.querySelectorAll('section[id]');
const navLinksItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    // Scroll header background
    if (window.scrollY > 50) {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.9)';
        header.style.boxShadow = '0 1px 2px rgba(0,0,0,0.05)';
    }

    // Active link highlighting on scroll
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navLinksItems.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href') === `#${current}`) {
            a.classList.add('active');
        }
    });
});

// Mobile Menu Toggle
const menuToggle = document.getElementById('mobile-menu');
const navLinksContainer = document.querySelector('.nav-links');

if (menuToggle) {
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navLinksContainer.classList.toggle('active');
    });
}

// Close mobile menu on link click
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinksContainer.classList.remove('active');
    });
});

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        e.preventDefault();
        const target = document.querySelector(targetId);
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Scroll Reveal with IntersectionObserver
const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Stop observing once revealed
            observer.unobserve(entry.target);
        }
    });
};

const revealObserver = new IntersectionObserver(revealCallback, {
    threshold: 0.15
});

document.querySelectorAll('.scroll-reveal').forEach(el => {
    revealObserver.observe(el);
});

// Gallery Lightbox Enhanced
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const captionText = document.getElementById('caption');
const closeBtn = document.querySelector('.close');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let currentGalleryImages = [];
let currentImgIndex = 0;

function updateLightboxImage() {
    const imgData = currentGalleryImages[currentImgIndex];
    lightboxImg.src = imgData.src;
    captionText.innerHTML = imgData.alt;

    // Smooth transition effect
    lightboxImg.style.animation = 'none';
    lightboxImg.offsetHeight; // trigger reflow
    lightboxImg.style.animation = 'zoomOutEffect 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
}

document.querySelectorAll('.gallery-item').forEach((item, index) => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');

        // Collect all images for navigation
        currentGalleryImages = Array.from(document.querySelectorAll('.gallery-item img')).map(i => ({
            src: i.src,
            alt: i.alt
        }));
        currentImgIndex = index;

        lightbox.style.display = 'block';
        updateLightboxImage();
        document.body.style.overflow = 'hidden';
    });
});

if (prevBtn) {
    prevBtn.onclick = (e) => {
        e.stopPropagation();
        currentImgIndex = (currentImgIndex - 1 + currentGalleryImages.length) % currentGalleryImages.length;
        updateLightboxImage();
    };
}

if (nextBtn) {
    nextBtn.onclick = (e) => {
        e.stopPropagation();
        currentImgIndex = (currentImgIndex + 1) % currentGalleryImages.length;
        updateLightboxImage();
    };
}

// Keyboard Support
document.addEventListener('keydown', (e) => {
    if (lightbox.style.display === 'block') {
        if (e.key === 'ArrowLeft') prevBtn.click();
        if (e.key === 'ArrowRight') nextBtn.click();
        if (e.key === 'Escape') closeBtn.click();
    }
});

if (closeBtn) {
    closeBtn.onclick = () => {
        lightbox.style.display = 'none';
        document.body.style.overflow = 'auto';
    };
}

if (lightbox) {
    lightbox.onclick = (e) => {
        if (e.target === lightbox || e.target.classList.contains('lightbox-img-container')) {
            lightbox.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };
}

// Form Simulation
const contactForm = document.getElementById('enrollment-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button');
        const originalText = btn.textContent;

        btn.disabled = true;
        btn.textContent = 'Sending...';

        setTimeout(() => {
            alert('Thank you for your interest! We have received your application.');
            contactForm.reset();
            btn.disabled = false;
            btn.textContent = originalText;
        }, 1500);
    });
}
// Background Slideshow
function initSlideshow() {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;

    let currentSlide = 0;
    const slideInterval = 5000; // 5 seconds

    function nextSlide() {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
    }

    setInterval(nextSlide, slideInterval);
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', () => {
    initSlideshow();
});

/* ============================================================
   EVANS PAVING PTY LTD - Premium Construction Website
   Script: Main JavaScript
   Author: Evans Paving Pty Ltd
   Version: 1.0.0
   ============================================================ */

'use strict';

// ============================================================
// DOCUMENT READY
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
    initPreloader();
    initNavigation();
    initScrollProgress();
    initBackToTop();
    initScrollReveal();
    initCounters();
    initFAQ();
    initLightbox();
    initRippleEffect();
    initFormValidation();
    initProjectFilters();
    initGalleryFilters();
    initComparisonSlider();
    initTestimonialSlider();
});

// ============================================================
// PRELOADER
// ============================================================
function initPreloader() {
    const preloader = document.querySelector('.preloader');
    if (!preloader) return;

    window.addEventListener('load', function() {
        setTimeout(function() {
            preloader.classList.add('hidden');
            document.body.style.overflow = 'visible';
        }, 1500);
    });

    setTimeout(function() {
        if (!preloader.classList.contains('hidden')) {
            preloader.classList.add('hidden');
            document.body.style.overflow = 'visible';
        }
    }, 3000);
}

// ============================================================
// NAVIGATION
// ============================================================
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    const toggle = document.querySelector('.navbar-toggle');
    const navLinks = document.querySelector('.navbar-links');
    const links = document.querySelectorAll('.navbar-links a');

    if (!navbar) return;

    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    if (toggle && navLinks) {
        toggle.addEventListener('click', function() {
            toggle.classList.toggle('active');
            navLinks.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
        });

        links.forEach(function(link) {
            link.addEventListener('click', function() {
                toggle.classList.remove('active');
                navLinks.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    const currentPage = window.location.pathname.split('/').pop();
    links.forEach(function(link) {
        const href = link.getAttribute('href');
        if (href === currentPage ||
            (currentPage === '' && href === 'index.html') ||
            (currentPage === '/' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// ============================================================
// SCROLL PROGRESS BAR
// ============================================================
function initScrollProgress() {
    const progressBar = document.querySelector('.scroll-progress');
    if (!progressBar) return;

    window.addEventListener('scroll', function() {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });
}

// ============================================================
// BACK TO TOP
// ============================================================
function initBackToTop() {
    const backToTop = document.querySelector('.back-to-top');
    if (!backToTop) return;

    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ============================================================
// SCROLL REVEAL ANIMATIONS
// ============================================================
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.fade-in, .fade-in-left, .fade-in-right, .fade-in-scale, .stagger-children');
    if (revealElements.length === 0) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -100px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(function(element) {
        observer.observe(element);
    });
}

// ============================================================
// ANIMATED COUNTERS
// ============================================================
function initCounters() {
    const counterElements = document.querySelectorAll('.counter-number');
    if (counterElements.length === 0) return;

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -50px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target);
                observer.unobserve(counter);
            }
        });
    }, observerOptions);

    counterElements.forEach(function(counter) {
        observer.observe(counter);
    });
}

function animateCounter(element, target) {
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(function() {
        step++;
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + '+';
    }, duration / steps);
}

// ============================================================
// FAQ ACCORDION
// ============================================================
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length === 0) return;

    faqItems.forEach(function(item) {
        const question = item.querySelector('.faq-question');
        if (!question) return;

        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            faqItems.forEach(function(other) {
                other.classList.remove('active');
            });
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// ============================================================
// LIGHTBOX
// ============================================================
function initLightbox() {
    const lightbox = document.querySelector('.lightbox');
    if (!lightbox) return;

    const lightboxImg = lightbox.querySelector('img');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-nav.prev');
    const nextBtn = lightbox.querySelector('.lightbox-nav.next');

    let currentImages = [];
    let currentIndex = 0;

    document.addEventListener('click', function(e) {
        const trigger = e.target.closest('[data-lightbox]');
        if (!trigger) return;

        e.preventDefault();
        const imageSrc = trigger.getAttribute('src') || trigger.dataset.src;

        const gallery = trigger.dataset.gallery;
        if (gallery) {
            const galleryItems = document.querySelectorAll('[data-gallery="' + gallery + '"]');
            currentImages = Array.from(galleryItems).map(function(item) {
                return item.getAttribute('src') || item.dataset.src;
            });
            currentIndex = currentImages.indexOf(imageSrc);
            if (currentIndex === -1) currentIndex = 0;
        } else {
            currentImages = [imageSrc];
            currentIndex = 0;
        }

        openLightbox(imageSrc);
    });

    function openLightbox(src) {
        lightboxImg.setAttribute('src', src);
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
        if (prevBtn && nextBtn) {
            prevBtn.style.display = currentImages.length > 1 ? 'flex' : 'none';
            nextBtn.style.display = currentImages.length > 1 ? 'flex' : 'none';
        }
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    function navigateLightbox(direction) {
        currentIndex += direction;
        if (currentIndex < 0) currentIndex = currentImages.length - 1;
        if (currentIndex >= currentImages.length) currentIndex = 0;
        lightboxImg.setAttribute('src', currentImages[currentIndex]);
    }

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', function() { navigateLightbox(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function() { navigateLightbox(1); });

    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener('keydown', function(e) {
        if (!lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
        if (e.key === 'ArrowRight') navigateLightbox(1);
    });
}

// ============================================================
// RIPPLE EFFECT
// ============================================================
function initRippleEffect() {
    const rippleButtons = document.querySelectorAll('.ripple');
    if (rippleButtons.length === 0) return;

    rippleButtons.forEach(function(button) {
        button.addEventListener('click', function(e) {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const ripple = document.createElement('span');
            ripple.classList.add('ripple-effect');
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.style.width = '20px';
            ripple.style.height = '20px';

            button.appendChild(ripple);
            setTimeout(function() { ripple.remove(); }, 600);
        });
    });
}

// ============================================================
// FORM VALIDATION
// ============================================================
function initFormValidation() {
    const forms = document.querySelectorAll('.contact-form, .newsletter-form');
    if (forms.length === 0) return;

    forms.forEach(function(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            let isValid = true;
            const inputs = form.querySelectorAll('input[required], textarea[required]');

            form.querySelectorAll('.form-error').forEach(function(el) {
                el.textContent = '';
            });

            inputs.forEach(function(input) {
                const errorElement = input.parentElement.querySelector('.form-error') ||
                    input.closest('.form-group').querySelector('.form-error');
                if (!errorElement) return;

                if (!input.value.trim()) {
                    errorElement.textContent = 'This field is required';
                    isValid = false;
                } else if (input.type === 'email' && !validateEmail(input.value)) {
                    errorElement.textContent = 'Please enter a valid email address';
                    isValid = false;
                } else if (input.type === 'tel' && !validatePhone(input.value)) {
                    errorElement.textContent = 'Please enter a valid phone number';
                    isValid = false;
                } else {
                    errorElement.textContent = '';
                }
            });

            if (isValid) {
                const successMsg = form.querySelector('.form-success');
                if (successMsg) {
                    successMsg.classList.add('show');
                    setTimeout(function() { successMsg.classList.remove('show'); }, 5000);
                }
                form.reset();
            }
        });
    });
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone) {
    return /^[\d\s\+\-\(\)]{7,15}$/.test(phone);
}

// ============================================================
// PROJECT FILTERS
// ============================================================
function initProjectFilters() {
    const filterButtons = document.querySelectorAll('.project-filters .filter-btn');
    if (filterButtons.length === 0) return;

    const projectItems = document.querySelectorAll('.project-item');

    filterButtons.forEach(function(btn) {
        btn.addEventListener('click', function() {
            filterButtons.forEach(function(b) { b.classList.remove('active'); });
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            projectItems.forEach(function(item) {
                const category = item.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(function() { item.style.display = 'none'; }, 300);
                }
            });
        });
    });
}

// ============================================================
// GALLERY FILTERS
// ============================================================
function initGalleryFilters() {
    const filterButtons = document.querySelectorAll('.gallery-filters .filter-btn');
    if (filterButtons.length === 0) return;

    const galleryItems = document.querySelectorAll('.masonry-item');

    filterButtons.forEach(function(btn) {
        btn.addEventListener('click', function() {
            filterButtons.forEach(function(b) { b.classList.remove('active'); });
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            galleryItems.forEach(function(item) {
                const category = item.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    item.style.opacity = '1';
                } else {
                    item.style.display = 'none';
                    item.style.opacity = '0';
                }
            });
        });
    });
}

// ============================================================
// BEFORE/AFTER COMPARISON SLIDER
// ============================================================
function initComparisonSlider() {
    const containers = document.querySelectorAll('.comparison-container');
    if (containers.length === 0) return;

    containers.forEach(function(container) {
        const slider = container.querySelector('.comparison-slider');
        const after = container.querySelector('.comparison-after');
        if (!slider || !after) return;

        let isDragging = false;

        function updateSlider(x) {
            const rect = container.getBoundingClientRect();
            let position = (x - rect.left) / rect.width;
            if (position < 0) position = 0;
            if (position > 1) position = 1;

            const percent = position * 100;
            slider.style.left = percent + '%';
            after.style.clipPath = 'polygon(' + percent + '% 0, 100% 0, 100% 100%, ' + percent + '% 100%)';
        }

        slider.addEventListener('mousedown', function(e) { isDragging = true; e.preventDefault(); });
        document.addEventListener('mousemove', function(e) { if (isDragging) updateSlider(e.clientX); });
        document.addEventListener('mouseup', function() { isDragging = false; });

        slider.addEventListener('touchstart', function(e) { isDragging = true; e.preventDefault(); });
        document.addEventListener('touchmove', function(e) { if (isDragging) updateSlider(e.touches[0].clientX); });
        document.addEventListener('touchend', function() { isDragging = false; });
    });
}

// ============================================================
// TESTIMONIAL SLIDER
// ============================================================
function initTestimonialSlider() {
    const slider = document.querySelector('.testimonials-slider');
    if (!slider) return;

    let currentSlide = 0;
    const slides = slider.querySelectorAll('.testimonial-card');
    const totalSlides = slides.length;
    if (totalSlides <= 1) return;

    const prevBtn = slider.querySelector('.slider-prev');
    const nextBtn = slider.querySelector('.slider-next');

    function showSlide(index) {
        slides.forEach(function(slide, i) {
            slide.style.display = i === index ? 'block' : 'none';
            slide.style.opacity = i === index ? '1' : '0';
        });
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(currentSlide);
    }

    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    // Auto-play
    setInterval(nextSlide, 5000);
}

// ============================================================
// END OF SCRIPT
// ============================================================


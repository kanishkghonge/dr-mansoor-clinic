// ===================================
// DR. MANSOOR CLINIC - INTERACTIVE FEATURES
// ===================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // ===== HEADER SCROLL EFFECT =====
    const header = document.getElementById('header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        // Add scrolled class after scrolling past hero
        if (currentScroll > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
    
    // ===== MOBILE MENU TOGGLE =====
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Change icon
            if (navMenu.classList.contains('active')) {
                this.innerHTML = '×';
            } else {
                this.innerHTML = '☰';
            }
        });
        
        // Close menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                mobileMenuToggle.innerHTML = '☰';
            });
        });
    }
    
    // ===== SMOOTH SCROLLING FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Only prevent default for internal links
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    const headerHeight = header.offsetHeight;
                    const targetPosition = targetElement.offsetTop - headerHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // ===== TESTIMONIALS SLIDER =====
    const testimonialsTrack = document.getElementById('testimonialsTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    
    if (testimonialsTrack && prevBtn && nextBtn) {
        const testimonialCards = testimonialsTrack.querySelectorAll('.testimonial-card');
        let currentIndex = 0;
        const totalTestimonials = testimonialCards.length;
        
        // Auto-slide interval
        let autoSlideInterval;
        
        function updateSlider() {
            const offset = -currentIndex * 100;
            testimonialsTrack.style.transform = `translateX(${offset}%)`;
        }
        
        function nextTestimonial() {
            currentIndex = (currentIndex + 1) % totalTestimonials;
            updateSlider();
        }
        
        function prevTestimonial() {
            currentIndex = (currentIndex - 1 + totalTestimonials) % totalTestimonials;
            updateSlider();
        }
        
        function startAutoSlide() {
            autoSlideInterval = setInterval(nextTestimonial, 5000);
        }
        
        function stopAutoSlide() {
            clearInterval(autoSlideInterval);
        }
        
        // Event listeners
        nextBtn.addEventListener('click', function() {
            nextTestimonial();
            stopAutoSlide();
            startAutoSlide();
        });
        
        prevBtn.addEventListener('click', function() {
            prevTestimonial();
            stopAutoSlide();
            startAutoSlide();
        });
        
        // Touch/swipe support for mobile
        let touchStartX = 0;
        let touchEndX = 0;
        
        testimonialsTrack.addEventListener('touchstart', function(e) {
            touchStartX = e.changedTouches[0].screenX;
            stopAutoSlide();
        });
        
        testimonialsTrack.addEventListener('touchend', function(e) {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
            startAutoSlide();
        });
        
        function handleSwipe() {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;
            
            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    nextTestimonial();
                } else {
                    prevTestimonial();
                }
            }
        }
        
        // Start auto-slide
        startAutoSlide();
        
        // Pause on hover
        testimonialsTrack.addEventListener('mouseenter', stopAutoSlide);
        testimonialsTrack.addEventListener('mouseleave', startAutoSlide);
    }
    
    // ===== WHATSAPP WIDGET =====
    const whatsappBtn = document.getElementById('whatsappBtn');
    const whatsappChatBox = document.getElementById('whatsappChatBox');
    const closeChat = document.getElementById('closeChat');
    const sendWhatsapp = document.getElementById('sendWhatsapp');
    const whatsappMessage = document.getElementById('whatsappMessage');
    
    if (whatsappBtn && whatsappChatBox) {
        // Toggle chat box
        whatsappBtn.addEventListener('click', function() {
            whatsappChatBox.classList.toggle('active');
        });
        
        // Close chat box
        if (closeChat) {
            closeChat.addEventListener('click', function() {
                whatsappChatBox.classList.remove('active');
            });
        }
        
        // Send WhatsApp message
        if (sendWhatsapp && whatsappMessage) {
            sendWhatsapp.addEventListener('click', function() {
                const message = whatsappMessage.value.trim();
                
                if (message) {
                    // MedCortico WhatsApp number
                    const phoneNumber = '918571832920';
                    const encodedMessage = encodeURIComponent(message);
                    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
                    
                    // Open WhatsApp
                    window.open(whatsappUrl, '_blank');
                    
                    // Close chat box
                    whatsappChatBox.classList.remove('active');
                }
            });
            
            // Allow Enter key to send (Shift+Enter for new line)
            whatsappMessage.addEventListener('keypress', function(e) {
                if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    sendWhatsapp.click();
                }
            });
        }
    }
    
    // ===== SCROLL ANIMATIONS =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);
    
    // Observe all fade-in elements
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(element => {
        observer.observe(element);
    });
    
    // ===== BLOG CARD INTERACTIONS =====
    const blogCards = document.querySelectorAll('.blog-card');
    blogCards.forEach(card => {
        const readMoreLink = card.querySelector('.read-more');
        
        if (readMoreLink) {
            readMoreLink.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Get blog title
                const blogTitle = card.querySelector('h3').textContent;
                
                // Show alert (in production, this would open a modal or navigate to blog post)
                alert(`Opening: ${blogTitle}\n\nThis would navigate to the full blog post in a production environment.`);
            });
        }
    });
    
    // ===== ACTIVE NAVIGATION HIGHLIGHT =====
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= sectionTop - header.offsetHeight - 100) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            
            if (href === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
    
    // ===== CONTACT ITEMS - CLICK TRACKING =====
    const contactItems = document.querySelectorAll('.contact-item, .contact-card');
    contactItems.forEach(item => {
        item.addEventListener('click', function() {
            // Add a subtle animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // ===== PERFORMANCE OPTIMIZATION =====
    // Lazy load images
    if ('loading' in HTMLImageElement.prototype) {
        const images = document.querySelectorAll('img[loading="lazy"]');
        images.forEach(img => {
            img.src = img.dataset.src;
        });
    } else {
        // Fallback for browsers that don't support lazy loading
        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
        document.body.appendChild(script);
    }
    
    // ===== ACCESSIBILITY ENHANCEMENTS =====
    // Add keyboard navigation for slider
    document.addEventListener('keydown', function(e) {
        if (e.key === 'ArrowLeft' && prevBtn) {
            prevBtn.click();
        } else if (e.key === 'ArrowRight' && nextBtn) {
            nextBtn.click();
        }
    });
    
    // ===== CONSOLE MESSAGE =====
    console.log('%c🏥 Dr. Mansoor Clinic Website', 'color: #667eea; font-size: 20px; font-weight: bold;');
    console.log('%cWebsite designed for optimal patient experience', 'color: #764ba2; font-size: 14px;');
    console.log('%cFor website hosting inquiries, contact MedCortico via WhatsApp', 'color: #25D366; font-size: 12px;');
    
    // ===== INITIAL ANIMATIONS =====
    // Trigger initial fade-in for elements in viewport
    setTimeout(() => {
        fadeElements.forEach(element => {
            const rect = element.getBoundingClientRect();
            const isInViewport = rect.top < window.innerHeight && rect.bottom > 0;
            
            if (isInViewport) {
                element.classList.add('visible');
            }
        });
    }, 100);
    
});

// ===== SERVICE WORKER REGISTRATION (for PWA capabilities) =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Uncomment when service worker is implemented
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('Service Worker registered'))
        //     .catch(err => console.log('Service Worker registration failed'));
    });
}

// script.js - Wildlife Foundation

document.addEventListener('DOMContentLoaded', function() {
    console.log('🌿 Wildlife Foundation - Initializing...');
    
    // Initialize all functionality
    initLoadingScreen();
    initScrollAnimations();
    initHeaderScroll();
    initHoverEffects();
    initRippleEffect();
    initCustomCursor();
    initMobileMenu();
    initNewsletterForm();
    initSmoothScrolling();
    initLazyLoading();
    initWildlifeSounds();
    createLeaves();
    initStatistics();
    initPortfolioInteractions();
    
    console.log('🐾 Wildlife Foundation - Ready to protect nature!');
});

// ==================== LOADING SCREEN ====================
function initLoadingScreen() {
    const loadingScreen = document.createElement('div');
    loadingScreen.className = 'loading-screen';
    loadingScreen.innerHTML = `
        <div class="loading-content">
            <div class="loading-animation"></div>
            <p class="loading-text">Protecting Wildlife...</p>
        </div>
    `;
    document.body.appendChild(loadingScreen);

    // Add loading screen styles
    const loadingStyles = document.createElement('style');
    loadingStyles.textContent = `
        .loading-content {
            text-align: center;
            color: var(--color-light);
        }
        
        .loading-text {
            margin-top: 20px;
            font-size: 1.1rem;
            color: var(--color-accent-blue);
            animation: pulse 2s ease-in-out infinite;
        }
    `;
    document.head.appendChild(loadingStyles);

    window.addEventListener('load', function() {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                loadingScreen.remove();
                loadingStyles.remove();
            }, 500);
        }, 1500);
    });
}

// ==================== SCROLL ANIMATIONS ====================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Special animations for specific elements
                if (entry.target.classList.contains('statistic')) {
                    animateCounter(entry.target.querySelector('span'));
                }
                
                if (entry.target.classList.contains('stat-item')) {
                    animateStatItem(entry.target);
                }
                
                if (entry.target.classList.contains('approach-item')) {
                    animateApproachItem(entry.target);
                }
                
                if (entry.target.classList.contains('portfolio-item')) {
                    animatePortfolioItem(entry.target);
                }
                
                if (entry.target.classList.contains('section-title')) {
                    animateSectionTitle(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observe all animatable elements
    const animatableElements = document.querySelectorAll(
        '.section-title, .section-subtitle, .approach-item, .portfolio-item, ' +
        '.team-member, .impact-tagline, .impact-description, .statistic, ' +
        '.stat-item, .signup-form, .contact-details, .about-text, ' +
        '.hero-subheading, .cta-button'
    );
    
    animatableElements.forEach(element => {
        element.classList.add('scroll-animate');
        observer.observe(element);
    });
}

// ==================== HEADER SCROLL EFFECTS ====================
function initHeaderScroll() {
    const header = document.querySelector('.header-bar');
    const heroSection = document.querySelector('.hero-section');
    
    if (!header || !heroSection) return;
    
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        const heroHeight = heroSection.offsetHeight;
        
        // Header background on scroll
        if (scrollPosition > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Parallax effect for hero background
        const heroBg = document.querySelector('.hero-background img');
        if (heroBg) {
            const scrolled = scrollPosition * 0.5;
            heroBg.style.transform = `translateY(${scrolled}px) scale(${1 + scrollPosition * 0.0002})`;
        }
        
        // Hide/show header on scroll direction
        if (scrollPosition > lastScrollY && scrollPosition > 200) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        
        lastScrollY = scrollPosition;
    });
}

// ==================== HOVER EFFECTS ====================
function initHoverEffects() {
    // Approach items hover effect
    const approachItems = document.querySelectorAll('.approach-item');
    approachItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.02)';
            this.style.zIndex = '10';
            playNatureSound('rustle');
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.zIndex = '1';
        });
    });
    
    // Portfolio items hover effect
    const portfolioItems = document.querySelectorAll('.portfolio-item:not(.info-card)');
    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) rotate(2deg)';
            const overlay = this.querySelector('.portfolio-overlay');
            if (overlay) {
                overlay.style.opacity = '1';
            }
            playNatureSound('bird');
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) rotate(0)';
            const overlay = this.querySelector('.portfolio-overlay');
            if (overlay) {
                overlay.style.opacity = '0';
            }
        });
    });
    
    // Team member hover effects
    const teamMembers = document.querySelectorAll('.team-member');
    teamMembers.forEach(member => {
        member.addEventListener('mouseenter', function() {
            const img = this.querySelector('img');
            const name = this.querySelector('h4');
            const role = this.querySelector('p');
            
            if (img) {
                img.style.transform = 'scale(1.05) rotate(2deg)';
                img.style.filter = 'grayscale(0)';
            }
            if (name) name.style.color = 'var(--color-accent-blue)';
            if (role) role.style.color = 'var(--color-light)';
            
            playNatureSound('animal');
        });
        
        member.addEventListener('mouseleave', function() {
            const img = this.querySelector('img');
            const name = this.querySelector('h4');
            const role = this.querySelector('p');
            
            if (img) {
                img.style.transform = 'scale(1) rotate(0)';
                img.style.filter = 'grayscale(0.3)';
            }
            if (name) name.style.color = '';
            if (role) role.style.color = '';
        });
    });
    
    // CTA button hover effects
    const ctaButtons = document.querySelectorAll('.cta-button, .signup-form button, .donate-button');
    ctaButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
            playNatureSound('click');
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        button.addEventListener('click', function() {
            playNatureSound('success');
        });
    });
    
    // Social media links hover effects
    const socialLinks = document.querySelectorAll('.social-links a');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.2)';
            playNatureSound('click');
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ==================== COUNTER ANIMATIONS ====================
function initStatistics() {
    const statistics = document.querySelectorAll('.statistic, .stat-item');
    
    statistics.forEach(stat => {
        const numberElement = stat.querySelector('.stat-number') || stat.querySelector('span');
        if (numberElement && numberElement.textContent.includes('+')) {
            // Pre-set the counter to 0 for animation
            const finalNumber = parseInt(numberElement.textContent.replace('+', '').replace(',', ''));
            numberElement.setAttribute('data-final', finalNumber);
            numberElement.textContent = '0';
        }
    });
}

function animateCounter(element) {
    if (!element || element.dataset.animated) return;
    
    const finalNumber = parseInt(element.getAttribute('data-final'));
    const duration = 2000;
    const step = finalNumber / (duration / 16);
    let current = 0;
    
    element.dataset.animated = 'true';
    
    const timer = setInterval(() => {
        current += step;
        if (current >= finalNumber) {
            current = finalNumber;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current).toLocaleString() + '+';
    }, 16);
}

function animateStatItem(statItem) {
    const numberElement = statItem.querySelector('.stat-number');
    if (!numberElement || numberElement.dataset.animated) return;
    
    const finalNumber = parseInt(numberElement.getAttribute('data-final') || numberElement.textContent.replace('+', '').replace(',', ''));
    const duration = 1500;
    const step = finalNumber / (duration / 16);
    let current = 0;
    
    numberElement.dataset.animated = 'true';
    numberElement.textContent = '0';
    
    const timer = setInterval(() => {
        current += step;
        if (current >= finalNumber) {
            current = finalNumber;
            clearInterval(timer);
        }
        numberElement.textContent = Math.floor(current).toLocaleString() + (numberElement.textContent.includes('+') ? '+' : '');
    }, 16);
}

// ==================== SPECIAL ANIMATIONS ====================
function animateApproachItem(item) {
    const delay = Array.from(document.querySelectorAll('.approach-item')).indexOf(item) * 200;
    
    setTimeout(() => {
        item.style.opacity = '1';
        item.style.transform = 'translateY(0)';
    }, delay);
}

function animatePortfolioItem(item) {
    const items = document.querySelectorAll('.portfolio-item');
    const index = Array.from(items).indexOf(item);
    const delay = index * 100;
    
    setTimeout(() => {
        item.style.opacity = '1';
        item.style.transform = 'scale(1)';
    }, delay);
}

function animateSectionTitle(title) {
    title.style.opacity = '1';
    title.style.transform = 'translateY(0)';
}

// ==================== PORTFOLIO INTERACTIONS ====================
function initPortfolioInteractions() {
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const infoCard = document.querySelector('.portfolio-item.info-card');
    
    if (infoCard) {
        infoCard.addEventListener('click', function() {
            showNotification('Exploring all our wildlife projects...', 'info');
            // Smooth scroll to impact section
            const impactSection = document.getElementById('impact');
            if (impactSection) {
                impactSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }
    
    // Add click handlers for portfolio items
    portfolioItems.forEach(item => {
        if (!item.classList.contains('info-card')) {
            item.addEventListener('click', function() {
                const title = this.querySelector('h3')?.textContent || 'Wildlife Project';
                showNotification(`Viewing details: ${title}`, 'info');
            });
        }
    });
}

// ==================== WILDLIFE SOUNDS ====================
function initWildlifeSounds() {
    // This is a placeholder for actual sound implementation
    // In a real implementation, you would use the Web Audio API
    console.log('🔊 Wildlife sounds system initialized');
}

function playNatureSound(type) {
    // Placeholder for sound effects
    // In production, you would play actual audio files
    const sounds = {
        rustle: '🔊 Rustling leaves...',
        bird: '🐦 Bird chirp...',
        animal: '🐾 Animal sound...',
        click: '🔊 Gentle click...',
        success: '🎉 Success sound...'
    };
    
    if (sounds[type]) {
        console.log(sounds[type]);
    }
}

// ==================== INTERACTION EFFECTS ====================
function initRippleEffect() {
    document.addEventListener('click', function(e) {
        // Don't create ripples on form elements or interactive elements
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'BUTTON' || 
            e.target.tagName === 'TEXTAREA' || e.target.closest('a')) {
            return;
        }
        
        const ripple = document.createElement('div');
        ripple.className = 'ripple';
        ripple.style.left = e.clientX + 'px';
        ripple.style.top = e.clientY + 'px';
        document.body.appendChild(ripple);
        
        // Remove ripple after animation
        setTimeout(() => {
            ripple.remove();
        }, 2000);
    });
}

function initCustomCursor() {
    if (window.innerWidth < 768) return; // Disable on mobile
    
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);
    
    const follower = document.createElement('div');
    follower.className = 'custom-cursor-follower';
    document.body.appendChild(follower);
    
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;
    
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
        
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });
    
    // Smooth follower animation
    function animateFollower() {
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;
        
        follower.style.left = followerX + 'px';
        follower.style.top = followerY + 'px';
        
        requestAnimationFrame(animateFollower);
    }
    
    animateFollower();
    
    // Cursor effects on interactive elements
    const interactiveElements = document.querySelectorAll(
        'a, button, .approach-item, .portfolio-item, .team-member, ' +
        '.signup-form input, .signup-form button, .social-links a'
    );
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            cursor.style.transform = 'scale(1.5)';
            cursor.style.borderColor = 'var(--color-nature-green)';
            follower.style.transform = 'scale(2)';
            follower.style.background = 'var(--color-nature-green)';
        });
        
        element.addEventListener('mouseleave', function() {
            cursor.style.transform = 'scale(1)';
            cursor.style.borderColor = 'var(--color-nature-green)';
            follower.style.transform = 'scale(1)';
            follower.style.background = 'var(--color-accent-blue)';
        });
    });
}

// ==================== MOBILE MENU ====================
function initMobileMenu() {
    const nav = document.querySelector('.main-nav');
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    
    if (!nav || !menuToggle) return;
    
    // Create overlay for mobile menu
    const overlay = document.createElement('div');
    overlay.className = 'nav-overlay';
    document.body.appendChild(overlay);
    
    // Toggle menu function
    function toggleMenu() {
        const isOpening = !nav.classList.contains('active');
        
        nav.classList.toggle('active');
        menuToggle.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.classList.toggle('menu-open');
        
        // Update aria-expanded for accessibility
        menuToggle.setAttribute('aria-expanded', isOpening);
        
        // Play sound
        playNatureSound(isOpening ? 'click' : 'rustle');
    }
    
    // Toggle menu on button click
    menuToggle.addEventListener('click', function(e) {
        e.stopPropagation();
        toggleMenu();
    });
    
    // Close menu when clicking on overlay
    overlay.addEventListener('click', function() {
        toggleMenu();
    });
    
    // Close menu when clicking on nav links
    const navLinks = nav.querySelectorAll('a');
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            toggleMenu();
        });
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && nav.classList.contains('active')) {
            toggleMenu();
        }
    });
    
    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768 && nav.classList.contains('active')) {
            toggleMenu();
        }
    });
}

// ==================== FORM HANDLING ====================
function initNewsletterForm() {
    const newsletterForm = document.querySelector('.signup-form');
    if (!newsletterForm) return;
    
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const emailInput = this.querySelector('input[type="email"]');
        const email = emailInput.value.trim();
        
        if (!email) {
            showNotification('Please enter your email address.', 'error');
            emailInput.focus();
            return;
        }
        
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address.', 'error');
            emailInput.focus();
            return;
        }
        
        // Simulate form submission
        const submitButton = this.querySelector('button');
        const originalText = submitButton.textContent;
        
        submitButton.textContent = 'Subscribing...';
        submitButton.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            showNotification('Thank you for subscribing to Wildlife Foundation updates! 🐾', 'success');
            emailInput.value = '';
            submitButton.textContent = originalText;
            submitButton.disabled = false;
            
            // Track subscription
            trackEvent('newsletter_subscription');
        }, 1500);
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ==================== SMOOTH SCROLLING ====================
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            e.preventDefault();
            
            const targetId = href;
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
                
                // Update URL without page reload
                history.pushState(null, null, href);
            }
        });
    });
}

// ==================== LAZY LOADING ====================
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
                
                // Track image load
                img.addEventListener('load', function() {
                    this.style.opacity = '1';
                });
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '50px 0px'
    });
    
    images.forEach(img => {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
        imageObserver.observe(img);
    });
}

// ==================== NOTIFICATION SYSTEM ====================
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close" aria-label="Close notification">&times;</button>
    `;
    
    document.body.appendChild(notification);
    
    // Add notification styles if not already added
    if (!document.querySelector('#notification-styles')) {
        const styles = document.createElement('style');
        styles.id = 'notification-styles';
        styles.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: var(--color-nature-green);
                color: var(--color-dark);
                padding: 15px 20px;
                border-radius: 8px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                z-index: 10000;
                display: flex;
                align-items: center;
                gap: 15px;
                animation: slideInRight 0.3s ease;
                max-width: 400px;
                font-weight: 500;
            }
            
            .notification-error {
                background: #ff6b6b;
                color: white;
            }
            
            .notification-success {
                background: var(--color-nature-green);
                color: var(--color-dark);
            }
            
            .notification-close {
                background: none;
                border: none;
                font-size: 1.2rem;
                cursor: pointer;
                padding: 0;
                width: 20px;
                height: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: background 0.2s ease;
            }
            
            .notification-close:hover {
                background: rgba(0,0,0,0.1);
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(styles);
    }
    
    // Close notification on button click
    notification.querySelector('.notification-close').addEventListener('click', function() {
        notification.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => {
            notification.remove();
        }, 300);
    });
    
    // Auto-remove notification after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideInRight 0.3s ease reverse';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }
    }, 5000);
}

// ==================== ANALYTICS & TRACKING ====================
function trackEvent(eventName, data = {}) {
    // Placeholder for analytics tracking
    console.log(`📊 Event: ${eventName}`, data);
    
    // In production, you would send this to Google Analytics, etc.
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, data);
    }
}

// Track page views and interactions
window.addEventListener('load', function() {
    trackEvent('page_view', {
        page_title: document.title,
        page_location: window.location.href
    });
});

// ==================== PERFORMANCE OPTIMIZATIONS ====================
// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for resize events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}



// Export functions for global access (if needed)
window.WildlifeFoundation = {
    showNotification,
    trackEvent,
    playNatureSound
};
// ===========================
// COUNTDOWN TIMER FUNCTIONALITY
// ===========================

/**
 * Initialize and update the countdown timer to the event date
 * Event: November 9th, 2025, 4:00 PM CST
 */
function initCountdown() {
    // Set target date: November 9th, 2025, 4:00 PM CST (UTC-6)
    const eventDate = new Date('2025-11-09T16:00:00-06:00');
    const countdownContainer = document.getElementById('countdown-timer');
    
    // Create countdown display elements
    countdownContainer.innerHTML = `
        <div class="text-center">
            <div class="text-5xl sm:text-6xl font-bold" id="days">00</div>
            <div class="text-lg mt-2">Days</div>
        </div>
        <div class="text-center">
            <div class="text-5xl sm:text-6xl font-bold" id="hours">00</div>
            <div class="text-lg mt-2">Hours</div>
        </div>
        <div class="text-center">
            <div class="text-5xl sm:text-6xl font-bold" id="minutes">00</div>
            <div class="text-lg mt-2">Minutes</div>
        </div>
        <div class="text-center">
            <div class="text-5xl sm:text-6xl font-bold" id="seconds">00</div>
            <div class="text-lg mt-2">Seconds</div>
        </div>
    `;
    
    /**
     * Update the countdown display every second
     */
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = eventDate.getTime() - now;
        
        // Calculate time components
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Update DOM elements
        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
        
        // If countdown is over, display message
        if (distance < 0) {
            clearInterval(countdownInterval);
            countdownContainer.innerHTML = '<div class="text-4xl font-bold text-center">Event is Live!</div>';
        }
    }
    
    // Initial update
    updateCountdown();
    
    // Update every second
    const countdownInterval = setInterval(updateCountdown, 1000);
}

// ===========================
// IFRAME AUTO-RESIZE (OPTIONAL)
// ===========================

/**
 * Listen for messages from MailingBoss iframe to adjust height
 * This helps make the iframe responsive if MailingBoss sends height data
 */
function initIframeResize() {
    window.addEventListener('message', function(e) {
        // Check if message is from MailingBoss
        if (e.origin.indexOf('mailingboss.com') > -1) {
            const iframe = document.querySelector('iframe[src*="mailingboss.com"]');
            if (iframe && e.data.height) {
                iframe.style.height = e.data.height + 'px';
            }
        }
    });
}

// ===========================
// SMOOTH SCROLLING & ANIMATIONS
// ===========================

/**
 * Add smooth scroll behavior to navigation links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Skip empty hash links
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for any fixed header
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * Fade in elements as they scroll into view
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe sections for fade-in animation
    document.querySelectorAll('section').forEach((section, index) => {
        if (index > 0) { // Skip hero section
            section.style.opacity = '0';
            section.style.transform = 'translateY(20px)';
            section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            observer.observe(section);
        }
    });
}


// ===========================
// INITIALIZE ALL FUNCTIONALITY
// ===========================

/**
 * Initialize all features when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Atlanta Meet and Greet website loaded');
    
    // Initialize all components
    initCountdown();
    initIframeResize();
    initSmoothScroll();
    initScrollAnimations();
    
    console.log('✅ All features initialized');
});

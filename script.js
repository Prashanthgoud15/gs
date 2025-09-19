// Create floating particles optimized for mobile
function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return; // Ensure container exists

    const particleCount = window.innerWidth < 768 ? 10 : 20; // Further reduce particles on mobile
    
    // Clear existing particles to prevent accumulation on resize/re-initialization
    particlesContainer.innerHTML = '';

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 12 + 's';
        particle.style.animationDuration = (Math.random() * 8 + 8) + 's';
        particlesContainer.appendChild(particle);
    }
}

// Initialize particles when page loads
window.addEventListener('load', createParticles);

// Enhanced mobile touch feedback
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('touchstart', function() {
        this.style.transform = 'scale(0.95)';
    }, { passive: true });
    
    button.addEventListener('touchend', function() {
        setTimeout(() => {
            this.style.transform = '';
        }, 200);
    }, { passive: true });
    
    button.addEventListener('click', function() {
        // Add vibration feedback on mobile if supported
        if (navigator.vibrate) {
            navigator.vibrate(50);
        }
        
        // Add click tracking (optional - for analytics)
        console.log('Button clicked:', this.textContent);
    });
});

// Enhanced card interactions for mobile
document.querySelectorAll('.prompt-card').forEach(card => {
    let touchStartTime = 0;
    
    card.addEventListener('touchstart', function(e) {
        touchStartTime = new Date().getTime();
    }, { passive: true });
    
    card.addEventListener('touchend', function(e) {
        const touchEndTime = new Date().getTime();
        if (touchEndTime - touchStartTime < 200) { // Short tap
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 100);
        }
    }, { passive: true });
    
    // Add hover effects for desktop
    card.addEventListener('mouseenter', function() {
        if (window.innerWidth > 768) {
            this.style.background = 'rgba(255, 255, 255, 0.2)';
        }
    });
    
    card.addEventListener('mouseleave', function() {
        if (window.innerWidth > 768) {
            this.style.background = 'rgba(255, 255, 255, 0.15)';
        }
    });
});

// Optimize animations for mobile performance
if (window.innerWidth < 768) {
    document.body.style.setProperty('--reduced-motion', 'reduce');
}

// Photo upload functionality for avatar

// Avatar Modal Interaction
const avatarModal = document.getElementById('avatarModal');
const userAvatar = document.querySelector('.user-avatar');
const closeModalButton = document.querySelector('.close-modal-button');

userAvatar.addEventListener('click', () => {
    avatarModal.classList.add('show');
    if (navigator.vibrate) navigator.vibrate(30); // Haptic feedback
});

closeModalButton.addEventListener('click', () => {
    avatarModal.classList.remove('show');
});

avatarModal.addEventListener('click', (e) => {
    if (e.target === avatarModal) {
        avatarModal.classList.remove('show');
    }
});

// Re-initialize particles on resize to adjust count for mobile
window.addEventListener('resize', () => {
    // Debounce resize events to prevent excessive function calls
    let resizeTimer;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        createParticles();
    }, 250);
}, { passive: true });

// New Welcome Screen Interaction
document.addEventListener('DOMContentLoaded', () => {
    const welcomeScreen = document.querySelector('.welcome-screen');
    const mainContent = document.querySelector('.main-content');
    const enterButton = document.querySelector('.enter-button');

    if (enterButton && welcomeScreen && mainContent) {
        enterButton.addEventListener('click', () => {
            console.log('Enter button clicked.');
            welcomeScreen.classList.add('exit'); // Trigger exit animation
            // After animation, hide welcome screen and show main content
            welcomeScreen.addEventListener('transitionend', () => {
                console.log('Welcome screen transition ended.');
                welcomeScreen.classList.add('hidden');
                mainContent.classList.remove('inactive');
                mainContent.classList.add('active');
                createParticles(); // Initialize particles for main content
                console.log('Main content should now be visible.');
            }, { once: true });
        });
    }
});

// Removed old welcome screen transition as it's replaced by new logic
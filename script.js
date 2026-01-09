document.addEventListener('DOMContentLoaded', () => {
    // Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.section-title, .spec-card, .text-block, .gallery-item');
    
    fadeElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

    // Add 'visible' class styles dynamically or via CSS class
    const style = document.createElement('style');
    style.textContent = `
        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(style);

    // Glitch effect enhancement (random twitch)
    const title = document.querySelector('.glitch');
    if(title) {
        setInterval(() => {
            title.style.textShadow = `
                ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0 #ff0055,
                ${Math.random() * 4 - 2}px ${Math.random() * 4 - 2}px 0 #00f3ff
            `;
            setTimeout(() => {
                title.style.textShadow = 'none';
            }, 100);
        }, 3000);
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // Cursor glow effect
    const cursor = document.querySelector('.cursor-glow');
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Add animation classes to elements
    const animateElements = document.querySelectorAll('.skill-card, .timeline-item, .cert-card, .hack-item, .section-title');
    animateElements.forEach(el => {
        el.classList.add('animate-on-scroll');
        observer.observe(el);
    });

    // Sticky Navbar — hide on scroll down, show on scroll up
    const navbar = document.querySelector('.navbar');
    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;

        if (currentScrollY > lastScrollY && currentScrollY > 80) {
            navbar.classList.add('hidden');
        } else {
            navbar.classList.remove('hidden');
            if (currentScrollY > 50) {
                navbar.style.boxShadow = '0 10px 30px -10px rgba(2, 12, 27, 0.7)';
                navbar.style.height = '70px';
            } else {
                navbar.style.boxShadow = 'none';
                navbar.style.height = '80px';
            }
        }

        lastScrollY = currentScrollY;
    });
});

// Adding styles for the scroll animation dynamically
const style = document.createElement('style');
style.textContent = `
    .animate-on-scroll {
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.6s ease-out;
    }
    .animate-on-scroll.visible {
        opacity: 1;
        transform: translateY(0);
    }
    .skill-card:nth-child(2) { transition-delay: 0.1s; }
    .skill-card:nth-child(3) { transition-delay: 0.2s; }
    .skill-card:nth-child(4) { transition-delay: 0.3s; }
`;
document.head.appendChild(style);

function handleSubmit(e) {
    e.preventDefault();
    const success = document.getElementById('form-success');
    success.style.display = 'block';
    e.target.reset();
    setTimeout(() => { success.style.display = 'none'; }, 4000);
}

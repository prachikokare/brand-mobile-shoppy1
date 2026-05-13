document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle Logic
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        // Check for saved theme
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            document.documentElement.setAttribute('data-theme', savedTheme);
            themeToggle.textContent = savedTheme === 'light' ? '☀️' : '🌙';
        }

        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            themeToggle.textContent = newTheme === 'light' ? '☀️' : '🌙';
        });
    }
    // Mobile Menu Toggle
    const menuBtn = document.getElementById('menuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (menuBtn && mobileMenu) {
        menuBtn.addEventListener('click', () => {
            menuBtn.classList.toggle('open');
            mobileMenu.classList.toggle('active');
        });

        // Close mobile menu when clicking a link
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuBtn.classList.remove('open');
                mobileMenu.classList.remove('active');
            });
        });
    }

    // Navbar background change on scroll
    const navbar = document.querySelector('.navbar');
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        // Back to top visibility
        if (backToTop) {
            if (window.scrollY > 500) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }
    });

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing once animated to keep it visible
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    // Observe elements with animation classes
    const animatedElements = document.querySelectorAll('.fade-in, .fade-in-up');
    animatedElements.forEach(el => observer.observe(el));

    // Product Deal Data
    const dealsData = {
        'iphone-15-pro': {
            title: 'iPhone 15 Pro',
            discount: '10% Diwali Discount',
            specs: ['A17 Pro Chip', 'Titanium Design', '48MP Main Camera', 'USB-C'],
            priceDetails: 'Starting from ₹1,20,000 with Exchange Offers'
        },
        'galaxy-s24-ultra': {
            title: 'Samsung Galaxy S24 Ultra',
            discount: '0% EMI Available',
            specs: ['Snapdragon 8 Gen 3', 'Built-in S Pen', '200MP Camera', 'Galaxy AI'],
            priceDetails: 'Starting from ₹1,29,999. Free Galaxy Buds included.'
        },
        'oneplus-12': {
            title: 'OnePlus 12',
            discount: '₹5000 Cashback',
            specs: ['Snapdragon 8 Gen 3', 'Hasselblad Camera', '100W SuperVOOC', 'Aqua Touch Display'],
            priceDetails: 'Starting from ₹64,999 with specific Credit Cards.'
        }
    };

    // Modal Logic
    const dealModal = document.getElementById('dealModal');
    const closeModal = document.getElementById('closeModal');
    const viewDealBtns = document.querySelectorAll('.view-deal-btn');
    
    const modalTitle = document.getElementById('modalTitle');
    const modalDiscount = document.getElementById('modalDiscount');
    const modalSpecs = document.getElementById('modalSpecs');
    const modalPriceDetails = document.getElementById('modalPriceDetails');
    const modalWhatsappBtn = document.getElementById('modalWhatsappBtn');

    viewDealBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const productId = btn.getAttribute('data-product');
            const data = dealsData[productId];
            
            if (data) {
                modalTitle.textContent = data.title;
                modalDiscount.textContent = data.discount;
                modalSpecs.innerHTML = data.specs.map(spec => `<li>${spec}</li>`).join('');
                modalPriceDetails.textContent = data.priceDetails;
                
                const message = encodeURIComponent(`Hi, I'm interested in the ${data.title} deal (${data.discount}). Can you share more details?`);
                modalWhatsappBtn.href = `https://wa.me/919876543210?text=${message}`;
                
                dealModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });

    if (closeModal && dealModal) {
        closeModal.addEventListener('click', () => {
            dealModal.classList.remove('active');
            document.body.style.overflow = '';
        });

        dealModal.addEventListener('click', (e) => {
            if (e.target === dealModal) {
                dealModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
});

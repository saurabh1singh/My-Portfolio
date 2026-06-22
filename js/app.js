/* -------------------------------------------------------------
   Saurabh Kumar Singh - Portfolio Interactivity Scripts
   Manages Scrollspy, Scroll Reveal, Skill Filter, and Form Simulation.
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    initTypingEffect();
    initMobileMenu();
    initScrollspyAndReveal();
    initSkillsFilter();
    initContactForm();
    initScrollToTop();
    initMockIDE();
});

/* 1. Dynamic Typing Effect for Hero Roles */
function initTypingEffect() {
    const roles = [
        "Java Developer",
        "Spring Boot Developer",
        "Python Developer",
        "Backend Developer",
        "Full-Stack Developer"
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpan = document.getElementById('typing-role');
    
    if (!typingSpan) return;

    function type() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typingSpan.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingSpan.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 40 : 100;

        if (!isDeleting && charIndex === currentRole.length) {
            typeSpeed = 1500; // Pause at full word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 400; // Pause before typing next word
        }

        setTimeout(type, typeSpeed);
    }
    
    // Start typing after a short delay
    setTimeout(type, 800);
}

/* 2. Mobile Navbar Toggle */
function initMobileMenu() {
    const hamburger = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu-drawer');
    const menuLinks = document.querySelectorAll('.mobile-nav-link');

    if (!hamburger || !mobileMenu) return;

    hamburger.addEventListener('click', () => {
        const isOpen = mobileMenu.classList.contains('translate-x-0');
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });

    function openMenu() {
        mobileMenu.classList.remove('translate-x-full');
        mobileMenu.classList.add('translate-x-0');
        // Animate hamburger to close button (X)
        hamburger.querySelector('.line-1').style.transform = 'rotate(45deg) translate(5px, 5px)';
        hamburger.querySelector('.line-2').style.opacity = '0';
        hamburger.querySelector('.line-3').style.transform = 'rotate(-45deg) translate(7px, -7px)';
    }

    function closeMenu() {
        mobileMenu.classList.add('translate-x-full');
        mobileMenu.classList.remove('translate-x-0');
        // Reset hamburger
        hamburger.querySelector('.line-1').style.transform = 'none';
        hamburger.querySelector('.line-2').style.opacity = '1';
        hamburger.querySelector('.line-3').style.transform = 'none';
    }
}

/* 3. Scrollspy (Active Link Tracking) and Intersection Observer (Scroll Reveal) */
function initScrollspyAndReveal() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const revealElements = document.querySelectorAll('.reveal');

    // Scrollspy Options
    const scrollspyOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // Trigger when section occupies the sweet spot of viewport
        threshold: 0
    };

    const scrollspyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active-nav');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active-nav');
                    }
                });
            }
        });
    }, scrollspyOptions);

    sections.forEach(section => {
        scrollspyObserver.observe(section);
    });

    // Reveal Elements on Scroll Options
    const revealOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Unobserve once revealed to keep layout stable, or keep observing for repeat animations
                revealObserver.unobserve(entry.target);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => {
        revealObserver.observe(el);
    });
}

/* 4. Skills Filtering & Search System */
function initSkillsFilter() {
    const searchInput = document.getElementById('skills-search');
    const categoryButtons = document.querySelectorAll('.skills-tab-btn');
    const skillCards = document.querySelectorAll('.skill-badge-card');

    if (!searchInput) return;

    let activeCategory = 'all';
    let searchQuery = '';

    // Category button clicks
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            categoryButtons.forEach(b => {
                b.classList.remove('bg-cyan-500/10', 'border-cyan-500/30', 'text-cyan-400');
                b.classList.add('text-gray-400', 'border-gray-800');
            });
            
            e.currentTarget.classList.add('bg-cyan-500/10', 'border-cyan-500/30', 'text-cyan-400');
            e.currentTarget.classList.remove('text-gray-400', 'border-gray-800');
            
            activeCategory = e.currentTarget.getAttribute('data-category');
            filterSkills();
        });
    });

    // Search input typing
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        filterSkills();
    });

    function filterSkills() {
        skillCards.forEach(card => {
            const skillName = card.getAttribute('data-skill-name').toLowerCase();
            const skillCategory = card.getAttribute('data-category');
            
            const matchesCategory = (activeCategory === 'all' || skillCategory === activeCategory);
            const matchesSearch = (skillName.includes(searchQuery));
            
            if (matchesCategory && matchesSearch) {
                card.style.display = 'flex';
                // Trigger quick visual fade-in
                card.style.opacity = '1';
                card.style.transform = 'scale(1)';
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.9)';
                // Hide after transition
                setTimeout(() => {
                    if (card.style.opacity === '0') {
                        card.style.display = 'none';
                    }
                }, 150);
            }
        });
    }
}

/* 5. Contact Form Simulation (Recruiter Friendly) */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('contact-submit-btn');
    const submitText = document.getElementById('contact-submit-text');
    const submitIcon = document.getElementById('contact-submit-icon');
    const notification = document.getElementById('form-notification');

    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Basic HTML5 validation is handled, but check empty values just in case
        const name = document.getElementById('form-name').value.trim();
        const email = document.getElementById('form-email').value.trim();
        const subject = document.getElementById('form-subject').value.trim();
        const message = document.getElementById('form-message').value.trim();

        if (!name || !email || !subject || !message) return;

        // Set Loading State
        submitBtn.disabled = true;
        submitBtn.classList.add('opacity-75', 'cursor-not-allowed');
        submitText.textContent = "Sending Message...";
        submitIcon.innerHTML = `
            <svg class="animate-spin h-5 w-5 text-cyan-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
        `;

        // Simulate network request (1.5 seconds)
        setTimeout(() => {
            // Restore button state
            submitBtn.disabled = false;
            submitBtn.classList.remove('opacity-75', 'cursor-not-allowed');
            submitText.textContent = "Send Message";
            submitIcon.innerHTML = `
                <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd" />
                </svg>
            `;

            // Display floating toast success notification
            showNotification(`Thank you, ${name}! Your message has been sent successfully. Saurabh will get back to you shortly.`, 'success');
            
            // Reset Form
            contactForm.reset();
        }, 1500);
    });

    function showNotification(msg, type) {
        notification.querySelector('.notif-message').textContent = msg;
        notification.classList.remove('translate-y-20', 'opacity-0', 'pointer-events-none');
        notification.classList.add('translate-y-0', 'opacity-100');

        // Automatically hide after 5 seconds
        setTimeout(() => {
            notification.classList.remove('translate-y-0', 'opacity-100');
            notification.classList.add('translate-y-20', 'opacity-0', 'pointer-events-none');
        }, 5000);
    }
    
    // Add close listener for notification
    const closeNotifBtn = document.getElementById('close-notif-btn');
    if (closeNotifBtn) {
        closeNotifBtn.addEventListener('click', () => {
            notification.classList.remove('translate-y-0', 'opacity-100');
            notification.classList.add('translate-y-20', 'opacity-0', 'pointer-events-none');
        });
    }
}

/* 6. Scroll-to-Top Button */
function initScrollToTop() {
    const scrollToTopBtn = document.getElementById('scroll-to-top-btn');

    if (!scrollToTopBtn) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollToTopBtn.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
            scrollToTopBtn.classList.add('opacity-100', 'translate-y-0');
        } else {
            scrollToTopBtn.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
            scrollToTopBtn.classList.remove('opacity-100', 'translate-y-0');
        }
    });

    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

/* 7. Mock IDE Interactive Tab Switching */
function initMockIDE() {
    const javaBtn = document.getElementById('tab-java-btn');
    const pythonBtn = document.getElementById('tab-python-btn');
    const javaCode = document.getElementById('code-java');
    const pythonCode = document.getElementById('code-python');

    if (!javaBtn || !pythonBtn || !javaCode || !pythonCode) return;

    javaBtn.addEventListener('click', () => {
        // Set active classes for Java tab button
        javaBtn.classList.remove('inactive-tab');
        javaBtn.classList.add('active-tab');
        javaBtn.style.borderBottomColor = 'transparent';

        // Set inactive classes for Python tab button
        pythonBtn.classList.remove('active-tab');
        pythonBtn.classList.add('inactive-tab');

        // Show Java code, hide Python code
        javaCode.classList.remove('hidden');
        pythonCode.classList.add('hidden');
    });

    pythonBtn.addEventListener('click', () => {
        // Set active classes for Python tab button
        pythonBtn.classList.remove('inactive-tab');
        pythonBtn.classList.add('active-tab');
        pythonBtn.style.borderBottomColor = 'transparent';

        // Set inactive classes for Java tab button
        javaBtn.classList.remove('active-tab');
        javaBtn.classList.add('inactive-tab');

        // Show Python code, hide Java code
        pythonCode.classList.remove('hidden');
        javaCode.classList.add('hidden');
    });
}


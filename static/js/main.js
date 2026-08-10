// Respect reduced motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Theme toggle (light/dark)
(function() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const storedTheme = localStorage.getItem('theme');
    const initialTheme = storedTheme || (prefersDark ? 'dark' : 'light');

    const applyTheme = (theme) => {
        document.body.classList.toggle('light-theme', theme === 'light');
        const icon = themeToggle.querySelector('i');
        if (icon) {
            icon.className = theme === 'light' ? 'bi bi-sun-fill' : 'bi bi-moon-fill';
        }
        themeToggle.setAttribute('aria-label', theme === 'light' ? 'Cambiar a tema oscuro' : 'Cambiar a tema claro');
    };

    applyTheme(initialTheme);

    themeToggle.addEventListener('click', () => {
        const newTheme = document.body.classList.contains('light-theme') ? 'dark' : 'light';
        applyTheme(newTheme);
        localStorage.setItem('theme', newTheme);
    });
})();

// Scroll Progress Bar & Enhanced Navigation
(function() {
    const progressBar = document.getElementById('progressBar');
    const navbar = document.querySelector('.navbar');
    const backToTopButton = document.getElementById('backToTop');

    function updateScrollProgress() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrolled = (window.scrollY / documentHeight) * 100;

        if (progressBar) {
            progressBar.style.width = Math.min(scrolled, 100) + '%';
        }

        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('navbar-scrolled');
            } else {
                navbar.classList.remove('navbar-scrolled');
            }
        }

        if (backToTopButton) {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        }
    }

    if (backToTopButton) {
        backToTopButton.addEventListener('click', function() {
            window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        });
    }

    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();
})();

// Active Navbar Link on Scroll (IntersectionObserver)
(function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            navLinks.forEach(link => {
                link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
        });
    }, {
        rootMargin: '-40% 0px -55% 0px',
        threshold: 0
    });

    sections.forEach(section => observer.observe(section));
})();

// Smooth scroll for anchor links
(function() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });

                    const navbarCollapse = document.querySelector('.navbar-collapse');
                    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                        const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                        bsCollapse.hide();
                    }
                }
            }
        });
    });
})();

// Hero animations
(function() {
    if (prefersReducedMotion) return;

    const heroTitle = document.querySelector('.hero-title');
    const lastname = document.querySelector('.lastname');

    if (!heroTitle) return;

    heroTitle.style.opacity = '0';
    heroTitle.style.animation = 'fadeInUp 1s cubic-bezier(0.4, 0, 0.2, 1) forwards';
    if (lastname) {
        lastname.style.opacity = '0';
        lastname.style.animation = 'fadeInUp 1s cubic-bezier(0.4, 0, 0.2, 1) 0.2s forwards';
    }
})();

// Typewriter effect
(function() {
    const typewriter = document.getElementById('typewriter');
    if (!typewriter || prefersReducedMotion) return;

    const roles = ['Python Developer', 'FastAPI Enthusiast', 'Web Scraper Builder', 'Desktop App Creator', 'Flutter Explorer'];
    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function type() {
        const current = roles[roleIndex];

        if (!deleting) {
            charIndex++;
            typewriter.textContent = current.slice(0, charIndex);
            if (charIndex === current.length) {
                deleting = true;
                setTimeout(type, 1600);
                return;
            }
        } else {
            charIndex--;
            typewriter.textContent = current.slice(0, charIndex);
            if (charIndex === 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
            }
        }
        setTimeout(type, deleting ? 40 : 90);
    }

    setTimeout(type, 500);
})();

// Intersection Observer for scroll reveal + skill bars
(function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const element = entry.target;

            if (element.classList.contains('section-fade')) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            } else if (element.classList.contains('card')) {
                const delay = Array.from(element.parentNode.children).indexOf(element) * 0.1;
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, delay * 1000);
            } else if (element.classList.contains('skill-bar-fill')) {
                element.style.width = element.dataset.level + '%';
            }

            observer.unobserve(element);
        });
    }, observerOptions);

    function initializeAnimations() {
        document.querySelectorAll('.section-fade').forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
            section.style.transition = 'opacity 0.8s cubic-bezier(0.4, 0, 0.2, 1), transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            observer.observe(section);
        });

        document.querySelectorAll('.card').forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px) scale(0.95)';
            card.style.transition = `opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s, transform 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;
            observer.observe(card);
        });

        document.querySelectorAll('.skill-bar-fill').forEach(bar => {
            bar.style.width = '0';
            observer.observe(bar);
        });
    }

    if (prefersReducedMotion) {
        document.querySelectorAll('.section-fade, .card').forEach(el => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
        document.querySelectorAll('.skill-bar-fill').forEach(bar => {
            bar.style.width = bar.dataset.level + '%';
        });
        return;
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initializeAnimations);
    } else {
        initializeAnimations();
    }
})();

// Contact form
(function() {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    const submitBtn = document.getElementById('contactSubmit');

    if (!form || !status) return;

    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const message = form.message.value.trim();

        if (!name || !email || !message) {
            status.className = 'form-status error';
            status.textContent = 'Please fill in all fields.';
            return;
        }

        status.className = 'form-status';
        status.textContent = '';
        submitBtn.disabled = true;

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, message })
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.detail || 'Something went wrong');

            status.className = 'form-status success';
            status.textContent = 'Message sent successfully. Thank you!';
            form.reset();
        } catch (err) {
            status.className = 'form-status error';
            status.textContent = 'There was an error sending your message. Please try again.';
        } finally {
            submitBtn.disabled = false;
        }
    });
})();

// Copy email to clipboard
(function() {
    const copyBtn = document.getElementById('copyEmail');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', async function() {
        const email = 'marvin_zuniga19@outlook.com';
        const icon = copyBtn.querySelector('i');

        try {
            await navigator.clipboard.writeText(email);
            if (icon) {
                icon.className = 'bi bi-check-lg';
            }
            copyBtn.innerHTML = '<i class="bi bi-check-lg"></i> Copied!';
            setTimeout(() => {
                copyBtn.innerHTML = '<i class="bi bi-clipboard"></i> Copy';
            }, 2000);
        } catch (err) {
            const temp = document.createElement('textarea');
            temp.value = email;
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            document.body.removeChild(temp);
            copyBtn.innerHTML = '<i class="bi bi-check-lg"></i> Copied!';
            setTimeout(() => {
                copyBtn.innerHTML = '<i class="bi bi-clipboard"></i> Copy';
            }, 2000);
        }
    });
})();

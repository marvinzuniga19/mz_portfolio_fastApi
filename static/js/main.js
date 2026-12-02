// Respect reduced motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Theme toggle (light/dark)
(function() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    const storedTheme = localStorage.getItem('theme');
    const initialTheme = storedTheme || 'dark';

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
    heroTitle.style.animation = 'fadeInUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards';
    if (lastname) {
        lastname.style.opacity = '0';
        lastname.style.animation = 'fadeInUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) 0.1s forwards';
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

    setTimeout(type, 200);
})();

// Intersection Observer for scroll reveal + skill bars
(function() {
    const revealElements = document.querySelectorAll('.section-fade, .card');
    const skillBars = document.querySelectorAll('.skill-bar-fill');

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
        skillBars.forEach(bar => {
            bar.style.width = bar.dataset.level + '%';
        });
        return;
    }

    const observer = new IntersectionObserver(function(entries, currentObserver) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const element = entry.target;
            if (element.classList.contains('skill-bar-fill')) {
                element.style.width = element.dataset.level + '%';
            } else {
                element.classList.add('is-visible');
            }
            currentObserver.unobserve(element);
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(element => {
        element.classList.add('scroll-reveal');

        if (element.classList.contains('card')) {
            const siblings = Array.from(element.parentElement.children).filter(child => child.classList.contains('card'));
            const stagger = siblings.indexOf(element) % 4;
            element.style.setProperty('--reveal-delay', `${stagger * 70}ms`);
        }

        observer.observe(element);
    });

    skillBars.forEach(bar => {
        bar.style.width = '0';
        observer.observe(bar);
    });
})();

// Contact form
(function() {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    const submitBtn = document.getElementById('contactSubmit');

    if (!form || !status) return;

    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        const name = form.elements.namedItem('name').value.trim();
        const email = form.elements.namedItem('email').value.trim();
        const message = form.elements.namedItem('message').value.trim();

        if (!name || !email || !message) {
            status.className = 'form-status error';
            status.textContent = 'Por favor, completa todos los campos.';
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
            if (!response.ok) throw new Error(data.detail || 'Ocurrió un error.');

            status.className = 'form-status success';
            status.textContent = 'Mensaje enviado correctamente. ¡Gracias!';
            form.reset();
        } catch (err) {
            status.className = 'form-status error';
            status.textContent = 'No se pudo enviar el mensaje. Inténtalo de nuevo.';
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
            copyBtn.innerHTML = '<i class="bi bi-check-lg"></i> ¡Copiado!';
            setTimeout(() => {
                copyBtn.innerHTML = '<i class="bi bi-clipboard"></i> Copiar';
            }, 2000);
        } catch (err) {
            const temp = document.createElement('textarea');
            temp.value = email;
            document.body.appendChild(temp);
            temp.select();
            document.execCommand('copy');
            document.body.removeChild(temp);
            copyBtn.innerHTML = '<i class="bi bi-check-lg"></i> ¡Copiado!';
            setTimeout(() => {
                copyBtn.innerHTML = '<i class="bi bi-clipboard"></i> Copiar';
            }, 2000);
        }
    });
})();

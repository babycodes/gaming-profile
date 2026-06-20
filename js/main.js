/* =========================================
   DAUS GAMING - Main JavaScript
   Interactive features & animations
   ========================================= */

(function () {
    'use strict';

    // =========================================
    // DOM ready helper
    // =========================================
    function ready(fn) {
        if (document.readyState !== 'loading') {
            fn();
        } else {
            document.addEventListener('DOMContentLoaded', fn);
        }
    }

    // =========================================
    // Cursor glow
    // =========================================
    function initCursorGlow() {
        const glow = document.getElementById('cursorGlow');
        if (!glow || window.matchMedia('(max-width: 768px)').matches) return;

        let mouseX = 0, mouseY = 0;
        let glowX = 0, glowY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        function animate() {
            // Smooth follow
            glowX += (mouseX - glowX) * 0.15;
            glowY += (mouseY - glowY) * 0.15;
            glow.style.left = glowX + 'px';
            glow.style.top = glowY + 'px';
            requestAnimationFrame(animate);
        }
        animate();
    }

    // =========================================
    // Navbar scroll behavior
    // =========================================
    function initNavbar() {
        const navbar = document.getElementById('navbar');
        const navToggle = document.getElementById('navToggle');
        const navMenu = document.getElementById('navMenu');
        const navLinks = document.querySelectorAll('.nav-link');

        if (!navbar) return;

        // Add scrolled class
        function handleScroll() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();

        // Mobile toggle
        if (navToggle) {
            navToggle.addEventListener('click', () => {
                navToggle.classList.toggle('active');
                navMenu.classList.toggle('active');
            });
        }

        // Close mobile menu on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navToggle.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Active link on scroll
        const sections = document.querySelectorAll('section[id]');
        function setActiveLink() {
            const scrollPos = window.scrollY + 120;
            sections.forEach(section => {
                const top = section.offsetTop;
                const height = section.offsetHeight;
                const id = section.getAttribute('id');
                const link = document.querySelector(`.nav-link[href="#${id}"]`);

                if (link) {
                    if (scrollPos >= top && scrollPos < top + height) {
                        navLinks.forEach(l => l.classList.remove('active'));
                        link.classList.add('active');
                    }
                }
            });
        }
        window.addEventListener('scroll', setActiveLink, { passive: true });
    }

    // =========================================
    // Hero particles
    // =========================================
    function initHeroParticles() {
        const container = document.getElementById('heroParticles');
        if (!container) return;

        const colors = ['#7c3aed', '#ec4899', '#06b6d4', '#f59e0b', '#10b981'];

        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('span');
            particle.className = 'hero-particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 8 + 's';
            particle.style.animationDuration = (6 + Math.random() * 4) + 's';
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            particle.style.width = (4 + Math.random() * 6) + 'px';
            particle.style.height = particle.style.width;
            container.appendChild(particle);
        }
    }

    // =========================================
    // Counter animation
    // =========================================
    function animateCounter(element, target, duration) {
        const start = 0;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(start + (target - start) * eased);
            element.textContent = current.toLocaleString();

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = target.toLocaleString();
            }
        }
        requestAnimationFrame(update);
    }

    function initCounters() {
        const counters = document.querySelectorAll('[data-target]');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.dataset.animated) {
                    entry.target.dataset.animated = 'true';
                    const target = parseInt(entry.target.dataset.target);
                    animateCounter(entry.target, target, 2000);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => observer.observe(counter));
    }

    // =========================================
    // Scroll reveal animations
    // =========================================
    function initScrollReveal() {
        const revealElements = [
            ...document.querySelectorAll('.about-card, .game-card, .stat-card, .trophy, .section-header, .story-card')
        ];

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    // Add staggered delay based on position within parent
                    const parent = entry.target.parentElement;
                    if (parent) {
                        const siblings = Array.from(parent.children).filter(c => revealElements.includes(c));
                        const idx = siblings.indexOf(entry.target);
                        entry.target.style.transitionDelay = (idx * 100) + 'ms';
                    }
                    entry.target.classList.add('fade-in', 'visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

        revealElements.forEach(el => {
            el.classList.add('fade-in');
            observer.observe(el);
        });
    }

    // =========================================
    // Stat bars animation
    // =========================================
    function initStatBars() {
        const bars = document.querySelectorAll('.stat-bar');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.dataset.animated) {
                    entry.target.dataset.animated = 'true';
                    const percent = entry.target.dataset.percent;
                    setTimeout(() => {
                        entry.target.style.width = percent + '%';
                    }, 200);
                }
            });
        }, { threshold: 0.5 });

        bars.forEach(bar => observer.observe(bar));
    }

    // =========================================
    // Tilt effect for game cards
    // =========================================
    function initTiltEffect() {
        const cards = document.querySelectorAll('.game-card');
        if (window.matchMedia('(max-width: 768px)').matches) return;

        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;

                card.style.transform = `translateY(-10px) perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    // =========================================
    // Trophy click celebration
    // =========================================
    function initTrophyClicks() {
        const trophies = document.querySelectorAll('.trophy');
        trophies.forEach(trophy => {
            trophy.addEventListener('click', () => {
                if (trophy.classList.contains('unlocked')) {
                    // Shake and create confetti
                    trophy.classList.add('shake');
                    setTimeout(() => trophy.classList.remove('shake'), 500);
                    createConfetti(trophy);
                } else {
                    trophy.classList.add('shake');
                    setTimeout(() => trophy.classList.remove('shake'), 500);
                }
            });
        });
    }

    function createConfetti(element) {
        const rect = element.getBoundingClientRect();
        const colors = ['#7c3aed', '#ec4899', '#06b6d4', '#f59e0b', '#10b981', '#ef4444'];
        const count = 20;

        for (let i = 0; i < count; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = (rect.left + rect.width / 2) + 'px';
            confetti.style.top = (rect.top + rect.height / 2) + 'px';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDuration = (2 + Math.random() * 2) + 's';
            confetti.style.animationDelay = (Math.random() * 0.3) + 's';
            confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
            confetti.style.width = (6 + Math.random() * 8) + 'px';
            confetti.style.height = confetti.style.width;
            document.body.appendChild(confetti);
            setTimeout(() => confetti.remove(), 4000);
        }
    }

    // =========================================
    // Game card button interaction
    // =========================================
    function initGameCardButtons() {
        const buttons = document.querySelectorAll('.btn-card');
        const messages = {
            freefire: '🔥 Booyah! Mendarat di Bermuda... Mabar seru!',
            blockblast: '🧩 Waktunya combo! +999 poin masuk!',
            roblox: '🟦 oof! Ayo bangun sesuatu yang keren!',
        };

        buttons.forEach((btn, idx) => {
            btn.addEventListener('click', () => {
                const card = btn.closest('.game-card');
                const gameType = card.dataset.game;
                const message = messages[gameType] || '🎮 Memuat yang keren!';

                showNotification(message);
                createConfetti(btn);
                btn.style.transform = 'scale(0.95)';
                setTimeout(() => { btn.style.transform = ''; }, 150);
            });
        });
    }

    // =========================================
    // Notification
    // =========================================
    function showNotification(text) {
        const notif = document.getElementById('notification');
        const notifText = notif.querySelector('.notification-text');
        if (!notif) return;

        notifText.textContent = text;
        notif.classList.add('show');

        clearTimeout(window._notifTimer);
        window._notifTimer = setTimeout(() => {
            notif.classList.remove('show');
        }, 3000);
    }

    // =========================================
    // Contact form
    // =========================================
    function initContactForm() {
        const form = document.getElementById('contactForm');
        if (!form) return;

        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = form.name.value.trim();
            const message = form.message.value.trim();

            if (!name || !message) {
                showNotification('⚠️ Harap isi semua kolom ya!');
                return;
            }

            // Simulate sending
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = '<span>Mengirim...</span><span class="btn-icon">⏳</span>';
            submitBtn.disabled = true;

            setTimeout(() => {
                showNotification(`🎉 Keren, ${name}! Pesan diterima! Mabar segera ya!`);
                form.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                createConfetti(submitBtn);
            }, 1200);
        });
    }

    // =========================================
    // Parallax for hero character
    // =========================================
    function initParallax() {
        const character = document.querySelector('.character-avatar');
        const heroContent = document.querySelector('.hero-content');
        if (!character || window.matchMedia('(max-width: 900px)').matches) return;

        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                character.style.transform = `translateY(${scrolled * 0.15}px)`;
                if (heroContent) {
                    heroContent.style.transform = `translateY(${scrolled * 0.08}px)`;
                    heroContent.style.opacity = 1 - (scrolled / 800);
                }
            }
        }, { passive: true });
    }

    // =========================================
    // Easter egg - Konami code
    // =========================================
    function initEasterEgg() {
        const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
        let konamiIndex = 0;

        document.addEventListener('keydown', (e) => {
            if (e.key === konamiCode[konamiIndex]) {
                konamiIndex++;
                if (konamiIndex === konamiCode.length) {
                    activateSecretMode();
                    konamiIndex = 0;
                }
            } else {
                konamiIndex = 0;
            }
        });
    }

    function activateSecretMode() {
        showNotification('🌟 MODE RAHASIA AKTIF! Kamu menemukan easter egg! GG! 🌟');
        // Mega confetti
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                const btn = document.querySelector('.btn-primary');
                if (btn) createConfetti(btn);
            }, i * 300);
        }
    }

    // =========================================
    // Smooth scroll for anchor links
    // =========================================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                if (href === '#') return;

                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    // =========================================
    // Initialize everything
    // =========================================
    ready(() => {
        initCursorGlow();
        initNavbar();
        initHeroParticles();
        initCounters();
        initScrollReveal();
        initStatBars();
        initTiltEffect();
        initTrophyClicks();
        initGameCardButtons();
        initContactForm();
        initParallax();
        initEasterEgg();
        initSmoothScroll();

        // Console message for curious kids :)
        console.log('%c🎮 DAUS GAMING 🎮', 'font-size: 30px; font-weight: bold; background: linear-gradient(135deg, #7c3aed, #ec4899); -webkit-background-clip: text; color: transparent;');
        console.log('%cHalo teman gamer! 👋', 'font-size: 16px; color: #a78bfa;');
        console.log('%cCoba kode Konami: ↑ ↑ ↓ ↓ ← → ← → B A', 'font-size: 12px; color: #06b6d4;');
        console.log('%cBuat kejutan rahasia! 🌟', 'font-size: 12px; color: #f59e0b;');
    });

})();

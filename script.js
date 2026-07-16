document.addEventListener('DOMContentLoaded', () => {

    // ── Navbar scroll ──────────────────────────────────
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    });

    // ── Hamburger menu ─────────────────────────────────
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
        navLinks.querySelectorAll('a').forEach(a =>
            a.addEventListener('click', () => navLinks.classList.remove('open'))
        );
        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !navLinks.contains(e.target))
                navLinks.classList.remove('open');
        });
    }

    // ── Catálogo: Ver más / Ver menos ──────────────────
    const grid     = document.getElementById('catalogGrid');
    const btnMas   = document.getElementById('btnVerMas');
    const btnMenos = document.getElementById('btnVerMenos');
    if (btnMas && btnMenos && grid) {
        btnMas.addEventListener('click', () => {
            grid.classList.add('expanded');
            btnMas.classList.add('hidden');
            btnMenos.classList.remove('hidden');
        });
        btnMenos.addEventListener('click', () => {
            grid.classList.remove('expanded');
            btnMenos.classList.add('hidden');
            btnMas.classList.remove('hidden');
            document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth' });
        });
    }

    // ── FAQ Accordion ──────────────────────────────────
    document.querySelectorAll('.faq-q').forEach(btn => {
        btn.addEventListener('click', () => {
            const ans = btn.nextElementSibling;
            const open = btn.classList.contains('active');
            // cerrar todos
            document.querySelectorAll('.faq-q').forEach(b => {
                b.classList.remove('active');
                b.nextElementSibling.style.maxHeight = null;
            });
            if (!open) {
                btn.classList.add('active');
                ans.style.maxHeight = ans.scrollHeight + 'px';
            }
        });
    });

    // ── Formulario → WhatsApp ──────────────────────────
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const name     = document.getElementById('f-name').value.trim();
            const phone    = document.getElementById('f-phone').value.trim();
            const interest = document.getElementById('f-interest').value;
            const msg      = document.getElementById('f-msg').value.trim();

            if (!name || !phone) {
                alert('Por favor completá tu nombre y teléfono.');
                return;
            }
            const text = `Hola, me contacto desde bianchiautomotores.com\nNombre: ${name}\nTeléfono: ${phone}\nConsulta: ${interest || 'General'}${msg ? '\nMensaje: ' + msg : ''}`;
            window.open(`https://wa.me/5493814670641?text=${encodeURIComponent(text)}`, '_blank');
        });
    }

    // ── AOS (scroll animations) ────────────────────────
    const aosEls = document.querySelectorAll('[data-aos]');
    if (aosEls.length) {
        const obs = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('aos-visible');
                    obs.unobserve(e.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
        aosEls.forEach(el => obs.observe(el));
    }

});

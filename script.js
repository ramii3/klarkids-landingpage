// KlarKids Landing Page
// Kein Tracking, keine Cookies, keine externen Skripte.
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', function () {
    // ------------------------------------------------------------
    // Mobiles Menü
    // ------------------------------------------------------------
    var menuBtn = document.getElementById('menuBtn');
    var navLinks = document.getElementById('navLinks');

    if (menuBtn && navLinks) {
        var setOpen = function (open) {
            navLinks.classList.toggle('open', open);
            menuBtn.setAttribute('aria-expanded', String(open));
            menuBtn.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
        };

        menuBtn.addEventListener('click', function () {
            setOpen(!navLinks.classList.contains('open'));
        });

        navLinks.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () { setOpen(false); });
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') setOpen(false);
        });
    }

    // ------------------------------------------------------------
    // Store-Link, der noch fehlt: Hinweis statt toter Link
    // ------------------------------------------------------------
    document.querySelectorAll('[data-missing-link]').forEach(function (link) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            alert('KlarFamily ist bald im App Store verfügbar. Bis dahin findest du die App bei Google Play.');
        });
    });

    // ------------------------------------------------------------
    // Elemente beim Scrollen einblenden
    // ------------------------------------------------------------
    var items = document.querySelectorAll('.reveal');

    if (!('IntersectionObserver' in window)) {
        items.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

        items.forEach(function (el) { observer.observe(el); });
    }

    // ------------------------------------------------------------
    // Aktuelles Jahr im Footer
    // ------------------------------------------------------------
    var year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
});

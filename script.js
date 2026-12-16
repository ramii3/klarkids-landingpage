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
    // Kanal-Tipps: Themen-Kacheln
    // Die Daten stehen in kanaele.js. Ein Klick auf eine Kachel zeigt
    // nur die Kanäle dieses Themas.
    // ------------------------------------------------------------
    var topicGrid = document.getElementById('topicGrid');
    var topicPanelsBox = document.getElementById('topicPanels');
    var themen = window.KANAL_THEMEN || [];

    var esc = function (s) {
        return String(s == null ? '' : s)
            .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    };

    // Nur echte Web-Adressen als Link zulassen.
    var safeLink = function (url) {
        return /^https?:\/\//i.test(url || '') ? url : '#';
    };

    // Aus https://www.youtube.com/@name wird "@name".
    var handleOf = function (url) {
        var m = /youtube\.com\/(@[^\/?#]+)/i.exec(url || '');
        return m ? decodeURIComponent(m[1]) : '';
    };

    if (topicGrid && topicPanelsBox) {
        topicGrid.innerHTML = themen.map(function (t) {
            var n = (t.kanaele || []).length;
            return '<li><a class="topic-tile" href="#thema-' + esc(t.id) + '" data-topic="' + esc(t.id) + '" style="--tile: ' + esc(t.farbe) + '">' +
                '<span class="topic-emoji" aria-hidden="true">' + esc(t.emoji) + '</span>' +
                '<span class="topic-title">' + esc(t.titel) + '</span>' +
                '<span class="topic-hook">' + esc(t.satz) + '</span>' +
                '<span class="topic-count">' + (n === 1 ? '1 Kanal' : n + ' Kanäle') + ' ansehen →</span>' +
                '</a></li>';
        }).join('');

        topicPanelsBox.innerHTML = themen.map(function (t) {
            var cards = (t.kanaele || []).map(function (k) {
                var meta = [handleOf(k.link), k.alter].filter(Boolean).join(' · ');
                return '<li><a class="topic-channel" href="' + esc(safeLink(k.link)) + '" target="_blank" rel="noopener">' +
                    '<span class="topic-channel-icon" aria-hidden="true" style="--tile: ' + esc(t.farbe) + '">' + esc(t.emoji) + '</span>' +
                    '<span class="topic-channel-body">' +
                    '<span class="topic-channel-name">' + esc(k.name) + '</span>' +
                    '<span class="topic-channel-meta">' + esc(meta) + '</span>' +
                    '<span class="topic-channel-text">' + esc(k.text) + '</span>' +
                    '<span class="topic-channel-open">Auf YouTube ansehen ↗</span>' +
                    '</span></a></li>';
            }).join('');
            return '<div class="topic-panel" id="thema-' + esc(t.id) + '" data-panel="' + esc(t.id) + '">' +
                '<div class="topic-panel-head" style="--tile: ' + esc(t.farbe) + '">' +
                '<a class="topic-back" href="#kanaele">← Alle Themen</a>' +
                '<span class="topic-panel-emoji" aria-hidden="true">' + esc(t.emoji) + '</span>' +
                '<h3>' + esc(t.titel) + '</h3><p>' + esc(t.satz) + '</p></div>' +
                '<ul class="topic-channels">' + cards + '</ul>' +
                '<div class="channel-cta"><p>' + esc(t.titel) + ' – ohne dass der Algorithmus dazwischenfunkt.</p>' +
                '<a href="#download" class="btn">Jetzt loslegen mit KlarKids <span aria-hidden="true">→</span></a></div>' +
                '</div>';
        }).join('');
    }

    var topicPanels = Array.prototype.slice.call(document.querySelectorAll('.topic-panel'));

    var showTopic = function (id, scroll) {
        var found = false;
        topicPanels.forEach(function (panel) {
            var active = panel.getAttribute('data-panel') === id;
            panel.hidden = !active;
            if (active) found = true;
        });
        if (topicGrid) topicGrid.hidden = found;
        var section = document.getElementById('kanaele');
        if (section && scroll) section.scrollIntoView({ block: 'start' });
        var active = found && document.querySelector('[data-panel="' + id + '"] h3');
        if (active) { active.setAttribute('tabindex', '-1'); active.focus({ preventScroll: true }); }
    };

    if (topicPanels.length) {
        showTopic(null);
        document.querySelectorAll('.topic-tile').forEach(function (tile) {
            tile.addEventListener('click', function (e) {
                e.preventDefault();
                showTopic(tile.getAttribute('data-topic'), true);
            });
        });
        document.querySelectorAll('.topic-back').forEach(function (back) {
            back.addEventListener('click', function (e) {
                e.preventDefault();
                var current = back.closest('.topic-panel').getAttribute('data-panel');
                showTopic(null, true);
                var tile = document.querySelector('.topic-tile[data-topic="' + current + '"]');
                if (tile) tile.focus({ preventScroll: true });
            });
        });
    }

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

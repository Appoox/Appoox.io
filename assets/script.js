/* Shared behaviour: theme toggle + mobile navigation.
   The theme itself is resolved by an inline script in each <head> so it lands
   before first paint; this file only wires up the control. */
(function () {
    'use strict';

    var root = document.documentElement;
    var header = document.getElementById('siteHeader');
    var navToggle = document.getElementById('navToggle');
    var themeToggle = document.getElementById('themeToggle');
    var themeIcon = document.getElementById('themeIcon');

    /* ---- Theme ---- */

    function syncThemeButton() {
        var isDark = root.getAttribute('data-theme') === 'dark';
        if (themeIcon) themeIcon.textContent = isDark ? '☾' : '☀';
        if (themeToggle) {
            themeToggle.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
        }
    }

    if (themeToggle) {
        syncThemeButton();
        themeToggle.addEventListener('click', function () {
            var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            try { localStorage.setItem('theme', next); } catch (e) {}
            syncThemeButton();
        });
    }

    /* ---- Mobile navigation ---- */

    if (header && navToggle) {
        var closeNav = function () {
            header.classList.remove('is-open');
            navToggle.setAttribute('aria-expanded', 'false');
            navToggle.setAttribute('aria-label', 'Open menu');
        };

        navToggle.addEventListener('click', function () {
            var open = header.classList.toggle('is-open');
            navToggle.setAttribute('aria-expanded', String(open));
            navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') closeNav();
        });

        document.addEventListener('click', function (e) {
            if (!header.classList.contains('is-open')) return;
            if (e.target.closest('.nav-list a')) { closeNav(); return; }
            if (!e.target.closest('.site-header')) closeNav();
        });
    }

    /* ---- Footer year ---- */

    var year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
})();

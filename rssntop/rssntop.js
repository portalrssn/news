/* RSSN Top — equivalente ao topbar-rssn-ctrl.js + script inline da rssnbar.html */
(function () {
  'use strict';

  function notifyHeight() {
    var nav = document.querySelector('.custom-nav');
    var links = document.getElementById('nav-links');
    var height = nav ? nav.offsetHeight : 40;
    if (links && links.classList.contains('active')) {
      height += links.scrollHeight;
    }
    if (window.parent && window.parent !== window) {
      window.parent.postMessage(
        { type: 'rssntop-height', height: height },
        '*'
      );
    }
  }

  function toggleMenu() {
    var links = document.getElementById('nav-links');
    var toggle = document.getElementById('menu-toggle');
    if (!links) return;
    var open = links.classList.toggle('active');
    links.classList.toggle('open', open);
    if (toggle) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    }
    notifyHeight();
  }

  // Compatível com o onclick="toggleMenu()" da barra original.
  window.toggleMenu = toggleMenu;

  document.addEventListener('DOMContentLoaded', function () {
    var toggle = document.getElementById('menu-toggle');
    var links = document.getElementById('nav-links');
    if (toggle) toggle.addEventListener('click', toggleMenu);
    if (links) {
      links.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          links.classList.remove('active');
          links.classList.remove('open');
          if (toggle) toggle.setAttribute('aria-expanded', 'false');
          notifyHeight();
        });
      });
    }
    notifyHeight();
  });

  window.addEventListener('resize', notifyHeight);
  window.addEventListener('load', notifyHeight);
})();

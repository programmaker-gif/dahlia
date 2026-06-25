/**
 * Mobile menu toggle, outside-click close, and nav-link close behavior.
 */
function initMobileMenu() {
  const toggle = document.getElementById('mobile-menu');
  const menu = document.getElementById('nav-menu');

  if (!toggle || !menu) return;

  toggle.addEventListener('click', function () {
    menu.classList.toggle('active');
  });

  document.addEventListener('click', function (event) {
    if (!menu.contains(event.target) && !toggle.contains(event.target)) {
      menu.classList.remove('active');
    }
  });

  document.querySelectorAll('.nav-menu a').forEach(function (link) {
    link.addEventListener('click', function () {
      menu.classList.remove('active');
    });
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initMobileMenu };
}

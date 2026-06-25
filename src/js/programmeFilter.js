/**
 * Programme filter: filters programme cards by category and handles smooth
 * scroll to programme detail sections.
 */
function initProgrammeFilter() {
  var buttons = document.querySelectorAll('.filter-btn');
  var cards = document.querySelectorAll('.programme-card');

  buttons.forEach(function (button) {
    button.addEventListener('click', function () {
      buttons.forEach(function (btn) {
        btn.classList.remove('active');
      });
      this.classList.add('active');

      var filter = this.getAttribute('data-filter');

      cards.forEach(function (card) {
        var categories = card.getAttribute('data-category');
        if (filter === 'all' || categories.includes(filter)) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

function initSmoothScroll() {
  document.querySelectorAll('.programme-card .btn').forEach(function (button) {
    button.addEventListener('click', function (e) {
      e.preventDefault();
      var targetId = this.getAttribute('href');
      var targetSection = document.querySelector(targetId);

      if (targetSection) {
        window.scrollTo({
          top: targetSection.offsetTop - 100,
          behavior: 'smooth'
        });
      }
    });
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initProgrammeFilter, initSmoothScroll };
}

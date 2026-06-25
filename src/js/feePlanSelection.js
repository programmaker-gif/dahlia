/**
 * Fee plan selection: shows confirmation alert with plan details and redirects
 * to the admission page.
 */
function initFeePlanSelection() {
  document.querySelectorAll('.pricing-card .btn').forEach(function (button) {
    button.addEventListener('click', function (e) {
      e.preventDefault();

      var card = this.closest('.pricing-card');
      var planName = card.querySelector('.plan-name').textContent;
      var totalAmount = card.querySelector('.total-amount').textContent;

      alert(
        'You have selected the ' + planName +
        '\nTotal: ' + totalAmount +
        '\n\nYou will be redirected to the admission page to complete your application.'
      );

      setTimeout(function () {
        window.location.href = 'admission.html';
      }, 1500);
    });
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initFeePlanSelection };
}

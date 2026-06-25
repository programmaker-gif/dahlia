/* ============================================
   Dahlia Language Centre - Shared Scripts
   ============================================ */

// Mobile Menu Toggle
document.getElementById('mobile-menu').addEventListener('click', function() {
  document.getElementById('nav-menu').classList.toggle('active');
});

// Close menu when clicking outside
document.addEventListener('click', function(event) {
  const menu = document.getElementById('nav-menu');
  const toggle = document.getElementById('mobile-menu');
  if (!menu.contains(event.target) && !toggle.contains(event.target)) {
    menu.classList.remove('active');
  }
});

// Close menu when clicking a link
document.querySelectorAll('.nav-menu a').forEach(function(link) {
  link.addEventListener('click', function() {
    document.getElementById('nav-menu').classList.remove('active');
  });
});

/**
 * Shared form submission handler.
 * @param {string} formId - The id of the form element.
 * @param {Object} options
 * @param {string} options.processingText - Text shown while processing (e.g. "Sending...")
 * @param {string} options.successButtonText - Text shown on success (e.g. "Message Sent!")
 * @param {string} options.successTitle - Modal title on success
 * @param {string} options.successMessage - Modal body text on success
 */
function initFormHandler(formId, options) {
  var form = document.getElementById(formId);
  if (!form) return;

  // Real-time validation
  form.querySelectorAll('input, select, textarea').forEach(function(field) {
    field.addEventListener('input', function() {
      if (this.value.trim()) {
        this.style.borderColor = '#27AE60';
      } else {
        this.style.borderColor = '#e0e0e0';
      }
    });
  });

  // Submit handler
  form.addEventListener('submit', function(e) {
    e.preventDefault();

    var requiredFields = this.querySelectorAll('[required]');
    var isValid = true;

    requiredFields.forEach(function(field) {
      if (!field.value.trim()) {
        field.style.borderColor = '#e74c3c';
        isValid = false;
      } else {
        field.style.borderColor = '#e0e0e0';
      }
    });

    if (!isValid) {
      alert('Please fill in all required fields marked with *');
      return;
    }

    var submitBtn = this.querySelector('button[type="submit"]');
    var originalText = submitBtn.innerHTML;

    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> ' + options.processingText;
    submitBtn.disabled = true;

    var formRef = this;
    setTimeout(function() {
      submitBtn.innerHTML = '<i class="fas fa-check"></i> ' + options.successButtonText;
      submitBtn.style.background = 'var(--color-secondary)';

      var successModal = document.createElement('div');
      successModal.style.cssText =
        'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.8);' +
        'display:flex;align-items:center;justify-content:center;z-index:9999;';

      successModal.innerHTML =
        '<div style="background:white;padding:50px;border-radius:15px;max-width:500px;text-align:center;">' +
          '<div style="width:80px;height:80px;background:var(--color-secondary);border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 30px;">' +
            '<i class="fas fa-check" style="color:white;font-size:35px;"></i>' +
          '</div>' +
          '<h2 style="color:var(--color-primary);margin-bottom:15px;">' + options.successTitle + '</h2>' +
          '<p style="color:var(--color-text-light);margin-bottom:30px;">' + options.successMessage + '</p>' +
          '<button onclick="this.closest(\'div\').parentElement.remove()" style="background:var(--color-primary);color:white;border:none;padding:12px 35px;border-radius:10px;cursor:pointer;font-weight:600;">Close</button>' +
        '</div>';

      document.body.appendChild(successModal);

      setTimeout(function() {
        formRef.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        submitBtn.style.background = '';
        if (successModal.parentNode) successModal.remove();
      }, 3000);
    }, 2000);
  });
}

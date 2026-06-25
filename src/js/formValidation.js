/**
 * Shared form validation logic used by admission and contact forms.
 */

function validateRequiredFields(form) {
  var requiredFields = form.querySelectorAll('[required]');
  var isValid = true;

  requiredFields.forEach(function (field) {
    if (!field.value.trim()) {
      field.style.borderColor = '#e74c3c';
      isValid = false;
    } else {
      field.style.borderColor = '#e0e0e0';
    }
  });

  return isValid;
}

function applyRealtimeValidation(form) {
  form.querySelectorAll('input, select, textarea').forEach(function (field) {
    field.addEventListener('input', function () {
      if (this.value.trim()) {
        this.style.borderColor = '#27AE60';
      } else {
        this.style.borderColor = '#e0e0e0';
      }
    });
  });
}

function createSuccessModal(title, message) {
  var modal = document.createElement('div');
  modal.className = 'success-modal';
  modal.style.cssText =
    'position:fixed;top:0;left:0;right:0;bottom:0;' +
    'background:rgba(0,0,0,0.8);display:flex;align-items:center;' +
    'justify-content:center;z-index:9999;';

  modal.innerHTML =
    '<div style="background:white;padding:50px;border-radius:15px;' +
    'max-width:500px;text-align:center;">' +
    '<h2 style="color:var(--color-primary);margin-bottom:15px;">' + title + '</h2>' +
    '<p style="color:var(--color-text-light);margin-bottom:30px;">' + message + '</p>' +
    '<button class="modal-close-btn" style="background:var(--color-primary);' +
    'color:white;border:none;padding:12px 35px;border-radius:10px;' +
    'cursor:pointer;font-weight:600;">Close</button></div>';

  modal.querySelector('.modal-close-btn').addEventListener('click', function () {
    modal.remove();
  });

  return modal;
}

function initFormSubmission(formId, successTitle, successMessage) {
  var form = document.getElementById(formId);
  if (!form) return;

  applyRealtimeValidation(form);

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!validateRequiredFields(form)) {
      alert('Please fill in all required fields marked with *');
      return;
    }

    var submitBtn = form.querySelector('button[type="submit"]');
    var originalText = submitBtn.innerHTML;

    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    submitBtn.disabled = true;

    setTimeout(function () {
      submitBtn.innerHTML = '<i class="fas fa-check"></i> Submitted!';
      submitBtn.style.background = 'var(--color-secondary)';

      var modal = createSuccessModal(successTitle, successMessage);
      document.body.appendChild(modal);

      setTimeout(function () {
        form.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        submitBtn.style.background = '';
      }, 3000);
    }, 2000);
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    validateRequiredFields: validateRequiredFields,
    applyRealtimeValidation: applyRealtimeValidation,
    createSuccessModal: createSuccessModal,
    initFormSubmission: initFormSubmission
  };
}

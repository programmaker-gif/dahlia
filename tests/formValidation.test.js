const {
  validateRequiredFields,
  applyRealtimeValidation,
  createSuccessModal,
  initFormSubmission
} = require('../src/js/formValidation');

function setupAdmissionForm() {
  document.body.innerHTML = `
    <form id="admissionForm">
      <input type="text" class="form-input" placeholder="First name" required>
      <input type="text" class="form-input" placeholder="Last name" required>
      <input type="email" class="form-input" placeholder="Email" required>
      <input type="tel" class="form-input" placeholder="Phone">
      <select class="form-select" required>
        <option value="">Select</option>
        <option value="MY">Malaysia</option>
      </select>
      <textarea class="form-textarea" placeholder="Message"></textarea>
      <button type="submit">Submit Application</button>
    </form>
  `;
}

function setupContactForm() {
  document.body.innerHTML = `
    <form id="contactForm">
      <input type="text" class="form-input" placeholder="Name" required>
      <input type="email" class="form-input" placeholder="Email" required>
      <select class="form-select" required>
        <option value="">Select</option>
        <option value="general">General</option>
      </select>
      <textarea class="form-textarea" placeholder="Message" required></textarea>
      <button type="submit">Send Message</button>
    </form>
  `;
}

describe('validateRequiredFields', () => {
  beforeEach(() => setupAdmissionForm());

  test('returns false when required fields are empty', () => {
    const form = document.getElementById('admissionForm');
    const result = validateRequiredFields(form);
    expect(result).toBe(false);
  });

  test('marks empty required fields with red border', () => {
    const form = document.getElementById('admissionForm');
    validateRequiredFields(form);

    const requiredInputs = form.querySelectorAll('[required]');
    requiredInputs.forEach(function (field) {
      expect(field.style.borderColor).toBe('#e74c3c');
    });
  });

  test('returns true when all required fields are filled', () => {
    const form = document.getElementById('admissionForm');
    const inputs = form.querySelectorAll('input[required]');
    inputs[0].value = 'John';
    inputs[1].value = 'Doe';
    inputs[2].value = 'john@example.com';

    const select = form.querySelector('select[required]');
    select.value = 'MY';

    const result = validateRequiredFields(form);
    expect(result).toBe(true);
  });

  test('marks filled fields with default border', () => {
    const form = document.getElementById('admissionForm');
    const inputs = form.querySelectorAll('input[required]');
    inputs[0].value = 'John';
    inputs[1].value = 'Doe';
    inputs[2].value = 'john@example.com';

    const select = form.querySelector('select[required]');
    select.value = 'MY';

    validateRequiredFields(form);

    inputs.forEach(function (field) {
      expect(field.style.borderColor).toBe('#e0e0e0');
    });
  });

  test('returns false when only some required fields are filled', () => {
    const form = document.getElementById('admissionForm');
    const inputs = form.querySelectorAll('input[required]');
    inputs[0].value = 'John';
    // leave others empty

    const result = validateRequiredFields(form);
    expect(result).toBe(false);
  });

  test('treats whitespace-only values as empty', () => {
    const form = document.getElementById('admissionForm');
    const inputs = form.querySelectorAll('input[required]');
    inputs[0].value = '   ';
    inputs[1].value = '\t';
    inputs[2].value = ' \n ';

    const result = validateRequiredFields(form);
    expect(result).toBe(false);
  });

  test('non-required fields do not affect validation', () => {
    const form = document.getElementById('admissionForm');
    const inputs = form.querySelectorAll('input[required]');
    inputs[0].value = 'John';
    inputs[1].value = 'Doe';
    inputs[2].value = 'john@example.com';
    form.querySelector('select[required]').value = 'MY';
    // phone (not required) is empty — should still pass
    expect(validateRequiredFields(form)).toBe(true);
  });
});

describe('applyRealtimeValidation', () => {
  beforeEach(() => setupContactForm());

  test('sets green border when field receives non-empty input', () => {
    const form = document.getElementById('contactForm');
    applyRealtimeValidation(form);

    const input = form.querySelector('input[type="text"]');
    input.value = 'Test';
    input.dispatchEvent(new Event('input'));

    expect(input.style.borderColor).toBe('#27ae60');
  });

  test('sets default border when field is cleared', () => {
    const form = document.getElementById('contactForm');
    applyRealtimeValidation(form);

    const input = form.querySelector('input[type="text"]');
    input.value = 'Test';
    input.dispatchEvent(new Event('input'));
    expect(input.style.borderColor).toBe('#27ae60');

    input.value = '';
    input.dispatchEvent(new Event('input'));
    expect(input.style.borderColor).toBe('#e0e0e0');
  });

  test('applies to select elements', () => {
    const form = document.getElementById('contactForm');
    applyRealtimeValidation(form);

    const select = form.querySelector('select');
    select.value = 'general';
    select.dispatchEvent(new Event('input'));

    expect(select.style.borderColor).toBe('#27ae60');
  });

  test('applies to textarea elements', () => {
    const form = document.getElementById('contactForm');
    applyRealtimeValidation(form);

    const textarea = form.querySelector('textarea');
    textarea.value = 'Hello there';
    textarea.dispatchEvent(new Event('input'));

    expect(textarea.style.borderColor).toBe('#27ae60');
  });
});

describe('createSuccessModal', () => {
  test('creates a modal DOM element with title and message', () => {
    const modal = createSuccessModal('Success!', 'Your form was submitted.');

    expect(modal).toBeInstanceOf(HTMLElement);
    expect(modal.querySelector('h2').textContent).toBe('Success!');
    expect(modal.querySelector('p').textContent).toBe('Your form was submitted.');
  });

  test('modal has a close button', () => {
    const modal = createSuccessModal('Done', 'All good.');
    const closeBtn = modal.querySelector('.modal-close-btn');

    expect(closeBtn).not.toBeNull();
    expect(closeBtn.textContent).toBe('Close');
  });

  test('close button removes the modal from DOM', () => {
    const modal = createSuccessModal('Done', 'All good.');
    document.body.appendChild(modal);

    expect(document.querySelector('.success-modal')).not.toBeNull();

    modal.querySelector('.modal-close-btn').click();
    expect(document.querySelector('.success-modal')).toBeNull();
  });

  test('modal has overlay styling', () => {
    const modal = createSuccessModal('Test', 'Test');
    expect(modal.style.position).toBe('fixed');
    expect(modal.style.zIndex).toBe('9999');
  });
});

describe('initFormSubmission', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    setupAdmissionForm();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('prevents default form submission', () => {
    initFormSubmission('admissionForm', 'Success', 'Done');
    const form = document.getElementById('admissionForm');

    const event = new Event('submit', { cancelable: true });
    form.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
  });

  test('shows alert when submitting with empty required fields', () => {
    const alertMock = jest.spyOn(window, 'alert').mockImplementation(() => {});
    initFormSubmission('admissionForm', 'Success', 'Done');

    const form = document.getElementById('admissionForm');
    form.dispatchEvent(new Event('submit', { cancelable: true }));

    expect(alertMock).toHaveBeenCalledWith(
      'Please fill in all required fields marked with *'
    );
    alertMock.mockRestore();
  });

  test('disables submit button during processing', () => {
    initFormSubmission('admissionForm', 'Success', 'Done');
    const form = document.getElementById('admissionForm');

    // Fill required fields
    const inputs = form.querySelectorAll('input[required]');
    inputs[0].value = 'John';
    inputs[1].value = 'Doe';
    inputs[2].value = 'john@example.com';
    form.querySelector('select[required]').value = 'MY';

    form.dispatchEvent(new Event('submit', { cancelable: true }));

    const btn = form.querySelector('button[type="submit"]');
    expect(btn.disabled).toBe(true);
    expect(btn.innerHTML).toContain('Processing');
  });

  test('shows success modal after timeout', () => {
    initFormSubmission('admissionForm', 'Application Successful!', 'Thank you.');
    const form = document.getElementById('admissionForm');

    const inputs = form.querySelectorAll('input[required]');
    inputs[0].value = 'John';
    inputs[1].value = 'Doe';
    inputs[2].value = 'john@example.com';
    form.querySelector('select[required]').value = 'MY';

    form.dispatchEvent(new Event('submit', { cancelable: true }));

    jest.advanceTimersByTime(2000);

    const modal = document.querySelector('.success-modal');
    expect(modal).not.toBeNull();
    expect(modal.querySelector('h2').textContent).toBe('Application Successful!');
  });

  test('resets form after success', () => {
    initFormSubmission('admissionForm', 'Success', 'Done');
    const form = document.getElementById('admissionForm');

    const inputs = form.querySelectorAll('input[required]');
    inputs[0].value = 'John';
    inputs[1].value = 'Doe';
    inputs[2].value = 'john@example.com';
    form.querySelector('select[required]').value = 'MY';

    form.dispatchEvent(new Event('submit', { cancelable: true }));

    jest.advanceTimersByTime(2000); // processing
    jest.advanceTimersByTime(3000); // reset

    const btn = form.querySelector('button[type="submit"]');
    expect(btn.disabled).toBe(false);
    expect(btn.style.background).toBe('');
  });

  test('does nothing if form element does not exist', () => {
    document.body.innerHTML = '';
    expect(() => initFormSubmission('nonexistent', 'X', 'Y')).not.toThrow();
  });
});

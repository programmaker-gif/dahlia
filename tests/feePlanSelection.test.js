const { initFeePlanSelection } = require('../src/js/feePlanSelection');

function setupDOM() {
  document.body.innerHTML = `
    <div class="pricing-cards">
      <div class="pricing-card">
        <div class="plan-name">1 MONTH PACKAGE</div>
        <div class="total-amount">RM 2,000</div>
        <a href="#" class="btn">Choose Plan</a>
      </div>
      <div class="pricing-card popular">
        <div class="plan-name">6 MONTH PACKAGE</div>
        <div class="total-amount">RM 13,100</div>
        <a href="#" class="btn">Choose Plan</a>
      </div>
      <div class="pricing-card best-value">
        <div class="plan-name">12 MONTH PACKAGE</div>
        <div class="total-amount">RM 24,500</div>
        <a href="#" class="btn">Choose Plan</a>
      </div>
    </div>
  `;
}

describe('feePlanSelection', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    setupDOM();
    initFeePlanSelection();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  test('prevents default link behavior', () => {
    const btn = document.querySelector('.pricing-card .btn');
    const event = new Event('click', { cancelable: true, bubbles: true });
    btn.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
  });

  test('shows alert with plan name and total', () => {
    const alertMock = jest.spyOn(window, 'alert').mockImplementation(() => {});
    const btn = document.querySelector('.pricing-card .btn');

    btn.click();

    expect(alertMock).toHaveBeenCalledWith(
      expect.stringContaining('1 MONTH PACKAGE')
    );
    expect(alertMock).toHaveBeenCalledWith(
      expect.stringContaining('RM 2,000')
    );
    alertMock.mockRestore();
  });

  test('shows correct details for the popular plan', () => {
    const alertMock = jest.spyOn(window, 'alert').mockImplementation(() => {});
    const btn = document.querySelectorAll('.pricing-card .btn')[1];

    btn.click();

    expect(alertMock).toHaveBeenCalledWith(
      expect.stringContaining('6 MONTH PACKAGE')
    );
    expect(alertMock).toHaveBeenCalledWith(
      expect.stringContaining('RM 13,100')
    );
    alertMock.mockRestore();
  });

  test('shows correct details for best-value plan', () => {
    const alertMock = jest.spyOn(window, 'alert').mockImplementation(() => {});
    const btn = document.querySelectorAll('.pricing-card .btn')[2];

    btn.click();

    expect(alertMock).toHaveBeenCalledWith(
      expect.stringContaining('12 MONTH PACKAGE')
    );
    expect(alertMock).toHaveBeenCalledWith(
      expect.stringContaining('RM 24,500')
    );
    alertMock.mockRestore();
  });

  test('redirects to admission page after timeout', () => {
    const alertMock = jest.spyOn(window, 'alert').mockImplementation(() => {});

    // jsdom doesn't implement navigation, so we mock location.href assignment
    const originalLocation = window.location;
    delete window.location;
    window.location = { href: '' };

    const btn = document.querySelector('.pricing-card .btn');
    btn.click();

    jest.advanceTimersByTime(1500);

    expect(window.location.href).toBe('admission.html');

    window.location = originalLocation;
    alertMock.mockRestore();
  });

  test('alert message includes redirect notice', () => {
    const alertMock = jest.spyOn(window, 'alert').mockImplementation(() => {});
    const btn = document.querySelector('.pricing-card .btn');

    btn.click();

    expect(alertMock).toHaveBeenCalledWith(
      expect.stringContaining('redirected to the admission page')
    );
    alertMock.mockRestore();
  });
});

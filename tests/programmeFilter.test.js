const { initProgrammeFilter, initSmoothScroll } = require('../src/js/programmeFilter');

function setupDOM() {
  document.body.innerHTML = `
    <div class="filter-buttons">
      <button class="filter-btn active" data-filter="all">All Programmes</button>
      <button class="filter-btn" data-filter="english">English</button>
      <button class="filter-btn" data-filter="bahasa">Bahasa Melayu</button>
      <button class="filter-btn" data-filter="exam">Exam Prep</button>
      <button class="filter-btn" data-filter="professional">Professional</button>
    </div>
    <div class="programme-cards">
      <div class="programme-card" data-category="english">
        <h3>Intensive English</h3>
        <a href="#english-detail" class="btn">Learn More</a>
      </div>
      <div class="programme-card" data-category="exam english">
        <h3>IELTS Preparation</h3>
        <a href="#ielts-detail" class="btn">Learn More</a>
      </div>
      <div class="programme-card" data-category="bahasa">
        <h3>Bahasa Melayu</h3>
        <a href="#bahasa-detail" class="btn">Learn More</a>
      </div>
      <div class="programme-card" data-category="english professional">
        <h3>Business English</h3>
        <a href="#business-detail" class="btn">Learn More</a>
      </div>
    </div>
    <section id="english-detail" style="margin-top:500px;"><h2>English Detail</h2></section>
    <section id="ielts-detail"><h2>IELTS Detail</h2></section>
    <section id="bahasa-detail"><h2>Bahasa Detail</h2></section>
    <section id="business-detail"><h2>Business Detail</h2></section>
  `;
}

describe('programmeFilter', () => {
  beforeEach(() => {
    setupDOM();
    initProgrammeFilter();
  });

  test('all cards visible when "All" filter is active', () => {
    const cards = document.querySelectorAll('.programme-card');
    cards.forEach(function (card) {
      expect(card.style.display).not.toBe('none');
    });
  });

  test('clicking "English" filter shows only english cards', () => {
    const englishBtn = document.querySelector('[data-filter="english"]');
    englishBtn.click();

    const cards = document.querySelectorAll('.programme-card');
    // "english" category cards should be visible
    expect(cards[0].style.display).toBe('block'); // english
    expect(cards[1].style.display).toBe('block'); // exam english
    expect(cards[2].style.display).toBe('none');  // bahasa
    expect(cards[3].style.display).toBe('block'); // english professional
  });

  test('clicking "Bahasa" filter shows only bahasa card', () => {
    const bahasaBtn = document.querySelector('[data-filter="bahasa"]');
    bahasaBtn.click();

    const cards = document.querySelectorAll('.programme-card');
    expect(cards[0].style.display).toBe('none');
    expect(cards[1].style.display).toBe('none');
    expect(cards[2].style.display).toBe('block');
    expect(cards[3].style.display).toBe('none');
  });

  test('clicking "Exam" filter shows exam-tagged cards', () => {
    const examBtn = document.querySelector('[data-filter="exam"]');
    examBtn.click();

    const cards = document.querySelectorAll('.programme-card');
    expect(cards[0].style.display).toBe('none');
    expect(cards[1].style.display).toBe('block'); // exam english
    expect(cards[2].style.display).toBe('none');
    expect(cards[3].style.display).toBe('none');
  });

  test('clicking "Professional" filter shows professional cards', () => {
    const proBtn = document.querySelector('[data-filter="professional"]');
    proBtn.click();

    const cards = document.querySelectorAll('.programme-card');
    expect(cards[0].style.display).toBe('none');
    expect(cards[1].style.display).toBe('none');
    expect(cards[2].style.display).toBe('none');
    expect(cards[3].style.display).toBe('block'); // english professional
  });

  test('updates active class on filter buttons', () => {
    const buttons = document.querySelectorAll('.filter-btn');
    const englishBtn = buttons[1];

    englishBtn.click();

    expect(buttons[0].classList.contains('active')).toBe(false);
    expect(englishBtn.classList.contains('active')).toBe(true);
  });

  test('switching back to "All" shows everything again', () => {
    const allBtn = document.querySelector('[data-filter="all"]');
    const englishBtn = document.querySelector('[data-filter="english"]');

    englishBtn.click();
    allBtn.click();

    const cards = document.querySelectorAll('.programme-card');
    cards.forEach(function (card) {
      expect(card.style.display).toBe('block');
    });
  });

  test('only one button has active class at a time', () => {
    const buttons = document.querySelectorAll('.filter-btn');

    buttons[2].click(); // bahasa

    const activeButtons = document.querySelectorAll('.filter-btn.active');
    expect(activeButtons.length).toBe(1);
    expect(activeButtons[0].getAttribute('data-filter')).toBe('bahasa');
  });
});

describe('smoothScroll', () => {
  beforeEach(() => {
    setupDOM();
    initSmoothScroll();
    window.scrollTo = jest.fn();
  });

  test('prevents default on programme card link click', () => {
    const link = document.querySelector('.programme-card .btn');
    const event = new Event('click', { cancelable: true });
    link.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
  });

  test('calls window.scrollTo when target section exists', () => {
    const link = document.querySelector('.programme-card .btn');
    link.click();

    expect(window.scrollTo).toHaveBeenCalled();
    const call = window.scrollTo.mock.calls[0][0];
    expect(call.behavior).toBe('smooth');
  });

  test('does not scroll if target section does not exist', () => {
    const link = document.querySelector('.programme-card .btn');
    link.setAttribute('href', '#nonexistent');
    link.click();

    expect(window.scrollTo).not.toHaveBeenCalled();
  });
});

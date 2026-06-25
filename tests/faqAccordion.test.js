const { initFaqAccordion } = require('../src/js/faqAccordion');

function setupDOM() {
  document.body.innerHTML = `
    <div class="faq-list">
      <div class="faq-item">
        <div class="faq-question">
          <h4>Question 1</h4>
          <i class="fas fa-question-circle"></i>
        </div>
        <div class="faq-answer">
          <p>Answer 1</p>
        </div>
      </div>
      <div class="faq-item">
        <div class="faq-question">
          <h4>Question 2</h4>
          <i class="fas fa-question-circle"></i>
        </div>
        <div class="faq-answer">
          <p>Answer 2</p>
        </div>
      </div>
      <div class="faq-item">
        <div class="faq-question">
          <h4>Question 3</h4>
          <i class="fas fa-question-circle"></i>
        </div>
        <div class="faq-answer">
          <p>Answer 3</p>
        </div>
      </div>
    </div>
  `;
}

describe('faqAccordion', () => {
  beforeEach(() => {
    setupDOM();
    initFaqAccordion();
  });

  test('all answers are hidden on init', () => {
    const answers = document.querySelectorAll('.faq-answer');
    answers.forEach(function (answer) {
      expect(answer.style.display).toBe('none');
    });
  });

  test('clicking a question shows its answer', () => {
    const question = document.querySelectorAll('.faq-question')[0];
    const answer = document.querySelectorAll('.faq-answer')[0];

    question.click();
    expect(answer.style.display).toBe('block');
  });

  test('clicking a question changes its icon to chevron-down', () => {
    const question = document.querySelectorAll('.faq-question')[0];
    const icon = question.querySelector('i');

    question.click();
    expect(icon.className).toBe('fas fa-chevron-down');
  });

  test('clicking the same question again hides the answer', () => {
    const question = document.querySelectorAll('.faq-question')[0];
    const answer = document.querySelectorAll('.faq-answer')[0];

    question.click();
    expect(answer.style.display).toBe('block');

    question.click();
    expect(answer.style.display).toBe('none');
  });

  test('clicking the same question restores the icon', () => {
    const question = document.querySelectorAll('.faq-question')[0];
    const icon = question.querySelector('i');

    question.click();
    question.click();
    expect(icon.className).toBe('fas fa-question-circle');
  });

  test('only one answer is visible at a time', () => {
    const questions = document.querySelectorAll('.faq-question');
    const answers = document.querySelectorAll('.faq-answer');

    questions[0].click();
    expect(answers[0].style.display).toBe('block');
    expect(answers[1].style.display).toBe('none');
    expect(answers[2].style.display).toBe('none');

    questions[1].click();
    expect(answers[0].style.display).toBe('none');
    expect(answers[1].style.display).toBe('block');
    expect(answers[2].style.display).toBe('none');
  });

  test('opening a second question closes the first and changes icons', () => {
    const questions = document.querySelectorAll('.faq-question');
    const icon0 = questions[0].querySelector('i');
    const icon1 = questions[1].querySelector('i');

    questions[0].click();
    expect(icon0.className).toBe('fas fa-chevron-down');

    questions[1].click();
    expect(icon0.className).toBe('fas fa-question-circle');
    expect(icon1.className).toBe('fas fa-chevron-down');
  });

  test('handles empty FAQ list without errors', () => {
    document.body.innerHTML = '<div class="faq-list"></div>';
    expect(() => initFaqAccordion()).not.toThrow();
  });
});

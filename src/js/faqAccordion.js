/**
 * FAQ accordion: toggles answers, ensures only one is open at a time.
 */
function initFaqAccordion() {
  var questions = document.querySelectorAll('.faq-question');
  var answers = document.querySelectorAll('.faq-answer');

  answers.forEach(function (answer) {
    answer.style.display = 'none';
  });

  questions.forEach(function (question) {
    question.addEventListener('click', function () {
      var answer = this.nextElementSibling;
      var isVisible = answer.style.display === 'block';

      answers.forEach(function (ans) {
        ans.style.display = 'none';
        var icon = ans.previousElementSibling.querySelector('i');
        if (icon) icon.className = 'fas fa-question-circle';
      });

      if (!isVisible) {
        answer.style.display = 'block';
        var icon = this.querySelector('i');
        if (icon) icon.className = 'fas fa-chevron-down';
      }
    });
  });
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { initFaqAccordion };
}

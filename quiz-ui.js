window.initQuizUI = function initQuizUI({ questions, onComplete, recommendation = { name: '太陽能光伏產業', href: 'solar/', description: '從矽材料、太陽能電池到發電系統，探索能源與半導體的聯繫。' } }) {
  const quiz = document.getElementById('final-quiz');
  const summary = document.getElementById('quiz-score');
  const answers = Array(questions.length).fill(null);
  let index = 0;

  function updateAnswerDisplay() {
    const question = questions[index];
    const answer = answers[index];
    const answered = answers.filter(value => value !== null).length;
    const feedback = quiz.querySelector('.quiz-card-feedback');
    const next = quiz.querySelector('[data-quiz-action="next"]');
    const progress = quiz.querySelector('progress');
    const progressLabel = quiz.querySelector('.quiz-progress-label');
    progress.value = answered;
    progressLabel.textContent = `已回答 ${answered} / ${questions.length} 題`;
    quiz.querySelectorAll('[data-quiz-jump]').forEach(dot => {
      const dotIndex = Number(dot.dataset.quizJump);
      const value = answers[dotIndex];
      dot.classList.toggle('is-correct', value !== null && value === questions[dotIndex].answer);
      dot.classList.toggle('is-incorrect', value !== null && value !== questions[dotIndex].answer);
      dot.setAttribute('aria-current', dotIndex === index ? 'step' : 'false');
    });
    next.disabled = answer === null;
    if (index === questions.length - 1) next.textContent = answered === questions.length ? '查看成績' : '繼續未答題目';
    if (answer === null) {
      feedback.textContent = '';
      feedback.classList.remove('incorrect');
    } else {
      const correct = answer === question.answer;
      feedback.textContent = `${correct ? '答對了！' : '再想想。'} ${question.explanation}`;
      feedback.classList.toggle('incorrect', !correct);
    }
  }

  function showQuestion(moveFocus = false) {
    const question = questions[index];
    quiz.hidden = false;
    summary.innerHTML = '';
    quiz.innerHTML = `
      <div class="quiz-progress">
        <div class="quiz-progress-top"><span>第 ${index + 1} / ${questions.length} 題</span><label class="quiz-progress-label" for="quiz-progress"></label></div>
        <progress id="quiz-progress" max="${questions.length}" value="0"></progress>
        <div class="quiz-progress-dots" role="group" aria-label="測驗題目進度">${questions.map((_, i) => `<button type="button" class="quiz-progress-dot" data-quiz-jump="${i}" aria-label="跳到第 ${i + 1} 題" aria-current="${i === index ? 'step' : 'false'}"></button>`).join('')}</div>
      </div>
      <fieldset class="quiz-card">
        <legend class="quiz-card-question" tabindex="-1">${question.question}</legend>
        <div class="quiz-card-options">${question.options.map((option, i) => `
          <label class="quiz-card-option"><input type="radio" name="final-quiz-answer" value="${i}" ${answers[index] === i ? 'checked' : ''}><span>${option}</span></label>`).join('')}
        </div>
        <p class="quiz-card-feedback" role="status" aria-live="polite"></p>
      </fieldset>
      <div class="quiz-card-actions">
        <button class="quiz-back" type="button" data-quiz-action="back" ${index === 0 ? 'disabled' : ''}>上一題</button>
        <button class="quiz-next" type="button" data-quiz-action="next">${index === questions.length - 1 ? '查看成績' : '下一題'}</button>
      </div>`;
    updateAnswerDisplay();
    if (moveFocus) quiz.querySelector('.quiz-card-question').focus();
  }

  function showResult() {
    const score = answers.filter((answer, i) => answer === questions[i].answer).length;
    quiz.hidden = true;
    summary.innerHTML = `
      <div class="quiz-result" tabindex="-1">
        <span class="quiz-result-label">測驗完成</span>
        <h4>你答對了 <strong>${score} / ${questions.length}</strong> 題</h4>
        <p class="learning-outcome">這張成果卡會保留在目前畫面：你答對 ${score} 題，答錯題目可按「回看題目」重溫相關術語與工序。</p>
        <div class="quiz-card-actions"><button class="quiz-back" type="button" data-quiz-action="review">回看題目</button><button class="quiz-next" type="button" data-quiz-action="restart">重新挑戰</button></div>
        <div class="quiz-recommendation"><span>探索下一個行業</span><h5>${recommendation.name}</h5><p>${recommendation.description}</p><a href="${recommendation.href}">探索${recommendation.name}</a></div>
      </div>`;
    summary.querySelector('.quiz-result').focus();
    if (typeof onComplete === 'function') onComplete({ score, total:questions.length, wrongIndexes:answers.flatMap((answer, i) => answer === questions[i].answer ? [] : [i]) });
    window.dispatchEvent(new CustomEvent('quiz-complete', { detail: { score, total:questions.length } }));
  }

  quiz.addEventListener('change', event => {
    const choice = event.target;
    if (choice.name !== 'final-quiz-answer') return;
    answers[index] = Number(choice.value);
    updateAnswerDisplay();
  });
  quiz.addEventListener('click', event => {
    const action = event.target.closest('[data-quiz-action]')?.dataset.quizAction;
    const jump = event.target.closest('[data-quiz-jump]')?.dataset.quizJump;
    if (jump !== undefined) { index = Number(jump); showQuestion(true); return; }
    if (action === 'back' && index > 0) { index--; showQuestion(true); }
    if (action === 'next' && answers[index] !== null) {
      if (index < questions.length - 1) { index++; showQuestion(true); }
      else if (answers.every(answer => answer !== null)) showResult();
      else { index = answers.indexOf(null); showQuestion(true); }
    }
  });
  summary.addEventListener('click', event => {
    const action = event.target.closest('[data-quiz-action]')?.dataset.quizAction;
    if (action === 'review') { index = questions.length - 1; showQuestion(true); }
    if (action === 'restart') { answers.fill(null); index = 0; showQuestion(true); window.dispatchEvent(new CustomEvent('quiz-reset')); }
  });
  showQuestion();
  return {
    review(questionIndex) {
      index = Math.max(0, Math.min(questions.length - 1, questionIndex));
      showQuestion(true);
    }
  };
};

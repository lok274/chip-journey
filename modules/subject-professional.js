(() => {
  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function labeled(tag, label, text) {
    const node = element(tag);
    node.append(element('strong', label), document.createTextNode(` ${text}`));
    return node;
  }

  function decisionForm(decision, subjectId) {
    const form = element('form', null, 'subject-decision');
    const group = element('fieldset');
    const prompt = element('p', decision.prompt, 'subject-decision-prompt');
    prompt.id = `${subjectId}-decision-prompt`;
    group.setAttribute('aria-describedby', prompt.id);
    group.append(element('legend', '模擬決策'), prompt);

    for (const [index, choice] of decision.choices.entries()) {
      const label = element('label', null, 'subject-decision-option');
      const radio = element('input');
      radio.type = 'radio';
      radio.name = 'decision';
      radio.value = index;
      radio.required = true;
      label.append(radio, element('span', choice.label));
      group.append(label);
    }

    const submit = element('button', '查看判斷解析', 'subject-decision-submit');
    submit.type = 'submit';
    const feedback = element('div', null, 'subject-decision-feedback');
    feedback.setAttribute('role', 'status');
    feedback.setAttribute('aria-atomic', 'true');
    form.append(group, submit, feedback);

    form.addEventListener('change', () => feedback.replaceChildren());
    form.addEventListener('submit', event => {
      event.preventDefault();
      const selection = form.querySelector('input[name="decision"]:checked');
      if (!selection) return;
      const index = Number(selection.value);
      const correct = index === decision.correctIndex;
      feedback.replaceChildren(
        labeled('p', correct ? '這是較合適的做法。' : '這個做法有一項限制。', decision.choices[index].feedback),
        correct ? labeled('p', '下一步', decision.takeaway) : element('p', '可以改選，再比較另一個做法。')
      );
    });
    return form;
  }

  function render(record, subjectId) {
    const {caseStudy, steps, decision} = record;
    const details = element('details', null, 'subject-deep-dive subject-professional');
    details.append(element('summary', `真實案例與決策：${record.title}`));
    const content = element('div', null, 'subject-deep-dive-content');
    const date = element('time', caseStudy.date);
    date.dateTime = caseStudy.date;
    const meta = element('p', null, 'subject-case-meta');
    meta.append(date, document.createTextNode(` · ${caseStudy.place}`));
    const source = element('a', caseStudy.source.label, 'subject-professional-source');
    source.href = caseStudy.source.url;
    source.target = '_blank';
    source.rel = 'noopener noreferrer';
    const sourceNote = element('p', null, 'subject-case-source');
    sourceNote.append(document.createTextNode('原始資料 '), source);
    content.append(
      element('h4', caseStudy.title), meta, element('p', caseStudy.facts),
      labeled('p', '案例範圍', caseStudy.limits), sourceNote,
      element('h4', '由案例拆解業界判斷')
    );
    const reasoning = element('ol');
    for (const step of steps) reasoning.append(labeled('li', `${step.label}。`, step.text));
    content.append(reasoning, decisionForm(decision, subjectId));
    details.append(content);
    return details;
  }

  window.SubjectProfessional = {render};
})();

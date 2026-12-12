(() => {
  const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

  function install(stage, micro, industryId, steps) {
    const challenges = window.IndustryChallenges?.[industryId];
    if (!challenges?.length) return null;
    const controls = document.createElement('div');
    controls.className = 'challenge-mode-switch';
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', '工序操作模式');
    controls.innerHTML = '<button type="button" data-lab-mode="practice" aria-pressed="true" aria-controls="micro-lab">操作練習</button><button type="button" data-lab-mode="challenge" aria-pressed="false" aria-controls="challenge-lab">挑戰模式</button>';
    const panel = document.createElement('section');
    panel.id = 'challenge-lab';
    panel.hidden = true;
    panel.setAttribute('aria-label', '工序挑戰');
    const caseHost = document.createElement('div');
    const solarHost = document.createElement('div');
    solarHost.className = 'solar-wiring-challenge';
    solarHost.hidden = true;
    panel.append(caseHost, solarHost);
    stage.prepend(controls);
    micro.after(panel);
    const visit = new Map();
    let index = 0;
    let renderedIndex;
    let active = false;
    let solarBoardReady = false;

    function notifyVisibility(element, visible) {
      element.dispatchEvent(new CustomEvent('labmodechange', {detail:{visible}}));
    }

    function showState(state, row) {
      const [error, consequence, repair, recovery, , whyAlternativeFails] = row;
      const isReady = state === 'ready';
      const isFixed = state === 'fixed';
      const figure = caseHost.querySelector('.challenge-flow');
      const marker = caseHost.querySelector('[data-challenge-marker]');
      const status = caseHost.querySelector('[data-challenge-feedback]');
      figure.dataset.state = isFixed ? 'fixed' : isReady ? 'ready' : 'fault';
      caseHost.querySelector('[data-challenge-action-label]').textContent = isFixed ? '修正方法' : '常見錯誤';
      caseHost.querySelector('[data-challenge-action-text]').textContent = isFixed ? repair : error;
      caseHost.dataset.challengeState = state;
      marker.textContent = isReady ? '待測試' : isFixed ? '已修正' : '出現問題';
      caseHost.querySelector('[data-challenge-observed]').textContent = isReady ? '先模擬一次，睇睇有咩影響。' : isFixed ? recovery : consequence;
      caseHost.querySelector('[data-challenge-error]').hidden = !isReady;
      caseHost.querySelector('[data-challenge-options]').hidden = isReady || isFixed;
      caseHost.querySelector('[data-challenge-reset]').hidden = isReady;
      const next = caseHost.querySelector('[data-challenge-next]');
      if (next) next.hidden = !isFixed;
      status.textContent = {
        ready:'',
        fault:`${consequence} 揀一個修正方法再測試。`,
        retry:`${whyAlternativeFails} 試吓：${repair}。`,
        fixed:`修正成功。${recovery}`
      }[state];
      visit.set(index, state);
    }

    function render() {
      const row = challenges[index];
      const solar = industryId === 'solar' && index === 3 && window.SolarAssemblyPractice;
      if (!row) return;
      if (renderedIndex !== index) {
        if (renderedIndex === 3 && industryId === 'solar') notifyVisibility(solarHost, false);
        renderedIndex = index;
        caseHost.hidden = Boolean(solar);
        solarHost.hidden = !solar;
        if (solar) {
          if (!solarBoardReady) {
            window.SolarAssemblyPractice.mount(solarHost, {wiringChallenge:true});
            solarBoardReady = true;
          }
          return;
        }
        const [error, , repair, , temptingAlternative] = row;
        const actions = [
          `<button type="button" data-challenge-repair="correct">${escape(repair)}</button>`,
          `<button type="button" data-challenge-repair="retry">${escape(temptingAlternative)}</button>`
        ];
        if (index % 2 === 0) actions.reverse();
        caseHost.innerHTML = `<div class="challenge-heading"><h4>${escape(steps[index].title)}</h4><p>試一個常見錯誤，再揀方法修正。</p></div>
          <div class="challenge-flow" data-state="ready">
            <div class="challenge-node"><small data-challenge-action-label>常見錯誤</small><strong data-challenge-action-text>${escape(error)}</strong></div>
            <svg class="challenge-connector" viewBox="0 0 56 30" aria-hidden="true">
              <path data-connection="normal" d="M5 15h45m-8-7 8 7-8 7"/>
              <path data-connection="broken" d="M5 15h13m20 0h12m-8-7 8 7-8 7M24 9l8 12m0-12-8 12"/>
            </svg>
            <div class="challenge-node challenge-node-output"><small data-challenge-marker>待測試</small><strong data-challenge-observed></strong></div>
          </div>
          <button type="button" class="challenge-action" data-challenge-error>模擬錯誤</button>
          <div class="challenge-choices" data-challenge-options role="group" aria-label="選擇修正方法" aria-describedby="challenge-feedback" hidden>${actions.join('')}</div>
          <p class="challenge-feedback" id="challenge-feedback" role="status" data-challenge-feedback></p>
          <div class="challenge-actions">
            <button type="button" data-challenge-reset hidden>重新試一次</button>
            ${index < steps.length - 1 ? '<button type="button" class="challenge-action" data-challenge-next hidden>下一個挑戰</button>' : ''}
          </div>`;
      }
      if (!solar) showState(visit.get(index) || 'ready', row);
    }

    controls.addEventListener('click', event => {
      const button = event.target.closest('[data-lab-mode]');
      if (!button) return;
      const next = button.dataset.labMode === 'challenge';
      if (active === next) return;
      active = next;
      controls.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      panel.hidden = !active;
      stage.toggleAttribute('data-challenge-active', active);
      stage.closest('#lab')?.toggleAttribute('data-challenge-active', active);
      notifyVisibility(micro, !active);
      if (active) render();
      else if (solarBoardReady) notifyVisibility(solarHost, false);
    });

    caseHost.addEventListener('click', event => {
      const button = event.target.closest('button');
      if (!button || button.hidden) return;
      const row = challenges[index];
      if (button.hasAttribute('data-challenge-error')) {
        showState('fault', row);
        caseHost.querySelector('[data-challenge-repair]').focus();
      } else if (button.dataset.challengeRepair === 'retry') {
        showState('retry', row);
      } else if (button.dataset.challengeRepair === 'correct') {
        showState('fixed', row);
        (caseHost.querySelector('[data-challenge-next]') || caseHost.querySelector('[data-challenge-reset]')).focus();
      } else if (button.hasAttribute('data-challenge-reset')) {
        showState('ready', row);
        caseHost.querySelector('[data-challenge-error]').focus();
      } else if (button.hasAttribute('data-challenge-next')) {
        document.getElementById('next-step').click();
        const heading = caseHost.querySelector('.challenge-heading h4');
        requestAnimationFrame(() => {
          const updated = caseHost.hidden ? solarHost.querySelector('button:not([hidden]):not(:disabled)') : caseHost.querySelector('button:not([hidden])');
          (updated || heading)?.focus();
        });
      }
    });

    return current => {
      if (index === current) return;
      index = current;
      if (active) render();
    };
  }

  window.IndustryChallengeLab = Object.freeze({install});
})();

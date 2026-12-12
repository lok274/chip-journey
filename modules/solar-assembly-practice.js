(() => {
  const width = 360;
  const height = 356;
  const boardSlots = [[81, 87], [180, 87], [279, 87], [81, 156], [180, 156], [279, 156]];
  const traySlots = [[81, 247], [180, 247], [279, 247], [81, 315], [180, 315], [279, 315]];
  const wires = [
    {from:0, to:1, path:'M104 87H157', start:[104,87], end:[157,87]},
    {from:1, to:2, path:'M203 87H256', start:[203,87], end:[256,87]},
    {from:2, to:5, path:'M302 87H317V156H302', start:[302,87], end:[302,156]},
    {from:5, to:4, path:'M256 156H203', start:[256,156], end:[203,156]},
    {from:4, to:3, path:'M157 156H104', start:[157,156], end:[104,156]}
  ];
  const order = [0, 1, 2, 5, 4, 3];
  const coverTray = [180, 280];
  const coverCenter = [180, 121];
  const slotNames = ['上排左', '上排中', '上排右', '下排左', '下排中', '下排右'];
  const position = ([x, y]) => `--solar-x:${x / width * 100}%;--solar-y:${y / height * 100}%`;
  const relocate = (element, point) => { element.style.cssText = position(point); };
  const countText = (count, total) => `${count}／${total}`;
  const sessions = new WeakMap();

  function equipment() {
    const connections = wires.map(({path, start, end}, i) =>
      `<g data-solar-wire="${i}" class="solar-assembly-lead" visibility="hidden"><path d="${path}"/><circle cx="${start[0]}" cy="${start[1]}" r="3"/><circle cx="${end[0]}" cy="${end[1]}" r="3"/></g>`).join('');
    return `<svg viewBox="0 0 ${width} ${height}" class="solar-assembly-board-art" aria-hidden="true">
      <rect class="solar-assembly-frame" x="20" y="50" width="320" height="143" rx="12"/>
      <rect class="solar-assembly-frame-inner" x="31" y="60" width="298" height="123" rx="6"/>
      <rect class="solar-assembly-tray" x="20" y="221" width="320" height="119" rx="12"/>
      ${connections}
      <path data-solar-fault class="solar-assembly-fault" visibility="hidden"/>
      <path data-solar-wire-preview class="solar-assembly-wire-preview" visibility="hidden"/>
    </svg>`;
  }

  function render(root, wiringChallenge) {
    const helpId = wiringChallenge ? 'solar-wiring-help' : 'solar-assembly-help';
    root.innerHTML = `<div class="solar-assembly">
      <strong>${wiringChallenge ? '搵出串聯路徑斷開嘅位置' : '親手組裝太陽能板'}</strong>
      ${wiringChallenge ? '' : `<ol class="solar-assembly-steps" aria-label="組裝階段">
        <li data-assembly-phase="cells">放入電池片</li>
        <li data-assembly-phase="wires">接好導線</li>
        <li data-assembly-phase="cover">蓋上保護層</li>
      </ol>`}
      <p class="solar-assembly-help" id="${helpId}">${wiringChallenge ? '由標出嘅接點拖線去另一端，或者先點起點，再點要連接嘅接點。' : '拖動零件或接點。亦可先點選起點，再點目的地。'}</p>
      ${wiringChallenge ? `<div class="solar-power-result">
        <svg viewBox="0 0 40 40" aria-hidden="true"><path class="solar-power-bulb" d="M13 23a11 11 0 1 1 14 0c-2 2-2 4-2 6H15c0-2 0-4-2-6Z"/><path d="M16 34h8" stroke-linecap="round"/></svg>
        <span><b>測試燈</b><span data-solar-power-label></span></span>
      </div>` : ''}
      <div class="solar-assembly-viewport"><div class="solar-assembly-board" role="group" aria-label="${wiringChallenge ? '太陽能串聯挑戰板' : '太陽能板組裝檯'}" aria-describedby="${helpId}">
        ${equipment()}
        <span class="solar-assembly-label" style="${position([180,29])}" aria-hidden="true">組裝定位框</span>
        <span class="solar-assembly-label solar-assembly-tray-label" style="${position([180,209])}" aria-hidden="true">零件托盤</span>
        ${boardSlots.map((point, i) => `<button type="button" class="solar-assembly-slot" data-solar-slot="${i}" style="${position(point)}" aria-label="${slotNames[i]}空格"><span aria-hidden="true">＋</span></button>`).join('')}
        ${traySlots.map((point, i) => `<button type="button" class="solar-assembly-cell" data-solar-cell="${i}" style="${position(point)}" aria-label="電池片 ${i + 1}" aria-pressed="false"><span aria-hidden="true"></span></button>`).join('')}
        ${boardSlots.map((point, i) => {
          const number = order.indexOf(i) + 1;
          return `<button type="button" class="solar-assembly-terminal" data-solar-terminal="${i}" style="${position(point)}" aria-label="接點 ${number}" aria-pressed="false" hidden><span aria-hidden="true">${number}</span></button>`;
        }).join('')}
        <button type="button" class="solar-assembly-cover-target" data-solar-cover-target style="${position(coverCenter)}" hidden>保護層位置</button>
        <button type="button" class="solar-assembly-cover" data-solar-cover style="${position(coverTray)}" aria-pressed="false" hidden><span>保護層</span></button>
        <div class="solar-assembly-cover-fitted" style="${position(coverCenter)}" aria-hidden="true" hidden></div>
        <span class="solar-assembly-board-note" aria-hidden="true"></span>
      </div></div>
      <p class="solar-assembly-status" role="status" tabindex="-1"></p>
      <div class="solar-assembly-actions">
        <button type="button" data-solar-reset>${wiringChallenge ? '重做接線挑戰' : '重新組裝'}</button>
        ${wiringChallenge ? '<button type="button" data-solar-show-fault>試一次錯接</button><button type="button" data-solar-remove-fault hidden>移除錯線</button>' : ''}
      </div>
      ${wiringChallenge
        ? '<p class="micro-note">圖中假設有日照，用一條冇旁路嘅串聯線同測試燈示意。<a href="https://www.energy.gov/cmei/systems/articles/pv-cells-101-primer-solar-photovoltaic-cell" target="_blank" rel="noopener noreferrer">美國能源部光伏原理</a></p>'
        : '<p class="micro-note">定位框用嚟示意電池擺位。常見晶矽組件喺封裝後先裝上外框。<a href="https://www.energy.gov/cmei/systems/solar-photovoltaic-manufacturing-basics" target="_blank" rel="noopener noreferrer">光伏組件製造說明</a></p>'}
    </div>`;
  }

  function mount(root, {done = false, complete, wiringChallenge = false} = {}) {
    render(root, wiringChallenge);
    root.dataset.mode = 'solar-assembly';
    const controller = new AbortController();
    const listen = (target, name, callback) => target.addEventListener(name, callback, {signal:controller.signal});
    const board = root.querySelector('.solar-assembly-board');
    const status = root.querySelector('.solar-assembly-status');
    const tray = root.querySelector('.solar-assembly-tray-label');
    const note = root.querySelector('.solar-assembly-board-note');
    const cells = [...root.querySelectorAll('[data-solar-cell]')];
    const slots = [...root.querySelectorAll('[data-solar-slot]')];
    const terminals = [...root.querySelectorAll('[data-solar-terminal]')];
    const leads = [...root.querySelectorAll('[data-solar-wire]')];
    const phases = [...root.querySelectorAll('[data-assembly-phase]')];
    const wirePreview = root.querySelector('[data-solar-wire-preview]');
    const faultPath = root.querySelector('[data-solar-fault]');
    const faultButton = root.querySelector('[data-solar-show-fault]');
    const removeFault = root.querySelector('[data-solar-remove-fault]');
    const powerLabel = root.querySelector('[data-solar-power-label]');
    const cover = root.querySelector('[data-solar-cover]');
    const coverTarget = root.querySelector('[data-solar-cover-target]');
    const fittedCover = root.querySelector('.solar-assembly-cover-fitted');
    const reset = root.querySelector('[data-solar-reset]');
    const session = sessions.get(root);
    let recorded = done || session?.recorded || false;
    let placed = session?.placed ?? cells.map((_, index) => done || wiringChallenge ? index : null);
    let connected = session?.connected ?? (done ? wires.length : wiringChallenge ? wires.length - 1 : 0);
    let covered = session?.covered ?? done;
    let fault = session?.fault;
    let hint = session?.hint ?? false;
    let selected;
    let drag;
    let ignoredClick;

    function currentPhase() {
      if (covered || wiringChallenge && connected === wires.length) return 'done';
      if (placed.includes(null)) return 'cells';
      return connected < wires.length ? 'wires' : 'cover';
    }

    function announce(message, failure = false) {
      status.textContent = message;
      status.toggleAttribute('data-invalid', failure);
    }

    function instructions(phase) {
      if (wiringChallenge) {
        if (phase === 'done') return '修正成功。串聯回路接通，測試燈亮起。';
        if (fault) return `測試燈熄咗。錯線跨過要接嘅一段，指定回路仍然斷開。移除錯線，再由接點 ${connected + 1} 接去接點 ${connected + 2}。`;
        return hint ? `錯線已移除，測試燈仍然熄。由接點 ${connected + 1} 接去接點 ${connected + 2} 再測一次。`
          : '測試燈未亮。揀另一端，補返串聯路徑留空嗰一段。';
      }
      if (phase === 'cells') return `將六片電池放入框架嘅空格。已放入 ${countText(placed.filter(slot => slot !== null).length, cells.length)} 片。`;
      if (phase === 'wires') return `由接點 ${connected + 1} 接去接點 ${connected + 2}。已接好 ${countText(connected, wires.length)} 段。`;
      if (phase === 'cover') return '接線已完成。將托盤上嘅保護層移到框架，對齊後放下。';
      return '組裝完成。六片電池已接好，保護層亦已蓋上。';
    }

    function sync() {
      const phase = currentPhase();
      root.dataset.solarPhase = phase;
      root.dataset.solarPlaced = String(placed.filter(slot => slot !== null).length);
      root.dataset.solarWires = String(connected);
      const current = ['cells', 'wires', 'cover', 'done'].indexOf(phase);
      phases.forEach((item, index) => {
        item.classList.toggle('is-done', index < current);
        if (index === current) item.setAttribute('aria-current', 'step');
        else item.removeAttribute('aria-current');
      });
      cells.forEach((cell, index) => {
        const slot = placed[index];
        const attached = slot !== null;
        cell.disabled = attached;
        cell.toggleAttribute('data-placed', attached);
        cell.setAttribute('aria-label', attached ? `電池片 ${index + 1}，已放入${slotNames[slot]}` : `電池片 ${index + 1}`);
        cell.setAttribute('aria-pressed', String(selected === cell));
        relocate(cell, attached ? boardSlots[slot] : traySlots[index]);
        slots[index].hidden = phase !== 'cells' || placed.includes(index);
      });
      terminals.forEach((terminal, index) => {
        terminal.hidden = phase !== 'wires';
        terminal.setAttribute('aria-pressed', String(selected === terminal));
        terminal.toggleAttribute('data-next', phase === 'wires' && wires[connected].to === index && (!wiringChallenge || hint));
        terminal.toggleAttribute('data-origin', phase === 'wires' && wires[connected].from === index);
      });
      leads.forEach((lead, index) => lead.setAttribute('visibility', index < connected ? 'visible' : 'hidden'));
      cover.hidden = phase !== 'cover';
      cover.setAttribute('aria-pressed', String(selected === cover));
      coverTarget.hidden = phase !== 'cover';
      fittedCover.hidden = phase !== 'done' || wiringChallenge;
      tray.textContent = phase === 'cover' ? '保護材料托盤' : '電池片托盤';
      tray.hidden = phase !== 'cells' && phase !== 'cover';
      note.textContent = phase === 'wires' && (!wiringChallenge || hint) ? `接線次序 ${connected + 1} → ${connected + 2}`
        : phase === 'done' ? wiringChallenge ? '串聯路徑已接通' : '已封裝組件' : '';
      if (wiringChallenge) {
        root.dataset.solarOutput = phase === 'done' ? 'live' : fault ? 'fault' : 'open';
        powerLabel.textContent = phase === 'done' ? '亮起 · 有示意供電' : '熄咗 · 無示意供電';
        faultButton.hidden = Boolean(fault);
        faultButton.textContent = phase === 'done' ? '再試錯接，睇吓燈點變' : '試一次錯接';
        removeFault.hidden = !fault;
        faultPath.setAttribute('visibility', fault ? 'visible' : 'hidden');
        if (fault) {
          const [fromX, fromY] = boardSlots[fault.from], [toX, toY] = boardSlots[fault.to];
          faultPath.setAttribute('d', `M${fromX} ${fromY}L${toX} ${toY}`);
        }
      }
    }

    function choose(button, keyboard) {
      const phase = currentPhase();
      if (wiringChallenge && fault) { announce(instructions(phase), true); return; }
      if (phase === 'wires' && button !== terminals[wires[connected].from]) {
        announce(wiringChallenge && !hint ? '先揀圖中標出嘅起點。' : `請先揀接點 ${connected + 1}，再接去接點 ${connected + 2}。`, true);
        return;
      }
      const changed = selected !== button;
      selected = changed ? button : undefined;
      sync();
      if (!changed) { announce(instructions(phase)); return; }
      if (phase === 'cells') {
        announce('已揀電池片。揀框架內任何一格未放電池嘅位置。');
        if (keyboard) slots.find(slot => !slot.hidden)?.focus();
      } else if (phase === 'wires') {
        announce(wiringChallenge ? '已揀起點。而家揀要接嘅另一端。' : `已揀接點 ${connected + 1}。而家揀接點 ${connected + 2}。`);
        if (keyboard) (wiringChallenge && !hint ? terminals.find(terminal => terminal !== button) : terminals[wires[connected].to]).focus();
      } else {
        announce('已揀保護層。揀框架上嘅保護層位置。');
        if (keyboard) coverTarget.focus();
      }
    }

    function place(source, target, keyboard) {
      const phase = currentPhase();
      if (wiringChallenge && phase === 'wires') {
        if (fault) { announce(instructions(phase), true); return false; }
        if (source === terminals[wires[connected].from] && terminals.includes(target) && source !== target && target !== terminals[wires[connected].to]) {
          fault = { from:Number(source.dataset.solarTerminal), to:Number(target.dataset.solarTerminal) };
          hint = true;
          selected = undefined;
          sync();
          announce(instructions(phase), true);
          if (keyboard) removeFault.focus();
          return false;
        }
      }
      if (phase === 'cells' && cells.includes(source) && slots.includes(target) && !target.hidden) {
        placed[Number(source.dataset.solarCell)] = Number(target.dataset.solarSlot);
      } else if (phase === 'wires' && source === terminals[wires[connected].from] && target === terminals[wires[connected].to]) {
        connected++;
      } else if (phase === 'cover' && source === cover && target === coverTarget) {
        covered = true;
      } else {
        const message = phase === 'cells' ? '請將電池片放入框架內一個空格。'
          : phase === 'wires' ? `呢一段要由接點 ${connected + 1} 接去接點 ${connected + 2}。請再試。`
          : '請將保護層對準框架位置。';
        announce(message, true);
        sync();
        return false;
      }

      selected = undefined;
      relocate(cover, coverTray);
      sync();
      const next = currentPhase();
      announce(instructions(next));
      if (keyboard) {
        if (next === 'cells') cells.find(cell => !cell.disabled)?.focus();
        else if (next === 'wires') terminals[wires[connected].from].focus();
        else if (next === 'cover') cover.focus();
        else status.focus();
      }
      if (next === 'done' && !recorded) {
        recorded = true;
        complete?.();
      }
      return true;
    }

    function sourcePosition(source) {
      if (cells.includes(source)) return traySlots[Number(source.dataset.solarCell)];
      if (terminals.includes(source)) return boardSlots[Number(source.dataset.solarTerminal)];
      return coverTray;
    }

    function hit(x, y, candidates) {
      return candidates.find(target => {
        if (target.hidden) return false;
        const box = target.getBoundingClientRect();
        return x >= box.left && x <= box.right && y >= box.top && y <= box.bottom;
      });
    }

    listen(root, 'click', event => {
      const button = event.target.closest('button');
      if (!button || drag || !board.contains(button) && ![reset, faultButton, removeFault].includes(button)) return;
      if (ignoredClick === button && event.detail > 0) { ignoredClick = undefined; return; }
      const keyboard = event.detail === 0;
      if (button === reset) {
        clearDrag(true);
        placed = cells.map((_, index) => wiringChallenge ? index : null);
        connected = wiringChallenge ? wires.length - 1 : 0;
        covered = false;
        fault = undefined;
        hint = false;
        selected = undefined;
        sync();
        announce(instructions(currentPhase()));
        if (keyboard) (wiringChallenge ? terminals[wires[connected].from] : cells[0]).focus();
        return;
      }
      if (wiringChallenge && button === faultButton && !fault) {
        if (currentPhase() === 'done') connected = wires.length - 1;
        const {from,to} = wires[connected];
        place(terminals[from], terminals.find((_, index) => index !== from && index !== to), keyboard);
        return;
      }
      if (wiringChallenge && button === removeFault && fault) {
        fault = undefined;
        sync();
        announce(instructions(currentPhase()));
        if (keyboard) terminals[wires[connected].from].focus();
        return;
      }
      if (terminals.includes(button) && selected && selected !== button) { place(selected, button, keyboard); return; }
      if (cells.includes(button) || terminals.includes(button) || button === cover) { choose(button, keyboard); return; }
      if (slots.includes(button) || button === coverTarget) {
        if (selected) place(selected, button, keyboard);
        else announce(button === coverTarget ? '先揀托盤上嘅保護層。' : '先揀托盤上一片未放入嘅電池片。', true);
      }
    });

    listen(board, 'pointerdown', event => {
      if (!event.isPrimary || event.button !== 0 || drag) return;
      const source = event.target.closest('[data-solar-cell], [data-solar-terminal], [data-solar-cover]');
      if (!source || source.disabled || source.hidden) return;
      ignoredClick = undefined;
      if (terminals.includes(source) && (fault || source !== terminals[wires[connected].from])) return;
      const [x, y] = sourcePosition(source);
      drag = {source, pointer:event.pointerId, clientX:event.clientX, clientY:event.clientY, x, y, moved:false};
      source.setPointerCapture?.(event.pointerId);
    });

    listen(board, 'pointermove', event => {
      if (!drag || event.pointerId !== drag.pointer) return;
      const dx = event.clientX - drag.clientX, dy = event.clientY - drag.clientY;
      if (!drag.moved && Math.hypot(dx, dy) < 5) return;
      drag.moved = true;
      const box = board.getBoundingClientRect();
      drag.point = [drag.x + dx / box.width * width, drag.y + dy / box.height * height];
      if (terminals.includes(drag.source)) {
        const [x, y] = wires[connected].start;
        const [endX, endY] = drag.point;
        wirePreview.setAttribute('d', `M${x} ${y}L${endX} ${endY}`);
        wirePreview.setAttribute('visibility', 'visible');
      } else {
        drag.source.classList.add('is-dragging');
        relocate(drag.source, drag.point);
      }
    });

    function clearDrag(restore) {
      if (!drag) return;
      const {source, moved, pointer} = drag;
      drag = undefined;
      if (moved) ignoredClick = source;
      source.classList.remove('is-dragging');
      wirePreview.setAttribute('visibility', 'hidden');
      if (restore && !terminals.includes(source)) relocate(source, sourcePosition(source));
      if (source.hasPointerCapture?.(pointer)) source.releasePointerCapture(pointer);
    }

    listen(board, 'pointerup', event => {
      if (!drag || event.pointerId !== drag.pointer) return;
      const {source, moved, point} = drag;
      if (!moved) { clearDrag(false); return; }
      const box = board.getBoundingClientRect();
      const [x, y] = terminals.includes(source) ? [event.clientX, event.clientY]
        : [box.left + point[0] / width * box.width, box.top + point[1] / height * box.height];
      const candidates = currentPhase() === 'cells' ? slots : currentPhase() === 'wires' ? terminals : [coverTarget];
      const target = hit(x, y, candidates);
      clearDrag(true);
      place(source, target, false);
    });
    for (const eventName of ['pointercancel', 'lostpointercapture']) {
      listen(board, eventName, event => { if (drag?.pointer === event.pointerId) clearDrag(true); });
    }

    sync();
    announce(instructions(currentPhase()));
    listen(document, 'reading-viewchange', event => {
      if (event.detail.id !== 'lab') clearDrag(true);
    });
    listen(root, 'labmodechange', event => { if (!event.detail.visible) clearDrag(true); });
    return () => {
      clearDrag(true);
      controller.abort();
      sessions.set(root, {placed, connected, covered, recorded, fault, hint});
      delete root.dataset.solarPhase;
      delete root.dataset.solarPlaced;
      delete root.dataset.solarWires;
    };
  }

  window.SolarAssemblyPractice = Object.freeze({mount});
})();

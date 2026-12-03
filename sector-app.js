(() => {
  const data = window.SECTOR_DATA;
  document.documentElement.dataset.sector = data.id;
  const $ = id => document.getElementById(id);
  const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const completed = new Set();
  const miniAnswers = new Map();
  let current = 0;
  const categories = data.categories || ['全部', '研發設計', '工程製造', '軟件與數據'];
  let category = '全部';
  window.CHIP_FINAL_QUIZ = data.finalQuiz;

  const symbols = {
    material: '<circle cx="200" cy="104" r="49" fill="#d8e9fb" stroke="#4d87b6" stroke-width="4"/><path d="M177 109l14-25 17 25 15-23" fill="none" stroke="#4d87b6" stroke-width="5"/>',
    wafer: '<ellipse cx="200" cy="110" rx="120" ry="60" fill="#d9edf8" stroke="#5891b7" stroke-width="4"/><path d="M120 84h160M88 107h224M110 132h180" stroke="#7aaac9" stroke-width="2"/>',
    cell: '<rect x="96" y="61" width="208" height="96" rx="8" fill="#5593c2"/><path d="M96 93h208M96 126h208M150 61v96M200 61v96M250 61v96" stroke="#e9f5ff" stroke-width="3"/><circle cx="330" cy="51" r="20" fill="#f6c86c"/><path d="M318 73l-26 22M332 79l-25 23" stroke="#dfa63b" stroke-width="3"/>',
    module: '<path d="M93 63h214l-19 102H75z" fill="#3f81b4" stroke="#1e5e91" stroke-width="4"/><path d="M146 63l-14 102M201 63l-12 102M255 63l-10 102M87 111h210" stroke="#b6def5" stroke-width="3"/>',
    inverter: '<rect x="105" y="60" width="78" height="99" rx="9" fill="#4b90be"/><rect x="217" y="60" width="78" height="99" rx="9" fill="#6cbba9"/><path d="M183 109h34m-8-8 8 8-8 8" stroke="#456f8e" stroke-width="4" fill="none"/><text x="144" y="119" fill="white" font-size="23" text-anchor="middle">DC</text><text x="256" y="119" fill="white" font-size="23" text-anchor="middle">AC</text>',
    grid: '<path d="M90 150l55-64 55 64z" fill="#d9e9f9" stroke="#6293b9" stroke-width="4"/><rect x="112" y="132" width="65" height="36" fill="#d9e9f9" stroke="#6293b9" stroke-width="4"/><rect x="240" y="75" width="61" height="88" rx="8" fill="#70b8aa"/><path d="M178 145h62M271 88v18m-10-9h20" stroke="#4f8191" stroke-width="4"/>',
    materials: '<circle cx="142" cy="111" r="39" fill="#d4e8fb" stroke="#6e9dc2" stroke-width="3"/><circle cx="255" cy="111" r="39" fill="#d2eee8" stroke="#5aa897" stroke-width="3"/><text x="142" y="117" text-anchor="middle" font-size="20" fill="#366b93">＋</text><text x="255" y="117" text-anchor="middle" font-size="20" fill="#287d6d">−</text>',
    coating: '<rect x="73" y="132" width="254" height="26" rx="5" fill="#a5b8ca"/><path d="M112 132V99h175v33" fill="#66a6cc"/><rect x="164" y="65" width="72" height="24" rx="5" fill="#477da3"/><path d="M200 89v10" stroke="#477da3" stroke-width="5"/>',
    assembly: '<rect x="99" y="60" width="202" height="100" rx="15" fill="#dcebf7" stroke="#598cad" stroke-width="4"/><path d="M125 81h150M125 99h150M125 117h150M125 135h150" stroke="#65ae9e" stroke-width="8"/>',
    formation: '<rect x="139" y="58" width="122" height="110" rx="12" fill="#62aaa2" stroke="#39827b" stroke-width="4"/><path d="M176 115l16 16 36-41" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>',
    pack: '<rect x="75" y="60" width="250" height="110" rx="13" fill="#d6e8f5" stroke="#5e91b5" stroke-width="4"/><g fill="#5ca997"><rect x="91" y="78" width="42" height="74" rx="5"/><rect x="145" y="78" width="42" height="74" rx="5"/><rect x="199" y="78" width="42" height="74" rx="5"/><rect x="253" y="78" width="42" height="74" rx="5"/></g>',
    drive: '<rect x="73" y="78" width="87" height="65" rx="8" fill="#65a99d"/><circle cx="266" cy="111" r="48" fill="#d8e9fa" stroke="#5187af" stroke-width="5"/><path d="M160 110h54m-9-8 9 8-9 8M266 87v48M242 111h48" fill="none" stroke="#4f87aa" stroke-width="4"/>',
    regeneration: '<rect x="44" y="84" width="48" height="52" rx="6" fill="#70b6a8" stroke="#438e84" stroke-width="3"/><circle cx="200" cy="110" r="44" fill="#d8e9fa" stroke="#5187af" stroke-width="5"/><circle cx="344" cy="110" r="28" fill="#d8e9fa" stroke="#5187af" stroke-width="5"/><path d="M155 110H100m8-8-8 8 8 8M311 110h-60m8-8-8 8 8 8" fill="none" stroke="#42a995" stroke-width="5"/><path d="M192 89l-10 25h20l-7 21 27-32h-19l8-14z" fill="#4a91b9"/><text x="68" y="155" text-anchor="middle" fill="#547189" font-size="12">電池</text><text x="200" y="170" text-anchor="middle" fill="#547189" font-size="12">電機</text><text x="344" y="155" text-anchor="middle" fill="#547189" font-size="12">車輪</text>',
    recycling: '<path d="M130 86a70 70 0 0 1 120-20l10 17M270 130a70 70 0 0 1-120 20l-10-17" fill="none" stroke="#42a995" stroke-width="9" stroke-linecap="round"/><path d="M250 65l10 18-20 0M150 152l-10-19 20 1" fill="#42a995"/><rect x="173" y="72" width="54" height="76" rx="8" fill="#78b7d3"/>',
    discover: '<circle cx="194" cy="111" r="54" fill="#dceafa" stroke="#668cb5" stroke-width="4"/><circle cx="194" cy="111" r="23" fill="#b5a4df"/><circle cx="194" cy="111" r="9" fill="#694aad"/><path d="M238 72l30-24M238 150l30 24" stroke="#946ec4" stroke-width="5"/>',
    preclinical: '<path d="M170 57h60m-47 0v45l-35 48q-10 17 10 17h84q20 0 10-17l-35-48V57" fill="#dceafa" stroke="#668cb5" stroke-width="4"/><path d="M163 141h74l17 23h-108z" fill="#afcfee"/><circle cx="185" cy="139" r="5" fill="#9076bd"/><circle cx="210" cy="150" r="5" fill="#9076bd"/>',
    clinical: '<circle cx="137" cy="84" r="19" fill="#b5a4df"/><circle cx="199" cy="78" r="23" fill="#80a9d4"/><circle cx="263" cy="84" r="19" fill="#b5a4df"/><path d="M104 156c0-35 20-48 33-48s33 13 33 48M164 156c0-39 21-52 35-52s35 13 35 52M230 156c0-35 20-48 33-48s33 13 33 48" fill="#dceafa" stroke="#668cb5" stroke-width="3"/>',
    review: '<rect x="133" y="57" width="134" height="119" rx="9" fill="#e1ecf8" stroke="#668cb5" stroke-width="4"/><path d="M156 91h84M156 112h84M156 133h55" stroke="#7f9fbf" stroke-width="5"/><circle cx="240" cy="145" r="18" fill="#b7a1df" stroke="#7e64ae" stroke-width="3"/>',
    manufacture: '<path d="M96 172v-60l55-31v31l55-31v31l55-31v91z" fill="#dceafa" stroke="#668cb5" stroke-width="4"/><rect x="118" y="135" width="23" height="20" fill="#9bbadd"/><rect x="173" y="135" width="23" height="20" fill="#9bbadd"/><rect x="228" y="135" width="23" height="20" fill="#9bbadd"/>',
    monitor: '<path d="M200 58l62 21v41c0 33-24 49-62 61-38-12-62-28-62-61V79z" fill="#dceafa" stroke="#668cb5" stroke-width="4"/><path d="M157 124h24l11-20 13 31 11-19h25" fill="none" stroke="#708ac6" stroke-width="5"/>',
    sunshine: '<circle cx="300" cy="65" r="25" fill="#f6c86c"/><path d="M108 95h151l-13 67H95z" fill="#478db7" stroke="#396e91" stroke-width="4"/><path d="M145 95l-10 67m47-67-9 67m47-67-8 67M103 128h150" stroke="#d9eff9" stroke-width="3"/>',
    wind: '<path d="M200 96v73" stroke="#668ca9" stroke-width="8"/><circle cx="200" cy="94" r="11" fill="#5585a3"/><path d="M200 86l-12-44 17-1zM210 97l43 14-7 14zM193 101l-30 34-12-13z" fill="#83afc8"/><path d="M86 72h51M75 90h46" stroke="#b6cedc" stroke-width="4" stroke-linecap="round"/>',
    hydro: '<path d="M80 96q30-13 60 0t60 0t60 0t60 0v68H80z" fill="#b4dff1"/><circle cx="220" cy="125" r="30" fill="#659fc3" stroke="#3e799d" stroke-width="4"/><path d="M220 98v54m-27-27h54m-46-19 38 38m0-38-38 38" stroke="#e1f1f7" stroke-width="3"/>',
    geothermal: '<path d="M80 105h240v65H80z" fill="#e9d2b5"/><path d="M102 140q27-18 54 0t54 0t54 0" fill="none" stroke="#da9370" stroke-width="5"/><path d="M170 153V80h70v52" fill="none" stroke="#678dad" stroke-width="7"/><path d="M180 69q-10-11 0-20m25 20q-10-11 0-20m25 20q-10-11 0-20" fill="none" stroke="#b8c8d5" stroke-width="4"/>',
    powergrid: '<path d="M89 164h222M125 164l35-96h80l35 96M160 69l-20 95m100-95 20 95M138 120h124M149 93h102" fill="none" stroke="#6089a4" stroke-width="5"/><path d="M80 78h240" stroke="#9ab8c8" stroke-width="4"/>',
    balance: '<rect x="94" y="64" width="212" height="113" rx="10" fill="#e0ecf7" stroke="#668cb5" stroke-width="4"/><path d="M115 145l36-24 28 10 30-39 29 14 45-25" fill="none" stroke="#4ba78e" stroke-width="6"/><circle cx="151" cy="121" r="5" fill="#4ba78e"/><circle cx="209" cy="92" r="5" fill="#4ba78e"/>',
    deposit: '<path d="M103 89l97-45 97 45zM118 98h164v65H118z" fill="#d8e8f4" stroke="#6085a5" stroke-width="4"/><path d="M151 101v59m49-59v59m49-59v59M104 166h192" stroke="#6085a5" stroke-width="5"/><circle cx="200" cy="76" r="13" fill="#b69251"/>',
    credit: '<rect x="74" y="84" width="95" height="68" rx="8" fill="#d8e8f4" stroke="#6085a5" stroke-width="3"/><rect x="233" y="84" width="95" height="68" rx="8" fill="#e8e0ca" stroke="#b69251" stroke-width="3"/><path d="M170 101h62m-8-7 8 7-8 7M230 134h-61m8-7-8 7 8 7" fill="none" stroke="#6e8fa3" stroke-width="4"/>',
    payment: '<rect x="78" y="78" width="100" height="74" rx="9" fill="#d8e8f4" stroke="#6085a5" stroke-width="4"/><rect x="224" y="78" width="100" height="74" rx="9" fill="#e8e0ca" stroke="#b69251" stroke-width="4"/><path d="M179 115h44m-9-9 9 9-9 9" fill="none" stroke="#6e8fa3" stroke-width="4"/>',
    insurance: '<path d="M200 53l61 22v42c0 32-24 48-61 60-37-12-61-28-61-60V75z" fill="#e8e0ca" stroke="#b69251" stroke-width="4"/><path d="M174 113h52M200 87v52" stroke="#a37c3d" stroke-width="5"/>',
    markets: '<rect x="88" y="69" width="224" height="104" rx="9" fill="#e2edf6" stroke="#789bb4" stroke-width="4"/><path d="M110 148l35-31 35 15 35-45 35 14 40-23" fill="none" stroke="#a68547" stroke-width="5"/><circle cx="180" cy="132" r="5" fill="#a68547"/>',
    oversight: '<rect x="120" y="57" width="160" height="121" rx="9" fill="#e6edf4" stroke="#789bb4" stroke-width="4"/><path d="M144 90h108m-108 25h108m-108 25h65" stroke="#88a6ba" stroke-width="5"/><circle cx="250" cy="150" r="23" fill="#e8d9b5" stroke="#a68547" stroke-width="4"/>'
  };
  const beforeSymbols = {
    material: '<path d="M108 148l35-72 36 29 31-51 74 94z" fill="#d6c4a4" stroke="#9e8a70" stroke-width="4"/><path d="M164 132l22-28 22 28" fill="none" stroke="#9e8a70" stroke-width="3"/>',
    wafer: symbols.material,
    cell: symbols.wafer,
    module: '<g fill="#75abd0" stroke="#4c82ae" stroke-width="3"><rect x="98" y="74" width="55" height="55" rx="4"/><rect x="172" y="74" width="55" height="55" rx="4"/><rect x="246" y="74" width="55" height="55" rx="4"/></g>',
    inverter: '<rect x="119" y="69" width="162" height="90" rx="8" fill="#5593c2"/><path d="M173 69v90m54-90v90M119 114h162" stroke="#d5edfa" stroke-width="3"/><text x="200" y="190" text-anchor="middle" fill="#55738f" font-size="16">DC</text>',
    grid: symbols.inverter,
    materials: '<g fill="#d5e6f5" stroke="#6e9dc2" stroke-width="3"><circle cx="125" cy="102" r="25"/><circle cx="200" cy="102" r="25"/><circle cx="275" cy="102" r="25"/></g>',
    coating: symbols.materials,
    assembly: '<rect x="98" y="78" width="205" height="14" rx="4" fill="#65a9cc"/><rect x="98" y="105" width="205" height="14" rx="4" fill="#e2d6b9"/><rect x="98" y="132" width="205" height="14" rx="4" fill="#65ae9e"/>',
    formation: symbols.assembly,
    pack: '<g fill="#70b6a8" stroke="#438e84" stroke-width="3"><rect x="80" y="79" width="50" height="72" rx="6"/><rect x="143" y="79" width="50" height="72" rx="6"/><rect x="206" y="79" width="50" height="72" rx="6"/><rect x="269" y="79" width="50" height="72" rx="6"/></g>',
    drive: symbols.pack,
    regeneration: symbols.drive,
    recycling: symbols.pack,
    discover: '<circle cx="130" cy="109" r="21" fill="#dceafa" stroke="#668cb5" stroke-width="3"/><circle cx="200" cy="109" r="21" fill="#dceafa" stroke="#668cb5" stroke-width="3"/><circle cx="270" cy="109" r="21" fill="#dceafa" stroke="#668cb5" stroke-width="3"/>',
    preclinical: symbols.discover,
    clinical: symbols.preclinical,
    review: symbols.clinical,
    manufacture: symbols.review,
    monitor: symbols.manufacture,
    sunshine: symbols.module,
    wind: '<path d="M85 81h190M111 111h205M78 142h170" stroke="#85b7c8" stroke-width="7" stroke-linecap="round"/>',
    hydro: '<path d="M75 90q30-15 60 0t60 0t60 0t60 0M75 119q30-15 60 0t60 0t60 0t60 0M75 148q30-15 60 0t60 0t60 0t60 0" fill="none" stroke="#81bbd5" stroke-width="7"/>',
    geothermal: '<path d="M80 105h240v65H80z" fill="#e9d2b5"/><path d="M102 140q27-18 54 0t54 0t54 0" fill="none" stroke="#da9370" stroke-width="5"/>',
    powergrid: '<circle cx="120" cy="110" r="35" fill="#f5d285"/><path d="M200 66v90m-26-55 26-35 26 35M260 91h45v58h-45z" fill="#c3e6df" stroke="#5c9b91" stroke-width="4"/>',
    balance: '<circle cx="125" cy="103" r="29" fill="#f5d285"/><path d="M220 95v69M220 95l-30-30m30 30 37-25m-37 25 10 44" stroke="#80a9c0" stroke-width="5"/>',
    deposit: '<rect x="125" y="82" width="150" height="82" rx="12" fill="#e8e0ca" stroke="#b69251" stroke-width="4"/><circle cx="217" cy="123" r="7" fill="#9c7e48"/>',
    credit: '<path d="M103 89l97-45 97 45zM118 98h164v65H118z" fill="#d8e8f4" stroke="#6085a5" stroke-width="4"/><path d="M151 101v59m49-59v59m49-59v59" stroke="#6085a5" stroke-width="5"/>',
    payment: '<rect x="133" y="80" width="134" height="78" rx="9" fill="#d8e8f4" stroke="#6085a5" stroke-width="4"/><path d="M133 105h134" stroke="#6085a5" stroke-width="7"/>',
    insurance: '<circle cx="200" cy="84" r="22" fill="#c7dcea"/><path d="M151 159c0-38 24-51 49-51s49 13 49 51" fill="#e2edf6" stroke="#789bb4" stroke-width="4"/>',
    markets: '<rect x="102" y="82" width="86" height="72" rx="8" fill="#d8e8f4" stroke="#6085a5" stroke-width="3"/><rect x="213" y="82" width="86" height="72" rx="8" fill="#e8e0ca" stroke="#b69251" stroke-width="3"/>',
    oversight: '<rect x="133" y="64" width="134" height="105" rx="9" fill="#e6edf4" stroke="#789bb4" stroke-width="4"/><path d="M154 92h92m-92 24h92m-92 24h64" stroke="#88a6ba" stroke-width="5"/>'
  };
  function picture(step, done) {
    const shape = (done ? step.visual.afterSvg : step.visual.beforeSvg) || (done ? symbols : beforeSymbols)[step.visual.kind] || symbols.material;
    const accent = done ? '<circle cx="330" cy="170" r="18" fill="#2c9d85"/><path d="M320 170l7 7 12-15" fill="none" stroke="white" stroke-width="4" stroke-linecap="round"/>' : '';
    const label = done ? step.visual.after : step.visual.before;
    return `<svg viewBox="0 0 400 220" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><text x="200" y="31" text-anchor="middle" fill="#547189" font-family="sans-serif" font-size="14">${esc(label)}</text><g data-scene>${shape}</g>${accent}</svg>`;
  }
  function miniQuestion(step, index) {
    const q = step.quiz;
    const selected = miniAnswers.get(index);
    const feedback = selected === undefined ? '' : `${selected === q.answer ? '答對了！' : '再想想。'} ${q.explanation}`;
    return `<div class="quiz-question"><p>${esc(q.question)}</p><div class="quiz-options" role="group" aria-label="${esc(q.question)}">${q.options.map((option, i) => `<button type="button" class="quiz-option${selected === i ? ' selected' : ''}" data-mini-answer="${i}" aria-pressed="${selected === i}">${esc(option)}</button>`).join('')}</div><p class="quiz-feedback" aria-live="polite">${esc(feedback)}</p></div>`;
  }
  function renderStep() {
    const step = data.steps[current], done = completed.has(current);
    $('step-count').textContent = `${data.steps.length} 個步驟`;
    $('step-nav').innerHTML = data.steps.map((item, i) => `<button type="button" data-step="${i}" class="${i === current ? 'active' : ''}" aria-label="第 ${i + 1} 步：${esc(item.title)}，${completed.has(i) ? '已完成' : '未完成'}" ${i === current ? 'aria-current="step"' : ''}><span class="step-num">${String(i + 1).padStart(2, '0')}</span><span class="step-name">${esc(item.title)}</span>${completed.has(i) ? '<span class="step-done" aria-hidden="true">✓</span>' : ''}</button>`).join('');
    const nav = $('step-nav');
    if (nav.scrollWidth > nav.clientWidth) {
      const selected = nav.querySelector('[aria-current="step"]');
      const box = nav.getBoundingClientRect(), target = selected.getBoundingClientRect();
      if (target.left < box.left) nav.scrollBy({ left: target.left - box.left });
      else if (target.right > box.right) nav.scrollBy({ left: target.right - box.right });
    }
    $('step-label').textContent = `STEP ${String(current + 1).padStart(2, '0')} / ${String(data.steps.length).padStart(2, '0')}`;
    $('step-title').textContent = step.title;
    $('step-subtitle').textContent = step.subtitle;
    $('step-summary').textContent = step.summary;
    $('step-details').innerHTML = `<ul>${step.detail.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`;
    $('step-industry').textContent = step.industry;
    $('step-quiz').innerHTML = miniQuestion(step, current);
    $('process-visual').innerHTML = picture(step, done);
    $('process-visual').setAttribute('aria-label', `${step.title}：${done ? step.visual.after : step.visual.before}。${step.summary}`);
    $('visual-caption').textContent = done ? step.visual.after : '按操作按鈕，觀察示意變化';
    $('action-button').textContent = done ? '✓ 已完成操作' : step.action;
    $('action-button').disabled = done;
    $('action-result').textContent = done ? '已完成這一步的示意操作。' : '';
    $('previous-step').disabled = current === 0;
    $('next-step').textContent = current === data.steps.length - 1 ? '探索產業地圖' : '下一個步驟';
    $('progress-text').textContent = `已操作 ${completed.size} / ${data.steps.length} 步`;
    window.dispatchEvent(new window.CustomEvent('chip-progress', { detail: { completed: completed.size, total: data.steps.length } }));
  }
  function renderFilter() {
    $('career-filters').innerHTML = `<div class="career-filter-heading">探索相關職業</div><div class="career-filter-buttons" role="group" aria-label="職業分類篩選">${categories.map(value => `<button type="button" data-career-filter="${value}" aria-pressed="${value === category}">${value}</button>`).join('')}</div><p class="career-filter-status" role="status"></p>`;
    const matches = data.industries.map((item, index) => ({ item, index, careers: category === '全部' ? item.careers : item.careers.filter(career => career.categories.includes(category)) })).filter(entry => entry.careers.length);
    $('career-filters').querySelector('.career-filter-status').textContent = matches.length ? `顯示 ${matches.length} 個產業環節${category === '全部' ? '' : `，職業分類：${category}`}。` : '沒有符合這個分類的職業。';
    $('industry-grid').innerHTML = matches.map(({ item, index, careers }) => `<article class="industry-card"><span class="industry-number">${String(index + 1).padStart(2, '0')} / INDUSTRY</span><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p><div class="career">相關職業：${careers.map(c => esc(c.name)).join('、')}</div><div class="related-steps"><span>相關步驟</span><div class="related-step-buttons">${item.steps.map(i => `<button type="button" data-related-step="${i}">${String(i + 1).padStart(2, '0')} ${esc(data.steps[i].title)}</button>`).join('')}</div></div></article>`).join('');
  }
  function renderGlossary(query = '') {
    const term = query.trim().toLocaleLowerCase();
    const matches = data.glossary.filter(item => `${item.term} ${item.definition}`.toLocaleLowerCase().includes(term));
    $('glossary-list').innerHTML = matches.map(item => `<details><summary>${esc(item.term)}<span>＋</span></summary><p>${esc(item.definition)}</p></details>`).join('');
    $('glossary-status').textContent = matches.length ? `找到 ${matches.length} 個術語` : '找不到符合的術語，請試試其他關鍵字。';
  }
  function selectTab(tab, focus = false) {
    document.querySelectorAll('.lab-tabs [role="tab"]').forEach(item => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      $(item.getAttribute('aria-controls')).hidden = !selected;
    });
    if (focus) tab.focus();
  }
  $('sector-name').textContent = data.name;
  $('hero-line1').textContent = data.heroLine1;
  $('hero-line2').textContent = data.heroLine2;
  $('hero-description').textContent = data.heroDescription;
  $('concepts').innerHTML = data.concepts.map((item, i) => `<article><span class="concept-index">${String(i + 1).padStart(2, '0')}</span><div class="concept-icon material-icon" aria-hidden="true">✦</div><h3>${esc(item.name)}</h3><p>${esc(item.description)}</p><span class="concept-tag">${esc(item.tag)}</span></article>`).join('');
  $('flow').innerHTML = data.flow.map((item, i) => `${i ? `<b aria-hidden="true">${data.flowMode === 'topics' ? '·' : '→'}</b>` : ''}<span>${esc(item)}</span>`).join('');
  $('source-links').innerHTML = data.sources.map(source => `<a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer"><span>${esc(source.title)}</span><b aria-hidden="true">↗</b></a>`).join('');
  $('step-nav').addEventListener('click', event => { const button = event.target.closest('[data-step]'); if (button) { current = Number(button.dataset.step); renderStep(); $('step-nav').querySelector(`[data-step="${current}"]`).focus(); } });
  $('action-button').addEventListener('click', () => { completed.add(current); renderStep(); $('action-result').textContent = '操作完成！' + data.steps[current].summary; });
  $('previous-step').addEventListener('click', () => { if (current > 0) { current--; renderStep(); } });
  $('next-step').addEventListener('click', () => { if (current < data.steps.length - 1) { current++; renderStep(); } else location.hash = 'industry'; });
  $('step-quiz').addEventListener('click', event => {
    const button = event.target.closest('[data-mini-answer]');
    if (!button) return;
    const answer = Number(button.dataset.miniAnswer);
    const question = data.steps[current].quiz;
    miniAnswers.set(current, answer);
    $('step-quiz').querySelectorAll('[data-mini-answer]').forEach(option => {
      const selected = option === button;
      option.classList.toggle('selected', selected);
      option.setAttribute('aria-pressed', String(selected));
    });
    $('step-quiz').querySelector('.quiz-feedback').textContent = `${answer === question.answer ? '答對了！' : '再想想。'} ${question.explanation}`;
  });
  $('career-filters').addEventListener('click', event => {
    const button = event.target.closest('[data-career-filter]');
    if (!button) return;
    category = button.dataset.careerFilter;
    renderFilter();
    $('career-filters').querySelector(`[data-career-filter="${category}"]`).focus();
  });
  $('industry-grid').addEventListener('click', event => {
    const button = event.target.closest('[data-related-step]');
    if (!button) return;
    current = Number(button.dataset.relatedStep);
    renderStep();
    location.hash = 'lab';
    $('step-title').focus({ preventScroll: true });
  });
  $('glossary-search').addEventListener('input', event => renderGlossary(event.target.value));
  const tabs = document.querySelector('.lab-tabs');
  tabs.addEventListener('click', event => { const tab = event.target.closest('[role="tab"]'); if (tab) selectTab(tab); });
  tabs.addEventListener('keydown', event => {
    const items = [...tabs.querySelectorAll('[role="tab"]')], index = items.indexOf(document.activeElement);
    if (index < 0) return;
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % items.length;
    else if (event.key === 'ArrowLeft') next = (index + items.length - 1) % items.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = items.length - 1;
    else return;
    event.preventDefault(); selectTab(items[next], true);
  });
  $('sector-industry-count').textContent = data.industries.length;
  $('sector-quiz-count').textContent = data.finalQuiz.length;
  renderStep(); renderFilter(); renderGlossary(); window.initQuizUI({ recommendation: data.next });
})();

const icons = ['A', 'B', 'C', 'D'];
const colors = ['#ffd479', '#74d7da', '#bdadfb', '#f29d87'];
const locations = [-2.5, 0, 2.5];

function placementRule(actual, expected, reasons) {
  const mismatch = expected.findIndex((station, token) => station !== actual[token]);
  return mismatch < 0 ? null : {message: reasons[mismatch], station: actual[mismatch]};
}

function sumAt(placements, station, weights) {
  return weights.reduce((total, value, token) => total + (placements[token] === station ? value : 0), 0);
}

const scenarios = {
  accounting: {
    title: '帳目差額核對', short: '帳目核對', step: 2, style: 'ledger',
    intro: '同一宗付款有兩份記錄。將對得上嘅配成一對，將有差額嘅一對送去覆核。',
    stations: ['金額相符', '差額待查', '缺少另一份'],
    tokens: ['付款單 A · 3', '銀行記錄 A · 3', '付款單 B · 5', '入帳記錄 B · 4'],
    pass: [0, 0, 1, 1],
    grade(placed) {
      return placementRule(placed, this.pass, [
        '付款單 A 同銀行記錄 A 係同一宗，金額都係 3。將兩份放喺「金額相符」。',
        '將銀行記錄 A 配返付款單 A，核對兩個金額。',
        '付款單 B 同入帳記錄 B 都在場，金額差 1。保留兩份一齊覆核。',
        '入帳記錄 B 顯示 4，但付款單 B 顯示 5。可以定位差額，未知道點解有差額。'
      ]);
    },
    message: '已配對兩宗付款。A 相符，B 差 1，兩份記錄會留喺覆核格。'
  },
  advertising: {
    title: '宣傳版位分配', short: '宣傳排位', step: 3, style: 'poster',
    intro: '用最多兩個版位，令短片受眾同社區受眾各有至少 4 點示意接觸分。其餘稿件可以留起。',
    stations: ['短片平台', '社區告示', '留作備稿'],
    tokens: ['演出短片 · 短片 4', '活動海報 · 社區 4', '簡短海報 · 社區 2', '短片預告 · 短片 2'],
    pass: [0, 1, 2, 2],
    grade(placed) {
      const short = sumAt(placed, 0, [4, 0, 0, 2]);
      const community = sumAt(placed, 1, [0, 4, 2, 0]);
      const used = placed.filter(destination => destination < 2).length;
      if (used > 2) return {message: '使用咗 ' + used + ' 個版位，但今關預算只有兩個。試留起接觸分較低嘅稿件。'};
      if (short < 4) return {message: '短片受眾只有 ' + short + ' 點。將較貼合短片平台嘅稿件放返該區。', station: 0};
      if (community < 4) return {message: '社區受眾只有 ' + community + ' 點。比較告示區兩份海報嘅示意分。', station: 1};
      return null;
    },
    message: '兩類受眾各有 4 點，用咗兩個版位。分數用嚟比較本題嘅選擇。'
  },
  biopharma: {
    title: '匿名通報核對', short: '通報核對', step: 5, style: 'archive',
    intro: '整理由虛構系統收到嘅四份安全通報。分清獨立事件、同一事件嘅補件同欠資料嘅通報。',
    stations: ['逐宗保留', '併回 R12', '待補編號'],
    tokens: ['R12 初次通報', 'R12 同一事件補件', 'R31 另一宗通報', '缺事件編號'],
    pass: [0, 1, 0, 2],
    grade(placed) {
      return placementRule(placed, this.pass, [
        'R12 初報開咗一宗事件，保留作呢宗嘅主記錄。',
        '第二份係 R12 嘅補件。併回主記錄，避免將同一宗計成兩宗。',
        'R31 已標明係另一宗事件，需要獨立保留。',
        '欠事件編號嘅通報需要先補資料，再核對係咪同一宗。'
      ]);
    },
    message: '桌面保留兩宗已識別嘅事件和一份待補件。報告本身記錄觀察，因果需要另外評估。',
    source: ['美國 FDA 通報資料限制', 'https://www.fda.gov/drugs/fda-adverse-event-monitoring-system-aems/fda-adverse-event-monitoring-system-aems-public-dashboard']
  },
  finance: {
    title: '到賬時間挑戰', short: '資金到賬', step: 5, style: 'bank',
    intro: '虛構賬戶今日要付最少 4 個遊戲單位，仲要留最少 1 個已到賬單位做緩衝。',
    stations: ['今日付款', '留作緩衝', '明日再計'],
    tokens: ['已到賬 · 2', '已到賬 · 3', '明日到期 · 4', '已到賬 · 1'],
    pass: [0, 0, 2, 1],
    grade(placed) {
      if (placed[2] !== 2) return {message: '呢筆 4 要明日先到期。今日付款同緩衝只計已到賬單位。', station: placed[2]};
      const available = [2, 3, 0, 1];
      const paid = sumAt(placed, 0, available);
      const reserve = sumAt(placed, 1, available);
      if (paid < 4) return {message: '今日付款只有 ' + paid + ' 個可用單位，仍有缺口。', station: 0};
      if (reserve < 1) return {message: '付得出今日款項，但已到賬嘅緩衝用晒。試留返一部分。', station: 1};
      return null;
    },
    message: '今日付款和緩衝均達標，明日到期嘅一筆另計。數值屬於虛構示例。',
    source: ['香港金管局流動性監管框架', 'https://brdr.hkma.gov.hk/eng/doc-ldg/docId/getPdf/20251217-7-EN/LM-1.pdf']
  },
  insurance: {
    title: '共同儲備分配', short: '風險分攤', step: 0, style: 'pool',
    intro: '用虛構共同儲備支付兩宗已確認嘅索償，甲要 4、乙要 2，仲要留最少 1 個單位。',
    stations: ['索償甲 · 4', '索償乙 · 2', '保留儲備'],
    tokens: ['儲備 · 3', '儲備 · 2', '儲備 · 1', '儲備 · 1'],
    pass: [0, 1, 0, 2],
    grade(placed) {
      const weights = [3, 2, 1, 1];
      for (const [station, target] of [4, 2].entries()) {
        const amount = sumAt(placed, station, weights);
        if (amount !== target) return {message: this.stations[station] + '，目前分到 ' + amount + '。調整籌碼後再核對。', station};
      }
      if (sumAt(placed, 2, weights) < 1) return {message: '仲要留至少一個單位作儲備。', station: 2};
      return null;
    },
    message: '兩宗指定索償已分配，儲備仲留一個單位。點數只用來示範共用儲備。',
    source: ['香港保險業監管局風險分攤背景', 'https://www.ia.org.hk/en/legislative_framework/circulars/reg_matters/files/Cir_dd_27.02.2023_IFPCD.pdf']
  },
  legal: {
    title: '事實與推測分類', short: '證據整理', step: 1, style: 'casework',
    intro: '整理一宗虛構交收爭議嘅四份資料。根據每張卡寫咗甚麼，分開原始文件、轉述同推測。',
    stations: ['原始文件', '待核對轉述', '意見或推測'],
    tokens: ['有日期嘅交收單', '有日期嘅郵件原文', '未核對嘅路人轉述', '對對方動機嘅猜測'],
    pass: [0, 0, 1, 2],
    grade(placed) {
      return placementRule(placed, this.pass, [
        '交收單係保留下來嘅原始文件。讀取當中記載，之後仲可以核對內容。',
        '郵件原文係可以直接查看嘅資料，先保留原文同日期。',
        '卡上係一段轉述，來源和細節仲要核對。',
        '動機係猜測。將佢放入推測格，方便之後睇清楚資料支持到幾多。'
      ]);
    },
    message: '四份資料已分好，之後可以沿日期核對文件同轉述。分類屬於本題嘅整理方法。'
  },
  tourism: {
    title: '酒店接待分流', short: '酒店接待', step: 3, style: 'hotel',
    intro: '四組住客同時到酒店。將已登記住客分去自助櫃台，並照顧需要人手同無梯通道嘅住客。',
    stations: ['自助 · 兩組', '職員 · 一組', '無梯 · 一組'],
    tokens: ['兩人已登記 A', '兩人已登記 B', '需要口語協助', '需要無梯通道'],
    pass: [0, 0, 1, 2],
    grade(placed) {
      if (placed[2] !== 1) return {message: '呢組需要職員口頭解釋入住資料，試安排去有職員嘅櫃台。', station: placed[2]};
      if (placed[3] !== 2) return {message: '呢組需要無梯通道，按路線安排去無梯櫃台。', station: placed[3]};
      if (placed[0] !== 0 || placed[1] !== 0) return {message: '兩組已登記住客可以用自助櫃台，避免佔用其他兩個櫃台嘅名額。', station: 0};
      return null;
    },
    message: '四組住客都到對應櫃台，兩個需要專門安排嘅櫃台各留一組。'
  }
};

export function getCaseGame(industry) {
  const scenario = scenarios[industry];
  if (!scenario) return undefined;
  const {title, intro, step, tokens, stations, style, source, message, pass} = scenario;

  const markup = [
    '<p>先點一件物件，再點接收位置。你亦可以用下方按鈕移位，再比較檢查結果。</p>',
    '<fieldset><legend>揀物件</legend><div class="mini-game-actions">',
    ...tokens.map((token, index) => '<button type="button" data-action="select" data-value="' + index + '" aria-pressed="false">' + icons[index] + ' · ' + token + '</button>'),
    '</div></fieldset>',
    '<fieldset><legend>放入位置</legend><div class="mini-game-actions">',
    ...stations.map((station, index) => '<button type="button" data-action="place" data-value="' + index + '">' + station + '</button>'),
    '</div></fieldset>',
    '<div class="mini-game-actions"><button type="button" class="mini-game-primary" data-action="check">檢查分配</button></div>',
    '<div class="mini-game-results"><p data-case-positions></p></div>',
    '<p class="mini-game-status" role="status" aria-atomic="true" data-case-feedback></p>',
    source ? '<p class="mini-game-source">延伸閱讀 <a href="' + source[1] + '" target="_blank" rel="noopener noreferrer">' + source[0] + '</a></p>' : ''
  ].join('');

  const diagram = '<svg viewBox="0 0 378 212" width="378" height="212" aria-hidden="true">' +
    '<rect width="378" height="212" fill="#122638"/><path d="M27 132H351" stroke="#365575" stroke-width="2" stroke-dasharray="5 8"/>' +
    stations.map((station, index) => '<g data-action="place" data-value="' + index + '" transform="translate(' + (83 + index * 106) + ' 70)">' +
      '<rect data-case-art-station="' + index + '" x="-48" y="-45" width="96" height="86" rx="11" fill="#253e55" stroke="#80aecb" stroke-width="2"/>' +
      '<text x="0" y="-24" text-anchor="middle" font-size="12" font-weight="700" fill="#edf7ff" pointer-events="none">' + station + '</text></g>').join('') +
    tokens.map((_, index) => '<g data-action="select" data-value="' + index + '" data-case-art-token="' + index + '">' +
      '<rect x="-12" y="-11" width="24" height="22" rx="5" fill="' + colors[index] + '" stroke="#22334c" stroke-width="2"/>' +
      '<text x="0" y="4" text-anchor="middle" font-size="12" font-weight="800" fill="#152539" pointer-events="none">' + icons[index] + '</text></g>').join('') +
    '<text x="189" y="196" text-anchor="middle" fill="#c8e0f6" font-size="12">等候放置</text></svg>';

  const firstMessage = '揀一件物件，再放入合適位置。四件都放好，就可以檢查。';
  function initialState() {
    return {selected: null, placements: tokens.map(() => -1), result: 'ready', station: -1, message: firstMessage};
  }

  function reduce(state, action) {
    const {type} = action;
    if (type === 'check') {
      if (state.placements.includes(-1)) return {...state, result: 'incomplete', station: -1, message: '仲有物件喺等候區。先放好四件，再檢查。'};
      const problem = scenario.grade(state.placements);
      return {...state, result: problem ? 'fail' : 'pass', station: problem?.station ?? -1, message: problem?.message ?? message};
    }
    if (!/^\d$/.test(action.value)) return state;
    const value = Number(action.value);
    if (type === 'select' && tokens[value]) {
      return {...state, selected: value, message: '已揀 ' + icons[value] + '。點一個接收位置。'};
    }
    if (type !== 'place' || !stations[value]) return state;
    if (state.selected === null) return {...state, message: '先揀一件要移動嘅物件。'};
    const placements = [...state.placements];
    placements[state.selected] = value;
    return {...state, placements, selected: null, station: -1, result: 'ready',
      message: '已將 ' + icons[state.selected] + ' 放入「' + stations[value] + '」。'};
  }

  function render(root, state) {
    root.dataset.caseResult = state.result;
    const feedback = root.querySelector('[data-case-feedback]');
    if (feedback.textContent !== state.message) feedback.textContent = state.message;
    root.querySelector('[data-case-positions]').textContent = state.placements.map((destination, token) =>
      icons[token] + '：' + (stations[destination] ?? '等候區')).join(' · ');
    for (const [token, destination] of state.placements.entries()) {
      root.querySelector('button[data-action="select"][data-value="' + token + '"]')
        .setAttribute('aria-pressed', String(state.selected === token));
      const order = state.placements.slice(0, token).filter(value => value === destination).length;
      const x = destination === -1 ? 76 + token * 75 : 83 + destination * 106 - 19 + order % 2 * 38;
      const y = destination === -1 ? 165 : 69 + Math.floor(order / 2) * 24;
      const chip = root.querySelector('[data-case-art-token="' + token + '"]');
      chip.setAttribute('transform', 'translate(' + x + ' ' + y + ')');
      chip.firstElementChild.setAttribute('stroke', state.selected === token ? '#ffffff' : '#22334c');
    }
    for (const [index, plate] of [...root.querySelectorAll('[data-case-art-station]')].entries()) {
      const color = state.result === 'pass' ? '#74dfa2' : state.station === index ? '#ffa28b' : '#80aecb';
      plate.setAttribute('stroke', color);
    }
  }

  return {
    id: industry + '-case-game', step, title, intro, markup, diagram, initialState, reduce, render,
    loadScene: () => import('./industry-cases-scene.mjs').then(({createCaseScene}) => ({
      createScene: (canvas, hooks) => createCaseScene(canvas, hooks, {stations, style, icons, colors, locations})
    })),
    demo: pass.flatMap((destination, token) => [{type: 'select', value: String(token)}, {type: 'place', value: String(destination)}])
  };
}

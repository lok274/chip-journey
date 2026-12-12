const control = (id, label, station, choices) => ({id, label, station, choices});
const station = (id, label, type, x, z) => ({id, label, type, x, z});
const move = (nodes, type = 'good', amount = 1) => ({nodes, type, amount});

const games = {
  electricity: {
    title: '電力調度', step: 3, run: '試行配電', token: 'energy',
    intro: '小鎮兩區合共需要 7 個遊戲電量單位。固定電源出力 2，調整風電同儲能支援，令供應啱啱好。',
    source: ['美國能源資訊署電網供求', 'https://www.eia.gov/electricity/gridmonitor/'],
    color: '#ffe07a',
    stations: [
      station('base', '固定電源', 'panels', -3.1, -1.28), station('wind', '風電', 'turbine', -3, .05),
      station('reserve', '儲能', 'battery', -3.1, 1.22), station('control', '調度台', 'pylon', 0, 0),
      station('homes', '居民區', 'houses', 3, -1), station('workshop', '工場', 'plant', 3, 1)
    ],
    links: [['base','control'],['wind','control'],['reserve','control'],['control','homes'],['control','workshop']],
    controls: [
      control('wind','風電出力','wind',{low:'2 單位',normal:'3 單位',high:'4 單位'}),
      control('reserve','儲能支援','reserve',{hold:'保留 · 0',one:'補 1 單位',two:'補 2 單位'})
    ],
    answer: {wind:'normal',reserve:'two'},
    evaluate(s) {
      const wind = {low:2,normal:3,high:4}[s.wind];
      const stored = {hold:0,one:1,two:2}[s.reserve];
      const supply = 2 + wind + stored;
      const workshop = Math.min(4, supply - 3);
      const deliveries = [move(['base','control'],'good',2), move(['wind','control'],'good',wind)];
      if (stored) deliveries.push(move(['reserve','control'],'good',stored));
      deliveries.push(move(['control','homes'],'good',3), move(['control','workshop'],supply < 7 ? 'hold' : 'good',workshop));
      return {pass:supply === 7, message: supply < 7
        ? '差 ' + (7 - supply) + ' 單位。居民區先取得 3 單位，模型內工場未獲足夠供應。試提高出力或儲能支援。'
        : supply > 7 ? '多出 ' + (supply - 7) + ' 單位。試降低其中一項出力，令今輪供應貼合需求。'
        : '調度成功。居民區收到 3 單位，工場收到 4 單位。',
      readings:[['合計供應',supply + ' 單位'],['兩區需求','7 單位'],['工場到電',workshop + ' / 4']], deliveries};
    }
  },
  environment: {
    title: '環境採樣', step: 0, run: '收集並比較', token: 'sample',
    intro: '想知示意河段上下游嘅讀數有冇差異。選採樣點同樣本數，將樣本送返檢測台。',
    source: ['美國 EPA 監測品質指引', 'https://www.epa.gov/sites/default/files/2015-10/documents/final_cso_pccm_guidance.pdf#page=89'],
    color: '#91edf7',
    stations: [
      station('up', '上游', 'bank', -3.2, -.85), station('below', '下游', 'bank', -3.2, .9),
      station('compare', '點位', 'flag', -1.1, -.86), station('repeat', '次數', 'racks', -1.1, 1.12),
      station('lab', '檢測台', 'flask', 1.2, 0), station('report', '讀數', 'display', 3.12, 0)
    ],
    links: [['up','compare'],['below','repeat'],['compare','lab'],['repeat','lab'],['lab','report']],
    controls: [
      control('sample','選採樣點','compare',{below:'只取下游',paired:'上游＋下游'}),
      control('repeats','各點樣本數','repeat',{one:'各 1 份',two:'各 2 份'})
    ],
    answer: {sample:'paired',repeats:'two'},
    evaluate(s) {
      const paired = s.sample === 'paired';
      const times = s.repeats === 'two' ? 2 : 1;
      const pass = paired && times === 2;
      return {pass, message: !paired
        ? '報告暫停。只有下游讀數，無法同上游背景比較。加返上游樣本。'
        : times === 1 ? '已有兩個點，各一份數據未睇到重複樣本之間嘅差異。試各取兩份。'
        : '比較完成。今組遊戲讀數下游較高，每組內亦有變動。差異可以成為再調查嘅線索。',
      readings:[['上游讀數',paired ? (times === 2 ? '2、3' : '2') : '未採樣'],['下游讀數',times === 2 ? '6、7' : '6'],['讀數單位','遊戲刻度']],
      deliveries:[move(['below','repeat','lab'],'good',times),...(paired?[move(['up','compare','lab'],'good',times)]:[]),move(['lab','report'],pass?'good':'hold')]};
    }
  },
  waste: {
    title: '回收分流', step: 1, run: '開動分揀線', token: 'material',
    intro: '示意回收站收到乾紙同空金屬罐。為兩件物品安排去向，睇輸送帶會將佢哋送去邊。',
    source: ['美國 EPA 常見物品回收分類', 'https://www.epa.gov/recycle/how-do-i-recycle-common-recyclables'],
    color: '#c9f595',
    stations: [
      station('paperIn', '乾紙', 'paper', -3.08, -.92), station('canIn', '空罐', 'can', -3.08, .92),
      station('paper', '紙箱', 'basket', 2.85, -1.26), station('metal', '金屬箱', 'basket', 2.85, 0),
      station('hold', '待分箱', 'basket', 2.85, 1.26), station('split', '分流滑槽', 'belt', -.55, 0)
    ],
    links: [['paperIn','split'],['canIn','split'],['split','paper'],['split','metal'],['split','hold']],
    controls: [
      control('paper','乾紙去向','paperIn',{metal:'金屬箱',paper:'紙箱',hold:'待分箱'}),
      control('can','空罐去向','canIn',{paper:'紙箱',metal:'金屬箱',hold:'待分箱'})
    ],
    answer: {paper:'paper',can:'metal'},
    evaluate(s) {
      const paper = s.paper === 'paper';
      const metal = s.can === 'metal';
      const names = {paper:'紙箱',metal:'金屬箱',hold:'待分箱'};
      return {pass:paper && metal,
        message: !paper ? '乾紙送咗去' + names[s.paper] + '。按模型上面嘅材質標籤重新分流。'
          : !metal ? '空罐送咗去' + names[s.can] + '。將金屬罐同紙分開再試。'
          : '分流完成。兩件物品各自入咗相符嘅箱，可以再按本地安排處理。',
        readings:[['乾紙落點',names[s.paper]],['空罐落點',names[s.can]],['正確分類',(Number(paper)+Number(metal))+' / 2']],
        deliveries:[move(['paperIn','split',s.paper],paper ? 'good' : 'error'),move(['canIn','split',s.can],metal ? 'good' : 'error')]
      };
    }
  },
  networks: {
    title: '封包路由', step: 2, run: '發送三個封包', token: 'packet',
    intro: '兩條虛構路線容量唔同。選送出節奏同路線，令 3 個封包都抵達收件端。',
    source: ['Cloudflare 網絡流量與路由概念', 'https://developers.cloudflare.com/fundamentals/concepts/traffic-flow-cloudflare/'],
    color: '#a0bbff',
    stations: [
      station('send', '發件端', 'display', -3.15, 0), station('fork', '分流', 'router', -1.3, 0),
      station('short', '短路線', 'router', .58, -.92), station('wide', '寬路線', 'racks', .55, 1.15),
      station('long', '中繼', 'router', 1.90, 1.15), station('receive', '收件端', 'display', 3.28, 0)
    ],
    links: [['send','fork'],['fork','short'],['short','receive'],['fork','wide'],['wide','long'],['long','receive']],
    controls: [
      control('route','選路線','fork',{short:'短路線 · 容量 2',wide:'寬路線 · 容量 3'}),
      control('pace','發送節奏','send',{burst:'一齊送',paced:'逐個送'})
    ],
    answer: {route:'wide'},
    evaluate(s) {
      const path = s.route === 'short' ? ['send','fork','short','receive'] : ['send','fork','wide','long','receive'];
      const crowded = s.route === 'short' && s.pace === 'burst';
      return {pass:!crowded,
        message:crowded ? '短路線同一格只接 2 個封包。第 3 個喺模型中截停。試逐個送，或者改用寬路線。'
          : '三個封包全部抵達。你用路線容量或發送節奏消化咗同一批資料。',
        readings:[['封包送達',(crowded?2:3)+' / 3'],['同一格容量',s.route==='short'?'2 個':'3 個'],['模型跨站步數',String(path.length-1)]],
        deliveries:[move(path,'good',crowded ? 2 : 3),...(crowded?[move(path.slice(0,-1),'error')]:[])]
      };
    }
  },
  software: {
    title: '發布測試', step: 4, run: '跑測試並檢查', token: 'build',
    intro: '相簿更新要測空相簿同多相片相簿。揀版本同測試範圍，睇佢可以過到幾道關。',
    source: ['英國數碼服務測試指引', 'https://www.gov.uk/service-manual/technology/quality-assurance-testing-your-service-regularly'],
    color: '#d3b6ff',
    stations: [
      station('build', '相簿版本', 'album', -3.08, 0), station('tests', '測試排程', 'router', -1.42, 0),
      station('empty', '空相簿', 'album', .25, -1.05), station('many', '多相片', 'racks', .25, 1.16),
      station('hold', '回修台', 'spanner', 2.65, 1.16), station('released', '發布', 'flag', 2.65, -1.05)
    ],
    links: [['build','tests'],['tests','empty'],['tests','many'],['empty','released'],['many','released'],['many','hold'],['empty','hold']],
    controls: [
      control('build','揀相簿版本','build',{early:'原版',revised:'修訂版'}),
      control('coverage','測試範圍','tests',{empty:'只測空相簿',both:'空相簿＋多相片'})
    ],
    answer: {build:'revised',coverage:'both'},
    evaluate(s) {
      const full = s.coverage === 'both';
      const repaired = s.build === 'revised';
      const pass = full && repaired;
      return {pass,
        message:!full ? '空相簿已過關，發布仍暫緩。多相片情況未測，結果未齊。'
          : !repaired ? '多相片測試發現舊版本停喺載入中，請改用修訂版重測兩項。'
          : '兩種相簿都完成測試，今次模擬版本可以通過發布關。',
        readings:[['空相簿','通過'],['多相片',full ? (repaired ? '通過' : '載入停住') : '未測'],['發布判定',pass?'通過':'暫緩']],
        deliveries:[move(['build','tests','empty',pass?'released':'hold'],pass?'good':'hold'),...(full?[move(['build','tests','many',repaired?'released':'hold'],repaired?'good':'error')]:[])]
      };
    }
  },
  cybersecurity: {
    title: '帳戶告警分流', step: 4, run: '驗證應對', token: 'alert',
    intro: '虛構校園網站收到兩個告警。按已核實嘅本人回覆揀需要跟進嘅個案，處理可疑工作階段。',
    source: ['NIST 帳戶驗證事件管理', 'https://pages.nist.gov/800-63-4/sp800-63b/events/'],
    color: '#f7b98b',
    stations: [
      station('routine', '本人確認', 'person', -3.02, -.9), station('unverified', '本人否認', 'person', -3.02, .9),
      station('review', '值班核實', 'shield', -.9, -.88), station('control', '應對台', 'shield', .7, 1.03),
      station('archive', '保護及記錄', 'lockbox', 3, 1.03), station('monitor', '持續觀察', 'display', 3, -.9)
    ],
    links: [['routine','review'],['unverified','review'],['review','control'],['review','monitor'],['control','archive'],['control','monitor']],
    controls: [
      control('alert','揀告警','review',{routine:'甲 · 本人確認',unverified:'乙 · 本人否認'}),
      control('action','應對方式','control',{watch:'先留意變化',contain:'暫停可疑工作階段並記錄'})
    ],
    answer: {alert:'unverified',action:'contain'},
    evaluate(s) {
      const confirmed = s.alert === 'unverified';
      const contained = s.action === 'contain';
      const pass = confirmed && contained;
      return {pass,
        message:!confirmed ? '甲已確認係自己登入。乙已核實否認登入，應優先跟進乙。'
          : !contained ? '已揀啱乙，但可疑工作階段仲有效。試暫停該工作階段並記錄事件。'
          : '應對完成。乙嘅可疑工作階段暫停並保留紀錄，甲嘅一般使用繼續。',
        readings:[['甲的核實結果','確認為本人'],['乙的核實結果','本人否認'],['乙的可疑工作階段',pass?'已暫停':'仍然有效']],
        deliveries:[move(['routine','review','monitor'],'good'),move([s.alert,'review','control',contained?'archive':'monitor'],pass?'good':'error')]
      };
    }
  },
  fintech: {
    title: '付款對帳', step: 3, run: '試行對帳', token: 'receipt',
    intro: '示意收款單 P-42，金額 120 遊戲幣。揀相符紀錄，同時處理同一交易嘅重複通知。',
    source: ['Stripe 交易紀錄與財務對帳', 'https://support.stripe.com/questions/exporting-payment-data'],
    color: '#9df5c8',
    stations: [
      station('order', '收款單', 'receipt', -3.08, -.85), station('notice', '付款通知', 'phone', -3.08, .92),
      station('record', '紀錄核對', 'display', -.64, -.88), station('review', '重複檢查', 'router', -.45, .94),
      station('confirm', '已對帳', 'lockbox', 2.93, -.9), station('wait', '待核實', 'racks', 2.93, .97)
    ],
    links: [['order','record'],['notice','review'],['review','record'],['record','confirm'],['record','wait'],['review','wait']],
    controls: [
      control('record','核對付款紀錄','record',{other:'P-24 · 120',match:'P-42 · 120',partial:'P-42 · 102'}),
      control('duplicate','重複通知','review',{all:'兩則都入帳',review:'只入一次，另一則待核實'})
    ],
    answer: {record:'match',duplicate:'review'},
    evaluate(s) {
      const matches = s.record === 'match';
      const once = s.duplicate === 'review';
      return {pass:matches && once,
        message:!matches ? '付款仍待核實。參考編號同金額都要對上，單睇其中一項會揀錯紀錄。'
          : !once ? '兩則通知都指向同一交易。當成兩筆會重複入帳，將另一則留待核實。'
          : '對帳完成。P-42 金額相符，入帳一次，重複通知送去核實。',
        readings:[['參考編號',s.record==='other'?'唔相符':'相符'],['金額',s.record==='partial'?'唔相符':'相符'],['模擬入帳筆數',matches?(once?'1 筆':'2 筆 · 重複'):'0 筆 · 待核實']],
        deliveries:[move(['order','record',matches?'confirm':'wait'],matches?'good':'error'),move(once?['notice','review','wait']:['notice','review','record',matches?'confirm':'wait'],once?'hold':'error')]
      };
    }
  }
};

export function nextFlowChoice(game, state, id) {
  const item = game.controls.find(control => control.id === id);
  if (!item) return null;
  const options = Object.keys(item.choices);
  return id + ':' + options[(options.indexOf(state.settings[id]) + 1) % options.length];
}

function markup(game) {
  const controls = game.controls.map(item => '<fieldset><legend>' + item.label + '</legend><div class="mini-game-actions">' +
    Object.entries(item.choices).map(([option,label]) =>
      '<button type="button" data-action="configure" data-value="' + item.id + ':' + option +
      '" aria-pressed="false">' + label + '</button>').join('') + '</div></fieldset>').join('');
  return controls +
    '<div class="mini-game-actions"><button type="button" class="mini-game-primary" data-action="run">' + game.run + '</button></div>' +
    '<div class="mini-game-results"><dl data-flow-readings></dl></div>' +
    '<p class="mini-game-status" data-flow-status role="status" aria-atomic="true"></p>' +
    '<p class="mini-game-source">以本關設定比較結果。 <a href="' + game.source[1] +
    '" target="_blank" rel="noopener noreferrer">' + game.source[0] + '</a></p>';
}

const plot = node => [180 + node.x * 45, 86 + node.z * 46];
const stationIcons = {
  panels:'<path d="M-12 5h24l-3-12H-9Z M-9-1H9 M0-7V5" />',
  turbine:'<path d="M0-3V10m0-13-7-6m7 6 9-4m-9 4-2 9" />',
  battery:'<path d="M-10-6h19v13h-19zM9-3h3v7H9M-3 0h6M0-3v6" />',
  pylon:'<path d="m-7 9 7-19 7 19M-5 4H5M-4-3h8m-10 2H6" />',
  houses:'<path d="M-9 9V-1L0-9l9 8V9Z M-3 9V2h6v7" />',
  plant:'<path d="M-11 9V0l5-4v4l5-4v4l6-4v4h3V-8h3V9Z" />',
  bank:'<path d="M-9-1c4-6 5 6 9 1s6 5 9-1M-9 5c4-6 5 6 9 1s6 5 9-1" />',
  flag:'<path d="M-6 10V-9H7L4-4l3 4H-6" />',
  racks:'<path d="M-9-8H9V8H-9Z M-9-2H9M-9 3H9M-5-5h1m-1 6h1m-1 5h1" />',
  flask:'<path d="M-3-9h6m-4 0v7l-8 9h18L1-2v-7M-4 2h8" />',
  display:'<path d="M-10-8h20v13h-20zM0 5v5m-6 0H6" />',
  paper:'<path d="M-7-8H5l3 3V8H-7Z M-4-1h7m-7 4h7" />',
  can:'<ellipse cx="0" cy="-5" rx="7" ry="3"/><path d="M-7-5v10c0 4 14 4 14 0V-5M-7 0h14" />',
  basket:'<path d="M-9-5h18L6 8H-6ZM-10-5h20" />',
  belt:'<path d="M-10-4h20v8h-20Z M-7 0h3m3 0h3m3 0h3" />',
  router:'<path d="M-10 0h20v7h-20Z M-6 0v-6m12 6v-6m-12 9h1m4 0h1" />',
  album:'<path d="M-9-7H9V7H-9Z M-8 4l5-7 5 5 4-3 2 5M5-3h.1" />',
  spanner:'<path d="M-8 8-1 1c-4-5 1-10 6-8L2-4 5-1l3-3c2 5-3 10-8 6l-7 6" />',
  person:'<circle cx="0" cy="-5" r="3"/><path d="M-7 8v-3c0-5 14-5 14 0v3Z" />',
  shield:'<path d="M0-10-8-6v7c0 4 8 8 8 8s8-4 8-8v-7Z M-4 0l3 4 5-7" />',
  lockbox:'<path d="M-8-1H8V9H-8Z M-4-1v-3c0-6 8-6 8 0v3" />',
  receipt:'<path d="M-6-9H6V8L3 5 0 8-3 5-6 8Z M-3-4h6m-6 4h6" />',
  phone:'<path d="M-5-9H5V9H-5Z M-4-5H4m-4 10H0" />'
};

function diagram(game) {
  const locations = Object.fromEntries(game.stations.map(node => [node.id,plot(node)]));
  const links = game.links.map(([from,to]) => '<path data-flow-link="' + from + ':' + to +
    '" d="M' + locations[from].join(' ') + 'L' + locations[to].join(' ') +
    '" stroke="#526d84" stroke-width="3" stroke-linecap="round"/>').join('');
  const stations = game.stations.map(node => {
    const item = game.controls.find(item => item.station === node.id);
    const clickable = item ? ' data-action="cycle" data-value="' + item.id + '"' : '';
    return '<g' + clickable + ' transform="translate(' + locations[node.id].join(' ') + ')">' +
      '<circle data-flow-node="' + node.id + '" r="15" fill="#234560" stroke="' +
      (item ? game.color : '#7b9bb2') + '" stroke-width="2"/>' +
      '<g pointer-events="none" fill="none" stroke="#f0f8ff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
      stationIcons[node.type] + '</g><text y="29" text-anchor="middle" fill="#f1f6ff" font-size="12" font-weight="700">' +
      node.label + '</text></g>';
  }).join('');
  return '<svg viewBox="0 0 360 195" width="360" height="195" aria-hidden="true">' +
    '<rect width="360" height="195" rx="10" fill="#14283c"/><path d="M12 159H348" stroke="#44657d" stroke-width="1"/>' +
    links + stations + '<text x="180" y="179" text-anchor="middle" fill="#f3f7ff" font-size="11">有色外圈嘅站點可以調整設定</text></svg>';
}

export function tracedFlow(state) {
  const traced = new Map();
  for (const {nodes,type} of state.outcome?.deliveries ?? []) {
    for (let i = 1; i < nodes.length; i++) traced.set(nodes[i-1] + ':' + nodes[i], type);
  }
  return traced;
}

function render(game, root, state) {
  root.dataset.flowResult = state.outcome ? (state.outcome.pass ? 'pass' : 'fail') : 'ready';
  for (const button of root.querySelectorAll('button[data-action="configure"]')) {
    const [id,value] = button.dataset.value.split(':');
    button.setAttribute('aria-pressed', String(state.settings[id] === value));
  }
  const caption = root.querySelector('[data-flow-status]');
  const status = state.outcome?.message || '點模型中有色外圈嘅站點改設定，或者用下方控制。設定好就試行一次。';
  if (caption.textContent !== status) caption.textContent = status;

  const items = state.outcome?.readings ?? game.controls.map(item => [item.label,item.choices[state.settings[item.id]]]);
  root.querySelector('[data-flow-readings]').replaceChildren(...items.map(([label,value]) => {
    const group = document.createElement('div');
    const dt = document.createElement('dt');
    const dd = document.createElement('dd');
    dt.textContent = label;
    dd.textContent = value;
    group.append(dt,dd);
    return group;
  }));
  const traced = tracedFlow(state);
  for (const line of root.querySelectorAll('[data-flow-link]')) {
    const type = traced.get(line.dataset.flowLink);
    line.setAttribute('stroke', type === 'error' ? '#fb8983' : type === 'hold' ? '#efbd68' : type ? game.color : '#526d84');
    line.setAttribute('stroke-width', type ? '6' : '3');
    if (type === 'hold' || type === 'error') line.setAttribute('stroke-dasharray','6 4');
    else line.removeAttribute('stroke-dasharray');
  }
}

export const flowIndustries = Object.keys(games);

export function getFlowGame(industry) {
  const game = games[industry];
  if (!game) return undefined;
  return {
    id: industry + '-flow-game',
    title: game.title,
    step: game.step,
    intro: game.intro,
    markup: markup(game),
    diagram: diagram(game),
    demo: {
      fail:[['run']],
      pass:[...Object.entries(game.answer).map(([id,value]) => ['configure', id + ':' + value]), ['run']],
      result:'data-flow-result'
    },
    initialState: () => ({settings:Object.fromEntries(game.controls.map(item => [item.id,Object.keys(item.choices)[0]])), outcome:null, attempt:0}),
    reduce(state, action) {
      if (action.type === 'run') return {...state,outcome:game.evaluate(state.settings),attempt:state.attempt+1};
      const choice = action.type === 'cycle' ? nextFlowChoice(game,state,action.value) : action.type === 'configure' ? action.value : null;
      if (typeof choice !== 'string') return state;
      const [id,value] = choice.split(':');
      const item = game.controls.find(item => item.id === id);
      if (!item || !Object.hasOwn(item.choices,value) || state.settings[id] === value) return state;
      return {...state,settings:{...state.settings,[id]:value},outcome:null};
    },
    render: (root,state) => render(game,root,state),
    loadScene: async () => {
      const {createFlowScene} = await import('./industry-flow-scene.mjs');
      return {createScene: (canvas,options) => createFlowScene(canvas, options, game)};
    }
  };
}

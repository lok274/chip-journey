(() => {
  const scenes = {
    software: { at:4, mode:'feedback', title:'測試發現問題後怎樣改進？', question:'選一種回饋，觀察團隊下一步。', nodes:['測試','分析','修正'], choices:[['只看平均分數','平均分數可能掩蓋少數情境的錯誤；團隊仍要檢查失敗案例。'],['檢查失敗案例','團隊找出失敗情境、修正程式，再重新測試。']] },
    cybersecurity: { at:4, mode:'feedback', title:'偵測到異常登入', question:'選擇應對方式，看事故處理如何回到改善。', nodes:['異常','應對','復原'], choices:[['先核實並限制存取','先確認警報及影響範圍，再限制可疑存取並保存紀錄。'],['忽略警報等待更多事件','延遲核實可能擴大影響；仍須調查、保存紀錄並處理原因。']] },
    networks: { at:2, mode:'flow', title:'資料封包走哪條路？', question:'選擇傳送路徑，觀察路由結果。', nodes:['發送端','路由器','接收端'], choices:[['可用路徑','封包經可用路徑轉送；實際網絡會依路由規則決定下一跳。',[0,1,2]],['擁塞路徑','封包可能延遲或遺失；網絡設備可按設定改道或重傳。',[0,1]]] },
    electronics: { at:3, mode:'assembly', title:'組裝一塊電路板', question:'逐一加入所需部分，才可進行下一步測試。', nodes:['電路板','電子元件','焊接連接'], result:'各部分已組合；還要檢查焊接、電氣功能及安全。' },
    robotics: { at:2, mode:'feedback', title:'機械人遇到障礙物', question:'選擇控制器如何利用感測結果。', nodes:['感測','判斷','動作'], choices:[['減速並重新規劃','控制器根據感測資訊調整動作，之後再讀取新資訊。'],['照原速前進','忽略障礙資訊會增加碰撞風險；安全系統仍須介入。']] },
    aerospace: { at:3, mode:'sequence', title:'發射任務的先後關係', question:'把三項工作排成合理次序，再檢查。', nodes:['檢查任務與設備','發射並進入預定軌道','確認衛星狀態'], result:'先檢查、再發射、後確認狀態；實際任務有更多安全審查與操作。' },
    materials: { at:3, mode:'tune', title:'材料測試要看甚麼？', question:'選擇測試重點，觀察結論的限制。', nodes:['樣本','量測','應用'], choices:[['只測強度','強度只是其中一項性質，未能單獨證明材料適合實際使用。'],['加入重量與耐久測試','多種性質一起評估，才較能看出材料在指定用途的取捨。'],['加上實際環境測試','在目標環境驗證，可發現實驗室條件以外的問題。']] },
    sensors: { at:3, mode:'tune', title:'校準後的讀數', question:'選擇校準程度，觀察讀數可信度。', nodes:['標準值','儀器','讀數'], choices:[['未核對標準','未核對標準時，讀數可能有系統偏差，難以知道偏了多少。'],['以標準值校準','比較標準值並調整儀器後，仍需記錄不確定度。'],['校準並複查','重複檢查有助發現漂移；仍要按用途決定可接受誤差。']] },
    solar: { at:4, mode:'flow', title:'太陽能電力到哪裏去？', question:'選擇用電方式，看電力需要經過甚麼設備。', nodes:['光伏組件','電力轉換','負載'], choices:[['交流設備','光伏組件輸出直流電；交流設備通常需要逆變器轉換。',[0,1,2]],['合適的直流設備','部分直流負載可按設計使用直流電，不一定先經逆變器。',[0,2]]] },
    renewable: { at:5, mode:'tune', title:'風與光供應變動時', question:'選擇系統配置，觀察供需如何調節。', nodes:['發電','調節','用電'], choices:[['只靠即時發電','發電與用電時段不一定一致，仍需其他調節方法。'],['加入儲能','儲能可把部分電力留待之後使用，但容量有限。'],['儲能配合電網調度','多種調節方式可一起使用；成本、容量與地區規則都要考慮。']] },
    environment: { at:3, mode:'tune', title:'治理空氣污染', question:'選擇治理範圍，看看還有甚麼未處理。', nodes:['污染源','控制','監測'], choices:[['只在末端處理','末端設備能控制部分排放；污染源及運行狀況仍須管理。'],['減少源頭排放','改變原料或工序可減少部分污染，但要驗證整體效果。'],['源頭、末端與監測並行','持續監測才能知道控制措施在實際運作中是否有效。']] },
    'agriculture-food': { at:4, mode:'sequence', title:'食物離開農場後', question:'排列減少損耗的工作次序。', nodes:['收成後初步處理','合適儲存與冷鏈','運輸與交付'], result:'先處理、再按產品需要儲存與運送；各類食品的溫度要求不同。' },
    ev: { at:6, mode:'flow', title:'減速時能量走向', question:'選擇減速方式，觀察能量的去向。', nodes:['車輪','電機','電池'], choices:[['使用能量回收','電機可在適合條件下把部分動能轉成電能送回電池。',[0,1,2]],['主要使用摩擦煞車','動能主要變成熱；安全煞車系統仍不可缺少。',[0]]] },
    construction: { at:3, mode:'sequence', title:'地基與結構的次序', question:'把施工前後的三項工作排好。', nodes:['核對設計與現場條件','完成合適的地基工程','建造上部結構'], result:'先確認條件，再按設計做地基與結構；每階段都要檢查安全和品質。' },
    logistics: { at:3, mode:'decision', title:'貨件遇上運輸延誤', question:'選擇處理方式，觀察速度與成本的取捨。', nodes:['延誤','選擇路線','通知客戶'], choices:[['改用較快路線','可能縮短延誤，但費用與可用運力需要重新確認。'],['維持路線並更新預期','可避免即時改道成本，但應清楚通知客戶新的交付時間。']] },
    biopharma: { at:2, mode:'sequence', title:'候選藥物進入臨床研究', question:'排列研究資料與審評的先後。', nodes:['按方案進行研究','收集安全與效果資料','提交資料供監管審評'], result:'研究資料須經整理與審評；完成某階段不代表藥物一定獲批。' },
    'medical-devices': { at:2, mode:'sequence', title:'器材上市前怎樣驗證？', question:'排列由設計到證據的工作。', nodes:['定義用途與要求','檢驗設計和性能','整理證據供審查'], result:'驗證應對應預定用途；通過單次測試不等於可免除持續品質管理。' },
    education: { at:4, mode:'feedback', title:'學生答錯後怎樣教？', question:'選擇回饋方式，觀察教學循環。', nodes:['作答','回饋','再練習'], choices:[['只顯示分數','分數告訴學生結果，但未必指出誤解在哪裏。'],['指出錯因並再練習','針對錯因給提示，再用新題檢查是否理解。']] },
    healthcare: { at:2, mode:'decision', title:'檢查後的下一步', question:'選擇服務安排，觀察病人旅程；這不是診斷工具。', nodes:['評估','共同決定','跟進'], choices:[['先解釋結果和可選方案','醫護與病人一起考慮需要、風險及偏好，再安排合適跟進。'],['只交付檢查結果','缺少解釋和跟進安排，病人可能不知道下一步應做甚麼。']] },
    tourism: { at:3, mode:'flow', title:'旅客抵達酒店', question:'選一種入住情境，觀察資訊流。', nodes:['預訂資料','前台核對','入住安排'], choices:[['資料已核對','前台確認預訂與需要後，安排房間及服務。',[0,1,2]],['資料有差異','需要先核對訂單並協調方案，避免直接作出錯誤安排。',[0,1]]] },
    retail: { at:2, mode:'tune', title:'庫存與補貨', question:'選擇補貨策略，觀察服務與存貨取捨。', nodes:['需求','庫存','補貨'], choices:[['存貨很少','較少佔用資金，但需求增加時較容易缺貨。'],['按需求預測補貨','可平衡缺貨與積壓，但預測仍可能出錯。'],['大量預先入貨','可應付部分需求波動，也增加滯銷和倉儲風險。']] },
    media: { at:4, mode:'flow', title:'作品如何到觀眾手中？', question:'選擇發行渠道，觀察權利與收入關係。', nodes:['作品','發行渠道','觀眾'], choices:[['平台發行','平台可協助接觸觀眾；分成、資料與權利依合約而定。',[0,1,2]],['自行發行','創作者較直接管理渠道，但也要自行承擔推廣與營運工作。',[0,2]]] },
    'food-service': { at:3, mode:'sequence', title:'一道菜交付前', question:'排列備料、烹調與檢查。', nodes:['確認食材與備料','按要求烹調','檢查後交付'], result:'正確次序有助控制品質；實際食物安全還涉及溫度、清潔與紀錄。' },
    fashion: { at:3, mode:'assembly', title:'把設計做成服裝', question:'加入三種必要工作，觀察成品如何形成。', nodes:['打版','剪裁','縫製'], result:'版型、布料與縫製共同影響成品；仍需試穿與品質檢查。' },
    finance: { at:2, mode:'flow', title:'一筆轉帳怎樣完成？', question:'選擇付款情境，觀察指示與結算。', nodes:['付款指示','核對與處理','收款確認'], choices:[['資料正確','機構核對並處理指示，完成後向相關方確認。',[0,1,2]],['收款資料有誤','可能需要暫停或退回處理；處理時間與責任依制度而定。',[0,1]]] },
    fintech: { at:3, mode:'flow', title:'數碼付款的確認', question:'選擇交易狀況，觀察處理流程。', nodes:['身份驗證','交易處理','結果通知'], choices:[['驗證通過','系統可繼續按付款規則處理並回覆結果。',[0,1,2]],['驗證失敗','交易應停止或要求再核實；不能把「已發送」當成「已結算」。',[0]]] },
    legal: { at:1, mode:'sequence', title:'形成法律意見前', question:'排列事實、證據與法律研究。', nodes:['聽取委託與事實','核對相關證據','研究適用法律'], result:'意見要建基於可核對的事實和適用法律；本情境不提供個案法律意見。' },
    accounting: { at:2, mode:'sequence', title:'帳目出現差額', question:'排列核對與處理的工作。', nodes:['找出交易紀錄','核對憑證與分類','記錄並處理差異'], result:'核對後要保留處理依據；不能為了讓數字相等而隨意改帳。' },
    insurance: { at:3, mode:'decision', title:'收到一宗索償', question:'選擇處理方式，觀察保障條款和證據的作用。', nodes:['索償','核對保障','說明決定'], choices:[['核對條款和證據','按保單、事實及適用規則評估，並向客戶解釋決定。'],['只看索償金額','金額本身不足以判斷是否受保；仍須核對條款和事實。']] },
    property: { at:2, mode:'decision', title:'項目資金如何安排？', question:'選擇資金方式，觀察期限與風險。', nodes:['項目','資金安排','持續成本'], choices:[['較短期資金','初期安排可能較靈活，但到期時仍需面對再融資風險。'],['配合項目期限的資金','可減少部分期限錯配，仍須評估利息、現金流及其他風險。']] },
    electricity: { at:3, mode:'tune', title:'用電需求突然增加', question:'選擇調度做法，觀察供需平衡。', nodes:['需求','調度','供應'], choices:[['不調整供應','供需失衡可能影響系統運作；實際調度有嚴格限制。'],['調整可用電源','調度人員可按系統狀態調整發電與網絡安排。'],['同時使用需求管理','部分用電可在合適情況下調整時間，但須顧及用戶需要。']] },
    water: { at:1, mode:'sequence', title:'原水到食水', question:'排列處理和檢驗的基本關係。', nodes:['取得並檢查原水','按需要進行淨水處理','檢驗並輸送食水'], result:'處理方式依水源和標準而定；輸送後仍要監測水質。' },
    chemicals: { at:2, mode:'tune', title:'反應條件的取捨', question:'選擇工廠調整方式，觀察產量與安全。', nodes:['原料','反應條件','產品'], choices:[['只追求更快反應','提高速度未必改善整體產出，也可能增加能源或安全風險。'],['控制條件並量測','按設計控制溫度、壓力及組成，再量測品質。'],['連同分離與能耗評估','要把反應、分離、能耗和安全一起看，不能只看單一數字。']] },
    waste: { at:2, mode:'decision', title:'收集後的物料去哪裏？', question:'選擇分揀方式，觀察回收品質。', nodes:['混合物料','分揀','後續處理'], choices:[['仔細分開可回收物','較乾淨的物料通常較易進入合適的再處理流程。'],['全部混在一起','污染與混雜可能令部分物料難以回收，須再分揀或處置。']] },
    sports: { at:2, mode:'tune', title:'安排一週訓練', question:'選擇訓練安排，觀察負荷與恢復。', nodes:['訓練','恢復','評估'], choices:[['一直加強負荷','只增加負荷而忽略恢復，可能增加疲勞或受傷風險。'],['訓練與恢復交替','安排恢復及觀察身體反應，有助調整下一階段訓練。'],['按回饋個別調整','不同人的能力和健康狀況不同，計劃應持續調整。']] },
    advertising: { at:3, mode:'decision', title:'廣告預算放在哪裏？', question:'選擇渠道策略，觀察觸及與評估。', nodes:['目標受眾','渠道','成效'], choices:[['只投一個渠道','方便集中測試，但可能錯過部分受眾；須核對實際成效。'],['分配到多個渠道','可比較渠道表現，但要設定一致目標並避免重複計算觸及。']] }
  };
  const states = new WeakMap();
  const history = new Map();
  const escape = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

  function graphic(scene) {
    const nodes = scene.nodes.map((node, i) => {
      const attrs = `class="sector-sim-node" data-sim-node="${i}"`;
      const name = escape(node);
      if (scene.mode === 'assembly') return `<button type="button" ${attrs} data-sim-graphic="part" data-sim-part="${i}" aria-pressed="false" aria-label="加入${name}">${name}</button>`;
      if (scene.mode === 'sequence') return `<button type="button" ${attrs} data-sim-graphic="order" data-sim-order-node="${i}" aria-pressed="false">${name}</button>`;
      return `<span ${attrs}>${name}</span>`;
    }).join('');
    const choices = scene.choices ? `<div class="sector-sim-controls" role="group" aria-label="在圖上選擇情境">${scene.choices.map(([label], i) =>
      `<button type="button" ${scene.mode === 'tune' ? 'data-sim-graphic="tune" data-sim-tune' : 'data-sim-graphic="choice" data-sim-choice'}="${i}" aria-pressed="false">${escape(label)}</button>`).join('')}</div>` : '';
    return `<div class="sector-sim-stage sector-sim-${scene.mode}"><div class="sector-sim-track">${nodes}<span class="sector-sim-marker" aria-hidden="true"></span></div>${choices}</div>`;
  }
  function controls(scene) {
    if (scene.mode === 'sequence') return '<p class="sector-sim-question">點選兩格交換位置，再檢查次序。</p><ol class="sector-sim-order" aria-label="可用上下移鍵調整工作次序"></ol><button type="button" data-sim-check>檢查次序</button>';
    if (scene.mode === 'tune') return `<label class="sector-sim-range-label">選擇做法<input type="range" min="0" max="2" step="1" value="1" aria-valuetext="${escape(scene.choices[1][0])}"></label><div class="sector-sim-scale" aria-hidden="true">${scene.choices.map(choice => `<span>${escape(choice[0])}</span>`).join('')}</div><button type="button" data-sim-apply>查看影響</button>`;
    return '';
  }
  function paintOrder(root, state, focusId) {
    root.querySelector('.sector-sim-order').innerHTML = state.order.map((item, index) => `<li><span>${index + 1}. ${escape(state.scene.nodes[item])}</span><span class="sector-sim-moves"><button type="button" data-sim-move="${item}:-1" ${index === 0 ? 'disabled' : ''} aria-label="${escape(state.scene.nodes[item])}上移">↑</button><button type="button" data-sim-move="${item}:1" ${index === 2 ? 'disabled' : ''} aria-label="${escape(state.scene.nodes[item])}下移">↓</button></span></li>`).join('');
    if (focusId) {
      const item = focusId.split(':')[0];
      (root.querySelector(`[data-sim-move="${focusId}"]:not(:disabled)`) || root.querySelector(`[data-sim-move^="${item}:"]:not(:disabled)`))?.focus();
    }
    root.querySelectorAll('[data-sim-order-node]').forEach((node, index) => {
      const label = state.scene.nodes[state.order[index]];
      node.textContent = label;
      node.setAttribute('aria-label', `第 ${index + 1} 格：${label}`);
      node.setAttribute('aria-pressed', String(state.selected === index));
    });
  }
  function finish(root, state, message) {
    root.querySelector('.sector-sim-result').textContent = message;
    const stage = root.querySelector('.sector-sim-stage');
    stage.classList.remove('is-active');
    void stage.offsetWidth;
    stage.classList.add('is-active');
    remember(root, state);
    if (!state.done) { state.done = true; state.complete(); }
  }
  function remember(root, state) {
    const copy = root.cloneNode(true);
    copy.querySelector('.sector-sim-stage').classList.remove('is-active');
    const range = copy.querySelector('input[type=range]');
    if (range) range.setAttribute('value', root.querySelector('input[type=range]').value);
    state.markup = copy.innerHTML;
    history.set(state.key, state);
  }
  function reset(root, state) {
    state.parts.clear();
    state.order = [1, 0, 2];
    state.selected = undefined;
    root.querySelectorAll('[data-sim-graphic]').forEach(button => button.setAttribute('aria-pressed', 'false'));
    root.querySelectorAll('[data-sim-node]').forEach(node => node.classList.remove('is-chosen'));
    const stage = root.querySelector('.sector-sim-stage');
    stage.classList.remove('is-active');
    delete stage.dataset.choice;
    delete stage.dataset.bypass;
    stage.style.removeProperty('--reach');
    root.querySelector('.sector-sim-result').textContent = '選擇或調整後，再查看結果。';
    if (state.scene.mode === 'sequence') paintOrder(root, state);
    if (state.scene.mode === 'tune') { const range = root.querySelector('input[type=range]'); range.value = '1'; range.setAttribute('aria-valuetext', state.scene.choices[1][0]); }
    if (state.done) remember(root, state);
  }
  function interact(root, event) {
    const state = states.get(root);
    if (!state) return;
    const target = event.target.closest('button');
    if (!target) return;
    if (target.hasAttribute('data-sim-reset')) { reset(root, state); return; }
    if (target.hasAttribute('data-sim-part')) {
      const index = Number(target.dataset.simPart);
      state.parts.add(index);
      target.setAttribute('aria-pressed', 'true');
      root.querySelector(`[data-sim-node="${index}"]`).classList.add('is-chosen');
      root.querySelector('.sector-sim-result').textContent = `已加入 ${state.scene.nodes[index]}（${state.parts.size} / 3）。`;
      if (state.parts.size === 3) finish(root, state, state.scene.result);
    } else if (target.hasAttribute('data-sim-choice')) {
      const index = Number(target.dataset.simChoice);
      root.querySelectorAll('[data-sim-choice]').forEach(button => button.setAttribute('aria-pressed', String(button === target)));
      const stage = root.querySelector('.sector-sim-stage');
      stage.dataset.choice = String(index);
      const route = state.scene.choices[index][2] || [0, 1, 2];
      root.querySelectorAll('[data-sim-node]').forEach((node, i) => node.classList.toggle('is-chosen', route.includes(i)));
      stage.dataset.bypass = String(!route.includes(1) && route.includes(2));
      stage.style.setProperty('--reach', route.includes(2) ? 1 : route.includes(1) ? .5 : .1);
      finish(root, state, state.scene.choices[index][1]);
    } else if (target.hasAttribute('data-sim-order-node')) {
      const position = Number(target.dataset.simOrderNode);
      const selected = state.selected;
      root.querySelectorAll('[data-sim-node]').forEach(node => node.classList.remove('is-chosen'));
      if (selected === undefined) {
        state.selected = position;
        root.querySelector('.sector-sim-result').textContent = '已選一格。再點另一格交換位置。';
      } else {
        state.selected = undefined;
        [state.order[selected], state.order[position]] = [state.order[position], state.order[selected]];
        root.querySelector('.sector-sim-result').textContent = selected === position ? '已取消選擇。' : '位置已交換，可以檢查次序。';
      }
      paintOrder(root, state);
    } else if (target.hasAttribute('data-sim-move')) {
      const [item, direction] = target.dataset.simMove.split(':').map(Number);
      const position = state.order.indexOf(item), next = position + direction;
      if (next < 0 || next >= state.order.length) return;
      state.selected = undefined;
      root.querySelectorAll('[data-sim-node]').forEach(node => node.classList.remove('is-chosen'));
      [state.order[position], state.order[next]] = [state.order[next], state.order[position]];
      paintOrder(root, state, `${item}:${direction}`);
      root.querySelector('.sector-sim-result').textContent = `${state.scene.nodes[item]}現在排第 ${next + 1}。`;
    } else if (target.hasAttribute('data-sim-check')) {
      if (state.order.every((item, i) => item === i)) {
        state.selected = undefined;
        paintOrder(root, state);
        root.querySelectorAll('[data-sim-node]').forEach(node => node.classList.add('is-chosen'));
        finish(root, state, state.scene.result);
      }
      else root.querySelector('.sector-sim-result').textContent = '次序未合適：先想想哪項工作是下一項的前提。';
    } else if (target.hasAttribute('data-sim-tune') || target.hasAttribute('data-sim-apply')) {
      const range = root.querySelector('input[type=range]');
      const index = Number(target.dataset.simTune ?? range.value);
      range.value = String(index);
      range.setAttribute('aria-valuetext', state.scene.choices[index][0]);
      root.querySelectorAll('[data-sim-tune]').forEach(button => button.setAttribute('aria-pressed', String(Number(button.dataset.simTune) === index)));
      root.querySelectorAll('[data-sim-node]').forEach((node, i) => node.classList.toggle('is-chosen', i <= index));
      finish(root, state, `${state.scene.choices[index][0]}：${state.scene.choices[index][1]}`);
    }
  }
  function render(root, id, index, done, complete) {
    const scene = scenes[id];
    if (!scene || scene.at !== index) return false;
    const key = `${id}:${index}`;
    if (root.dataset.simKey === key) return true;
    const state = history.get(key) || {scene, key, complete, done, parts:new Set(), order:[1, 0, 2]};
    state.complete = complete;
    state.done = done;
    states.set(root, state);
    root.dataset.simKey = key;
    root.dataset.step = String(index);
    root.dataset.mode = scene.mode;
    root.hidden = false;
    root.innerHTML = `<strong>${escape(scene.title)} · 特色實驗</strong><p class="sector-sim-question">${escape(scene.question)}</p>${graphic(scene)}${controls(scene)}<p class="sector-sim-result" role="status" aria-live="polite">選擇或調整後，再查看結果。</p><button type="button" class="sector-sim-reset" data-sim-reset>重新嘗試</button><p class="micro-note">教學情境只顯示概念與取捨；圖像、選項及結果不代表真實系統的全部條件。</p>`;
    if (done && state.markup) root.innerHTML = state.markup;
    else if (scene.mode === 'sequence') paintOrder(root, state);
    if (!root.dataset.simBound) {
      root.addEventListener('click', event => interact(root, event));
      root.addEventListener('input', event => {
        if (!event.target.matches('.sector-sim-range-label input')) return;
        const active = states.get(root);
        const choice = active.scene.choices[Number(event.target.value)];
        event.target.setAttribute('aria-valuetext', choice[0]);
        root.querySelector('.sector-sim-result').textContent = `已選：${choice[0]}。按「查看影響」看解說。`;
      });
      root.dataset.simBound = 'true';
    }
    return true;
  }
  window.SectorInteractions = Object.freeze({scenes, render});
})();

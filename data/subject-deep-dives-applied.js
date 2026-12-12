Object.assign(window.SubjectDeepDives = window.SubjectDeepDives || {}, {
  'finance:university:0': {
    title: '同一筆收入，早收與遲收差多少？',
    goal: '能用現值比較兩個付款時間不同的方案，並解釋排序為何可能隨折現率改變。',
    steps: [
      {label: '先畫現金流時間線', text: '今天記作第 0 年，收入記正數，付款記負數。兩個方案的估值日及金額單位要一致。'},
      {label: '逐期換算', text: '固定年折現率為正時，越遠的收入要除以更多次 (1＋r)。第 0 年的款項已是現值。'},
      {label: '試算不同折現率', text: '較高折現率通常令較遲收到的正現金流降值較多。現金流有正有負時，要逐項分析。'}
    ],
    model: {label: '兩份虛構收款合約', expression: '現值＝Σ Cₜ ÷ (1＋r)ᵗ', explanation: 'A 第一年收 110 元，B 第二年收 125 元。年折現率 10% 時，A＝100 元，B 約 103.31 元。若年折現率升至 20%，A 約 91.67 元，B 約 86.81 元，排序反轉。'},
    application: '金融分析員把付款期、幣種和現金流假設寫在時間線上，再報告排序在哪些假設下成立。',
    misconception: {claim: '總收款較高的方案，現值一定較高。', correction: '名義金額和收款時間共同影響現值。先選共同估值日，再比較折現結果。'},
    question: '一份虛構合約可在今天收 950 元，或在一年後收 1,045 元。按 10% 的年折現率，兩者現值相差多少？',
    answer: '1,045 ÷ 1.10＝950 元，模型中的現值相同。實際比較仍要分開說明收款風險、費用和資金需求。',
    sources: [{label: 'OpenStax《Principles of Finance》：淨現值', url: 'https://openstax.org/books/principles-finance/pages/16-2-net-present-value-npv-method'}]
  },
  'finance:university:1': {
    title: '當資產一起下跌，分散有甚麼限制？',
    goal: '能計算同一組權重在不同相關性假設下的波幅，並區分情境結果和預測。',
    steps: [
      {label: '先對齊量度期間', text: '用相同頻率的回報估算標準差和相關性，寫清楚觀察期。'},
      {label: '看資產怎樣一起變動', text: '方差的共變項會隨相關係數改變。權重和個別波幅相同，組合波幅仍有可能不同。'}
    ],
    model: {label: '兩項虛構資產，各佔一半', expression: 'Var＝w₁²σ₁²＋w₂²σ₂²＋2w₁w₂ρσ₁σ₂', explanation: '兩項資產的同期間標準差均為 20%。若 ρ＝0，方差＝0.020，組合標準差約 14.14%。若 ρ＝0.5，方差＝0.030，標準差約 17.32%。'},
    application: '風險分析員可把正常時期與共同受壓的情境分開試算，追查不同產品是否倚賴同一風險來源。',
    misconception: {claim: '買入兩類資產就有固定的分散效果。', correction: '效果取決於權重、個別波幅和共同變動，相關性估計亦會隨樣本及時期改變。'},
    question: '仍用例題的等權重及個別波幅。如果 ρ＝−0.5，組合的標準差是多少？',
    answer: '共變項為 −0.010，方差＝0.020−0.010＝0.010，標準差＝10%。這個答案只適用於指定參數。',
    sources: [{label: 'OpenStax《Principles of Finance》：多項資產的風險與回報', url: 'https://openstax.org/books/principles-finance/pages/15-2-risk-and-return-to-multiple-assets'}]
  },
  'finance:university:2': {
    title: '風險超過容許水平，誰要跟進？',
    goal: '能根據個案辨認風險擁有人、獨立監督和內部審計的不同職責。',
    steps: [
      {label: '把風險承受意願寫成可監察的條件', text: '先定義量度甚麼、門檻由誰批准、超標何時上報。門檻須配合業務和董事會的政策。'},
      {label: '分清誰處理、誰質疑、誰獨立檢視', text: '業務部門承擔和處理日常風險。風險管理或合規職能作獨立監督。內部審計對管治和控制作獨立保證。'}
    ],
    model: {label: '虛構銀行的集中度上報例子', expression: '集中度＝指定客群敞口 ÷ 全部相關敞口', explanation: '某客群敞口 24 單位，總額 100 單位，集中度為 24%。如內部上報門檻為 20%，業務記錄 4 個百分點的超幅和暫定處理措施，風險管理覆核資料及追蹤回應。'},
    application: '風險委員會可把超標報告、行動負責人、覆核紀錄及結案依據連在同一事件上。',
    misconception: {claim: '一經風險管理部門覆核，日常風險便由該部門承擔。', correction: '業務仍對日常管理負責，監督和作獨立檢視則使用不同的匯報關係。'},
    question: '業務聲稱集中度已回到門檻內，但把兩類原本納入的敞口移出分母及分子。覆核人先要求甚麼證據？',
    answer: '應要求按原口徑重算，核對範圍變更的批准、依據和新舊口徑的影響，再判斷數字是否可比較及能否結案。',
    sources: [{label: '巴塞爾銀行監管委員會：銀行企業管治', url: 'https://www.bis.org/committees/bcbs/basel-consolidated-guidelines/module/cgo/10'}]
  },
  'electricity:university:0': {
    title: '用電量相同，尖峰負荷可以差很遠',
    goal: '能把負荷曲線分段算成能量，並同時比較同一時段口徑下的尖峰。',
    steps: [
      {label: '從時間曲線取面積', text: '每段平均功率乘時長得到該段電能。時間若以分鐘記錄，要先換成小時。'},
      {label: '另外記錄最大平均負荷', text: '總電能描述整段用量，尖峰描述某個指定量度時段的容量要求。比較需要同一取樣間隔。'}
    ],
    model: {label: '兩個用電情境各看一小時', expression: '電能 ≈ Σ 平均功率 × 時長', explanation: 'A 每 15 分鐘平均負荷為 0、0、0、40 kW，B 四段均為 10 kW。兩者都是 10 kWh，但 15 分鐘尖峰分別為 40 kW 和 10 kW。'},
    application: '供電規劃用累積電能估算供應量，另看負荷同時發生的程度和尖峰以研究設備容量。',
    misconception: {claim: '電量愈少，尖峰負荷必然愈低。', correction: '短時間集中的用電可有更高尖峰。兩個數字要各自報告。'},
    question: '頭半小時平均 30 kW，後半小時平均 10 kW。若只有這兩個讀數，可以報告多少電能及多少 15 分鐘尖峰？',
    answer: '總電能＝30×0.5＋10×0.5＝20 kWh。30 kW 是兩個半小時平均值中較高的一個。15 分鐘尖峰需更細時間資料。',
    sources: [{label: '美國能源資訊署：如何量度電力和電能', url: 'https://www.eia.gov/energyexplained/electricity/measuring-electricity.php'}]
  },
  'electricity:university:1': {
    title: '同樣 800 W，線路電流可以不同',
    goal: '能區分實功率與視在功率，推算正弦穩態單相模型下的有效電流及相對電阻損耗。',
    steps: [
      {label: '先分清 W 與 VA', text: 'W 表示週期平均傳輸的功率，VA 是有效電壓乘有效電流所得的視在功率。'},
      {label: '算出線路要承受的電流', text: '在實功率和電壓固定時，愈低的功率因數需要愈大的有效電流。同一段電阻的發熱與電流平方成正比。'}
    ],
    model: {label: '固定電壓的虛構負載比較', expression: 'I＝P ÷ (V × PF)，同一線路的損耗＝I²R', explanation: '200 V 的單相負載需 800 W。功率因數 1.0 時要 4 A，功率因數 0.8 時要 5 A。假設線路電阻相同，後者的電阻損耗為前者的 25 ÷ 16＝1.5625 倍。'},
    application: '電力工程師須了解實際波形、設備容量及量測條件，才可把負載數據用於供電分析。',
    misconception: {claim: '只知道電器的實功率，就可以判定它的電流。', correction: '還需要有效電壓和功率因數。若波形明顯失真，須用實功率除以視在功率所得的總功率因數。'},
    question: '假設其他條件與例題相同。功率因數由 0.8 變成 1.0，電流由 5 A 變成多少，線路損耗變為多少比例？',
    answer: '電流為 4 A，電阻損耗變為 4² ÷ 5²＝64%，即在例題假設下少了 36%。',
    sources: [{label: 'OpenStax《University Physics》：交流電路的功率', url: 'https://openstax.org/books/university-physics-volume-2/pages/15-4-power-in-an-ac-circuit'}]
  },
  'electricity:university:2': {
    title: '氣候危害如何演變成供電中斷？',
    goal: '能按危害、暴露及脆弱性分析供電個案，並找出兩項設施的共同風險。',
    steps: [
      {label: '列出危害和暴露位置', text: '例如風暴潮是危害，位於低窪地的變電站是暴露設施。不同設施可能受同一事件影響。'},
      {label: '問服務在哪些條件下失效', text: '把設備弱點、備援路線和恢復所需時間一起畫在地圖上，沿供電路徑追查中斷後果。'}
    ],
    model: {label: '虛構供電路徑情境', expression: '情境比對＝危害範圍 × 供電與備援路徑', explanation: '同一場洪水淹及甲、乙兩站的唯一共用進場道路。即使兩站電力設備都完好，維修資源也可能同時無法到達。情境比對用來找依賴關係，並沒有給出精確停電機率。'},
    application: '供電規劃可以比較抬高設備、替代路徑及事後恢復等不同策略所針對的影響。',
    misconception: {claim: '有兩套設備，就可把兩套失效的機率直接相乘。', correction: '相乘需要獨立假設。共用淹水區、道路或供電來源可能令兩套設備同時受影響。'},
    question: '兩條跨區電纜分別用不同管道，但都經過同一座橋。評估哪項資料最有助比較其備援價值？',
    answer: '先查橋樑及兩側接駁在風暴或洪水下是否同時中斷，再看有沒有不經該橋的替代路徑，以及恢復所需時間。',
    sources: [{label: '國際能源署：電力系統的氣候韌性', url: 'https://www.iea.org/reports/power-systems-in-transition/climate-resilience'}]
  },
  'water:university:0': {
    title: '把濃度、流量和總量分開看',
    goal: '能用守恆核對混合濃度，同時說明稀釋怎樣影響濃度和通量。',
    steps: [
      {label: '界定混合點', text: '先問流量和濃度在哪裏量度，並將所有數字換成同一時間基準。'},
      {label: '各水流先算每分鐘帶入的質量', text: '只有在穩態、完全混合及無反應或流失時，混合後質量流率才等於各水流的總和。'}
    ],
    model: {label: '教學用保守示蹤物', expression: '質量流率＝流量 × 濃度', explanation: '某股水流為 3 L/min、示蹤物 8 mg/L，通量為 24 mg/min。加入 5 L/min 不含示蹤物的水，混合濃度變成 3 mg/L，通量仍是 24 mg/min。'},
    application: '量度人員可用混合前後的通量核對模型，並追查漏算支流、量測時間錯配或吸附反應。',
    misconception: {claim: '下游濃度減半，便代表一半物質已被移除。', correction: '流量翻倍也可令濃度減半。要知道移除了多少，須比較質量通量和存量。'},
    question: '流入為 4 L/min、示蹤物 6 mg/L。流出濃度 3 mg/L，流量 8 L/min。按模型有多少示蹤物被移除？',
    answer: '流入及流出都是 24 mg/min，這兩組讀數支持稀釋後沒有淨移除。結論依賴量度、穩態和完整邊界。',
    sources: [{label: '美國環保署《NPDES Permit Writers’ Manual》：混合及質量平衡', url: 'https://www.epa.gov/sites/default/files/2015-09/documents/pwm_chapt_06.pdf#page=27'}]
  },
  'water:university:1': {
    title: '讀懂 Monod 曲線的飽和形狀',
    goal: '能用無量綱比值解釋半飽和與邊際變化，並辨認可由曲線推斷的範圍。',
    steps: [
      {label: '把橫軸換成相對尺度', text: 'x＝S/Kₛ 表示橫軸的量有多少倍半飽和基準，方便比較以不同單位量度的曲線。'},
      {label: '把縱軸換成最大值比例', text: 'y＝μ/μmax 落在 0 至 1 之間，曲線隨 x 上升漸趨平坦。標準化曲線用來理解模型形狀。'}
    ],
    model: {label: '採用純數字的曲線讀圖', expression: 'y＝x ÷ (1＋x)', explanation: 'x 由 1 變 2，y 由 0.50 升至約 0.67。x 由 2 變 3，y 只再升至 0.75。同樣在橫軸加 1，縱軸新增幅度較小。'},
    application: '閱讀水處理研究圖表時，可先找作者採用的變數、觀察範圍和固定條件，再檢查有沒有理由採用飽和模型。',
    misconception: {claim: '用一條飽和曲線就能解釋所有觀察到的變化。', correction: '這條曲線只展示一個因素在指定假設下的關係。有系統性的偏差時，需核對其他變數及量測方法。'},
    question: '同一數學曲線上，x＝4 時 y 是多少？可否用這個值代替實際量測？',
    answer: 'y＝4 ÷ 5＝0.80，代表模型上限的 80%。它是圖上的模型預測，要用觀察資料檢查適用條件。',
    sources: [{label: 'NPTEL：Monod 模型講義', url: 'https://archive.nptel.ac.in/content/storage2/courses/103107084/module4/lecture2/lecture2.pdf#page=2'}]
  },
  'water:university:2': {
    title: '百年一遇等於一百年只發生一次嗎？',
    goal: '能把重現期轉成年度超越機率及簡化的跨年機率，並分開理解洪水和乾旱風險。',
    steps: [
      {label: '先問「超過甚麼」', text: '洪水可按指定流量或水位定門檻，乾旱則可按來水偏低、持續時間及需求缺口描述。'},
      {label: '把每年的機率轉為多年的機率', text: '若超越機率每年相同且各年事件可視作獨立，可由「每年都沒有超越」反推「至少一次超越」。'}
    ],
    model: {label: '虛構流域的年度超越機率', expression: 'n 年至少一次超越＝1−(1−p)ⁿ', explanation: '若年度機率是 1%，30 年至少一次的機率為 1−0.99³⁰，約 26.0%。土地利用或氣候改變會影響恆定機率假設。'},
    application: '水務規劃可將年度危害、受影響人口、設施脆弱點和替代水源放在同一個情境中比較。',
    misconception: {claim: '經歷一次百年一遇洪水後，可以安全等 99 年。', correction: '重現期以長期機率表達。下一年仍可超越門檻。'},
    question: '若年度超越機率 2%，並當作各年獨立及機率不變，五年至少一次超越的機率是多少？',
    answer: '1−0.98⁵，約 9.6%。若連年氣候相關，或排水設施、流域和降雨已有改變，就要重新檢視機率模型。',
    sources: [{label: '美國地質調查局：百年一遇洪水與年度超越機率', url: 'https://www.usgs.gov/water-science-school/science/100-year-flood'}]
  },
  'chemicals:university:0': {
    title: '哪一種原料限制理論產量？',
    goal: '能從係數比例和可用莫耳數找出限量試劑，並把理論產量與實測收率分開。',
    steps: [
      {label: '先看每一次反應需用多少', text: '用已配平的方程式，把各反應物的可用莫耳數除以它的係數。'},
      {label: '再看可以進行幾多份反應', text: '最小結果決定理論極限。乘以目標產物的係數，就得到理論產量。'}
    ],
    model: {label: '純符號反應練習', expression: 'A＋2B → C，最大反應進度＝min(nA, nB ÷ 2)', explanation: '虛構配平式中，手上有 5 mol A 及 6 mol B。A 可供 5 份反應，B 只可供 3 份，所以 B 先用完，C 的理論產量為 3 mol。若實測得 2.4 mol C，收率為 80%。'},
    application: '產線比較投入與產出時，理論上限有助分開原料不足、目標產物損失及其他結果來源。',
    misconception: {claim: '莫耳數最少的反應物一定先用完。', correction: '要比較莫耳數除以各自係數後的結果。係數 2 代表每一份反應需兩份該物質。'},
    question: '沿用虛構配平式。A 有 3 mol，B 有 10 mol。哪項先用完，C 理論上有多少？',
    answer: 'A 可供 3 份，B 可供 5 份，因此 A 先用完，理論上生成 3 mol C。此推算假設投入為題目所述物質，並按指定反應完成。',
    sources: [{label: 'OpenStax《Chemistry 2e》：限量試劑及反應收率', url: 'https://openstax.org/books/chemistry-2e/pages/4-4-reaction-yields'}]
  },
  'chemicals:university:1': {
    title: '產量跨過設備容量後，每公斤多花多少？',
    goal: '能用同一成本口徑比較平均與增量成本，並找出額外一批令成本跳升的條件。',
    steps: [
      {label: '先列產量和各區間的總成本', text: '額外時段、品質檢查或新增租用設備可在跨過容量時一次出現。'},
      {label: '增量只除以新增產量', text: '兩個總成本相減，再除以產量差。這是所選區間的增量平均，並非整條成本曲線的斜率。'}
    ],
    model: {label: '虛構工廠的成本階梯', expression: '新增每公斤成本＝(C₂−C₁) ÷ (Q₂−Q₁)', explanation: '產量 90、100、110 公斤的總成本分別是 1,080、1,140、1,330 元。前 10 公斤每公斤新增成本是 6 元，後 10 公斤是 19 元。110 公斤的整體平均成本約 12.09 元。'},
    application: '分析員可把可避免的成本與已承諾成本分開，查問工序何時跨過容量、能源或檢查門檻。',
    misconception: {claim: '平均成本是 12.09 元，所以接下一批的每公斤成本亦是 12.09 元。', correction: '平均成本用整批總量計算。接下一批要看相關區間新增多少成本。'},
    question: '產量從 100 公斤增至 110 公斤需多花 190 元。若這 10 公斤每公斤多帶來 16 元收入，這項增量有多少淨貢獻？',
    answer: '新增收入是 160 元，減去 190 元新增成本後是 −30 元。此結果只包括題目指定的收入和成本。',
    sources: [{label: 'OpenStax《Principles of Microeconomics》：短期成本', url: 'https://openstax.org/books/principles-microeconomics-3e/pages/7-3-costs-in-the-short-run'}]
  },
  'chemicals:university:2': {
    title: '濃度下降時，排放通量也下降嗎？',
    goal: '能區分排放口濃度、質量流率和環境濃度，並辨認比較所需的資料。',
    steps: [
      {label: '先查讀數的量度位置', text: '排放口和環境量度各自回答不同問題。環境濃度也受其他來源和氣象影響。'},
      {label: '配對同時段和同基準的流量與濃度', text: '體積需採同一溫度、壓力和乾濕基準。計算時先把單位對齊。'}
    ],
    model: {label: '假設排放口的同時段讀數', expression: '質量流率＝濃度 × 體積流率', explanation: '甲時段 40 mg/m³、100 m³/h，得到 4,000 mg/h。乙時段 25 mg/m³、200 m³/h，得到 5,000 mg/h。雖然濃度較低，乙時段的質量流率較高。'},
    application: '工廠環境報告可把時段、量度位置、校正紀錄與缺失數據一併保留，方便覆核不同讀數能否比較。',
    misconception: {claim: '排放口濃度較低，附近居民的暴露一定較低。', correction: '暴露還取決於排放量、其他來源、擴散條件、位置及停留時間。'},
    question: '只有上午排放濃度同下午流量，能否把它們直接相乘當作當日平均排放流率？',
    answer: '兩者時間不配對。應找對應時段資料，按相同基準計算，再按時長彙總。材料不足時，記錄缺口及會影響哪些結論。',
    sources: [{label: '美國環保署：空氣排放與環境空氣監測', url: 'https://www.epa.gov/air-emissions-monitoring-knowledge-base/basic-information-about-air-emissions-monitoring'}]
  },
  'waste:university:0': {
    title: '收集量和再生產量有甚麼分別？',
    goal: '能在同一邊界內核對物料平衡，並指出變更分母會如何改變回收率的含義。',
    steps: [
      {label: '定義流入和出口', text: '把收集站、分選廠或再生廠的邊界先畫出。不同邊界會有不同流入、殘餘和庫存。'},
      {label: '把產品、殘餘和存量變化分列', text: '計算時對齊月份和乾濕重量基準。未能配平的量先記錄為差額，再追查來源。'}
    ],
    model: {label: '虛構回收場一個月的物料帳', expression: '輸入＝產品＋殘餘＋存量增加', explanation: '分選場收到 100 噸，送出 68 噸可用物料、22 噸殘餘，庫存增加 10 噸。若再生廠這批只產出 51 噸可售再生料，則分選率 68 ÷ 100＝68%，全鏈最終產品相對原投入為 51%。'},
    application: '回收報告可把收集、分選和最終再生三個節點的份額分開，避免重複計算同一批物料。',
    misconception: {claim: '市民放入回收箱的重量就是再生產品重量。', correction: '途中會分出雜質、留下庫存和出現後續加工損耗。報告須交代量度點。'},
    question: '某季輸入 200 噸、產品 130 噸、殘餘 80 噸。模型需哪個方向的庫存變化才能配平？',
    answer: '期末存量比期初少 10 噸，才可解釋輸出比本期投入多 10 噸。仍要核對出入重量是否用相同基準。',
    sources: [{label: 'Eurostat：物料流與循環經濟資料圖', url: 'https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Circular_economy_-_material_flows'}]
  },
  'waste:university:1': {
    title: '解讀厭氧消化系統的收支圖',
    goal: '能區分有機物投入指標與產出指標，並解釋原料總量相同時為何仍有不同結果。',
    steps: [
      {label: '為投入和產出各起正確名稱', text: 'COD 是以氧當量表達的可氧化物質指標。沼氣、消化殘餘物和其他流出需按各自定義記錄。'},
      {label: '用同一批次及同一基準作比較', text: '投入數值要配對觀察期間。若沒有同一單位和邊界，不能把各種產出直接相加或相減。'}
    ],
    model: {label: '虛構研習圖的投入與產出', expression: '單位投入的產出＝同期產出指標 ÷ 同期投入指標', explanation: '兩個虛構批次投入指標同為 100，對應的氣體產出指標為 35 和 50。按同一範圍比較，比例為 0.35 和 0.50。圖表只顯示輸出不同，未足以找出原因。'},
    application: '報告可並排顯示投入來源、沼氣和消化殘餘物的去向，讓讀者知道產出價值依賴哪些量度和用途。',
    misconception: {claim: '同樣的 COD 指標代表可分解比例和產氣都一定相同。', correction: 'COD 和可分解比例是不同指標，基質組成也會影響觀察結果。'},
    question: '甲批氣體產出指標較高，但兩批的報表使用不同時間段。可以直接宣布甲的單位投入產出較高嗎？',
    answer: '先確認每批的投入與產出是否同屬一個邊界及觀察期，再看兩份報表的量度基準、輸入類型和其他產出。現有資料不足以作比較。',
    sources: [{label: '美國環保署：厭氧消化的投入與產出', url: 'https://www.epa.gov/anaerobic-digestion/basic-information-about-anaerobic-digestion'}]
  },
  'waste:university:2': {
    title: '處理費由誰付，回收服務誰用得到？',
    goal: '能分開比較政策的平均財政成本、住戶負擔及設施可及程度。',
    steps: [
      {label: '寫出費用及受益者', text: '計算政府支出、住戶自付和分類所需時間。費用按重量、按戶或從公共收入支付，分配會不同。'},
      {label: '核對家戶能否改變行為', text: '有回收點的住戶與沒有方便服務的住戶，對同一收費的反應可以不同。'}
    ],
    model: {label: '虛構社區的費用分配', expression: '費用負擔比例＝住戶每月廢物費 ÷ 住戶每月收入', explanation: '劃一每戶每月收 60 元。月收入 10,000 元的住戶支出比率為 0.6%，月收入 30,000 元的住戶為 0.2%。還可比較若干弱勢住戶的步行距離、分類空間和服務頻率。'},
    application: '評估收費及配套時，政策團隊可把減廢量、設施覆蓋、行政成本及各組住戶負擔列在同一比較表。',
    misconception: {claim: '每戶付相同金額就代表負擔相同。', correction: '相同金額佔不同住戶收入的比例可有差異，分類和運送所花時間也可不同。'},
    question: '試點減少了整區垃圾重量，但交通不便屋邨幾乎沒有參與。下一步應補收哪類資料？',
    answer: '分屋邨核對回收設施、步行或無障礙路徑、參與率、負擔和各類廢物去向，才可判斷哪些住戶因配套不足而難以參與。',
    sources: [{label: 'OECD：家戶廢物行為及政策工具', url: 'https://www.oecd.org/en/publications/household-waste-practices_9e5e512c-en.html'}]
  },
  'sports:university:0': {
    title: '由 MET 估算攝氧，再比較活動總量',
    goal: '能區分 MET 所表示的標準化強度、每分鐘攝氧量及累積的活動量。',
    steps: [
      {label: '先認清 1 MET 的參考值', text: '成人活動表常用每公斤每分鐘攝氧 3.5 毫升作基準。這方便比較活動，個人實測基準可能不同。'},
      {label: '用時間把強度轉成累積量', text: 'MET × 分鐘表示累積活動量。要估算每分鐘攝氧量，再乘基準及體重。'}
    ],
    model: {label: '虛構活動量比較', expression: '攝氧估計＝MET × 3.5 × 體重，累積量＝MET × 分鐘', explanation: '60 kg 的模擬人物，以 3 MET 活動 20 分鐘，估計每分鐘攝氧 630 mL，合計 60 MET·min。另一活動為 6 MET、10 分鐘，同為 60 MET·min，但估計每分鐘攝氧為 1,260 mL。'},
    application: '體育研究可用相同活動分類表及記錄口徑比較群組的活動時長和強度。',
    misconception: {claim: '兩段活動的 MET·min 一樣，強度和個人感受就相同。', correction: '累積量可以由不同強度和時間組合而成。感受亦受個人體能、活動方式和環境影響。'},
    question: '甲 4 MET 做 15 分鐘，乙 2 MET 做 40 分鐘。誰的強度較高？誰的 MET·min 較多？',
    answer: '甲的強度較高，累積量為 60 MET·min。乙的累積量為 80 MET·min，在這個標準化比較中較多。',
    sources: [{label: '2024 Adult Compendium of Physical Activities：活動能量成本研究', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10818145/'}]
  },
  'sports:university:1': {
    title: '比較命中率前，先看有效樣本',
    goal: '能用比例標準誤評估估計精度，並說明同一人或同一場的重複表現有何影響。',
    steps: [
      {label: '定義每次觀察', text: '記錄命中數及出手數，另列球員、位置及比賽條件。用同一套規則定義哪些出手納入。'},
      {label: '問出手是否近似獨立', text: '簡化公式當作每次出手機率相近且互相獨立。連續由同一人出手或同一防守狀況可能令數據成群。'}
    ],
    model: {label: '兩組獨立模擬出手，各有一半命中', expression: '標準誤 ≈ √[p̂(1−p̂)/n]', explanation: '25 次資料的標準誤約 10 個百分點，100 次資料約 5 個百分點。樣本數增加四倍，估計標準誤約減半。這兩個標準誤本身並非信賴區間。'},
    application: '球隊分析可按出手位置或防守情況分組，並說明哪些球員和比賽代表樣本。',
    misconception: {claim: '只要出手數夠多，樣本就代表整季。', correction: '若全部來自少數友誼賽或相同戰術，樣本仍可能偏離整季。'},
    question: '甲球員的 100 次練習投籃來自同一訓練節，乙的 100 次來自十場。只看出手數，能否判定兩者估計精度相同？',
    answer: '要先比較場合、出手條件及同場數據的相關性。100 是記錄次數，不能保證有 100 次互相獨立的資訊。',
    sources: [{label: 'OpenStax《Introductory Statistics 2e》：比例估計與信賴區間', url: 'https://openstax.org/books/introductory-statistics-2e/pages/8-3-a-population-proportion'}]
  },
  'sports:university:2': {
    title: '表現改變有多少來自日常波動？',
    goal: '能分開觀察到的進步、重測波動及沒有對照情境造成的不確定性。',
    steps: [
      {label: '先用同條件重測認識波動', text: '比賽、設備、時段、熟習程度和疲勞都可令同一人的表現浮動。'},
      {label: '再比較前後及對照組', text: '先問改變是否比平常波動大，再問如果沒有改變訓練，表現是否也會變動。'}
    ],
    model: {label: '虛構技術測試分數', expression: '前後差＝後測平均 − 基線平均', explanation: '基線測三次為 70、72、74 分，平均 72 分，後測兩次為 74、75 分，平均 74.5 分。觀察到增加 2.5 分，但單次分數有重疊，樣本也少，未能確定是訓練帶來的個人反應。'},
    application: '教練和研究員可記錄測試條件，分開描述平均效果、個人變化及量度精度。',
    misconception: {claim: '一次後測較低就可以把參加者定為沒有反應。', correction: '同一人的波動、基線選擇和測量誤差可掩蓋小幅變化。'},
    question: '新組別平均加 3 分，同期沒有改變訓練的比較組也加 2 分。新方案的初步增量是多少？',
    answer: '兩組前後差相減為 1 分。還要看組別是否可比較、效果區間及重測波動，才知道差異是否足以支持結論。',
    sources: [{label: '美國運動醫學會：運動反應的個別差異', url: 'https://acsm.org/individual-variability-exercise-response/'}]
  },
  'advertising:university:0': {
    title: '轉換率相差 2 個百分點，證據夠嗎？',
    goal: '能同時報告兩組比例差、估計不確定性及比較範圍。',
    steps: [
      {label: '先統一分母及觀察期間', text: '例如以隨機分派的獨立使用者為分母，採用相同的購買定義和追蹤時段。'},
      {label: '把差值和估計精度一起看', text: '獨立的大樣本可用常態近似。若同一人反覆曝光，曝光次數會高估獨立資料量。'}
    ],
    model: {label: '虛構 A/B 組轉換比較', expression: '近似 95% 區間＝比例差 ± 1.96 × 差值標準誤', explanation: 'A 有 100/1,000 人購買，B 有 120/1,000 人購買。B−A＝2 個百分點。把兩組各自的比例方差估計相加後開平方，標準誤約 1.40 個百分點，區間約 −0.74 至 4.74 個百分點。'},
    application: '研究員可將效果幅度、估計區間及代表了哪些受眾一起呈報，再對照業務在乎的最低增幅。',
    misconception: {claim: '樣本 B 比 A 高 2 個百分點，所以必定有改善。', correction: '點估計有抽樣波動。上例仍與零差異或少量負差異相容。'},
    question: '兩組在假設下保持相同比例，但各組獨立樣本數增至四倍，標準誤約會怎樣變？會否因此消除選樣偏差？',
    answer: '在比例相同的近似下，標準誤約減半。若只選同一類特定用戶，擴大同類樣本也不會修正代表性偏差。',
    sources: [{label: 'OpenStax《Introductory Statistics 2e》：比較獨立樣本的比例', url: 'https://openstax.org/books/introductory-statistics-2e/pages/10-3-comparing-two-independent-population-proportions'}]
  },
  'advertising:university:1': {
    title: '如何分開文案效果和裝置差異？',
    goal: '能識別混雜因素，並用區組隨機分配規劃一個可比較的廣告實驗。',
    steps: [
      {label: '選一個影響結果的已知因素', text: '例如手機和桌面使用者原本就有不同轉換率，可先把裝置類別分開。'},
      {label: '讓兩種文案在每個組別同時出現', text: '在每種裝置內按同一規則隨機分配，固定折扣、時段及追蹤窗口。先寫好主要指標。'}
    ],
    model: {label: '虛構文案試驗的分組表', expression: '手機內比較 A、B，桌面內比較 A、B', explanation: '若 A 只在桌面展示、B 只在手機展示，整體結果混合了兩個因素。改成手機 200 人及桌面 200 人，每種裝置內隨機分成各 100 人看 A 和 B，才有裝置內的文案比較。'},
    application: '實驗設計可保留分派資料及每組實際觸達情況，以檢查是否出現交叉曝光或缺失。',
    misconception: {claim: '兩組的總人數相同，就自然控制了混雜。', correction: '總人數相同不保證裝置、時段或客群構成相同。'},
    question: 'A 版星期一播放，B 版星期六播放，且星期六有周年優惠。你會怎樣讓文案比較更有說服力？',
    answer: '同一時段及相同優惠條件內，隨機分派參加者看 A 或 B。若要估計優惠和文案各自效果，另將二者按適當設計分開變動。',
    sources: [{label: 'NIST《工程統計手冊》：隨機區組設計', url: 'https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm'}]
  },
  'advertising:university:2': {
    title: '跨地區廣告如何測試觀眾有沒有看懂？',
    goal: '能把跨文化理解化為可觀察任務，並分辨視覺理解問題和受眾偏好。',
    steps: [
      {label: '先說清楚受眾要看明甚麼', text: '例如一眼識別活動日期、知道貨幣及看懂優惠的限制條件。'},
      {label: '用受眾自己的話驗證', text: '給相同任務，不提示答案。記錄能否答對、哪個符號造成誤讀，以及誤讀後會作甚麼判斷。'}
    ],
    model: {label: '兩地受眾看同一張虛構活動圖', expression: '理解率＝正確重述規則人數 ÷ 受測人數', explanation: '甲地 4/5 人把「03/04」理解成 4 月 3 日，乙地只有 1/5 人作此理解。改用「4 月 3 日」加明確的時區資料，再在兩地以同一問題複測。小組樣本適合找誤讀原因。'},
    application: '設計師可用理解測試核對日期、手勢、顏色和價格符號，再以可讀文字補足要緊資訊。',
    misconception: {claim: '翻譯標語就完成在地化。', correction: '日期、計量、貨幣、圖示和閱讀習慣都可能影響資訊能否被正確理解。'},
    question: '受眾都說很喜歡新海報，但只有一半找得到優惠限制。改版後先看哪個結果？',
    answer: '讓新一組代表目標觀眾的人指出限制並以自己的話重述。按地區及閱讀方式記錄正確率和誤讀，再另報喜好。',
    sources: [{label: 'W3C 國際化小組：本地化涉及的文化及格式', url: 'https://www.w3.org/International/questions/qa-i18n'}]
  },
  'fintech:university:0': {
    title: '相同偵測器在不同基準率下有多少誤報？',
    goal: '能用自然頻數拆開真報和誤報，並預測基準率改變對警報解讀的影響。',
    steps: [
      {label: '先把母體分成兩欄', text: '把交易按事後確認的結果分成欺詐和非欺詐，再分別乘以偵測率和誤報率。'},
      {label: '最後才以全部警報作分母', text: '警報中真的佔多少，是在收到警報條件下的比例。這個問題和系統捉到多少欺詐不同。'}
    ],
    model: {label: '假設有 10,000 宗交易', expression: '警報確認比例＝真報 ÷ (真報＋誤報)', explanation: '基準率 1%、偵測率 80%、誤報率 2% 時，真報為 80 宗，誤報為 198 宗，確認比例約 28.8%。若基準率降至 0.5% 而其他率暫視作相同，真報 40 宗、誤報 199 宗，確認比例約 16.7%。'},
    application: '支付團隊可用完整標記的獨立樣本檢查人工核查量，並按交易群組驗證基準率及誤報率。',
    misconception: {claim: '偵測率有 80%，收到警報時就有 80% 機會真是欺詐。', correction: '兩種比例的分母不同。一個以所有欺詐作分母，另一個以所有警報作分母。'},
    question: '若 100 宗真欺詐中捉到 80 宗，另有 120 宗正常交易被標記，警報確認比例為多少？',
    answer: '80 ÷ (80＋120)＝40%。這只描述該樣本的警報確認比例。整體基準率仍需全部交易數量。',
    sources: [{label: 'OpenStax《Principles of Data Science》：條件機率與貝氏定理', url: 'https://openstax.org/books/principles-data-science/pages/3-4-probability-theory'}]
  },
  'fintech:university:1': {
    title: '數碼簽署能驗證甚麼？',
    goal: '能分開解釋完整性、可信身分、授權和同一指令是否已處理。',
    steps: [
      {label: '先確認哪段資料有被簽署', text: '驗證結果只涵蓋放入簽署程序的資料。付款金額、收款資料和交易參考號各有不同作用。'},
      {label: '再判斷公鑰和交易身分是否可信', text: '應把公鑰連到經核實的身分，另按用途和授權規則處理。'},
      {label: '分開處理交易狀態', text: '有效簽署無法獨自證明某筆指令是第一次收到，仍要查交易在系統的狀態。'}
    ],
    model: {label: '虛構付款訊息的查核順序', expression: '完整性 → 可信簽署身分 → 授權及處理狀態', explanation: '系統收到付款代號 R17，原文及簽署可以通過驗證，核查紀錄顯示 R17 已結算。簽署本身仍有效，但系統根據交易狀態將個案交由原有防重複規則處理。'},
    application: '支付系統的摘要可讓人員追查每項核查所依賴的證據，以及哪個核查規則拒絕了交易。',
    misconception: {claim: '有效簽署等於交易內容已加密，亦等於付款已獲授權。', correction: '簽署主要提供驗證身分及資料完整性的能力。私密性和交易授權屬其他控制。'},
    question: '一個簽署用未核實來源的公鑰可以通過驗證。這足以把該訊息歸給聲稱的商戶嗎？',
    answer: '驗證顯示訊息和簽署與該公鑰匹配。還需要可信證據證明公鑰屬該商戶，才能據此認定商戶身分。',
    sources: [{label: 'NIST：數碼簽署的定義和驗證用途', url: 'https://csrc.nist.gov/glossary/term/digital_signature'}]
  },
  'fintech:university:2': {
    title: '支付服務快，還要看有多少人能完成',
    goal: '能為支付流程定義兩個反映使用者體驗的服務指標，並指出平均值會隱藏甚麼。',
    steps: [
      {label: '由使用者看到的終點開始', text: '先定義何時算完成，例如何時收到可辨認的交易結果。分清授權、結算及狀態通知。'},
      {label: '一起監察完成率和延遲分布', text: '平均延遲可掩蓋少數很慢的交易。指定分位數描述大部分請求的完成速度。'}
    ],
    model: {label: '假想支付服務的按時完成率', expression: '按時完成率＝限時內成功的合資格請求 ÷ 全部合資格請求', explanation: '某日有 1,000 筆合資格請求，950 筆限時內成功、30 筆逾時後成功、20 筆失敗。成功率為 98%，按時完成率是 95%。'},
    application: '營運人員可按付款途徑和時段，同時檢查完成率、失敗原因、延遲及後續對帳。',
    misconception: {claim: '只看快速成功的請求，就可代表全部使用者體驗。', correction: '需記錄逾時和失敗的請求。否則即使失敗變多，已完成請求的平均時間仍可能改善。'},
    question: '同日只有 900 筆限時內成功，其餘 100 筆失敗。成功交易的平均時間也縮短，能否單靠平均時間判定改善？',
    answer: '成功率和按時完成率都降至 90%。平均時間只涵蓋成功樣本，須把完成率與延遲分布並列，才可評估改善。',
    sources: [{label: 'Google《Site Reliability Engineering》：服務水平指標與目標', url: 'https://sre.google/sre-book/service-level-objectives/'}]
  },
  'legal:university:0': {
    title: '把規則、必要條件和例外寫清楚',
    goal: '能將一條虛構規則改寫成條件句，並用反例指出過度推論。',
    steps: [
      {label: '先寫出前提和結論', text: '一個「若 P，則 Q」表明當 P 成立，Q 必須成立。在此句中，P 是 Q 的充分條件，Q 是 P 的必要條件。'},
      {label: '找一個符合前提卻推不出結論的人', text: '要駁倒「若 Q，則 P」，找一個 Q 真但 P 假的個案，再查看題目有沒有阻止這個個案的例外規則。'}
    ],
    model: {label: '虛構圖書室外借規則', expression: '准許外借 → 出示有效證件', explanation: '出示有效證件是必要條件。有證件但戶口借閱已滿的人，仍可能無法借書。這就是「出示證件便准許外借」的反例。'},
    application: '閱讀條文時，可把定義、一般規則、適用日期及例外各自標記，再查哪一項有證據支持。',
    misconception: {claim: '一項必要條件一旦滿足，就足以確定結論。', correction: '必要條件只說缺少它便不能成立，規則仍可要求其他條件。'},
    question: '虛構規則寫「完成登記和通過查核才可領證」。某人已登記但查核未完成，能否由規則推得可以領證？',
    answer: '完成登記及通過查核是兩個必要條件。此人目前未通過查核，因此未符合題目寫出的必要條件。',
    sources: [{label: 'OpenStax《Introduction to Philosophy》：條件命題與反例', url: 'https://openstax.org/books/introduction-philosophy/pages/5-2-logical-statements'}]
  },
  'legal:university:1': {
    title: '合約審閱的預期代價要算到哪裏？',
    goal: '能以機率和金額比較兩個虛構程序，並指出模型遺漏的成本及限制。',
    steps: [
      {label: '把搜尋、協商、執行分開', text: '審閱程序可有固定投入，日後亦可能有較低爭議成本。兩類數字須用相同期間比較。'},
      {label: '分別算各情境的預期值', text: '每個互斥結果的機率乘損失再相加。若損失金額或機率不確定，可用幾組替代假設比較。'}
    ],
    model: {label: '虛構採購流程的比較', expression: '預期總代價＝程序成本＋Σ(結果機率 × 損失)', explanation: '簡化審閱費 50 元，爭議機率 10%，每宗損失 1,000 元，預期 150 元。完整審閱費 110 元，爭議機率 3%，預期 140 元。範例還未計少量但嚴重的聲譽和服務後果。'},
    application: '研究新程序時可說明哪些損失能用金額表達，並分別記錄合規義務、權利及其他影響。',
    misconception: {claim: '較低的預期成本可以取代法律或最低程序要求。', correction: '先確認既定義務，再在可行選項之間比較成本與風險。'},
    question: '若例題的完整審閱只把爭議機率降至 6%，其預期總代價有多少？原先排序仍成立嗎？',
    answer: '110＋0.06×1,000＝170 元，較簡化審閱的 150 元為高。排序依賴審閱能減少多少爭議的假設。',
    sources: [{label: 'OECD：監管影響評估的成本、利益與選項', url: 'https://www.oecd.org/en/publications/regulatory-impact-assessment_7a9638cb-en.html'}]
  },
  'legal:university:2': {
    title: '政策前後有變化，怎樣檢查是否由政策造成？',
    goal: '能把政策的運作機制和成效分開，並用比較組說明因果推論的條件。',
    steps: [
      {label: '寫出預期運作路徑', text: '以簡化表格為例，先假設它可減少填寫錯誤，再問這是否能縮短申請所需時間。'},
      {label: '找受到相近外部變化的比較組', text: '比較推出前後的差異，再扣除未推出組別的同期變化。要查兩組在推出前的趨勢是否相近。'}
    ],
    model: {label: '兩區虛構申請流程的前後比較', expression: '差中之差＝試點區前後差 − 比較區前後差', explanation: '試點區平均由 10 天降至 7 天，未試點區由 10 天降至 9 天。估計差中之差為 (7−10)−(9−10)＝−2 天。若只有試點區同時增加人手，估計仍可能混入人手的影響。'},
    application: '政策評估可同時檢查程序運作、平均時間、申請成功率和不同群組的可及程度。',
    misconception: {claim: '政策推出後變快了，變化便全由政策造成。', correction: '同一時期其他條件也可改變。合適的比較資料能幫助建立沒有試點時可能出現的情況。'},
    question: '試點區與比較區分別縮短 4 天和 3 天，但試點區在政策前一直改善得更快。可否把餘下的 1 天直接歸因於政策？',
    answer: '已有趨勢差異令直接比較不可靠。應檢查較長的前期數據，尋找較合適的比較方法，並交代仍可能存在的其他原因。',
    sources: [{label: '英國財政部《Magenta Book》：公共政策評估方法', url: 'https://www.gov.uk/government/publications/the-magenta-book/magenta-book-central-government-guidance-on-evaluation-html'}]
  },
  'accounting:university:0': {
    title: '新資料改變使用年期，如何重新分攤折舊？',
    goal: '能以變更日的帳面值重新計算直線折舊，並分辨估計變動和舊資料錯誤。',
    steps: [
      {label: '先問改變源於哪一類資料', text: '新取得的設備狀況可令未來使用年期的估計改變。若早已有可靠資料而過往處理用錯，則須另外評估是否屬往期錯誤。'},
      {label: '由變更時剩餘價值分攤', text: '採用直線法時，從當日帳面值減更新後殘值，再按新的剩餘年期分攤。'}
    ],
    model: {label: '虛構生產設備的年初估計變更', expression: '新年度折舊＝(當日帳面值 − 更新殘值) ÷ 新的剩餘年期', explanation: '帳面值為 30,000 元，原估剩餘 5 年、殘值 5,000 元。年初得到新證據後，估計剩餘 4 年、殘值 2,000 元。當年及其後各完整年度折舊為 7,000 元，直至估計或條件再改變。'},
    application: '財務團隊以設備報告、變更日期和覆核紀錄支持估計，避免把實物狀況和計算口徑混在一起。',
    misconception: {claim: '只要新估計與舊估計不同，就要重列過去折舊。', correction: '會計估計變動通常從變動期間起處理。若問題是重大往期錯誤，需按有關準則另作評估。'},
    question: '某設備因新增維修報告，在年初改估帳面值 20,000 元、殘值 2,000 元、剩餘 3 年。完整年度的新折舊是多少？',
    answer: '(20,000−2,000) ÷ 3＝6,000 元。按題設採直線法，並假定年初帳面值正確及全年可供使用。',
    sources: [
      {label: 'IFRS 基金會：IAS 16 物業、廠房及設備', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-16-property-plant-and-equipment/'},
      {label: 'IFRS 基金會：IAS 8 的估計變動與錯誤', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ias-8-basis-of-preparation-of-financial-statements/'}
    ]
  },
  'accounting:university:1': {
    title: '一次過收款，設備和服務何時入帳？',
    goal: '能在題目假設下按相對獨立售價分配款項，並分別判斷各履約義務的確認時間。',
    steps: [
      {label: '先列出承諾交付甚麼', text: '客戶能否從商品或服務本身或連同容易取得的資源受益，以及承諾在合約中可否分開識別，皆會影響分類。'},
      {label: '分配交易價格，再看交付進度', text: '如兩項義務可區分且題設沒有折扣例外，按相對獨立售價分配。確認收入要按各項義務的履行情況。'}
    ],
    model: {label: '虛構設備加一年服務的交易', expression: '獲分配金額＝總交易價格 × 項目獨立售價 ÷ 合計獨立售價', explanation: '設備獨立售價 1,000 元，服務 500 元，總收 1,200 元。分配為設備 800 元、服務 400 元。假設設備交付時轉移控制，服務在 12 個月平均履行，設備交付並完成前三個月服務後，累計收入為 800＋100＝900 元。'},
    application: '會計人員會把分配依據、設備交付證明及服務進度資料連到相關合約。',
    misconception: {claim: '客戶一次過付款，當天就可以把全部收入確認。', correction: '先要判定各履約義務何時履行。款項收取時間和履行時間可以不同。'},
    question: '同一教學合約在設備交付前已全數收款，服務也未開始。根據題設，當時已有多少履約收入？',
    answer: '兩項義務都未履行，因此按題設尚未確認收入。收款和收入屬兩個要分別判斷的事件。',
    sources: [{label: 'IFRS 基金會：IFRS 15 客戶合約收入', url: 'https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/'}]
  },
  'accounting:university:2': {
    title: '由日誌追查一筆異常分錄',
    goal: '能用事件編號和時間線串連紀錄，並區分異常訊號與確認錯誤所需的證據。',
    steps: [
      {label: '先找可連接的欄位', text: '以文件或事件編號連起原始憑證、輸入、修改、審批和過帳紀錄。核對時區和系統時鐘。'},
      {label: '查紀錄的完整性和控制', text: '分開核對哪個帳戶在何時做了甚麼、該帳戶是否獲授權、記錄有沒有漏掉某段流程。'}
    ],
    model: {label: '虛構分錄 J42 的順序核對', expression: '原始憑證 → 分錄建立 → 審批 → 過帳', explanation: '總帳顯示 10:12 過帳，審批系統顯示 10:14 批准。先核對 J42 是否同一交易，查兩系統的時鐘偏差及有沒有補登，才判斷是否在審批前過帳。'},
    application: '審計人員可用核對表收集交易編號、時間、操作身份、來源文件及系統紀錄，讓覆核能重現結論。',
    misconception: {claim: '看到異常時間戳就足以證明故意作假。', correction: '時間戳只是線索。同步誤差、資料輸入順序及合理的補登都須一併核對。'},
    question: '一筆帳項找不到入帳前的審批記錄，管理人員說舊系統遺漏整個上午的匯出。可以作出甚麼初步結論？',
    answer: '目前只有證據不足。應先取得來源系統的記錄和匯出範圍，再核對相同交易的憑證及審批。如果缺口持續，須記錄它為證據限制。',
    sources: [{label: 'NIST SP 800-92：日誌管理和跨系統時間核對', url: 'https://csrc.nist.gov/pubs/sp/800/92/final'}]
  },
  'insurance:university:0': {
    title: '平均損失相同，尾部風險可以不同',
    goal: '能用期望值、方差及超過指定門檻的機率，比較離散的損失分布。',
    steps: [
      {label: '把所有可能結果列出', text: '每個結果配一個金額和機率，包括零損失。互斥結果的機率總和須為 1。'},
      {label: '分開看平均、整體波動和尾端', text: '期望值和方差概括平均損失和整體波動。計算超過指定門檻的機率時，只加總超過門檻的結果。'}
    ],
    model: {label: '兩份虛構保單的損失分布', expression: 'E(L)＝Σ(l × p)，Var(L)＝Σ(l² × p)−E(L)²', explanation: 'A 每年有 10% 機率損失 1,000 元，B 有 2% 機率損失 5,000 元，其餘為零。兩者期望均為 100 元，方差分別為 90,000 元² 和 490,000 元²。超過 2,000 元的機率分別為 0% 和 2%。'},
    application: '精算團隊可分開報告平均損失、資金需求及極端損失，亦要留意共同事故會令多張保單一起報損。',
    misconception: {claim: '每年平均損失 100 元，代表一年最多只會損失 100 元。', correction: '期望值是重複觀察的平均。實際一次可能為零，也可能遠高於平均。'},
    question: '若虛構保單 C 有 1% 機率損失 10,000 元，其餘為零，跟例題 B 比較，哪份保單較常出現超過 2,000 元的損失？哪份單次可能較大？',
    answer: 'B 超過門檻的機率是 2%，比 C 的 1% 高。C 的非零損失為 10,000 元，比 B 的 5,000 元大。兩者期望都為 100 元。',
    sources: [{label: 'OpenStax《Introductory Statistics 2e》：期望值及標準差', url: 'https://openstax.org/books/introductory-statistics-2e/pages/4-2-mean-or-expected-value-and-standard-deviation'}]
  },
  'insurance:university:1': {
    title: '投保者的組成怎樣改變平均索償？',
    goal: '能比較不同投保選擇下的風險池，並區分組成改變與各組損失上升。',
    steps: [
      {label: '先找資訊不對稱的位置', text: '投保人與承保方可能掌握不同風險資料。不同類別的人會按自己情況選擇是否投保。'},
      {label: '把群組份額及群組損失分開', text: '同一風險組內的預期損失可不變。只要較高風險組的份額增加，總平均就可能上升。'}
    ],
    model: {label: '虛構產品的兩個投保群組', expression: '每份平均預期損失＝Σ(投保者群組份額 × 群組預期損失)', explanation: '低風險每份 40 元，高風險每份 160 元。兩群份額各半時平均 100 元。低風險份額由 50% 降至 25%，群組本身風險不變，組合平均升至 130 元。'},
    application: '保險研究可按群組分解變化，再檢查產品保障、賠款通脹及資料選取有沒有同時改變。',
    misconception: {claim: '平均索償上升便證明出現逆選擇。', correction: '還要找投保前資訊差異和參與變化的證據。同一期間的個別風險和賠款金額也可上升。'},
    question: '低風險組及高風險組仍各佔一半，但預期損失由 40、160 元變為 60、180 元。平均增加幾多，能否歸因於組成變動？',
    answer: '平均由 100 元增至 120 元，高了 20 元。兩組的份額相同，增加來自題目假設中的組內損失上升。',
    sources: [{label: 'OpenStax《Principles of Economics》：保險與資訊不對稱', url: 'https://openstax.org/books/principles-economics-3e/pages/16-2-insurance-and-imperfect-information'}]
  },
  'insurance:university:2': {
    title: '把索償的事實、文件和條款對上',
    goal: '能為虛構索償建立證據清單，並辨認何時可作初步評估、何時需要補件。',
    steps: [
      {label: '先認清保障問題', text: '記錄事故和通知日期、保障項目及適用條款版本。分開描述已確認和待核實的事實。'},
      {label: '再把證明文件對到問題', text: '逐項查文件證明了甚麼，譬如某張收據支持支出金額，但事故是否受保障仍要看條款及其他事實。'}
    ],
    model: {label: '虛構財物索償的證據表', expression: '要判斷的條款 → 已知事實 → 證明或缺口', explanation: '收到一張 800 元修理收據，支持有人支付了修理費，但沒有標出所修物件，便須查它與事故紀錄的對應。再由保單條款判斷是否屬受保項目和有多少自負額。'},
    application: '理賠人員可用書面紀錄保留日期、已交證明、補件要求及作出決定的理由，便於客戶理解和覆核。',
    misconception: {claim: '有收據就必然可獲全數賠償。', correction: '要核對保障範圍、條款、限額、自負額和事故證明。'},
    question: '虛構個案有物件損壞照片及修理收據，但未清楚記錄事故日期。可否只因單據齊全就判定受保？',
    answer: '應補核事故日期，並與保障期間、定義和個案資料對照。可先列出已確認的修理金額及缺少的證明。',
    sources: [{label: '香港投資者及理財教育委員會：提出索償', url: 'https://www.ifec.org.hk/web/tc/financial-products/insurance/basics/making-a-claim.page'}]
  },
  'property:university:0': {
    title: '租金、空置與出售款怎樣進入估值模型？',
    goal: '能列出估值日、各期淨現金流及假設終值，並試算現金流改變造成的影響。',
    steps: [
      {label: '先把租金換成同口徑淨現金流', text: '在同一估值口徑下列出收入、空置、管理及維修等項目。清楚標記是否包括融資及稅項。'},
      {label: '把終值列在最後一期', text: '若假設在指定日期售出，將該日的預計淨出售款和最後一期營運現金流同時折現。'}
    ],
    model: {label: '虛構物業的兩年折現', expression: '現值＝第一年淨現金流 ÷ (1＋r)＋(第二年淨現金流＋淨出售款) ÷ (1＋r)²', explanation: '假設兩年年末各有 100,000 元淨現金流，第二年末另有 900,000 元淨出售款，年折現率 10%。現值約為 90,909＋826,446＝917,355 元。'},
    application: '估值研究可對空置、修繕成本、折現率及出售款做情境比較，並查各項假設是否由相應市場證據支持。',
    misconception: {claim: '最後一年出售款佔比高，就可以略去空置和維修。', correction: '營運現金流和出售款假設均影響現值，租務表現還可能間接影響終值。'},
    question: '同一虛構情境若只把第二年末的淨出售款減少 121,000 元，現值少了多少？',
    answer: '121,000 ÷ 1.10²＝100,000 元。假設其他現金流、估值日和折現率不變。',
    sources: [{label: '紐約大學 Stern 商學院：物業現金流與估值', url: 'https://pages.stern.nyu.edu/adamodar/New_Home_Page/articles/caprate.htm'}]
  },
  'property:university:1': {
    title: '相距車站 400 米，兩座樓同樣方便嗎？',
    goal: '能用步行網絡、候行時間和無障礙限制比較兩處的可達性。',
    steps: [
      {label: '將地圖變成可走路段', text: '用車站出入口作起點，把街道、天橋、升降機和過路設施連起來。記下開放時間及限制。'},
      {label: '用不同使用者的條件估算', text: '同一條路對需要避開樓梯的人或步行較慢的人未必可行。可分開報告最短和無障礙路徑。'}
    ],
    model: {label: '虛構路徑的時間預算', expression: '估計步行時間＝路徑距離 ÷ 行走速度＋等候時間', explanation: '兩座樓看地圖都距車站 400 米。甲實際路徑為 500 米，另等候 2 分鐘。乙為 800 米，無等候。假設步速 80 米／分鐘，甲約 8.25 分鐘，乙約 10 分鐘。'},
    application: '選址時可畫出 10 分鐘步行範圍並查不同時段和路徑限制，再對照公共服務和人口分布。',
    misconception: {claim: '用圓圈畫出的 500 米範圍內，每人都能走去車站。', correction: '圓圈表示直線距離。實際路徑需看可通行路段、地形、出入口和使用者需要。'},
    question: '甲的 500 米路徑要走樓梯，唯一可避開樓梯的路線是 960 米、另等候 1 分鐘。按例題速度，無障礙路線要多久？',
    answer: '960 ÷ 80＋1＝13 分鐘。結果有助比較路線，實際速度、升降機等候及開放情況仍要核對。',
    sources: [{label: '香港空間數據共享平台：步行時間及三維路網分析', url: 'https://usecases.csdi.geodata.gov.hk/walkinhk/?lang=en'}]
  },
  'property:university:2': {
    title: '新發展對鄰近社區有甚麼額外影響？',
    goal: '能區分項目本身收益與第三方影響，並界定比較情境和受影響群組。',
    steps: [
      {label: '用沒有項目的情境作基準', text: '先估在同一期間沒有項目時的人流、車程及噪音，避免將已發生的城市變化全算給新項目。'},
      {label: '將影響分給實際承擔者', text: '例如過路時間減少使居民受益，新增車流令其他道路使用者和附近住戶承受不便。'}
    ],
    model: {label: '虛構地區的每日交通變化', expression: '淨時間變化＝外部節省的時間 − 外部新增的時間成本', explanation: '新通道讓 100 名行人每日各省 3 分鐘，合共節省 300 人分鐘。新增車流同時令 20 名其他道路使用者各多花 5 分鐘，合共多花 100 人分鐘。交通時間指標合計節省 200 人分鐘，仍須列分配及其他影響。'},
    application: '規劃人員可用不同時段和群組比較通行、商業活動、噪音和公共空間，再說明哪些影響未能量化。',
    misconception: {claim: '整區節省時間，便代表每個群組都受益。', correction: '整體合計可以同時包含部分人的收益和另一部分人的損失。'},
    question: '同一方案令整區節省更多時間，但附近學校的主要步行路口更難通過。評估應補問甚麼？',
    answer: '按上學時段和學生路線記錄等候、通行條件及風險，另比較有改善過路設施的方案，將學校使用者的結果和整區平均並列。',
    sources: [{label: 'OECD：緊湊城市發展的經濟、環境及社會影響', url: 'https://www.oecd.org/en/publications/demystifying-compact-urban-growth_bbea8b78-en.html'}]
  }
});

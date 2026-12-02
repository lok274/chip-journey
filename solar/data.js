// 以矽光伏系統為教學例子；實際技術、製造程序及系統配置各有不同。
window.SECTOR_DATA = {
  id: 'solar',
  name: '太陽能光伏',
  heroLine1: '一束陽光，',
  heroLine2: '如何變成電力？',
  heroDescription: '由矽材料到太陽能組件，再到發電、逆變與供電，一步步探索光伏產業。',
  concepts: [
    { name: '光伏電池', description: '吸收陽光後產生電壓；接上完整電路時，電荷流動，提供直流電。', tag: '能量轉換' },
    { name: '光伏組件', description: '把多片電池連接並封裝成太陽能板，方便安裝和保護電池。', tag: '組裝成品' },
    { name: '逆變器', description: '在需要交流電的系統中，把光伏組件輸出的直流電轉成交流電。', tag: '電力轉換' }
  ],
  flow: ['矽材料', '矽晶圓', '光伏電池', '太陽能組件', '電力轉換', '使用或併網'],
  steps: [
    {
      title: '準備矽材料', subtitle: '從原料到高純度矽', summary: '先把含矽原料經加工提純，製成適合光伏電池生產的矽材料。',
      action: '提純矽材料',
      detail: ['矽是一種常用於光伏電池的半導體材料，但光伏電池也有其他材料。', '提純及晶體生長的做法會因材料和產品而異；本例是簡化示意。', '光伏製造所需材料與半導體晶片有關，但用途及加工要求不同。'],
      industry: '材料企業、化學工程師及品質團隊協助處理原料與檢查品質。',
      quiz: { question: '本教材以甚麼材料製作光伏電池為例？', options: ['矽', '木材', '紙張'], answer: 0, explanation: '矽是常見的光伏半導體材料；不同光伏技術也可能使用其他材料。' },
      visual: { kind: 'material', before: '含矽原料', after: '高純度矽材料' }
    },
    {
      title: '製成矽晶圓', subtitle: '切成薄薄的基底', summary: '將矽製成晶體，再切成薄片；這些矽晶圓是後續加工的基底。',
      action: '切出矽晶圓',
      detail: ['晶體生長、切片及清潔等工序，目的是準備可進一步加工的薄片。', '光伏晶圓和晶片晶圓雖都可能以矽製成，尺寸、製法和用途並不一定相同。', '切片後仍需要多項加工，才可成為光伏電池。'],
      industry: '晶圓製造商、設備工程師及檢測人員協助生產與檢查。',
      quiz: { question: '切出的矽晶圓在本例中是甚麼？', options: ['後續製作光伏電池的基底', '已經裝好的家庭電網', '完整的電動車電池包'], answer: 0, explanation: '矽晶圓是光伏電池加工的起點，還不是完整系統。' },
      visual: { kind: 'wafer', before: '矽晶體', after: '切出薄晶圓' }
    },
    {
      title: '製作光伏電池', subtitle: '讓光能轉成電能', summary: '加工矽片並形成所需結構和電接點，使它能吸收光並輸出電力。',
      action: '完成電池結構',
      detail: ['常見矽光伏電池利用接面附近的電場，協助分離吸收光後產生的電荷。', '電池兩端會產生電壓；接上完整外部電路後，電荷才可持續流動。', '電池結構及製造工序會隨產品而異；圖像只顯示簡化概念。'],
      industry: '光伏製程工程師、材料供應商和設備商合作製造並檢查電池片。',
      quiz: { question: '太陽能光伏電池吸收陽光後，通常提供甚麼種類的電力？', options: ['直流電（DC）', '只能提供交流電（AC）', '不能產生電壓'], answer: 0, explanation: '光伏電池提供直流電；需要交流電的系統可再以逆變器轉換。' },
      visual: { kind: 'cell', before: '待加工矽片', after: '光伏電池結構' }
    },
    {
      title: '組裝太陽能組件', subtitle: '連接電池並提供保護', summary: '把多片光伏電池互相連接，並以保護材料封裝成太陽能板。',
      action: '組裝太陽能板',
      detail: ['連接多片電池，可以按設計取得所需的電壓和電流。', '封裝、玻璃和框架等結構有助保護電池；不同組件的設計可能不同。', '製造商會檢查組件的電性和品質，實際測試項目依標準和產品而定。'],
      industry: '組件廠、品質測試團隊和供應商共同完成組裝。',
      quiz: { question: '太陽能板通常由甚麼組成？', options: ['多片相連並封裝的光伏電池', '一個空的玻璃框', '只有一條電線'], answer: 0, explanation: '組件通常會連接多片光伏電池，並加入保護結構。' },
      visual: { kind: 'module', before: '獨立光伏電池', after: '已封裝組件' }
    },
    {
      title: '發電與逆變', subtitle: '由直流電轉為交流電', summary: '陽光照射光伏組件時，電池可輸出直流電；需要交流電時，逆變器會進行轉換。',
      action: '模擬發電與逆變',
      detail: ['發電量會隨日照、遮擋、溫度及系統設計等因素改變，並非一直固定。', '逆變器把直流電轉成交流電，可用於合適的交流負載或按要求接入電網。', '並非所有光伏用途都必須使用逆變器：某些直流負載可使用直流電。'],
      industry: '逆變器公司、電力電子工程師與安裝團隊負責電力轉換和系統配置。',
      quiz: { question: '在需要交流電的光伏系統中，逆變器的作用是甚麼？', options: ['把直流電轉成交流電', '令太陽更明亮', '把太陽能板變成電池包'], answer: 0, explanation: '逆變器負責電力轉換；不同系統是否需要逆變器，取決於負載及配置。' },
      visual: { kind: 'inverter', before: '等待陽光', after: '直流轉交流示意' }
    },
    {
      title: '用電、儲能與併網', subtitle: '按系統需要安排電力', summary: '發出的電力可供負載使用；視乎設計，也可配置儲能或按規定接入電網。',
      action: '探索供電方式',
      detail: ['儲能是可選配置，不是所有光伏系統都必需；儲存及轉換方式也因設計而異。', '儲能可把部分電力留待其他時間使用，但不能保證任何情況下都持續供電。', '併網須遵守當地電力公司的技術及安全規定；其他系統亦可能獨立運作。'],
      industry: '系統設計、安裝、電力公司、維護和能源管理團隊共同支援供電。',
      quiz: { question: '以下哪一項對光伏儲能的描述最準確？', options: ['儲能是可選配置，能把部分電力留待其他時間使用', '所有光伏系統都必須配備儲能電池', '儲能令太陽永遠不會下山'], answer: 0, explanation: '電池可幫助調整用電時間，但是否配置取決於系統需要。' },
      visual: { kind: 'grid', before: '選擇系統配置', after: '用電／儲能／併網' }
    }
  ],
  industries: [
    { title: '矽材料與晶體', description: '處理和提純含矽原料，製備可供光伏用途的矽材料與晶體。', careers: [{ name: '材料工程師', categories: ['研發設計', '工程製造'] }, { name: '化學工程師', categories: ['工程製造'] }], steps: [0] },
    { title: '晶圓與設備', description: '以晶體生長、切片及清潔等工序，準備後續加工需要的晶圓。', careers: [{ name: '晶圓製程工程師', categories: ['工程製造'] }, { name: '設備工程師', categories: ['工程製造'] }], steps: [1] },
    { title: '光伏電池製造', description: '研發和製造光伏電池結構，檢查電性及改善製程。', careers: [{ name: '光伏研發工程師', categories: ['研發設計'] }, { name: '電池製程工程師', categories: ['工程製造'] }], steps: [2] },
    { title: '組件生產與測試', description: '連接並封裝電池，製作太陽能組件，並進行品質檢查。', careers: [{ name: '組件工程師', categories: ['工程製造'] }, { name: '品質工程師', categories: ['工程製造', '軟件與數據'] }], steps: [3] },
    { title: '逆變器與電力電子', description: '設計和生產轉換電力的設備，配合不同系統及負載。', careers: [{ name: '電力電子工程師', categories: ['研發設計'] }, { name: '韌體工程師', categories: ['軟件與數據'] }], steps: [4] },
    { title: '系統安裝及能源管理', description: '規劃安裝、維護和監察，並按需要整合儲能與合規併網。', careers: [{ name: '可再生能源工程師', categories: ['工程製造', '研發設計'] }, { name: '能源數據分析師', categories: ['軟件與數據'] }], steps: [5] }
  ],
  glossary: [
    { term: '光伏', definition: '利用材料吸收光能，產生可供使用電力的技術，英文為 photovoltaic。' },
    { term: '矽', definition: '可用於製作光伏電池的一種半導體元素。' },
    { term: '晶圓', definition: '由晶體切出的薄片，可作為光伏電池製造的基底。' },
    { term: '光伏電池', definition: '吸收光並產生電壓的元件；連接完整電路可提供電流。' },
    { term: '光伏組件', definition: '多片光伏電池相連並封裝形成的組件，常稱太陽能板。' },
    { term: '直流電', definition: '電流方向大致固定的電力形式，常簡寫為 DC。' },
    { term: '交流電', definition: '電流方向隨時間交替變化的電力形式，常簡寫為 AC。' },
    { term: '逆變器', definition: '把直流電轉成交流電的電力電子設備。' },
    { term: '儲能', definition: '把能量儲存起來，待其他時間使用；光伏系統可以選擇是否配置。' },
    { term: '併網', definition: '按相關技術及安全要求，把發電系統連接到電網。' }
  ],
  finalQuiz: [
    { question: '本教材用甚麼作為常見光伏電池材料？', options: ['木材', '矽', '紙張'], answer: 1, explanation: '矽是常用的光伏半導體材料，但不是唯一的選擇。' },
    { question: '光伏電池在日照下可以產生哪種電力？', options: ['直流電', '必定直接產生電網交流電', '只有聲音'], answer: 0, explanation: '光伏電池可提供直流電；交流用途通常需要電力轉換。' },
    { question: '太陽能組件與電池片有甚麼關係？', options: ['組件只是一條導線', '每個組件都等於一個電動車電池包', '組件通常連接並封裝多片電池'], answer: 2, explanation: '組件把多片光伏電池連接及封裝。' },
    { question: '交流負載所需的逆變器一般有甚麼作用？', options: ['把直流電轉成交流電', '清洗光伏電池', '製作晶圓'], answer: 0, explanation: '逆變器把光伏輸出的直流電轉成交流電。' },
    { question: '光伏系統是否一定要配儲能電池？', options: ['一定，所有系統沒有例外', '不一定，視乎設計和需要', '儲能電池可以取代陽光'], answer: 1, explanation: '儲能可選，系統設計可按用電及供電需要調整。' },
    { question: '哪一種說法較符合實際？', options: ['發電量會隨日照和系統條件改變', '太陽能每天每刻輸出完全相同', '全部可再生能源都只靠矽光伏'], answer: 0, explanation: '光伏輸出會受日照等條件影響；再生能源亦包括其他技術。' }
  ],
  sources: [
    { title: '美國能源部：光伏電池基礎', url: 'https://www.energy.gov/cmei/systems/solar-photovoltaic-cell-basics' },
    { title: '美國能源部：光伏系統設計基礎', url: 'https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics' },
    { title: '美國能源部：太陽能如何運作', url: 'https://www.energy.gov/cmei/systems/how-does-solar-energy-work' }
  ],
  next: { name: '電動車與動力電池', href: '../ev/', description: '探索電芯製造、電池管理與電動車驅動。' }
};

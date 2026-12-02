// 以液態電解質鋰離子電池及純電動汽車為例；實際設計和製程有所不同。
window.SECTOR_DATA = {
  id: 'ev',
  name: '電動車與動力電池',
  heroLine1: '一顆動力電池，',
  heroLine2: '如何推動電動車？',
  heroDescription: '從電池材料、電芯製造到電動車行駛和回收，一步步探索背後的工程與產業。',
  concepts: [
    { name: '電芯', description: '電池中儲存和釋放能量的基本單元。本教材以鋰離子電芯為例。', tag: '儲能單元' },
    { name: '電池管理系統', description: 'BMS 監測電池狀態並協助保護電池，讓電池在適合的條件下運作。', tag: '監測與保護' },
    { name: '電驅動系統', description: '電池的電能經電力電子裝置送到電動機，再轉化成推動車輪的機械能。', tag: '動力輸出' }
  ],
  flow: ['材料', '電極', '電芯', '電池包', '電驅動', '充電與回收'],
  steps: [
    {
      title: '準備電池材料',
      subtitle: '從材料到電極漿料',
      summary: '把選定的電極材料與其他成分混合，製成可加工的漿料。',
      action: '混合電極材料',
      detail: [
        '鋰離子電池有多種材料組合；本例只介紹其中一類常見製法。',
        '正、負極會分別準備材料，漿料亦可能包含導電材料及黏結劑。',
        '不同廠房的配方和加工方法可以不同。'
      ],
      industry: '礦產、材料及化工供應商提供原料；材料工程師研究及檢查材料。',
      quiz: { question: '製造電芯之前，電極材料需要經過甚麼準備？', options: ['按需要混合成可加工的材料', '先裝上車輪', '直接連接家庭插座'], answer: 0, explanation: '電極材料會按配方準備；本例中先混合成漿料。' },
      visual: { kind: 'materials', before: '準備電極材料', after: '混合成電極漿料' }
    },
    {
      title: '塗佈與乾燥電極',
      subtitle: '製作均勻的電極薄層',
      summary: '把正、負極漿料分別塗在金屬箔上，乾燥後再按需要壓實和裁切。',
      action: '製作電極片',
      detail: [
        '金屬箔充當集流體，協助電子流入或流出電極。',
        '乾燥有助去除製程中的溶劑，之後可壓實和裁切成所需形狀。',
        '本例是濕式漿料製程；不同電池設計可能使用其他方法。'
      ],
      industry: '自動化設備、塗佈技術和品質檢測支援穩定地製造電極片。',
      quiz: { question: '本例中，電極漿料塗在哪裏？', options: ['車窗玻璃上', '金屬箔上', '輪胎表面上'], answer: 1, explanation: '漿料塗在金屬箔上，乾燥後形成電極層。' },
      visual: { kind: 'coating', before: '金屬箔與漿料', after: '塗佈並乾燥電極' }
    },
    {
      title: '組裝與封裝電芯',
      subtitle: '讓各層各司其職',
      summary: '把正極、隔離膜和負極捲繞或疊放，加入電解液後封裝成電芯。',
      action: '組裝電芯',
      detail: [
        '隔離膜讓鋰離子能在電極之間移動，同時隔開正、負極，減少直接接觸造成短路的風險。',
        '電解液協助離子在電芯內移動；外部電路則提供電子流動的路徑。',
        '電芯可有圓柱、方形或軟包等形式；組裝次序因設計而異。'
      ],
      industry: '電芯廠使用精密設備組裝並封裝；品質團隊檢查各部分。',
      quiz: { question: '電芯內的隔離膜有甚麼作用？', options: ['隔開正負極，同時讓鋰離子通過', '替汽車提供輪胎', '把電池變成太陽能板'], answer: 0, explanation: '隔離膜讓離子通過，同時避免正、負極直接接觸。' },
      visual: { kind: 'assembly', before: '電極與隔離膜', after: '封裝成電芯' }
    },
    {
      title: '首次充放電與測試',
      subtitle: '檢查新製成的電芯',
      summary: '工廠按製程進行首次充放電、靜置及測試，再挑選符合要求的電芯。',
      action: '模擬測試電芯',
      detail: [
        '首次充放電常稱為化成，是電芯製造中的重要階段。',
        '靜置、量測及測試有助檢查電芯的電性與一致性；做法因產品而異。',
        '圖中只示意檢查結果，不代表真實測試數值或保證安全。'
      ],
      industry: '測試工程師、製程工程師和品質團隊共同檢查電芯。',
      quiz: { question: '電芯製成後，為甚麼需要測試？', options: ['讓電池改變顏色', '把電池當成汽油箱', '檢查電性及品質是否符合要求'], answer: 2, explanation: '測試有助挑選符合要求的電芯，也能發現部分製造問題。' },
      visual: { kind: 'formation', before: '準備測試電芯', after: '完成示意測試' }
    },
    {
      title: '組裝電池包與管理系統',
      subtitle: '整合監測、保護和溫控',
      summary: '將多個電芯整合成電池包，連接管理系統及按設計配置的溫控設備。',
      action: '整合電池包',
      detail: [
        '電池管理系統（BMS）會監測電芯電壓、電池電流及多處溫度，並協助保護系統。',
        '部分設計有電池模組，但不是所有電池包都必須採用獨立模組。',
        '溫控方式因設計而異，可使用空氣、液體或其他方式，不能假設所有車輛都使用液冷。'
      ],
      industry: '電池包設計結合電機、機械、電子、軟件和熱管理等專長。',
      quiz: { question: '電池管理系統的工作包括甚麼？', options: ['監測電池狀態並協助保護', '控制車外天氣', '直接替車輪充氣'], answer: 0, explanation: 'BMS 監測及管理電池狀態，並在需要時協助限制不安全的運作。' },
      visual: { kind: 'pack', before: '多個電芯', after: '電池包與管理系統' }
    },
    {
      title: '電驅動車輪',
      subtitle: '把電能轉為機械能',
      summary: '電池包向電力電子裝置供電，再由電動機把能量轉成推動車輪的動力。',
      action: '啟動電驅動',
      detail: [
        '本教材以純電動汽車為例：它使用電動機推動車輪。',
        '電力電子控制器管理電池和電動機之間的電力，控制馬達的轉速和扭力。',
        '能源供應、控制和傳動方式會因車型而不同。'
      ],
      industry: '電機、功率半導體、控制軟件及整車團隊共同設計電驅系統。',
      quiz: { question: '純電動汽車主要使用甚麼來推動車輪？', options: ['電池外殼', '電動機', '充電插頭'], answer: 1, explanation: '電動機使用電能產生機械動力，經傳動裝置推動車輪。' },
      visual: { kind: 'drive', before: '電池與電動機待命', after: '電能推動車輪' }
    },
    {
      title: '減速時回收部分能量',
      subtitle: '認識再生制動',
      summary: '減速時，電動機可充當發電機，把部分車輛動能轉成電能，回送電池。',
      action: '模擬再生制動',
      detail: [
        '再生制動可回收部分能量，但不能回收全部；實際回收量受速度、電池狀態和車輛設計等影響。',
        '車輛亦需要其他制動系統；能否回收及回收多少電能視乎當時條件。',
        '電動機作為發電機不代表車輪必須倒轉。'
      ],
      industry: '電動機、電力電子和控制軟件需要協調，讓驅動與制動配合。',
      quiz: { question: '再生制動時，電動機可以怎樣運作？', options: ['充當發電機，回收部分動能', '把全部動能永久保存', '使車輪必須倒轉'], answer: 0, explanation: '減速時可把部分動能轉為電能；實際回收量受多種條件限制。' },
      visual: { kind: 'regeneration', before: '車輛行駛中', after: '部分能量回到電池' }
    },
    {
      title: '充電、使用與回收',
      subtitle: '從補充電力到處理退役電池',
      summary: '使用期間可透過合適的充電設備補充電力；退役後由專業人員評估再用或回收。',
      action: '探索電池生命週期',
      detail: [
        '充電方式與速度取決於車輛、充電設備和電池狀態。',
        '充電和回收是不同時間的活動：回收一般發生在電池不再適合原用途之後。',
        '部分退役電池經評估後可能再用於儲能；不適合再用的電池可交由合資格機構處理及回收材料。'
      ],
      industry: '充電網絡、維修檢測、回收及材料處理企業共同支援電池生命週期。',
      quiz: { question: '電池不再適合車輛使用後，可以怎樣處理？', options: ['自行拆開後放進普通垃圾', '一律直接裝回新車', '由專業人員評估再用或回收'], answer: 2, explanation: '退役電池應由合資格人員評估，按狀況再用或送往適當回收流程。' },
      visual: { kind: 'recycling', before: '補充電力與使用', after: '退役後評估與回收' }
    }
  ],
  industries: [
    { title: '材料與化工', description: '供應及研發電極、電解液等材料；不同電池化學配方需要不同材料。', careers: [{ name: '材料工程師', categories: ['研發設計', '工程製造'] }, { name: '電化學工程師', categories: ['研發設計'] }], steps: [0, 1] },
    { title: '電芯製造', description: '以塗佈、乾燥、組裝和測試等工序生產電芯，並持續檢查品質。', careers: [{ name: '電池製程工程師', categories: ['工程製造'] }, { name: '品質工程師', categories: ['工程製造'] }], steps: [1, 2, 3] },
    { title: '電池包與溫控', description: '把電芯整合成電池包，設計結構、電氣連接及適合的溫控方式。', careers: [{ name: '電池包工程師', categories: ['研發設計', '工程製造'] }, { name: '熱管理工程師', categories: ['研發設計'] }], steps: [4] },
    { title: '電池管理與軟件', description: '研發監測、估算電量、保護和診斷系統，協助電池在適當條件下運作。', careers: [{ name: '嵌入式軟件工程師', categories: ['軟件與數據'] }, { name: '電池測試工程師', categories: ['工程製造', '軟件與數據'] }], steps: [3, 4] },
    { title: '電驅與整車', description: '設計和整合電動機、電力電子及車輛控制系統，配合驅動與減速。', careers: [{ name: '電機工程師', categories: ['研發設計'] }, { name: '車輛工程師', categories: ['研發設計', '工程製造'] }], steps: [5, 6] },
    { title: '充電與循環利用', description: '建設充電設施，並在電池退役後評估、處理及回收可用材料。', careers: [{ name: '充電設施工程師', categories: ['工程製造'] }, { name: '資源回收工程師', categories: ['工程製造', '研發設計'] }], steps: [7] }
  ],
  glossary: [
    { term: '鋰離子電池', definition: '透過鋰離子在電極之間移動，儲存和釋放電能的一類充電電池。' },
    { term: '電芯', definition: '電池中儲存和釋放能量的基本電化學單元。' },
    { term: '電極', definition: '電池內參與電化學反應的部分；電芯包含正極和負極。' },
    { term: '集流體', definition: '電極中幫助電子流入或流出的導電材料，本例中使用金屬箔。' },
    { term: '隔離膜', definition: '隔開電芯正負極、同時容許離子通過的薄膜。' },
    { term: '電解液', definition: '電芯內協助離子在電極之間移動的介質。' },
    { term: '化成', definition: '新製電芯進行受控首次充放電的製程階段。' },
    { term: '電池包', definition: '把多個電芯及必要連接、保護等部件整合而成的電池系統。' },
    { term: 'BMS', definition: 'Battery Management System，電池管理系統；監測電池狀態並協助保護。' },
    { term: '電動機', definition: '能把電能轉成機械動力的裝置；某些車用電動機亦可用於發電。' },
    { term: '再生制動', definition: '車輛減速時把部分動能轉成電能並回送電池的技術。' },
    { term: '充電狀態', definition: '常稱 SOC，表示電池目前可用電量相對於其容量的估算比例。' }
  ],
  finalQuiz: [
    { question: '本教材以哪一種車輛和電池作例子？', options: ['純電動汽車和鋰離子電池', '只能使用汽油的車輛', '沒有電池的腳踏車'], answer: 0, explanation: '本教材以純電動汽車和鋰離子電池作簡化示例。' },
    { question: '隔離膜在電芯內有甚麼作用？', options: ['推動車輪', '隔開正負極並容許鋰離子通過', '把電能變成汽油'], answer: 1, explanation: '隔離膜協助隔開正、負極，並讓鋰離子通過。' },
    { question: '電芯完成組裝後，化成一般涉及甚麼？', options: ['安裝汽車座椅', '把電池放進河裏', '受控首次充放電'], answer: 2, explanation: '化成是新製電芯首次受控充放電的製程階段。' },
    { question: 'BMS 的其中一項工作是甚麼？', options: ['確保任何情況下都不需要煞車', '監測電池狀態並協助保護', '提供車身油漆'], answer: 1, explanation: 'BMS 監測電壓、電流、溫度等狀態，並協助保護電池。' },
    { question: '再生制動可以做到甚麼？', options: ['回收所有能量而沒有損失', '只有車輪倒轉時才發電', '把部分動能轉成電能回送電池'], answer: 2, explanation: '電動機可充當發電機回收部分動能；實際回收量受條件影響。' },
    { question: '關於退役電動車電池，哪句正確？', options: ['必須自行拆解', '可由專業人員評估再用或回收', '所有退役電池都一定能直接再用'], answer: 1, explanation: '能否再用取決於電池狀況；退役電池須接受適當評估和處理。' }
  ],
  sources: [
    { title: '美國能源部：純電動汽車如何運作', url: 'https://afdc.energy.gov/vehicles/how-do-all-electric-cars-work' },
    { title: '美國能源部：電動車電池及回收', url: 'https://afdc.energy.gov/vehicles/electric-batteries' },
    { title: '美國能源部：電池電芯製造與化成示例', url: 'https://www.energy.gov/sites/default/files/2022-08/LPO_Ultium_Lordstown-SpringHill_EA_FONSI_August2022.pdf' },
    { title: '美國阿貢國家實驗室：電極製造', url: 'https://www.anl.gov/article/taking-battery-manufacturing-to-the-next-level' }
  ],
  next: { name: '生物製藥', href: '../biopharma/', description: '探索生物製劑如何從研究、測試走向品質檢查與監察。' }
};

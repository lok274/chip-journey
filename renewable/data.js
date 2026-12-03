// 探索不同可再生能源與電力系統；各步是並列例子，不是同一條生產線。
window.SECTOR_DATA = {
  flowMode: 'topics',
  id: 'renewable',
  name: '可再生能源',
  heroLine1: '陽光、風和水，',
  heroLine2: '如何變成電力？',
  heroDescription: '從不同自然資源到發電、輸送和供需調節，認識可再生能源產業的多種選擇。',
  concepts: [
    { name: '可再生能源', description: '來自能自然補充的資源，例如陽光、風和水流；可用量仍受時間、地點和條件限制。', tag: '能源來源' },
    { name: '發電設備', description: '光伏電池、風力機及水輪機等設備，以不同方法把自然界的能量轉換成電力。', tag: '能量轉換' },
    { name: '電力系統', description: '發電設備、輸配電網和用電設備互相配合；部分系統亦會配置儲能。', tag: '供電與調節' }
  ],
  flow: ['認識資源', '探索不同發電方式', '電力轉換與輸送', '按需要調節供需'],
  steps: [
    {
      title: '太陽能光伏',
      subtitle: '把陽光轉為直流電',
      summary: '光伏電池吸收陽光產生電壓；接上完整電路後，可以提供直流電。',
      action: '模擬陽光照射',
      detail: [
        '光伏電池吸收光能後，電池內的電場有助分離電荷；電路接通後，電荷可以流動。',
        '日照、遮擋及設備條件會影響輸出，晚上或光線不足時發電量會下降。',
        '本步以光伏發電為例；太陽能也可用於供熱等用途。'
      ],
      industry: '光伏材料、組件製造、系統設計與安裝團隊合作，把設備用於合適的場所。',
      quiz: { question: '光伏電池最初提供的是甚麼形式的電力？', options: ['一定是家用交流電', '直流電', '只能提供熱水'], answer: 1, explanation: '光伏電池提供直流電；需要交流電時，可按系統設計使用逆變器。' },
      visual: { kind: 'sunshine', before: '光伏板等待光照', after: '陽光照射並產生直流電' }
    },
    {
      title: '風力發電',
      subtitle: '利用流動空氣',
      summary: '流動空氣推動風力機葉片旋轉，帶動發電機產生電力。',
      action: '模擬風吹動葉片',
      detail: [
        '葉片旋轉後，機械結構把轉動傳給發電機；部分機型使用齒輪箱，另有直接驅動設計。',
        '風速會改變，風力機也有安全運作範圍，因此輸出不會一直固定。',
        '選址需要考慮風況、土地或海域用途、噪音和野生生物等因素。'
      ],
      industry: '風機設計師、設備供應商、安裝和維護團隊負責不同工作。',
      quiz: { question: '風力發電機如何利用風？', options: ['先把風壓成固體', '利用葉片轉動帶動發電機', '讓太陽能板自行旋轉'], answer: 1, explanation: '移動的空氣使葉片旋轉，轉動再傳給發電機。' },
      visual: { kind: 'wind', before: '風力機等待風', after: '風推動葉片發電' }
    },
    {
      title: '水力發電',
      subtitle: '把水流的能量轉為電力',
      summary: '水流經水輪機時使其旋轉，再由發電機把機械能轉成電能。',
      action: '模擬水流發電',
      detail: [
        '可利用的能量與水流量和水位落差等因素有關。',
        '水力發電有不同設計，例如水庫型及河川型；並非所有設施都需要大型水壩。',
        '設施可能影響河流生態、魚類通道和附近社區，規劃時需要評估。'
      ],
      industry: '水利工程師、發電設備及環境評估團隊共同規劃和維護設施。',
      quiz: { question: '水力發電常見的能量轉換是甚麼？', options: ['水流帶動水輪機和發電機', '水直接變成金屬電線', '水壩本身就是電池'], answer: 0, explanation: '水流帶動水輪機旋轉，再由發電機產生電力。' },
      visual: { kind: 'hydro', before: '水流尚未帶動水輪機', after: '水輪機轉動並發電' }
    },
    {
      title: '地熱發電',
      subtitle: '利用地下熱能',
      summary: '在合適地點利用地下熱水或蒸汽，直接或經熱交換帶動渦輪機發電。',
      action: '模擬地熱發電',
      detail: [
        '不同地熱電站的設計不同：有些直接使用蒸汽，另一些把熱傳給另一種工作流體。',
        '地球內部的熱會持續補充，但個別地下儲層的壓力或產量可能下降，需因地制宜地管理。',
        '鑽井、用水、地質及其他環境影響均需按場地評估。'
      ],
      industry: '地質、鑽井、電力及環境工程團隊合作評估地下資源和運作設備。',
      quiz: { question: '地熱發電廠使用地下熱能的方式可以是甚麼？', options: ['把地下石頭直接變成電線', '利用熱水或蒸汽帶動渦輪機', '確保任何地下儲層永遠不變'], answer: 1, explanation: '地熱廠可利用蒸汽，或先把熱傳給另一種流體，再帶動渦輪機。' },
      visual: { kind: 'geothermal', before: '地下熱能尚未利用', after: '熱能帶動渦輪發電' }
    },
    {
      title: '輸送與使用電力',
      subtitle: '配合負載和電網',
      summary: '電力可供附近設備使用，或經適當轉換、保護及輸配電系統送到用戶。',
      action: '模擬電力輸送',
      detail: [
        '部分設備輸出直流電；供交流電負載或併網時，可能需要逆變器。',
        '變壓器可按系統需要調整交流電壓，配合輸送和使用。',
        '系統亦可以是獨立供電；實際接線和保護要求取決於設備、所在地及用途。'
      ],
      industry: '電力電子、電網、安裝及維修人員確保不同設備配合系統要求。',
      quiz: { question: '發出的電力可以怎樣供使用者使用？', options: ['只可儲存，不能直接使用', '只能送到另一個國家', '按設備需要直接使用或經適當轉換及輸送'], answer: 2, explanation: '供電方式取決於負載和系統設計，並非每種系統都相同。' },
      visual: { kind: 'powergrid', before: '準備電力設備', after: '電力送往合適負載' }
    },
    {
      title: '調節供應和需求',
      subtitle: '讓不同資源互相配合',
      summary: '系統可按需要結合不同電源、輸電、需求調節及儲能，協助平衡供電和用電。',
      action: '探索供需調節',
      detail: [
        '風和陽光會隨天氣及時間改變；其他能源的可用量亦會受不同因素影響。',
        '儲能可把部分能量留待其他時間使用，但並非每個可再生能源系統都必須安裝電池。',
        '需求調節、電網連接及不同類型的電源也可協助平衡；沒有單一配置可保證所有情況下持續供電。'
      ],
      industry: '電網調度員、能源系統工程師及數據分析師監察和規劃電力系統。',
      quiz: { question: '以下哪句對儲能的描述較準確？', options: ['所有可再生能源設備都必須有電池', '儲能是可選工具之一，可按需要協助調節供需', '只要有儲能就永遠不可能停電'], answer: 1, explanation: '儲能是其中一種調節工具；實際系統可結合需求調節、電網和不同電源。' },
      visual: { kind: 'balance', before: '發電與用電量改變', after: '按需要協調供需' }
    }
  ],
  industries: [
    { title: '太陽能光伏', description: '設計、製造及安裝光伏電池、組件和配套設備，利用光能產生電力。', careers: [{ name: '光伏工程師', categories: ['研發設計', '工程製造'] }, { name: '系統安裝工程師', categories: ['工程製造'] }], steps: [0, 4] },
    { title: '風機與風場', description: '設計風機、評估風況，並建設、監測及維護陸上或海上風場。', careers: [{ name: '風力機工程師', categories: ['研發設計'] }, { name: '設備維護工程師', categories: ['工程製造'] }], steps: [1] },
    { title: '水力與水利', description: '依水流和地形設計發電設施，同時評估河流生態與社區影響。', careers: [{ name: '水利工程師', categories: ['研發設計', '工程製造'] }, { name: '環境工程師', categories: ['研發設計'] }], steps: [2] },
    { title: '地熱開發', description: '評估地下熱資源、設計井和電站，並監察儲層與環境條件。', careers: [{ name: '地質工程師', categories: ['研發設計'] }, { name: '地熱設備工程師', categories: ['工程製造'] }], steps: [3] },
    { title: '電網與電力電子', description: '設計變流、輸配電及保護設備，讓電力在合適條件下輸送。', careers: [{ name: '電網工程師', categories: ['工程製造', '研發設計'] }, { name: '電力電子工程師', categories: ['研發設計'] }], steps: [4] },
    { title: '能源管理與調度', description: '監察發電及用電資料，規劃需求調節、電源配合及可能使用的儲能。', careers: [{ name: '能源系統工程師', categories: ['研發設計', '軟件與數據'] }, { name: '能源數據分析師', categories: ['軟件與數據'] }], steps: [5] }
  ],
  glossary: [
    { term: '可再生能源', definition: '來自能自然補充的資源的能源，例如陽光、風、水和地熱；實際可用量受條件限制。' },
    { term: '光伏', definition: '利用光伏電池把光能轉成電能的技術。' },
    { term: '直流電', definition: '電流方向大致固定的電力形式，常簡寫為 DC。' },
    { term: '交流電', definition: '電流方向隨時間交替變化的電力形式，常簡寫為 AC。' },
    { term: '逆變器', definition: '把直流電轉成交流電的電力電子設備。' },
    { term: '風力機', definition: '利用風推動葉片旋轉，帶動發電機的設備。' },
    { term: '水輪機', definition: '利用流動或落下的水使機件轉動的設備。' },
    { term: '地熱', definition: '來自地球內部的熱，可在合適條件下用於供熱或發電。' },
    { term: '發電機', definition: '把機械轉動等形式的能量轉換成電能的設備。' },
    { term: '變壓器', definition: '在交流電系統中，按需要改變電壓的設備。' },
    { term: '儲能', definition: '把能量儲存起來，在其他時間使用；可再生能源系統可按需要選擇是否配置。' },
    { term: '需求調節', definition: '按電力系統情況調整用電時間或用電量，協助平衡供求。' }
  ],
  finalQuiz: [
    { question: '下列哪個是可再生能源的例子？', options: ['風能', '把煤稱作風能', '用完便不再補充的燃料'], answer: 0, explanation: '風能利用持續自然出現的空氣流動；實際風況和可用量會改變。' },
    { question: '光伏電池在光照下可以提供甚麼？', options: ['只提供交流電', '直流電', '必然不受天氣影響的固定電量'], answer: 1, explanation: '光伏電池可提供直流電；其輸出會受日照等條件影響。' },
    { question: '哪句對水力發電較準確？', options: ['所有設施都必須有大型水壩', '水力發電不會影響河流', '水流可帶動水輪機與發電機，設施設計各有不同'], answer: 2, explanation: '水力設施有多種設計，規劃時亦需評估可能的環境影響。' },
    { question: '如何理解地熱資源的持續使用？', options: ['個別儲層的壓力和產量可能下降，需要管理', '任何地熱井必定永遠維持相同產量', '地熱是由風力機產生的地下熱'], answer: 0, explanation: '地球熱量會持續補充，但特定儲層仍可能出現壓力和產量下降。' },
    { question: '電力系統可以怎樣協助平衡發電和用電？', options: ['只可以用電池，沒有其他方法', '組合不同電源、輸電、需求調節和可選儲能', '無論條件如何都保證絕不會停電'], answer: 1, explanation: '不同調節方式可按系統需要配合；儲能只是其中一種工具。' },
    { question: '關於可再生能源與環境，哪句較準確？', options: ['可再生就代表完全沒有任何環境影響', '只需考慮設備顏色', '不同能源仍可能對土地、生態或社區造成影響'], answer: 2, explanation: '可再生能源的影響因設備和地點而異，仍需評估及管理。' }
  ],
  sources: [
    { title: '美國能源資訊署：可再生能源種類', url: 'https://www.eia.gov/energyexplained/renewable-sources/index.php' },
    { title: '美國能源部：太陽能光伏電池', url: 'https://www.energy.gov/cmei/systems/articles/pv-cells-101-primer-solar-photovoltaic-cell' },
    { title: '美國能源部：風能常見問題', url: 'https://www.energy.gov/cmei/systems/frequently-asked-questions-about-wind-energy' },
    { title: '美國能源部：水力發電如何運作', url: 'https://www.energy.gov/cmei/water/how-hydropower-works' },
    { title: '美國能源部：地熱常見問題', url: 'https://www.energy.gov/hgeo/geothermal/geothermal-faqs' },
    { title: '美國能源資訊署：能源與環境', url: 'https://www.eia.gov/energyexplained/energy-and-the-environment/' }
  ],
  next: { name: '金融業', href: '../finance/', description: '探索銀行、支付、保險和金融市場的基本運作。' }
};

window.INDUSTRY_DEVELOPMENT = {
  id: 'environment', name: '環境科技',
  milestones: [
    { period: '1948', title: '美國水污染法例', description: '美國通過聯邦水污染控制法，開始以法律制度處理水污染。', source: 0 },
    { period: '1957', title: '香港試用海水沖廁', description: '香港在石硤尾及李鄭屋徙置區試用海水沖廁系統，減少對淡水的需求。', source: 1 },
    { period: '1972', title: '美國加強水污染控制', description: '美國修訂水污染控制法，建立排污管制架構並資助污水處理設施。', source: 0 },
    { period: '1990', title: '污染預防受重視', description: '美國污染預防法推動盡可能從源頭減少污染，而非只處理產生後的廢物。', source: 2 },
    { period: '2018', title: '香港廚餘處理設施', description: '香港 O·PARK1 於 7 月全面運作，處理已源頭分類的廚餘。', source: 3 }
  ],
  ecosystem: { description: '環境科技涵蓋水、空氣、污染控制及資源回收，並非一條固定工序。機構可透過設備銷售、監測、處理合約或回收材料取得收入，實際成本與收益取決於污染物、品質及合約。', participants: [
    { name: '監測及檢測團隊', role: '量度水、空氣或廢物的性質，協助理解問題。' },
    { name: '設備與系統供應商', role: '設計或提供過濾、處理及監測設備。' },
    { name: '營運與收集機構', role: '收集、分類並運作污水及廢物處理設施。' },
    { name: '政府、企業及居民', role: '訂立要求、採購服務，並參與減廢及源頭分類。' }
  ] },
  geography: { global: '環境問題及處理方法因地區和污染類型不同；美國水污染控制法於 1972 年修訂，推動排污管制和污水設施〔來源 1〕。源頭減污與末端處理可以互相配合〔來源 3〕。', hongkong: '香港在 1957 年試用海水沖廁，後來逐漸擴展〔來源 2〕。O·PARK1 於 2018 年全面運作，處理源頭分類的廚餘〔來源 4〕；分類與收集方式會影響後續處理。' },
  challenges: [
    { title: '來源與污染成分不同', description: '污水或廢物成分可能改變，需量度及選用適合技術；不能假設一種設備可以處理所有污染物。' },
    { title: '避免轉移問題', description: '處理污染也需要能源和物料，可能產生副產物；應比較整體影響與實際減排效果。' }
  ],
  scenarios: [
    { title: '學校希望減少廚餘', choiceA: '先量度剩食並調整份量，再分類處理', impactA: '需要記錄及改變流程，但可從源頭減少部分浪費。', choiceB: '把所有廚餘混入一般垃圾', impactB: '分類較省工，但會令後續回收及處理更困難。' },
    { title: '選擇污水處理設備', choiceA: '先檢測污染種類與排放要求', impactA: '前期費用增加，但有助挑選適合的技術。', choiceB: '只選購最便宜設備', impactB: '初始花費可能較低，但設備未必適用或達到要求。' }
  ],
  careers: [
    { role: '環境工程師', subjects: '化學、物理、數學、工程', skills: '處理系統設計、測量、問題分析', pathway: '可學習科學及工程基礎，再按職位需要進修環境或相關工程。' },
    { role: '環境監測人員', subjects: '化學、生物、地理', skills: '取樣、儀器操作、數據紀錄', pathway: '可從實驗及數據處理入手，再接受實際取樣和安全訓練。' },
    { role: '資源回收項目人員', subjects: '環境科學、商業、資訊', skills: '流程管理、溝通、數據整理', pathway: '可參與減廢或回收項目，了解收集、分類和市場需求。' }
  ],
  quiz: [
    { question: '處理不同來源污水前，為何需要先檢測？', options: ['因所有污水成分都相同', '因污染物及濃度可能不同', '因檢測能自動清除所有污染'], answer: 1, explanation: '污水成分不同，檢測有助選擇適當處理方法及評估效果。' },
    { question: '一間食堂先減少剩食，再處理剩餘廚餘，反映甚麼想法？', options: ['減廢與處理可以互相配合', '只有回收能減少浪費', '處理設施可以令浪費完全沒有影響'], answer: 0, explanation: '源頭減少及後續妥善處理可以一起降低浪費和影響。' },
    { question: '評估一種污染處理方案時，除了處理效果還要看甚麼？', options: ['只看設備外觀', '假設所有副產物都無害', '使用的能源、物料及可能產生的副產物'], answer: 2, explanation: '處理本身亦可能消耗資源或產生其他影響，需要綜合比較。' }
  ],
  sources: [
    { title: '美國環保局：清潔水法歷史', url: 'https://www.epa.gov/laws-regulations/history-clean-water-act', accessed: '2026-12-03' },
    { title: '香港水務署：海水沖廁的發展', url: 'https://www.wsd.gov.hk/en/water-matters/harvesting-water/07/', accessed: '2026-12-03' },
    { title: '美國環保局：污染預防里程碑', url: 'https://www.epa.gov/p2/pollution-prevention-list-milestones', accessed: '2026-12-03' },
    { title: '香港環保署：O·PARK1', url: 'https://www.epd.gov.hk/epd/english/environmentinhk/waste/manage_facility/opark1.html', accessed: '2026-12-03' }
  ]
};

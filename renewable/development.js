window.INDUSTRY_DEVELOPMENT = {
  id: 'renewable', name: '可再生能源',
  milestones: [
    { period: '1890年前後', title: '風力發電早期用途', description: '北美風車用於抽水，也開始為家庭及商業場所提供電力。', source: 0 },
    { period: '1941', title: '較大型風力機併網', description: '美國佛蒙特州一座兆瓦級風力機曾向當地電網供電數月，顯示大型風電的可能性及工程挑戰。', source: 0 },
    { period: '1954', title: '矽光伏電池', description: '較實用的矽光伏電池問世，讓太陽能轉電逐漸發展成另一類發電方式。', source: 1 },
    { period: '2018', title: '香港推動分布式能源', description: '香港上網電價安排開始實施，合資格的太陽能或風能系統可按相關要求申請。', source: 2 }
  ],
  ecosystem: { description: '可再生能源包括風、陽光、水和地熱等來源，並非一條單一生產線。項目可透過售電、安裝工程、設備及運維服務取得收入，商業模式視合約及政策。', participants: [
    { name: '資源與場址研究團隊', role: '評估風、日照、水文或地熱條件及社區和生態因素。' },
    { name: '設備製造商', role: '提供風機、光伏組件、電力電子或水力設備。' },
    { name: '發電項目開發商', role: '安排資金、選址、建造、營運及售電合約。' },
    { name: '電網與儲能營運者', role: '協調輸配電和供需，按需要使用儲能或其他資源。' }
  ] },
  geography: { global: '各地因自然資源、土地、水資源及電網條件不同，採用的再生能源組合各異〔來源 1〕〔來源 4〕。水力和風力較早已有利用，太陽光伏其後發展〔來源 2〕。', hongkong: '香港機電工程署說明，上網電價涉及合資格的太陽能及風能系統〔來源 3〕。香港場地及建築環境不同，規劃要考慮安全和接駁，不能直接照搬大型電站方案。' },
  challenges: [
    { title: '供電與需求的時間差', description: '部分電源受天氣影響，電網須保持供需平衡；不同技術、儲能和需求管理可按情況配合。' },
    { title: '場址與環境', description: '水力、風電及太陽能項目各有土地、景觀、生態及社區考量；不能只比較發電量。' }
  ],
  scenarios: [
    { title: '規劃季節變化的供電', choiceA: '比較多種電源和需求管理', impactA: '多種資源可以互補，但需要更多規劃、投資和協調。', choiceB: '只依賴一種受天氣影響的電源', impactB: '設計可能較簡單，但不利天氣時供電安排更具挑戰。' },
    { title: '考慮興建風力設施', choiceA: '先評估風況、生態及社區', impactA: '前期時間及費用增加，但可較早辨認場址衝突。', choiceB: '只以設備價格挑選地點', impactB: '比較較快，但可能忽略風況及對生態、居民的影響。' }
  ],
  careers: [
    { role: '可再生能源工程師', subjects: '物理、數學、電機或機械工程', skills: '設備分析、電力安全、系統設計', pathway: '先學電力和工程基礎，透過相關課程及項目經驗認識不同能源系統。' },
    { role: '環境評估人員', subjects: '地理、環境科學、生物', skills: '現場觀察、資料分析、溝通', pathway: '可從環境或地理課程開始，再按職位所需累積評估經驗。' },
    { role: '電力系統分析員', subjects: '數學、電機工程、資訊科技', skills: '數據分析、模型、跨團隊溝通', pathway: '可練習閱讀供需曲線，再學習電網運作和相關計算工具。' }
  ],
  quiz: [
    { question: '兩個地區日照、風況和水資源不同，規劃發電組合時應怎樣做？', options: ['直接複製另一地而不調查', '比較當地資源、環境與電網條件', '只比較設備顏色'], answer: 1, explanation: '各地資源與限制不同，須按實際條件比較方案。' },
    { question: '風電場某日因風速不足而發電較少，可能需要甚麼配合？', options: ['電網其他電源、儲能或需求管理', '假設用電也一定同時下降', '把所有風機立即拆除'], answer: 0, explanation: '供需需要平衡；其他資源、儲能及用電管理可依系統條件配合。' },
    { question: '討論水力設施時，為何要看生態影響？', options: ['水力在所有地點都沒有影響', '有生態評估就不需考慮供電', '水流和棲息地可能受影響，須與供電效益一併評估'], answer: 2, explanation: '水力項目可能改變水流或棲息地，需比較不同影響。' }
  ],
  sources: [
    { title: '美國能源部：風能歷史', url: 'https://www.energy.gov/cmei/systems/history-us-wind-energy-0', accessed: '2026-12-03' },
    { title: '美國能源部：太陽能研究背景', url: 'https://www.energy.gov/sites/prod/files/BasicResearchNeedsforSolarEnergyUtulization.pdf', accessed: '2026-12-03' },
    { title: '香港機電工程署：上網電價', url: 'https://re.emsd.gov.hk/tc_chi/fit/int/fit_int.html', accessed: '2026-12-03' },
    { title: '美國能源部：水力發電歷史', url: 'https://www.energy.gov/cmei/water/history-hydropower', accessed: '2026-12-03' }
  ]
};

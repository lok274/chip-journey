window.INDUSTRY_DEVELOPMENT = {
  id: 'agriculture-food', name: '農業與食品',
  milestones: [
    { period: '1866', title: '遺傳研究', description: '孟德爾研究豌豆性狀，為理解遺傳及之後的育種工作提供基礎。', source: 0 },
    { period: '1922', title: '商業化雜交粟米', description: '美國出現商業生產與銷售的雜交粟米，顯示育種研究與農業生產的聯繫。', source: 0 },
    { period: '1960年代', title: '高產作物與農業投入', description: '部分地區引入高產作物品種，並配合灌溉、肥料等投入提高產量；收益及環境影響因地而異。', source: 1 },
    { period: '1994', title: '香港信譽農場計劃', description: '香港漁護署推行自願信譽農場計劃，提供技術建議並監察參與農場的農藥使用。', source: 2 },
    { period: '2006', title: '香港食物安全中心成立', description: '香港食物安全中心成立，加強食品安全風險評估、監察及溝通工作。', source: 3 }
  ],
  ecosystem: { description: '食品從農場到餐桌涉及投入、生產、加工、運輸、零售與安全檢測。農戶可出售農產品，加工商售賣食品，物流與檢測機構可提供服務；成本、損耗和價格影響各環節收入。', participants: [
    { name: '種子、設備及投入供應商', role: '提供種苗、設備、肥料及相關技術服務。' },
    { name: '農戶與生產者', role: '管理土壤、水、作物和收成，按需要處理蟲害。' },
    { name: '加工、冷鏈與零售', role: '加工包裝、儲存運送及把食品送到消費者。' },
    { name: '檢測及食物安全機構', role: '抽樣檢測、建立和執行適用的安全措施。' }
  ] },
  geography: { global: '不同地區的氣候、水、土地與市場條件各異。1960 年代部分地區以高產品種配合灌溉和肥料提高生產，但資源消耗與環境影響亦須評估〔來源 2〕。', hongkong: '香港漁護署自 1994 年推行自願信譽農場計劃，提供建議並監察參與農場的農藥使用〔來源 3〕；食物安全中心於 2006 年成立〔來源 4〕。本地生產與跨地供應都需要食品安全管理。' },
  challenges: [
    { title: '產量、環境及成本', description: '提高產量可能需要更多水或其他投入；應按當地條件比較成本、土地及環境影響。' },
    { title: '食品安全及供應', description: '運輸、儲存和處理不當可能增加食物風險及損耗；不同產品需要合適溫度與衛生管理。' }
  ],
  scenarios: [
    { title: '農戶考慮引入灌溉設備', choiceA: '先評估作物、水源、成本和維護', impactA: '需要前期評估，但有助選擇適合農場的系統。', choiceB: '只看設備廣告便決定', impactB: '決定較快，但設備未必適合水源或作物。' },
    { title: '餐廳安排易腐食品運輸', choiceA: '按食品需要安排溫度和時間管理', impactA: '需要設備及紀錄成本，但有助降低儲運風險。', choiceB: '只按最便宜的運費決定', impactB: '表面運費可能較低，但忽略儲存條件可能造成損耗或安全風險。' }
  ],
  careers: [
    { role: '農業技術人員', subjects: '生物、地理、農業科學', skills: '作物觀察、水土管理、紀錄', pathway: '可從植物及土壤基礎開始，透過相關課程或農場實習累積經驗。' },
    { role: '食品科學及安全人員', subjects: '生物、化學、食品科學', skills: '衛生管理、檢測、分析資料', pathway: '可學習食品科學及實驗室基礎，再按工作需要接受食品安全訓練。' },
    { role: '冷鏈及供應鏈人員', subjects: '數學、商業、物流、資訊', skills: '流程規劃、溫度紀錄、溝通', pathway: '可認識物流及食品保存要求，透過課程或實際工作建立經驗。' }
  ],
  quiz: [
    { question: '農戶想提高作物產量，選擇新方法前應考慮甚麼？', options: ['只看宣傳照片', '水源、投入成本、作物及環境條件', '假設所有農場都有相同資源'], answer: 1, explanation: '不同農場的水、土地和成本各異，方法需按條件評估。' },
    { question: '為何易腐食品運輸要按產品要求控制時間與溫度？', options: ['有助降低變壞及食品安全風險', '因低價運輸一定能保持品質', '因所有食品都不受儲存條件影響'], answer: 0, explanation: '適當儲運有助維持品質及降低部分風險，具體要求依產品而異。' },
    { question: '高產作物品種曾在部分地區提高生產，為何仍須考慮水及肥料？', options: ['所有方法都完全不需資源', '只需要考慮產量而不看成本', '生產效果和環境影響也受投入及當地條件影響'], answer: 2, explanation: '產量只是比較的一部分，投入、成本及環境影響也很重要。' }
  ],
  sources: [
    { title: '美國 FDA：農業育種與基因技術歷史', url: 'https://www.fda.gov/food/agricultural-biotechnology/science-and-history-gmos-and-other-food-modification-processes', accessed: '2026-12-03' },
    { title: '聯合國糧農組織：農業演變及綠色革命', url: 'https://www.fao.org/4/AC621E/ac621e05.htm', accessed: '2026-12-03' },
    { title: '香港漁護署：信譽農場計劃', url: 'https://www.afcd.gov.hk/english/agriculture/agr_accfarm/agr_accfarm_intro/files/AFS_leaflet_Eng.pdf', accessed: '2026-12-03' },
    { title: '香港食物安全中心：中心成立', url: 'https://www.cfs.gov.hk/english/multimedia/multimedia_pub/multimedia_pub_fse_200602.html', accessed: '2026-12-03' }
  ]
};

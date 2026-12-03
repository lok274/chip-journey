window.INDUSTRY_DEVELOPMENT = {
  id: 'solar', name: '太陽能光伏',
  milestones: [
    { period: '1839', title: '發現光伏效應', description: '貝克勒爾觀察到光照可產生電的效應，為光伏研究提供起點；距離實用電池仍有很長時間。', source: 0 },
    { period: '1954', title: '矽光伏電池', description: '貝爾實驗室研究人員製作較實用的矽太陽能電池，讓光轉電逐漸走向產品。', source: 0 },
    { period: '1958', title: '太空應用', description: '美國先鋒一號衛星使用光伏電池供電，太空用途成為早期市場。', source: 4 },
    { period: '1973', title: '尋找地面用途', description: '石油供應危機促使部分地區增加太陽能研發，尋找更多地面發電用途。', source: 0 },
    { period: '2018', title: '香港分布式發電', description: '中電供電範圍內成功申請的用戶可自 2018 年 10 月起收取上網電價；合資格系統須符合相關技術及安全要求。', source: 2 }
  ],
  ecosystem: { description: '光伏產業包括材料、組件、電力設備、安裝及維護。企業可透過出售設備、工程或維修服務取得收入；項目收益視乎地點、成本和合約。', participants: [
    { name: '材料及電池製造商', role: '處理矽等材料並製造光伏電池。' },
    { name: '組件與設備供應商', role: '封裝電池成組件，並提供逆變器和支架。' },
    { name: '系統設計與安裝公司', role: '按屋頂、用電和安全要求設計、安裝及測試系統。' },
    { name: '業主、電力公司及維修團隊', role: '業主支付系統費用，電力公司按適用安排處理併網，維修團隊檢查表現。' }
  ] },
  geography: { global: '全球應用包括住宅屋頂、商業樓宇及大型電站；早期衛星需求先支持技術發展，地面應用其後擴大〔來源 1〕〔來源 2〕。不同地區日照、電價和政策不同，不能直接套用另一地的收益。', hongkong: '香港機電工程署介紹，合資格的光伏及風能系統可申請上網電價，涉及屋頂條件、供電公司要求和安全檢查〔來源 3〕。是否接納及收益須按當時條款及個別情況確認。' },
  challenges: [
    { title: '日照與發電不固定', description: '夜間不發電，陰影、天氣及設備條件也影響輸出；系統要配合用電、電網或按需要設置儲能。' },
    { title: '全生命週期成本', description: '除組件售價外，還要考慮屋頂安全、安裝、維修、逆變器更換及退役處理。' }
  ],
  scenarios: [
    { title: '學校屋頂有遮擋', choiceA: '先量度遮擋與屋頂承重', impactA: '多花時間評估，較容易及早發現發電或安全問題。', choiceB: '只按屋頂面積訂購組件', impactB: '規劃較快，但可能忽略日照、安全及電網接駁限制。' },
    { title: '晚間用電量較高', choiceA: '先了解電網安排並考慮儲能', impactA: '可評估夜間需求，但電池增加成本及維護責任。', choiceB: '只使用日間光伏發電', impactB: '系統較簡單，但夜間仍需其他電力來源。' }
  ],
  careers: [
    { role: '光伏系統工程師', subjects: '物理、數學、電機或機械工程', skills: '讀圖、電力安全、現場分析', pathway: '可先學電學基礎，再修讀相關工程課程並參與合規項目；要求依職務而異。' },
    { role: '材料研發人員', subjects: '化學、物理、材料科學', skills: '實驗設計、材料分析、記錄結果', pathway: '可由科學課程開始，透過實驗及進一步研究訓練累積經驗。' },
    { role: '能源數據分析員', subjects: '數學、資訊及能源管理', skills: '資料整理、圖表、統計與溝通', pathway: '可練習分析發電及用電數據，再按職位需要進修分析與能源知識。' }
  ],
  quiz: [
    { question: '學校想評估屋頂光伏系統，哪項資料最有幫助？', options: ['日照、遮擋、屋頂安全和用電情況', '只看太陽能板的顏色', '只看學校名稱'], answer: 0, explanation: '發電和安全受到日照、遮擋及屋頂條件影響；用電需求也影響方案選擇。' },
    { question: '上網電價條件可能變動，選方案前應怎樣做？', options: ['假設任何裝置都自動獲批', '核對當時供電公司條款和安全要求', '只參考其他國家的補貼'], answer: 1, explanation: '申請資格、技術條件及收益都需要按當時安排核實。' },
    { question: '商店夜間仍須用電，為何不能只看白天光伏輸出？', options: ['光伏一定在夜間較強', '所有系統都有免費電池', '日照有時間變化，可能需要電網或儲能'], answer: 2, explanation: '光伏輸出隨日照改變；夜間需其他電力來源或合適儲能安排。' }
  ],
  sources: [
    { title: '美國能源部：太陽能研究歷史與背景', url: 'https://www.energy.gov/sites/prod/files/BasicResearchNeedsforSolarEnergyUtulization.pdf', accessed: '2026-12-03' },
    { title: '美國能源部：光伏技術發展背景', url: 'https://www1.eere.energy.gov/analysis/pdfs/solar_rd_linkages_report7.18.11.pdf', accessed: '2026-12-03' },
    { title: '香港機電工程署：上網電價簡介', url: 'https://re.emsd.gov.hk/tc_chi/fit/int/fit_int.html', accessed: '2026-12-03' },
    { title: '美國能源部：光伏系統設計基礎', url: 'https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics', accessed: '2026-12-03' },
    { title: '美國 NASA：先鋒一號衛星', url: 'https://www.nasa.gov/image-article/vanguard-satellite-1958/', accessed: '2026-12-03' }
  ]
};

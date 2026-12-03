window.INDUSTRY_DEVELOPMENT = {
  id: 'biopharma', name: '生物製藥',
  milestones: [
    { period: '1978', title: '重組人胰島素研究', description: '研究人員利用重組 DNA 技術，讓細菌協助製造人胰島素，為後續產品奠基。', source: 0 },
    { period: '1982', title: '美國批准重組胰島素', description: '美國食品及藥物管理局批准 Humulin，成為以重組 DNA 技術製造的早期藥物產品。', source: 0 },
    { period: '1990', title: '人類基因組計劃啟動', description: '國際合作研究人類 DNA 序列，為日後研究生物機制提供資料；有資料不等於已有治療方法。', source: 1 },
    { period: '2003', title: '基因組計劃完成主要目標', description: '人類基因組計劃宣布完成主要目標，提供研究基礎；當時的參考序列仍有缺口。', source: 1 }
  ],
  ecosystem: { description: '生物藥物可能來自細胞或其他生物系統。從研究到病人使用需要多年合作；企業可能透過授權技術、銷售獲批產品或提供研發、製造服務取得收入，但研發也可能失敗。', participants: [
    { name: '大學及研發公司', role: '研究疾病、尋找候選產品及開展臨床前工作。' },
    { name: '臨床研究團隊及參與者', role: '在倫理與監管要求下評估研究問題和收集證據。' },
    { name: '生產與品質團隊', role: '培養、純化、檢查產品及記錄製程。' },
    { name: '監管機構、醫護及供應團隊', role: '按各地制度審評、使用、配送及監察產品。' }
  ] },
  geography: { global: '全球生物製藥涉及研究、臨床試驗和跨地生產；1982 年美國批准的重組人胰島素是其中一個重要例子〔來源 1〕。不同國家的審批與支付安排不一定相同。', hongkong: '香港 Health@InnoHK 展示多項健康相關研究範疇，包括感染、腫瘤與分子診斷〔來源 3〕。本地研究可與醫院及國際伙伴合作，但研究成果仍需經適用評估，不能視作已獲批藥物。' },
  challenges: [
    { title: '證據與研發風險', description: '候選藥物可能因安全、效果或其他原因停止研究；臨床試驗須保障參與者並符合倫理要求。' },
    { title: '製造與可及性', description: '生物產品製造及品質檢查複雜；成本、儲存、供應及各地支付安排都會影響患者取得治療。' }
  ],
  scenarios: [
    { title: '候選產品初步實驗有希望', choiceA: '繼續按要求進行分階段研究', impactA: '需要較多時間及資源，但可逐步收集安全和效果證據。', choiceB: '假設已有充分證據並直接供所有人使用', impactB: '忽略不確定性及必要的倫理和監管程序，可能危及患者。' },
    { title: '研究團隊考慮共享基因資料', choiceA: '在同意及私隱保障下使用資料', impactA: '安排較複雜，但有助保障參與者及支持合適研究。', choiceB: '不設保障而公開個人資料', impactB: '可能侵犯私隱並削弱公眾信任。' }
  ],
  careers: [
    { role: '生物藥物研究員', subjects: '生物、化學、生命科學', skills: '實驗設計、數據判讀、研究紀錄', pathway: '可從生物及化學基礎開始，按研究職位需要修讀相關課程和研究訓練。' },
    { role: '臨床研究協調員', subjects: '生物、健康科學、統計', skills: '溝通、倫理意識、記錄與協調', pathway: '可認識臨床研究及倫理，再按職位要求修讀健康或研究相關課程。' },
    { role: '品質保證人員', subjects: '化學、生物、生產與品質管理', skills: '文件管理、仔細檢查、問題分析', pathway: '可學習品質系統及生產流程；具體資格由僱主及適用規定決定。' }
  ],
  quiz: [
    { question: '一個候選藥物在細胞實驗有希望，能否直接斷定對所有患者有效？', options: ['可以，細胞結果等同完整臨床證據', '不能，仍需適當研究安全性及效果', '只需比較包裝設計'], answer: 1, explanation: '實驗室結果是研究起點，不等於已證實在人身上安全有效。' },
    { question: '基因組資料可以怎樣幫助研究？', options: ['協助研究疾病機制，但不保證已有治療', '自動證明所有研究藥物可上市', '完全取代倫理審查'], answer: 0, explanation: '基因組資訊可支持研究，但仍要收集其他證據及保障參與者。' },
    { question: '某產品需要冷藏，供應團隊應留意甚麼？', options: ['只看外盒顏色', '儲存條件與產品品質無關', '依產品要求管理儲存和運送條件'], answer: 2, explanation: '產品的適用儲存及運送要求有助維持品質。' }
  ],
  sources: [
    { title: '美國 FDA：胰島素百年歷史', url: 'https://www.fda.gov/about-fda/fda-history-exhibits/100-years-insulin', accessed: '2026-12-03' },
    { title: '美國國家人類基因組研究所：基因組計劃時間軸', url: 'https://www.genome.gov/human-genome-project/timeline', accessed: '2026-12-03' },
    { title: '香港創新科技署：Health@InnoHK', url: 'https://www.innohk.gov.hk/en/r-d-centres/health-innohk/', accessed: '2026-12-03' },
    { title: '美國 FDA：生物製品的科學及規管', url: 'https://www.fda.gov/about-fda/histories-product-regulation/science-and-regulation-biological-products', accessed: '2026-12-03' }
  ]
};

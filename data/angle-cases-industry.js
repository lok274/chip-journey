(() => {
  const caseOf = (title, date, description, sourceTitle, sourceUrl) => ({title, date, description, sourceTitle, sourceUrl});
  const detail = (explanation, caseStudy, lesson) => ({explanation, caseStudy: {...caseStudy, lesson}});
  const fit = caseOf('香港上網電價計劃', '2019-10-23', '香港政府當時表示，中電及港燈的上網電價計劃分別於 2018 年 10 月及 2019 年 1 月實施，讓合資格的可再生能源系統申請。', '香港政府：可再生能源立法會答覆', 'https://www.info.gov.hk/gia/general/201910/23/P2019102300390p.htm');
  const fitGrid = caseOf('香港上網申請與電網容量', '2019-10-23', '截至 2019 年 9 月，中電超過 5,200 宗申請中，約 400 宗獲批容量低於申請容量；政府指出部分地點電網容量需顧及安全及可靠性。', '香港政府：上網電價申請及電網容量', 'https://www.info.gov.hk/gia/general/201910/23/P2019102300390p.htm');
  const wind = caseOf('佛蒙特州大型風力機併網', '1941', '美國能源資訊署記錄，1941 年佛蒙特州 Grandpa’s Knob 的 Smith-Putnam 風力機曾為當地社區供電數月。', '美國能源資訊署：風力發展時間軸', 'https://www.eia.gov/kids/history-of-energy/timelines/wind.php');
  const windfarm = caseOf('加州風場的野生動物關注', '1990', '美國國家再生能源實驗室指出，1980 年代末至 1990 年代初，加州 Altamont 風能區開始出現對風機影響野生動物的關注。', '美國國家再生能源實驗室：風能的歷史挑戰', 'https://www.nrel.gov/docs/fy14osti/62492.pdf');
  const winter = caseOf('美國 2021 年寒潮與電力供應', '2021', '美國能源部記錄，2021 年 2 月的極寒增加中部地區用電需求，並影響天然氣與風電等發電設施，德州及附近地區出現停電。', '美國能源部：2021 年極端天氣事件', 'https://www.energy.gov/ceser/february-2021-extreme-weather-incident');
  const opark = caseOf('香港 O·PARK1 處理分類廚餘', '2018', '香港環保署指出 O·PARK1 於 2018 年 7 月全面運作，接收源頭分類廚餘，設計能力為每日 200 噸；設計能力不是每天實際處理量。', '香港環保署：O·PARK1', 'https://www.epd.gov.hk/epd/english/environmentinhk/waste/manage_facility/opark1.html');
  const oprocess = caseOf('O·PARK1 廚餘轉化能源', '2018', 'O·PARK1 介紹其以厭氧消化處理廚餘，將沼氣用來發電，處理後的殘餘物可製成堆肥；具體產量受實際運作影響。', 'O·PARK1：處理流程', 'https://www.opark.gov.hk/en/process.php');
  const ocost = caseOf('O·PARK1 每噸處理成本', '2023', '香港政府在 2023–24 年開支預算答覆表示，O·PARK1 於 2022 年營運成本約 7,400 萬港元，每噸處理成本約 1,620 港元；這是該年的資料。', '香港環境及生態局：2023–24 年開支預算答覆', 'https://www.eeb.gov.hk/sites/default/files/en/node5944/EEB_E-1-e2.pdf');
  const waterlaw = caseOf('美國清潔水法修訂', '1972', '美國環保局記錄，1972 年聯邦水污染法修訂建立污染物排放管制架構，並授權設定工業污水標準；此為美國歷史例子。', '美國環保局：清潔水法歷史', 'https://www.epa.gov/laws-regulations/history-clean-water-act');
  const corn = caseOf('商業化雜交粟米', '1922', '美國食品及藥物管理局的農業技術時間軸記錄，1922 年已有商業生產和銷售的雜交粟米。雜交育種不能與所有基因工程技術混為一談。', '美國 FDA：農業改良歷史', 'https://www.fda.gov/food/agricultural-biotechnology/science-and-history-gmos-and-other-food-modification-processes');
  const farm = caseOf('香港信譽農場計劃', '1994', '香港政府 2026 年答覆指出，漁護署與蔬菜統營處於 1994 年推出自願信譽農場計劃，鼓勵良好耕作及安全使用農藥。', '香港政府：本地農業發展答覆', 'https://www.info.gov.hk/gia/general/202601/28/P2026012800312.htm');
  const tomato = caseOf('美國轉基因番茄上市', '1994', '美國 FDA 時間軸記錄，首種基因工程製成的轉基因番茄經相關評估後於 1994 年在美國銷售；此案例只涉及當時的產品與制度。', '美國 FDA：農業改良歷史', 'https://www.fda.gov/food/agricultural-biotechnology/science-and-history-gmos-and-other-food-modification-processes');
  const evhk = caseOf('香港電動商用車面對的限制', '2026-10-28', '香港政府指出，當時部分商用電動車有購車成本較高、續航與載重限制及充電時間較長等問題，未達大規模應用階段。', '香港政府：充電設施及商用車答覆', 'https://www.info.gov.hk/gia/general/202610/28/P2026102800314p.htm');
  const evpilot = caseOf('香港電動公共小巴試驗資助', '2024-05-22', '香港政府在 2024 年答覆指，成功申請的營辦商可獲試驗計劃資助每輛電動公共小巴車價的 80%；這是當時計劃條款，不代表現行規定。', '香港政府：引入電動公共交通答覆', 'https://www.info.gov.hk/gia/general/202405/22/P2024052200227.htm');
  const battery = caseOf('鋰離子電池商品化', '1991', '美國能源部介紹，鋰離子電池於 1991 年商品化，隨後應用於不同電子產品和車輛；單一電池技術仍要配合車輛及充電系統。', '美國能源部：鋰離子電池發展', 'https://www.energy.gov/science/articles/charging-development-lithium-ion-batteries');
  const evlife = caseOf('美國能源部車輛生命週期示例', '2024', '美國能源部 2024 年介紹利用 GREET 模型比較代表性電動與汽油 SUV，計入車輛、電池、能源生產和退役；結果取決於模型假設。', '美國能源部：GREET 2023 年度更新', 'https://www.energy.gov/sites/default/files/2024-07/eere-greet-fact-sheet_july-2024.pdf');
  const hospitalBuilding = caseOf('聖克拉拉行為健康大樓落成', '2026-11-12', 'Arup 宣布參與設計的美國聖克拉拉醫療中心行為健康大樓落成，項目有 77 張病床；團隊提供結構、機電及照明工程服務。', 'Arup：聖克拉拉醫療中心大樓', 'https://www.arup.com/en-us/news/new-behavioral-health-pavilion-at-santa-clara-valley-medical-center-opens/');
  const inspection = caseOf('香港強制驗樓計劃', '2012-06-30', '香港政府記錄強制驗樓計劃於 2012 年全面實施；受法定通知的相關樓宇業主須安排指定檢查及必要修葺，適用範圍有例外。', '香港政府：強制驗樓計劃答覆', 'https://www.info.gov.hk/gia/general/201503/18/P201503180333.htm');
  const inspections = caseOf('香港已完成驗樓通知的維修需要', '2015-03-18', '香港政府表示，截至 2014 年底已完成檢查的 2,997 份法定通知中，有 1,526 份檢查後發現需要指定修葺；數字按通知計，不等於樓宇數目。', '香港政府：強制驗樓計劃答覆', 'https://www.info.gov.hk/gia/general/201503/18/P201503180333.htm');
  const fedex = caseOf('廣州白雲國際貨站啟用', '2026-11-16', 'FedEx 宣布廣州白雲國際貨站啟用，設施整合倉儲、分揀和海關監管；公司介紹其服務跨境貨運及電商等供應鏈。', 'FedEx：廣州國際貨站公告', 'https://newsroom.fedex.com/newsroom/asia-english/fedex-launches-guangzhou-baiyun-airport-international-cargo-terminal-4-to-accelerate-gba-trade-and-global-connectivity');
  const fedexCapacity = caseOf('廣州貨站分揀設計能力', '2026-11-16', 'FedEx 在啟用公告稱該貨站智能分揀系統最高處理能力為每小時 28,000 件；這是公司公布的峰值能力，不代表每小時實際處理量。', 'FedEx：廣州國際貨站公告', 'https://newsroom.fedex.com/newsroom/asia-english/fedex-launches-guangzhou-baiyun-airport-international-cargo-terminal-4-to-accelerate-gba-trade-and-global-connectivity');
  const logisticsPlan = caseOf('香港現代物流發展行動綱領', '2023-10-31', '香港政府公布行動綱領，提出物流智慧化、綠色及國際化等方向；公布計劃不等於每項措施已完成。', '香港政府：現代物流發展行動綱領', 'https://www.info.gov.hk/gia/general/202310/31/P2023103100299.htm');
  const suez = caseOf('長賜輪阻塞蘇伊士運河', '2021', 'NASA 衞星資料記錄，長賜輪於 2021 年 3 月擱淺阻塞運河，3 月 29 日脫困後仍有船舶排隊等待通過。', 'NASA：蘇伊士運河船舶阻塞', 'https://www.jpl.nasa.gov/images/pia24553-suez-canal-crisis/');
  const insulin = caseOf('重組人胰島素 Humulin 獲美國批准', '1982-10-28', '美國 FDA 記錄，Genentech 與 City of Hope 研究以重組 DNA 製造人胰島素，Eli Lilly 參與商業生產；FDA 於 1982 年批准 Humulin。', '美國 FDA：胰島素百年歷史', 'https://www.fda.gov/about-fda/fda-history-exhibits/100-years-insulin');
  const semglee = caseOf('美國批准可互換胰島素生物相似藥', '2021-07-29', '美國 FDA 於 2021 年批准首款可互換的胰島素生物相似藥 Semglee，其參考產品為 Lantus；適用範圍以美國批准文件為準。', '美國 FDA：胰島素百年歷史', 'https://www.fda.gov/about-fda/fda-history-exhibits/100-years-insulin');
  const trial = caseOf('Regeneron 公布第二期研究', '2026-11-12', 'Regeneron 公布 baloncibart 對姿勢性心動過速症候群的第二期研究結果，並計劃下一階段研究；這是候選藥物，並非已獲批准上市。', 'Regeneron：第二期臨床試驗公告', 'https://newsroom.regeneron.com/news-releases/news-release-details/pots-phase-2-trial-shows-baloncibart-first-class-npr1-blocking');
  const rAndD = caseOf('Regeneron 季度研發投入', '2026-10-30', 'Regeneron 公布 2026 年第三季度按美國一般公認會計原則（GAAP）計算的研發開支為 17.95 億美元，2025 年同期為 14.75 億美元；這是整間公司的單季開支，不是單一藥物成本。', 'Regeneron：2026 年第三季業績公告', 'https://investor.regeneron.com/news-releases/news-release-details/regeneron-reports-third-quarter-2026-financial-and-operating');
  const devicehk = caseOf('香港醫療器械行政管理制度第一階段', '2004-11-26', '香港衛生署記錄，醫療器械行政管理制度第一階段於 2004 年 11 月 26 日推出，接受第四級器械表列申請；現行安排須另查。', '香港衛生署：2004 年醫療器械制度', 'https://www.mdd.gov.hk/en/whats-new/mdacs-activities/index-id-157.html');
  const recall = caseOf('Philips 呼吸設備召回通知', '2021-06-14', 'Philips 因部分睡眠及呼吸設備的消音泡棉可能造成健康風險，在 2021 年發布召回通知；美國 FDA 轉載公司公告。', '美國 FDA：Philips 設備召回公告', 'https://www.fda.gov/safety/recalls-market-withdrawals-safety-alerts/philips-issues-recall-notification-mitigate-potential-health-risks-related-sound-abatement-foam');
  const hypervue = caseOf('Philips 在美國推出整合影像系統', '2026-11-02', 'Philips 宣布 HyperVue 整合系統在美國商業推出，將冠狀動脈影像及生理評估工具整合於單一房間配置；適用範圍以當地資料為準。', 'Philips：HyperVue 美國推出公告', 'https://www.usa.philips.com/a-w/about/news/archive/standard/news/press/2026/philips-launches-hypervue-integrated-system-in-the-u-s-bringing-advanced-coronary-imaging-and-physiology-into-the-cathlab.html');
  const egypt = caseOf('埃及推出教師 AI 能力框架', '2026-06-03', '聯合國教科文組織與埃及教育及技術教育部於 2026 年 6 月推出教師人工智能能力框架；後續培訓屬計劃，框架推出不表示所有教師已完成培訓。', 'UNESCO：埃及教師 AI 能力框架', 'https://www.unesco.org/en/articles/national-artificial-intelligence-competency-framework-teachers-launched-egypt?hub=378');
  const hkedu = caseOf('香港十二年免費教育', '2008', '香港教育局資料指出，公營學校的免費教育在 2008/09 學年延伸至高中，涵蓋十二年；不同課程的資助條件仍有差別。', '香港教育局：學位安排支援服務', 'https://www.edb.gov.hk/tc/student-parents/placement-assistance/about-placement-assistance/index.html');
  const educost = caseOf('香港大學教學支出例子', '2023-12-06', '香港政府以 2021/22 學年為例，指出受資助本科生每人的平均教學支出約為 15.4 萬港元；這是教學支出而非每生全部成本。', '香港政府：受資助本科課程答覆', 'https://www.info.gov.hk/gia/general/202312/06/P2023120600243.htm');
  const ehr = caseOf('香港電子健康紀錄互通系統', '2016-03-07', '香港政府於 2016 年 3 月 7 日啟動電子健康紀錄互通系統，讓參與的公私營醫護機構在病人同意下共享紀錄；市民自 3 月 13 日起可登記。', '香港政府：電子健康紀錄互通系統啟動', 'https://www.info.gov.hk/gia/general/201603/07/P201603070639.htm');
  const ehrUsers = caseOf('香港醫健通登記人數', '2024-06-26', '香港政府在 2024 年 6 月答覆表示，截至同年 5 月底約有 600 萬名個人登記使用醫健通；登記人數不等於每人都頻繁使用或所有紀錄已齊備。', '香港政府：電子健康紀錄互通系統答覆', 'https://www.info.gov.hk/gia/general/202406/26/P2024062600507.htm');
  const maintenance = caseOf('香港應急醫院設施改善', '2026-10-15', '香港醫管局宣布中央援建應急醫院由 2026 年 10 月 20 日起暫停服務進行設施改善，當時預計 2027 年首季完成；預期不等於已完成。', '香港醫管局：應急醫院改善工程', 'https://www.ha.org.hk/HAConnect/en/WhatIsNew/Details/1738?fontsize=medium');
  const drought = caseOf('美國中西部乾旱與粟米收成', '2012', '美國農業部於 2013 年報告，2012 年中西部乾旱影響作物，當年美國粟米產量比 2011 年少 13%。', '美國農業部：2012 年作物產量', 'https://www.nass.usda.gov/Newsroom/archive/2013/01_11_2013.php');
  const flood = caseOf('巴基斯坦洪水影響醫療服務', '2022', '世界衛生組織指出，2022 年巴基斯坦洪水損壞醫療設施並妨礙服務，當地與國際機構提供緊急支援。', '世界衛生組織：2022 年巴基斯坦洪水應對', 'https://www.who.int/emergencies/funding/health-emergency-appeals/2022/impact-in-2022/pakistan');
  window.IndustryAngleDetails = Object.assign(window.IndustryAngleDetails || {}, {
    renewable: {
      market: detail('電力需要在用電時段供應，但太陽能和風能的輸出會隨天氣變動。投資者除了看每年能發多少電，還要看用電者何時需要電力以及如何接駁。', fit, '上網電價讓部分小型發電者有一個售電安排；是否值得安裝仍要看場址及當時條款。'),
      competition: detail('兩個發電方案不一定提供同一時段的電力。比較風電與太陽能時，應把本地風速、日照、土地、接駁及備援一起計算。', wind, '大型風機可向電網供電，但這個歷史項目不能證明所有地點的風電都合適。'),
      technology: detail('發電設備之外，逆變器、電網和儲能系統也會影響能否使用電力。儲能可以轉移部分用電時間，但可儲存的電量及轉換損耗都有上限。', wind, '把風機接上電網涉及設備和系統的配合，不能只比較風機本身的功率。'),
      policy: detail('上網安排把系統擁有者、電力公司和電網連接起來。資格、收費及安全要求會改變，申請前應核實所在地當時的規定。', fit, '中電與港燈的計劃起始時間不同；歷史條款不應當作今日保證。'),
      risk: detail('天氣變化令實際輸出難以完全按需求安排；網絡容量也可能限制可接駁規模。增加儲能、靈活用電或其他電源都有成本。', winter, '寒潮同時影響天然氣和風電設施，顯示不能只假設一種電源會受極端天氣影響。'),
      impact: detail('風電與光伏運行時不需燃燒煤氣或煤，但製造、安裝、土地使用和退役仍有影響。比較時要看整個生命週期及所在地環境。', windfarm, '加州風場的經驗提醒人們留意風機可能影響野生動物；評估發電方案不能只看容量。'),
      metrics: detail('每度電成本通常把建設、維護等支出與預計發電量聯繫起來。估計值依賴設備壽命及實際輸出，且未必包含接駁或備援費用。', fitGrid, '批出容量是系統規模，不是實際售電收入；要算回報還需發電量、費用及適用電價。')
    },
    environment: {
      market: detail('環境服務的需求來自需要處理污水、污染物或廢物的機構。客戶要先辨認物料的種類和數量，否則即使報價較低也可能不符合處理需要。', opark, 'O·PARK1 接收源頭分類廚餘，顯示收集和分類是處理服務的一部分。'),
      competition: detail('不同公司可能負責收集、分揀、處理及處置剩餘物，服務範圍未必一樣。比較報價應核對是否包括運輸、品質檢查和剩餘物處理。', opark, '廚餘處理設施需要已分類的物料，選服務時也要安排上游收集。'),
      technology: detail('厭氧消化是讓微生物在缺氧環境下分解有機物的過程，可產生沼氣。雜質和進料波動會影響操作，處理後仍要管理產物。', oprocess, 'O·PARK1 把沼氣用於發電並處理殘餘物，說明技術包含多個步驟。'),
      policy: detail('許可和排放標準規定服務商需要處理甚麼，以及怎樣證明符合要求。法例因地區及時期不同，不能把一國的制度直接套用到香港。', waterlaw, '美國 1972 年修訂建立排污管制架構，說明政策會影響污染控制服務需求。'),
      risk: detail('設施的進料品質、設備狀態及收集路線都會影響實際處理量。需要預留維修和替代安排，亦要考慮設備停機時廚餘如何處理。', opark, '每日 200 噸是設計能力；實際量和是否達到能力仍取決於運作條件。'),
      impact: detail('處理廢物有機會減少進入堆填區的物料，並回收能源，但運輸和設施運作也有資源消耗。應同時看排放、剩餘物以及整條收集流程。', oprocess, '產生電力和堆肥只是流程的一部分，不能據此斷定全部環境影響為零。'),
      metrics: detail('每噸成本可把總開支與處理量相連，但比較不同年份時要確認成本範圍和實際處理量。使用率較低時，固定營運費用攤到每噸可能較高。', ocost, '2022 年每噸約 1,620 港元是特定年份及設施的數字，不能直接套用到其他方案。')
    },
    'agriculture-food': {
      market: detail('農產品面向家庭、零售商和餐飲業，購買量、交貨頻率及品質要求各異。農場需先確認銷售渠道，才可安排種植和運輸。', corn, '雜交粟米的商業銷售說明育種成果可進入市場，但不代表每一品種都適合所有地方。'),
      competition: detail('農場可透過品質穩定、品種、交付及可追溯性區分服務。增加產量也可能增加肥料、水、人工或損耗，利潤不一定同比上升。', farm, '信譽農場計劃涉及耕作及農藥使用，顯示生產方式也可能影響買家的選擇。'),
      technology: detail('育種是選擇親本並培育後代，希望保留合適性狀；它與把特定基因導入生物的工程方法不同。兩者仍須考慮當地環境和實際表現。', corn, '1922 年商業雜交粟米是育種例子，不能把它直接說成基因工程產品。'),
      policy: detail('食品可能在種植、加工和流通階段面對不同規範。自願計劃、強制要求和不同地方的監管制度應分開理解。', farm, '香港信譽農場是自願參與的計劃，不能推斷所有農場都參加。'),
      risk: detail('天氣、病蟲害及供應鏈延誤會影響可出售的數量和品質。農場可考慮不同品種或來源，但在同一地區仍可能共同受到極端天氣影響。', drought, '美國當年種植面積增加，但乾旱仍影響收成；不能只憑種植面積預測產量。'),
      impact: detail('農業生產需要水和土地，農藥或肥料的使用方式也可能影響環境。應同時計算食物損耗，因為未被食用的產品也已消耗資源。', farm, '計劃鼓勵合適使用農藥及較環保的耕作方式，但不代表所有環境影響已消除。'),
      metrics: detail('每公斤成本應先分清是收成總量還是最後可售量，並列出人工、資材和運輸是否包括在內。產品價格和品質也會影響收入。', tomato, '有產品成功上市不等於能單從上市資訊推算產量、成本或盈利。')
    },
    ev: {
      market: detail('私人車與商用車每日行程、載重和停車時間不同。車隊評估時要看能否配合班次和充電，而不是只比較車輛宣傳的續航數字。', evhk, '香港政府指出部分商用車當時仍受成本、載重與充電時間限制，顯示不同用戶有不同需求。'),
      competition: detail('車輛售價是初期支出，維修、能源、停駛時間和充電設備則影響後續成本。比較車款時應先確認相同載重、路線和使用年期。', evhk, '某車種購價較高可能影響營辦商選擇，但要結合實際能源及維修數據判斷總成本。'),
      technology: detail('電池儲存電能，電動機再把電能轉為動力；不同電池化學和車輛設計各有取捨。充電設備及車輛支援的功率都會影響時間。', battery, '鋰離子電池先在電子產品商品化，日後亦應用於車輛；電池出現不代表充電配套自動完善。'),
      policy: detail('補貼可影響購車成本，但申請資格、期限和剩餘款額可能變化。政府、電力公司及場地業主亦可能參與充電設施安排。', evpilot, '2024 年小巴試驗資助是當時計劃的例子，不應當作所有車款或今日政策。'),
      risk: detail('車隊若無法按時充電，可能影響下一班服務；相反，購置備用車和充電設備也要投入。先研究每日行程和備援需求，才可選擇方案。', evhk, '政府列出的充電時間及載重限制提醒營辦商不能只依靠標示續航。'),
      impact: detail('純電動車行駛時沒有排氣管廢氣，但用電、電池製造及退役處理仍涉及排放和資源。整體效果依電力來源、使用年期及回收安排而異。', evlife, '這個模型把生產、用電及退役一起考慮；具體結果不可不加條件地套用到所有車輛。'),
      metrics: detail('每公里能源費通常是每公里耗電量乘電價，但整體擁有成本還包括購車、充電設施、保養和停駛。補貼亦應只按確定符合的條件計算。', evpilot, '試驗資助比例能幫助理解初期成本，但不能單憑補貼計算車輛全生命週期成本。')
    },
    construction: {
      market: detail('建築需求可以來自住宅、醫療或公共工程，不同客戶對安全、用途和使用時間的要求各異。從需求到施工還須取得資金、土地及適當批准。', hospitalBuilding, '醫療大樓的設計需要配合患者及醫護使用，顯示不同用途會改變工程要求。'),
      competition: detail('建築顧問、材料商與承建商負責不同環節。選擇團隊應比較其經驗、品質、安全及履約能力，不應只看最初報價。', hospitalBuilding, 'Arup 與其他團隊合作提供多種工程服務；一個公司不一定包辦所有工種。'),
      technology: detail('結構、通風、照明及機電系統需要協調，否則修改某一部分可能影響其他部分。圖則和模型有助溝通，但仍須配合現場檢查和專業判斷。', hospitalBuilding, '該項目涉及結構、機電與照明，說明建築不是單靠外觀設計。'),
      policy: detail('建築物使用多年後也需要檢查和修葺；香港規定依樓宇類別和通知而異。舊資料只說明當時制度，具體要求要向主管部門查核。', inspection, '強制驗樓把指定檢查及必要維修納入制度，並非所有樓宇無條件同時需要相同工程。'),
      risk: detail('工程風險包括工地安全、材料供應、天氣、設計變更和日後維修。提早檢查可能發現問題，但也需安排時間、費用和合資格人員。', inspections, '已檢查的通知中有部分需要修葺；檢查有助找出需要跟進的工作。'),
      impact: detail('建築提供空間，但材料、施工和樓宇使用期都會消耗資源。需要考慮使用者的安全、維修和無障礙，不能只看落成時的造價。', hospitalBuilding, '醫療大樓把住院及其他服務結合，示範建築選擇會影響使用者和服務安排。'),
      metrics: detail('每平方米造價要先確定是否包括地基、機電和設計費；使用期間的能源及維修又是另一部分。容量或面積也不等同成本或服務品質。', hospitalBuilding, '77 張病床是設施設計規模，不能由此推算工程最終成本或照護效果。')
    },
    logistics: {
      market: detail('跨境電商、製造和醫療用品的交付要求不同：有些重視時效，有些更重視溫度或成本。物流商要配合貨物特性和收件地安排服務。', fedex, 'FedEx 表示貨站支援電商、製造及醫療供應鏈，反映不同客戶可能共用基礎設施。'),
      competition: detail('物流服務包括收貨、倉儲、清關與送達，報價的包含範圍不一定相同。比較時要同看交期、貨損、追蹤及延誤時的責任。', fedex, '貨站整合倉儲、分揀及海關監管，說明客戶購買的可能是一組服務。'),
      technology: detail('分揀系統與電子資料可以協助定位貨物和安排下一段運輸。系統仍依賴準確標籤、資料輸入及例外情況處理。', fedexCapacity, '每小時峰值分揀能力是設計指標；科技設備不能單獨保證每件貨物準時送達。'),
      policy: detail('跨境貨物須按性質和目的地核對申報、許可及安全要求。政策綱領可能提出改革方向，但具體程序和完成日期要另外查核。', logisticsPlan, '2023 年綱領是政府公布的發展方向，不代表所有措施在公布時已完成。'),
      risk: detail('倉庫故障、天氣和跨境程序延誤都可能影響交期。備用路線及額外庫存可減少部分中斷，但會增加儲存和運輸成本。', suez, '關鍵水道被阻塞可令跨地區運輸延誤，提醒企業評估是否存在共同瓶頸。'),
      impact: detail('貨物運送和倉儲需要能源，包裝亦會消耗材料。改善裝載或使用較省能源設備可能有幫助，但效果要看實際路線和運行資料。', fedex, '公司介紹貨站設有自然採光及電動叉車；此公告本身不能證明整體減排量。'),
      metrics: detail('每件費用應包含相同範圍的收貨、倉儲和運輸，才有可比性。處理能力、實際件數與收入是不同指標，應分開閱讀。', fedexCapacity, '28,000 件是每小時峰值能力，不等於平均件數、每件成本或利潤。')
    },
    biopharma: {
      market: detail('患者需要治療，不等於候選藥物已通過研究或每個人都能取得。供應、價格、支付機制和醫生判斷均可能影響患者的選擇。', insulin, '美國早期胰島素供應依賴動物來源；研究新生產方法與治療需要及供應問題有關。'),
      competition: detail('生物相似藥要與參考藥比較品質及相關證據，兩者並非只按名稱或售價比較。不同地區的互換規則亦可能不同。', semglee, 'FDA 對 Semglee 的批准屬美國特定產品及制度，不能假設所有生物相似藥在各地均可自動互換。'),
      technology: detail('重組 DNA 技術可利用經設計的生物系統製造所需分子；不同生物製品的來源及製程不一樣。生產後仍需純化和品質檢查。', insulin, 'Humulin 是以重組 DNA 技術製成的歷史案例；技術本身不代表其他候選物已被證明有效。'),
      policy: detail('藥物要按各地程序提交品質、安全及療效資料，監管審查亦可能設定具體用途。另一地方的批准並不自動變成全球批准。', semglee, 'FDA 對 Semglee 的決定只說明美國對該產品的批准，不可推斷其他地方或用途。'),
      risk: detail('早期研究參與人數及觀察時間有限，結果可能在下一階段改變。企業既要考慮研究設計，也要預留資金和時間應對不確定性。', trial, '第二期結果和第三期計劃不等於上市批准，也不能保證最終研究成功。'),
      impact: detail('批准和生產能力有助提供治療選擇，但患者能否取得仍取決於支付、供應和適用條件。新技術的收益亦不必然平均分布。', semglee, '可互換產品提供一個美國市場選擇，實際取得方式及費用仍須按個案核實。'),
      metrics: detail('研發開支是企業在研究及開發方面的投入；較高投入不表示候選藥物必然成功。分析時要看研究階段、現金需要、其他產品及證據限制。', rAndD, '一季研發開支可反映整體投入，不能單獨判斷某項候選藥物會否成功或獲批。')
    },
    'medical-devices': {
      market: detail('設備的買家可能是醫院或診所，最終使用者則可能是醫護人員及患者。採購要評估預期用途、操作環境、耗材與人員訓練。', hypervue, 'Philips 的單室影像與生理評估配置顯示，設備需要配合特定臨床工作流程。'),
      competition: detail('器械供應商可在預期用途、可靠性、維修及人員培訓方面提供不同方案。看似相似的產品也可能有不同監管範圍。', hypervue, '美國商業推出是一項產品資訊，不能僅憑公告斷言它優於其他設備或適用所有病人。'),
      technology: detail('整合不同影像或量度資料可協助醫護人員查看資訊，但仍要依設備用途及專業判斷使用。設計也須考慮介面、訓練和設備維護。', hypervue, '整合配置把影像和生理評估工具放在一起；它是輔助工具，不取代臨床決策。'),
      policy: detail('醫療器械的管理方式取決於地區、風險類別和產品用途。歷史安排及現行規則可能不同，跨境引入設備前應核實當地制度。', devicehk, '香港 2004 年的第一階段接收第四級器械表列申請；不能把它描述為其他地方的上市批准。'),
      risk: detail('材料、軟件或操作流程出問題都可能影響設備安全。發現風險後需要通報、評估和跟進，但具體處理方式應由醫療團隊按個案判斷。', recall, 'Philips 因泡棉潛在風險發布召回通知，說明產品上市後仍需要持續監察。'),
      impact: detail('設備可支持診斷和監測，但安全、負擔能力及能否取得服務同樣重要。設備需定期維修、清潔與處理耗材，才可配合長期使用。', recall, '召回涉及使用中的呼吸設備，顯示供應與安全問題可能影響患者照護安排。'),
      metrics: detail('總擁有成本包括購置、耗材、培訓、維修和停機等相關支出。價格或銷量不能單獨說明設備是否安全或適合某種臨床用途。', hypervue, '商業推出公告沒有提供完整購置及營運成本，因此不能由此判斷醫院的總支出。')
    },
    education: {
      market: detail('學生、家庭、學校及僱主的學習需要不同，教育亦可由政府、非牟利和私營機構提供。需求不只看報名人數，還要了解程度、語言及支援需要。', egypt, '埃及的教師 AI 框架回應教師能力發展需要；框架推出不等於培訓已全面完成。'),
      competition: detail('課程可能在教學目標、師資、時間、評估與支援方式方面不同。比較時應先看是否符合學習者需要，而非只按價格或招生數字排序。', egypt, '教師能力框架把技能發展當成設計重點，提醒比較教育方案時要看學習目標。'),
      technology: detail('AI 可以協助準備教材或練習，但輸出可能有錯誤，教師仍須核對內容和保護學生資料。工具是否有效亦取決於網絡、設備及人員支援。', egypt, '埃及推出的框架着重教師能力，並不表示單靠購買工具就能改善學習。'),
      policy: detail('教育制度的資助範圍、年齡和入學要求因地區與時期而異。公共教育也要考慮資源分配，不能假設所有課程均免費。', hkedu, '香港 2008/09 學年延伸免費教育的安排是本地例子，其他地區規則需另查。'),
      risk: detail('人手不足、網絡中斷或培訓時間有限都可能影響教學。使用新工具前，教師可先準備替代教材，並確認學生是否能取得所需設備。', egypt, '框架推出後仍需推行培訓及教材等後續工作，不能假設所有教師已掌握工具。'),
      impact: detail('教育可增加知識和技能，但不同學生的語言、家庭資源及學習支援可能不同。設計服務時需留意誰能參與、誰可能被忽略。', hkedu, '公共資助可以減輕學費障礙，但不能單憑免費安排斷言所有學習需要已得到滿足。'),
      metrics: detail('每名學生支出取決於計算範圍，例如是否包括住宿、設施及其他資本開支。數字有助了解投入，但不能單獨衡量教學品質或學習成果。', educost, '15.4 萬港元是 2021/22 學年的平均教學支出，不等於每位學生的全部成本。')
    },
    healthcare: {
      market: detail('醫療需求包含預防、急症、長期病跟進及康復，病人的需要和使用次數可能不同。公營和非牟利機構除了費用，也需看服務覆蓋及照護效果。', flood, '洪水令設施受損並阻礙治療，顯示醫療需要與能否到達服務地點有關。'),
      competition: detail('基層、醫院與社區服務可以合作處理不同需要，也可提供不同選擇。判斷方案時，應看適切性、等候、交通及病人轉介，不應只比較收費。', ehr, '香港互通系統連接參與的公私營醫護機構，展示不同服務之間的協作需要。'),
      technology: detail('電子紀錄可讓獲授權的醫護人員取得資料，減少重複詢問或檢查的可能。資料仍需準確記錄並核對，系統也不能取代臨床判斷。', ehr, '香港系統在病人同意下支援紀錄共享；功能存在不等於每項紀錄都已上載。'),
      policy: detail('醫療機構處理病人資料時須遵守所在地適用的私隱與專業規則。使用系統前要核對病人的授權及機構能否按其角色存取資料。', ehr, '香港系統設有病人同意安排；歷史公告不應取代對現行條款的查核。'),
      risk: detail('設備故障、設施維修、人手不足及交接不清都可能打斷服務。應變安排需要事先考慮病人轉介、資料交接及恢復服務時間。', maintenance, '應急醫院改善工程期間暫停服務，提醒機構規劃維修時也要考慮照護安排。'),
      impact: detail('醫療服務的價值包括安全及能否及時取得照護；距離、交通及災害可能造成障礙。醫療廢物的安全處理也是服務環境的一部分。', flood, '巴基斯坦洪水損毀部分醫療設施，說明環境事件可能直接影響照護機會。'),
      metrics: detail('服務量或登記人數可以反映規模，但不等於每個人都獲得合適照護。比較成本時要同時看服務複雜度、安全、等候和健康結果。', ehrUsers, '約 600 萬是 2024 年 5 月底的登記人數，不能當作實際活躍使用次數或照護成效。')
    }
  });
})();

(() => {
  const example = (title, date, description, sourceTitle, sourceUrl) => ({title, date, description, sourceTitle, sourceUrl});
  const item = (explanation, base, lesson) => ({explanation, caseStudy: {...base, lesson}});
  const web = example('CERN 開放萬維網軟件', '1993-04-30', 'CERN 把基本網頁軟件放入公有領域，讓任何人使用和改進；萬維網原先是為研究人員分享資料而提出。', 'CERN：開放萬維網軟件', 'https://home.web.cern.ch/world-wide-web-35/');
  const ai = example('NIST AI 風險管理框架', '2023-01-26', '美國 NIST 發布 AI 風險管理框架 1.0，供設計和使用人工智能的機構自願參考。', 'NIST：AI 風險管理框架', 'https://www.nist.gov/news-events/news/2023/01/nist-risk-management-framework-aims-improve-trustworthiness-artificial');
  const outage = example('CrowdStrike 更新引發系統中斷', '2024-07-19', 'CrowdStrike 表示，一次 Windows 安全軟件內容更新存在缺陷，令部分客戶系統中斷；公司表示事件並非網絡攻擊。', 'CrowdStrike：事件說明', 'https://www.crowdstrike.com/en-us/blog/to-our-customers-and-partners/');
  const csf = example('NIST 網絡安全框架 2.0', '2024-02-26', '美國 NIST 發布網絡安全框架 2.0，供不同類型組織評估和溝通網絡風險；框架不指定每個結果必須如何達成。', 'NIST：網絡安全框架 2.0', 'https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20');
  const ip = example('ARPANET 轉用 TCP/IP', '1983-01-01', '互聯網協會記錄，ARPANET 在 1983 年元旦轉用 TCP/IP 協定，為不同電腦及網絡互連建立共同方式。', 'Internet Society：TCP/IP 轉換', 'https://www.internetsociety.org/news/press-releases/2013/new-years-day-marks-30th-anniversary-of-major-milestone-for-global-internet/');
  const hk5g = example('香港商用 5G', '2020-04', '香港通訊辦記錄，流動網絡營辦商於 2020 年 4 月在香港推出商用 5G 服務。', '香港通訊辦：通訊業發展歷程', 'https://www.ofca.gov.hk/en/news_info/milestones/index.html');
  const rogers = example('加拿大 Rogers 網絡中斷', '2022-07-08', '加拿大通訊監管機構記錄 Rogers 核心網絡升級期間發生中斷，影響流動及固定通訊服務。', '加拿大 CRTC：網絡中斷技術評估', 'https://crtc.gc.ca/eng/publications/reports/xonarp2023.htm');
  const alert = example('香港推出緊急警示系統', '2020-11-26', '香港政府推出緊急警示系統，以小區廣播技術向連接流動網絡的手機發布緊急訊息。', '香港通訊辦：緊急警示系統公告', 'https://www.ofca.gov.hk/en/news_info/press_releases/index_id_2302.html');
  const spectrum = example('香港分配 5G 頻譜', '2019-04', '香港通訊辦記錄，通訊局在 2019 年 4 月向三間營辦商指配 26 和 28 GHz 頻譜，用於提供 5G 服務。', '香港通訊辦：通訊業發展歷程', 'https://www.ofca.gov.hk/en/news_info/milestones/index.html');
  const intel = example('Intel 4004 微處理器', '1971', 'Intel 指出，4004 的開發始於日本計算機公司 Busicom 的合約項目；它是一種可程式化邏輯晶片。', 'Intel：4004 的發展', 'https://www.intel.com/content/www/us/en/history/virtual-vault/articles/the-intel-4004.html');
  const chips = example('美國 CHIPS 計劃與台積電亞利桑那項目', '2024-11-15', '美國商務部宣布向台積電亞利桑那項目提供最高 66 億美元直接資助，支持其在當地建設晶圓廠的計劃。', 'NIST：台積電亞利桑那項目資助', 'https://www.nist.gov/news-events/news/2024/11/biden-harris-administration-announces-chips-incentives-award-tsmc-arizona');
  const iphone = example('Apple 公布 iPhone 16', '2024-09-09', 'Apple 公布 iPhone 16 及 16 Plus，介紹 A18 晶片、相機控制及拍攝系統。', 'Apple：iPhone 16 公告', 'https://www.apple.com/newsroom/2024/09/apple-introduces-iphone-16-and-iphone-16-plus/');
  const epa = example('美國電子廢物出口案件', '2018-11-16', '美國環保局記錄，Total Reclaim 的負責人就串謀電匯詐騙認罪；公司曾聲稱在美國安全回收，實際卻把含汞顯示器運往香港拆解。', '美國環保局：2018 年案件公告', 'https://www.epa.gov/sites/default/files/2018-12/documents/oct-nov_2018_bulletin.pdf');
  const appleAnnual = example('Apple 2024 財政年度財務報表', '2024-10-31', 'Apple 披露截至 2024 年 9 月 28 日止十二個月的產品與服務銷售、銷售成本及營業收入。', 'Apple：2024 財年財務報表', 'https://www.apple.com/newsroom/pdfs/fy2024-q4/FY24_Q4_Consolidated_Financial_Statements.pdf');
  const msAnnual = example('Microsoft 2024 財政年度年報', '2024', 'Microsoft 的年報分別列出 2024 財政年度營收、毛利、營業利潤及淨利潤，並說明不同業務部門表現。', 'Microsoft：2024 年報', 'https://www.microsoft.com/investor/reports/ar24/index.html');
  const csAnnual = example('CrowdStrike 2024 財政年度業績', '2024-03-05', 'CrowdStrike 的業績公告同時列出年度營收、訂閱收入及按會計準則計算的營業損失。', 'CrowdStrike：2024 財年業績', 'https://ir.crowdstrike.com/news-releases/news-release-details/crowdstrike-reports-fourth-quarter-and-fiscal-year-2024');
  const hktAnnual = example('香港電訊 2024 年報', '2024', '香港電訊的 2024 年報分別列出電訊服務及流動業務收入，亦披露資本開支相對收入的資料。', '香港電訊：2024 年報', 'https://www.hkt.com/api-service/assets/e01-2024%20Annual%20Report.pdf');
  const abb = example('ABB 為 BMW 車輛生產供應機械人', '2026-11-11', 'ABB 宣布為 BMW 新一代車輛生產供應超過 1,700 台大型機械人，應用包括車身相關工序。', 'ABB：BMW 機械人供應公告', 'https://www.abb.com/global/en/news/140328/prsrl-abb-robotics-is-supplying-more-than-1-700-robots-for-the-production-of-a-new-generation-of-vehicles');
  const mars = example('毅力號火星車着陸', '2021-02-18', 'NASA 的毅力號火星車於 2021 年着陸火星；它配備機械臂及科學儀器，供任務團隊操作和研究。', 'NASA：毅力號着陸火星', 'https://www.jpl.nasa.gov/news/touchdown-nasas-mars-perseverance-rover-safely-lands-on-red-planet/');
  const marsCost = example('NASA 火星 2020 任務預算', '2020', 'NASA 的發射資料指出，機構為建造及發射火星 2020 毅力號任務投入約 24 億美元；這是當時披露的數字及範圍。', 'NASA：火星 2020 發射資料', 'https://www.jpl.nasa.gov/news/press_kits/mars_2020/launch/quick_facts/');
  const osha = example('美國工業機械人安全手冊', '2023', '美國 OSHA 於 2023 年撤銷舊機械人安全指引，並指出其內容已由技術手冊中的工業機械人系統安全章節取代。', '美國 OSHA：2023 年撤銷舊指引通知', 'https://www.osha.gov/sites/default/files/enforcement/directives/2023_01_STD_02-12-002.pdf');
  const apollo = example('阿波羅 11 號登月', '1969-07-20', 'NASA 記錄阿波羅 11 號於 1969 年 7 月登月，任務使用登月艙與指令及服務艙等多個系統。', 'NASA：阿波羅 11 號任務概覽', 'https://www.nasa.gov/missions/apollo/apollo-11-mission-overview/');
  const faa = example('美國航天發射服務合約', '2016', 'NASA 宣布向 United Launch Alliance 授予火星 2020 任務的發射服務合約；公告列出發射、整合及追蹤支援等成本範圍。', 'NASA：火星 2020 發射服務合約', 'https://www.nasa.gov/news-release/nasa-awards-launch-services-contract-for-mars-2020-rover-mission/');
  const lithium = example('鋰離子電池材料與產品發展', '1991', '美國能源部記錄，Sony 在 1991 年銷售首批可充電鋰離子電池；其材料研究涉及多名科學家。', '美國能源部：鋰離子電池發展', 'https://www.energy.gov/science/articles/charging-development-lithium-ion-batteries');
  const battery = example('美國電池回收資助機會', '2023-06-12', '美國能源部於 2023 年公布電池收集、回收和再處理的資助機會；計劃針對供應鏈及回收研究。', '美國能源部：電池回收資助', 'https://www.energy.gov/cmei/vehicles/funding-selections-infrastructure-investment-and-jobs-act-battery-recycling');
  const accel = example('NIST 三軸加速度計研究', '2017-05-30', 'NIST 指出，同一三軸加速度計在不同實驗室測試時，安裝或對準誤差可能令結果不同；研究人員提出量度固有性質的方法。', 'NIST：加速度計研究', 'https://www.nist.gov/news-events/news/2017/05/intrinsic-properties-secret-lives-accelerometers');
  const calibration = example('NIST 加速度計校準服務', '2015', 'NIST 指出其於 2015 年推出加速度計校準服務，以協助測量儀器的靈敏度等特性。', 'NIST：加速度計振動校準', 'https://www.nist.gov/programs-projects/dynamic-mechanical-metrology-acceleration-force-and-acoustics/vibration');
  const sony = example('Sony LYTIA 720 影像感測器公告', '2026-10-28', 'Sony 宣布計劃推出手機用 LYTIA 720 影像感測器；公告列出的量產出貨時間為 2026 年 11 月初，屬當時的計劃。', 'Sony：LYTIA 720 公告', 'https://www.sony-semicon.com/en/info/2026/2026102801.html');
  const vanguard = example('先鋒一號使用太陽能', '1958-03-17', 'NASA 記錄，先鋒一號於 1958 年發射，是早期使用太陽能供電的衛星。', 'NASA：先鋒一號', 'https://www.nasa.gov/image-article/vanguard-satellite-1958/');
  const fit = example('香港上網電價計劃', '2018', '香港機電工程署介紹，上網電價計劃讓符合條件的分布式可再生能源系統按相關安排售電；中電成功申請人可自 2018 年 10 月起收取上網電價。實際資格、價格和安全要求需向電力公司核實。', '香港機電工程署：上網電價簡介', 'https://re.emsd.gov.hk/tc_chi/fit/int/fit_int.html');
  const pvRecycle = example('美國太陽能板退役研究', '2021', '美國能源部於 2021 年徵詢業界及研究機構意見，了解光伏系統退役及組件再用、回收的障礙。', '美國能源部：光伏退役研究意見摘要', 'https://www.energy.gov/sites/default/files/2021-10/PV%20End%20of%20Life%20Management%202021%20RFI%20Summary.pdf');
  const basfAnnual = example('BASF 2024 年研發費用', '2024', 'BASF 2024 年報列示集團研發費用，並說明研究包括分析方法、催化及生物技術等領域。', 'BASF：2024 年報創新章節', 'https://report.basf.com/2024/en/combined-managements-report/fundamentals-of-the-group/strategy/innovation.html');
  const faa737 = example('美國 FAA 對波音 737-9 的監管措施', '2024-01-24', '美國 FAA 宣布不批准波音擴大 MAX 生產，並批准針對停飛 737-9 飛機的檢查及維修程序；成功完成檢查後方符合復飛條件。', '美國 FAA：737 MAX 監管措施', 'https://www.faa.gov/newsroom/faa-halts-boeing-max-production-expansion-improve-quality-control-also-lays-out-extensive');
  window.IndustryAngleDetails = Object.assign(window.IndustryAngleDetails || {}, {
    software: {
      market: item('軟件需求可以源於一個具體工作問題，而不只是追求新技術。先了解使用者要完成甚麼，再衡量能否節省時間，以及是否容易轉移資料。', web, '研究人員分享資料的需要，促成了網頁工具；其他使用者的需求可能不同。'),
      competition: item('供應商可以靠功能、價格、支援或開放程度吸引用戶。免費使用仍可能產生設定、維修和培訓費用，評估時要一起比較。', web, '公開軟件讓其他人可以使用和改進；這並不表示所有後來的網頁服務都免費。'),
      technology: item('網頁系統以瀏覽器、伺服器和共同格式配合，讓資料可跨電腦讀取。新功能仍要考慮網絡、裝置兼容和維護。', web, '萬維網展示了共同技術如何讓不同電腦之間分享資訊。'),
      policy: item('軟件的使用權、私隱和資料保存義務需按所在地及合約判斷。技術框架可供參考，但不自動等同法律。', ai, 'NIST 框架屬美國自願性參考，不能直接當作香港法律。'),
      risk: item('一次軟件更新可能影響大量正在使用相同服務的客戶。分階段發佈、測試和回復舊版本可協助控制影響，但仍需制定應變程序。', outage, '缺陷並非一定來自攻擊；軟件供應商的更新也可能導致中斷。'),
      impact: item('數碼服務有助分享知識，但不同人的網絡、裝置和能力可能不同。設計時需要留意可及性與私隱，不能只看功能數量。', web, '開放網頁軟件擴大使用和改進的可能，但個別服務仍可能設置不同限制。'),
      metrics: item('營收是特定期間出售產品和服務得到的收入；營業利潤還要考慮成本及營運費用。比較時需要確認期間和業務範圍。', msAnnual, '同一份年報分開列示營收與營業利潤，兩者不能當成相同數字。')
    },
    cybersecurity: {
      market: item('不同客戶要保護的資料、預算和人手各異，因此需要的服務也不同。學校可能先重視帳戶保障；大型機構還須考慮多個系統的協作。', csf, 'NIST 把框架設計為不同規模組織均可使用，反映需求不只來自大型企業。'),
      competition: item('客戶比較保安供應商時，要看工具能否配合現有系統、通報及支援範圍。價格較低不代表涵蓋所有事故處理工作。', csf, '框架列出風險管理目標，機構仍要自行選擇達成方法及供應商。'),
      technology: item('安全系統常以更新應付新威脅；更新本身亦應接受測試。檢測、通報和回復服務需要人員及流程配合。', outage, 'CrowdStrike 事故顯示，安全產品的內容更新本身亦需要可靠驗證。'),
      policy: item('規管要求會因所在地、機構及資料性質而異。國際框架有助組織管理風險，但需與實際法律要求分開閱讀。', csf, 'NIST 框架是一份風險管理指引，不等於所有地區都適用的法例。'),
      risk: item('保安風險不只包括外部入侵，供應商更新、人為錯誤和備份失效也可能中斷服務。應預先練習如何辨識問題、復原及向使用者通報。', outage, '2024 年事故影響部分 Windows 系統，來源明確指出不是網絡攻擊。'),
      impact: item('系統中斷可影響員工及依賴服務的人，即使事件本身並非資料外洩。評估影響時要分清原因、受影響對象和復原情況。', outage, '供應商的單次更新可影響多個客戶，顯示共同依賴帶來的社會影響。'),
      metrics: item('訂閱收入可顯示服務收入來源，但不能單獨代表利潤。比較財務表現時還要看成本、期間和會計計算方法。', csAnnual, 'CrowdStrike 該年度的業績同時列出收入與營業損失，說明收入不等於利潤。')
    },
    networks: {
      market: item('用戶關心的不只下載速度，還包括覆蓋、穩定性和價格。不同地點的基建和使用人數也會影響實際表現。', hk5g, '香港 2020 年推出商用 5G，是新網絡服務面向用戶的一個例子。'),
      competition: item('營辦商可能在網絡覆蓋、價格及售後支援方面競爭。客戶比較方案時，應查看自己常用地點的訊號和合約條件。', spectrum, '三間香港營辦商獲指配頻譜，說明建網涉及多個市場參與者。'),
      technology: item('通訊協定是一套共同規則，讓裝置知道如何傳送及接收資料。即使裝置由不同公司製造，也需要按共同規則配合。', ip, 'ARPANET 轉用 TCP/IP 展示共同協定對網絡互連的作用。'),
      policy: item('無線頻譜屬有限資源，不同地區會以規管及指配安排管理使用。實際牌照及條件需按地區和當時規則查核。', spectrum, '香港通訊局的頻譜指配是特定地區和時間的例子。'),
      risk: item('線路損壞、設備故障或網絡升級失誤可能影響服務。即使有兩條線路，如果它們經過同一條管道，也可能受到同一事故影響。', rogers, '監管機構的報告檢視核心網絡架構與變更管理，顯示通訊中斷可能有多個相連因素。'),
      impact: item('連線可支援緊急資訊，但覆蓋不到或裝置不兼容，仍可能限制訊息接收。公共服務也需要其他傳播渠道。', alert, '香港系統使用流動網絡發布訊息；政府同時保留其他渠道發布資訊。'),
      metrics: item('建設網絡的資本開支與後續維修、電力等營運成本要分開看。用戶增加不代表初期建設已回本。', hktAnnual, '香港電訊年報分列業務收入及資本開支資料，可用來理解不同指標的用途。')
    },
    chip: {
      market: item('不同產品所需晶片的功能、成本和可靠性不同。設計時須先理解終端用途，而不是假設每件產品都需要最先進的製程。', intel, 'Intel 4004 起源於計算機客戶的具體需求，說明應用需要能引導晶片設計。'),
      competition: item('晶片設計商、代工廠和設備商所提供的服務不同，比較公司時要先分辨角色。交期、品質和技術支援都可能影響客戶選擇。', intel, 'Busicom 提出計算機需要，Intel 開發晶片；這是客戶與供應商分工的例子。'),
      technology: item('可程式化處理器可透過指令執行不同工作，與只能完成固定操作的電路有所不同。晶片仍須配合記憶體和其他零件。', intel, '4004 展示將可程式化處理器整合到晶片的早期做法。'),
      policy: item('政府可能以資助或其他措施鼓勵特定地區的研發與製造。批准資助不等於工程已完成，應分清協議、施工和量產階段。', chips, '美國 2024 年宣布資助，來源描述的是建廠計劃及資助安排，並非所有廠房已投產。'),
      risk: item('工廠需要設備、材料、技術人員及穩定供電。設廠涉及長期決策，而需求和實際成本可能改變。', chips, '台積電亞利桑那項目反映大型建廠和政府支持，但其未來成本與需求仍要實際觀察。'),
      impact: item('晶圓廠可帶來工作和供應鏈活動，也需要使用水、電及化學品。實際影響取決於場地、資源來源和管理方式。', chips, '美國資助公告討論當地製造及工作機會；不能單憑公告推斷實際環境表現。'),
      metrics: item('資本開支是購買設備或建造廠房等長期投入；收入與利潤則需要另行計算。投資額大不代表已經賺錢。', chips, '2024 年資助公告列出政府支持及計劃投資，這些數字不是工廠的已實現利潤。')
    },
    electronics: {
      market: item('不同使用者對價格、耐用、拍攝及售後的重視程度不同。廠商先要了解使用場景，再決定產品組合。', iphone, 'Apple 的產品公告以相機控制和晶片功能介紹手機，但公告不能證明每個消費者都需要這些功能。'),
      competition: item('產品品牌除了比較零件規格，也會提供軟件、維修和服務。競爭表現不能單看一次產品發布。', iphone, 'Apple 在發布會同時介紹相機、晶片及其他功能，顯示產品競爭包含多個部分。'),
      technology: item('手機需整合晶片、鏡頭、電池和軟件。增加功能後也要測試耗電、兼容和實際使用體驗。', iphone, 'iPhone 16 公告同時提到 A18 晶片及相機控制，展示多項技術整合。'),
      policy: item('廢電子產品可能含有需特別處理的物質；跨境運送和回收需要遵守適用規則。不同地方的要求和責任人未必相同。', epa, '美國執法案件記錄了回收聲稱與實際運送不符；這是具體案件，不可推斷所有回收商都如此。'),
      risk: item('產品生命週期不止生產與銷售，還包括退貨、維修和廢棄處理。選供應或回收商時，應核實承諾與實際做法。', epa, 'Total Reclaim 案件顯示，缺乏對回收去向的核實會帶來風險。'),
      impact: item('電子產品提供通訊和運算功能，但報廢後可能產生含危害物質的廢料。拆解及回收的環境與健康影響要看實際處理方式。', epa, '美國環保局指出該案涉及含汞顯示器被運往香港處理。'),
      metrics: item('營收表示一段期間的銷售額，毛利則需要扣除銷售成本。比較公司或年度時，也要注意產品組合和財政年度的差異。', appleAnnual, 'Apple 財務報表分開披露銷售與成本，不能只憑產品公告推算盈利。')
    },
    robotics: {
      market: item('機械人的需求取決於任務、環境及投資預算。搬運、焊接和探測所需的控制、工具和安全安排不同。', abb, 'ABB 的公告展示汽車生產對大型機械人的需求，不能推斷所有行業需要相同設備。'),
      competition: item('設備商要與系統整合商、客戶及維修團隊合作；交付不只是一台機械臂。客戶也需比較設備與生產流程能否配合。', abb, 'ABB 向 BMW 車輛生產供應機械人，是設備供應商與使用者分工的例子。'),
      technology: item('機械臂透過關節、控制系統及末端工具完成動作。感測、定位和環境條件都會影響動作精度。', mars, '毅力號把機械臂和科學儀器結合，用於火星研究任務。'),
      policy: item('機械人進入工作場地時，須評估碰撞、夾傷及維修等風險。安全標準和法定要求應按所在地及作業查核。', osha, '美國 OSHA 的 2023 年通知說明其舊指引被技術手冊取代；不能把舊版當成現行指引。'),
      risk: item('故障可能來自機械零件、控制程式或環境變化。測試和操作程序需同時考慮設備和人員，不能只看機械人本身。', mars, 'NASA 的火星任務需要機械臂與科學儀器等部件配合；這不代表系統永不故障。'),
      impact: item('自動化可能減少部分重複工作，也會改變員工需要的技能及安全安排。實際影響取決於工作的設計與培訓。', abb, '汽車工廠採用機械人是生產方式改變的例子；公告本身不能證明員工人數如何變化。'),
      metrics: item('設備價格只佔整體成本一部分，還要估算整合、測試、維修及操作。公共科研任務也可能以科學成果而非利潤評估。', marsCost, 'NASA 的數字是建造與發射任務的投入，不能當成單一機械臂售價。')
    },
    aerospace: {
      market: item('航空與航天客戶包括航空公司、政府及研究機構，不同任務對性能和可靠性的要求不同。長期合約也會受交付時間影響。', faa, 'NASA 為火星任務購買發射服務，是政府機構作為航天服務客戶的例子。'),
      competition: item('航空航天項目需要不同供應商提供推進、通訊、結構和測試服務。競爭與合作會同時存在，不能只按一家公司理解整個系統。', faa, 'NASA 的合約把發射與整合等服務列入範圍，顯示客戶需要多項配合。'),
      technology: item('太空任務必須讓載具、通訊、導航及操作系統互相配合。每個子系統都要按任務環境和限制測試。', apollo, '阿波羅 11 號使用不同艙體及系統完成登月與返回。'),
      policy: item('發射及飛行活動可能涉及安全批准、頻譜、場地及其他要求。制度因地區、用途和時間而異，需要向主管機構核實。', faa737, '美國 FAA 當時要求特定機型檢查並限制擴產；措施只適用於公告所述情況。'),
      risk: item('航天器距離遠、維修困難；民航產品的製造與維修同樣需要安全檢查。預算、交期和技術故障也會影響營運。', faa737, 'FAA 在 2024 年事件後加強生產監督並要求檢查，說明產品品質問題可能影響營運。'),
      impact: item('航天研究可能促進科學和相關工程，也需要資源與公帑。評估影響時應看任務成果、成本及環境，而非只看發射次數。', mars, '毅力號任務以火星探測為目標，屬公共研究項目，不能以一般商品銷售量衡量。'),
      metrics: item('研發投入可用於設計、人員及測試，資本開支則可包括設備與長期設施。需釐清金額覆蓋的工作和時期。', faa, 'NASA 的發射合約金額包含服務及支援項目，不是整個火星任務的全部成本。')
    },
    materials: {
      market: item('材料的需求取決於產品用途，例如電子裝置需要兼顧重量和性能。實驗室性能突出，也要考慮量產和價格。', lithium, 'Sony 早期可充電鋰離子電池應用於小型電子產品；用途會影響材料選擇。'),
      competition: item('材料供應商可從性能、品質穩定、成本及供貨能力競爭。客戶還要驗證材料能否配合原有生產流程。', lithium, '鋰電池發展涉及多名研究人員及 Sony 產品化，展示研究與商業應用的不同角色。'),
      technology: item('材料的組成和結構會影響性能，例如電極材料影響電池的運作。研究到產品之間仍需經過測試和工程改善。', lithium, '能源部記錄電極研究及 Sony 的可充電電池，說明材料研究與產品之間的聯繫。'),
      policy: item('材料與電池的開採、生產和回收可能涉及不同地區的規則。公共資助可支持回收設施或研發，但不等於某技術已普及。', battery, '美國能源部的資助機會是 2023 年的政策例子，須與香港規則分開。'),
      risk: item('材料供應可能受礦產、製造能力及運輸影響；替代材料亦要檢查安全和適用性。回收可作為其中一種策略，但仍有成本和技術限制。', battery, '能源部資助機會針對電池收集與再處理，反映回收供應鏈需要投入。'),
      impact: item('材料可支援電子及儲能，但生產和報廢也會消耗資源。應一起看材料來源、使用年期及回收方式。', battery, '電池回收資助把使用後的處理納入供應鏈考慮，並非證明所有電池都已回收。'),
      metrics: item('研發開支顯示研究投入，並不保證成功量產或盈利。也要看測試、品質控制及產品是否符合客戶要求。', basfAnnual, 'BASF 年報把研發費用列為一項指標；研究金額不能直接代表新材料的銷售或利潤。')
    },
    sensors: {
      market: item('感測器要符合使用環境，例如手機和工業設備所需的量度範圍、尺寸與可靠度可能不同。用戶還需考慮整合與校準。', sony, 'Sony 公告把 LYTIA 720 定位於手機主鏡頭，展示按用途設計產品。'),
      competition: item('感測器可以比較量度表現、耗電、支援和成本，但必須確認測試條件。不同產品的數字不能不加條件直接比較。', sony, 'Sony 列出該感測器的規格及與舊型號比較的條件；這是公司測試，不代表所有產品結果。'),
      technology: item('感測器把光、運動或其他現象轉為可處理訊號。感測後的訊號轉換和測試同樣影響設備表現。', sony, 'Sony 公告介紹影像感測與訊號轉換電路，用於手機攝影。'),
      policy: item('部分量度工作需依照適用標準、儀器校準及記錄要求進行。使用者須按所在行業及地區核查要求。', calibration, 'NIST 的校準服務可協助量度儀器特性，但服務不等於每個地區的法定要求。'),
      risk: item('感測器數字受安裝、環境和校準影響。若誤差進一步用於計算，結果可能偏離實際情況。', accel, 'NIST 發現不同實驗室的對準情況會影響三軸加速度計結果。'),
      impact: item('感測器可支援安全、醫療和設備監察，但錯誤讀數也可能影響判斷。使用數據時應考慮不確定度及個人資料保護。', accel, 'NIST 說明加速度計廣泛用於車輛及醫療等產品，並提醒量度誤差的重要性。'),
      metrics: item('靈敏度描述輸入變化如何反映在輸出；誤差和校準條件也要一起看。產品規格不是公司的盈利數字。', calibration, 'NIST 提供加速度計校準服務，以特定測試條件量度靈敏度等表現。')
    },
    solar: {
      market: item('光伏需求取決於場地、用電需求、日照和成本。太空設備與屋頂系統的目的及限制並不相同。', vanguard, '先鋒一號展示光伏早期的太空供電用途，不能直接推算屋頂系統回報。'),
      competition: item('光伏項目不只比較太陽能板價格，也要比較逆變器、施工、維修和實際發電表現。不同場所需要的系統配置可能不同。', fit, '香港上網電價計劃涉及電力公司和系統申請人，能否受惠要看實際資格與安排。'),
      technology: item('太陽能電池把光轉成直流電；需要交流電的系統通常還要逆變器。發電量受遮擋及設備等條件影響。', vanguard, '先鋒一號使用太陽能為衛星供電，展示光伏可在特定環境提供電力。'),
      policy: item('上網電價可影響項目的收入安排，但不是每個系統都自動符合資格。價格、技術要求和合約應按當時規則查核。', fit, '香港的計劃介紹列出申請條件及電力公司安排；規則可能更新。'),
      risk: item('項目回報可能受日照、設備故障、停機和合約變化影響。估算時要分清發電量、可收取的款項與成本。', fit, '上網電價屬特定政策安排，申請人仍需核對系統和電力公司的實際條件。'),
      impact: item('光伏發電使用期間不需燃燒燃料，但組件製造和退役處理仍有環境影響。比較時應看整個生命週期。', pvRecycle, '美國能源部於 2021 年徵詢光伏退役和回收問題，顯示使用後處理也要規劃。'),
      metrics: item('收入估算要看實際發電量和可適用的價格；利潤還要扣除安裝、維修等成本。政府計劃的價格不能單獨代表投資回報。', fit, '香港上網電價按特定安排收費；實際回報仍取決於合約、發電及成本。')
    }
  });
})();

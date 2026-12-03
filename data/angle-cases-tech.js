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
      market: item('先把工作拆成步驟：誰輸入資料、誰核對、誰使用結果，才能找出真正耗時的位置。若軟件只能處理部分流程，機構仍須計算轉換資料及人手補漏所需時間。', web, '研究人員分享資料的需要，促成了網頁工具；其他使用者的需求可能不同。'),
      competition: item('供應商除售價外，還可透過互通性和轉換成本競爭：資料能否匯出，影響客戶日後更換工具的難易。訂閱費看似較低時，也應把多年費用和培訓支出加總。', web, '公開軟件讓其他人可以使用和改進；這並不表示所有後來的網頁服務都免費。'),
      technology: item('網頁系統以瀏覽器、伺服器和共同格式配合，讓資料可跨電腦讀取。新功能仍要考慮網絡、裝置兼容和維護。', web, '萬維網展示了共同技術如何讓不同電腦之間分享資訊。'),
      policy: item('開發者使用他人程式庫時，應查授權條款是否容許預定用途，並區分源碼和用戶資料的權利。即使不出售軟件，處理個人資料時仍可能涉及所在地的保障要求。', ai, 'NIST 框架屬美國自願性參考，不能直接當作香港法律。'),
      risk: item('一次軟件更新可能影響大量正在使用相同服務的客戶。分階段發佈、測試和回復舊版本可協助控制影響，但仍需制定應變程序。', outage, '缺陷並非一定來自攻擊；軟件供應商的更新也可能導致中斷。'),
      impact: item('例如網上表格若只能用滑鼠完成，鍵盤使用者可能無法提交；圖片沒有文字描述亦會妨礙依靠屏幕閱讀器的人。設計者可測試不同操作方式，但仍需真實使用者回饋。', web, '開放網頁軟件擴大使用和改進的可能，但個別服務仍可能設置不同限制。'),
      metrics: item('例如一家公司的營收和營業利潤同時列在年報：前者反映銷售，後者已扣除銷售成本和營運費用。比較前須確認財政年度及公司是否涵蓋雲端、硬件等多種業務。', msAnnual, '同一份年報分開列示營收與營業利潤，兩者不能當成相同數字。')
    },
    cybersecurity: {
      market: item('保安採購常由系統擁有人提出需求，但使用者可能包括全體員工和客戶。小機構可以先盤點關鍵帳戶及備份，較複雜的機構還需協調多個部門的責任。', csf, 'NIST 把框架設計為不同規模組織均可使用，反映需求不只來自大型企業。'),
      competition: item('報價相近的兩份合約，可能一份只發出警報，另一份包括調查和復原支援。要比較值不值得，須問清覆蓋時段、回應時間及哪些工作另收費。', csf, '框架列出風險管理目標，機構仍要自行選擇達成方法及供應商。'),
      technology: item('安全系統常以更新應付新威脅；更新本身亦應接受測試。檢測、通報和回復服務需要人員及流程配合。', outage, 'CrowdStrike 事故顯示，安全產品的內容更新本身亦需要可靠驗證。'),
      policy: item('可把要求分成兩層：法律或合約可能要求機構採取某些行動，而自願框架提供辨識和排序風險的方法。採用某框架不會自動證明已符合所有法定義務。', csf, 'NIST 框架是一份風險管理指引，不等於所有地區都適用的法例。'),
      risk: item('供應商更新若同時送到許多裝置，一個缺陷可能集中影響整個機構。事前測試及分批部署可限制首批影響，但仍要準備無法登入時的復原方法。', outage, '2024 年事故影響部分 Windows 系統，來源明確指出不是網絡攻擊。'),
      impact: item('系統中斷可影響員工及依賴服務的人，即使事件本身並非資料外洩。評估影響時要分清原因、受影響對象和復原情況。', outage, '供應商的單次更新可影響多個客戶，顯示共同依賴帶來的社會影響。'),
      metrics: item('訂閱收入反映一定期間提供服務所獲收入；營業損益還包括研發、銷售等費用。查看同一公司時，也要區分按會計準則計算的數字與公司自行調整的數字。', csAnnual, 'CrowdStrike 該年度的業績同時列出收入與營業損失，說明收入不等於利潤。')
    },
    networks: {
      market: item('下載速度反映傳送資料的快慢，延遲則是資料來回所需時間；兩者不是同一回事。視像通話即使不需最大下載速度，也可能需要較低延遲和穩定連線。', hk5g, '香港 2020 年推出商用 5G，是新網絡服務面向用戶的一個例子。'),
      competition: item('用戶所在地如果只有部分營辦商的訊號良好，標價較低的方案未必較適合。比較時可先確認常用地點的覆蓋，再看合約期、流量限制和故障支援。', spectrum, '三間香港營辦商獲指配頻譜，說明建網涉及多個市場參與者。'),
      technology: item('通訊協定是一套共同規則，讓裝置知道如何傳送及接收資料。即使裝置由不同公司製造，也需要按共同規則配合。', ip, 'ARPANET 轉用 TCP/IP 展示共同協定對網絡互連的作用。'),
      policy: item('不同服務同時使用相近頻率可能互相干擾，因此主管機構需要安排頻譜用途和使用條件。取得頻譜後，營辦商仍要建設設備及遵守相關牌照要求。', spectrum, '香港通訊局的頻譜指配是特定地區和時間的例子。'),
      risk: item('線路損壞、設備故障或網絡升級失誤可能影響服務。即使有兩條線路，如果它們經過同一條管道，也可能受到同一事故影響。', rogers, '監管機構的報告檢視核心網絡架構與變更管理，顯示通訊中斷可能有多個相連因素。'),
      impact: item('連線可支援緊急資訊，但覆蓋不到或裝置不兼容，仍可能限制訊息接收。公共服務也需要其他傳播渠道。', alert, '香港系統使用流動網絡發布訊息；政府同時保留其他渠道發布資訊。'),
      metrics: item('資本開支通常發生在購置設備或建造設施時；營運開支則包括日常電力、維修等。比較公司時應看同一期間的收入與投資，並確認是否包括收購或一次性項目。', hktAnnual, '香港電訊年報分列業務收入及資本開支資料，可用來理解不同指標的用途。')
    },
    chip: {
      market: item('先分辨晶片要完成甚麼任務：計算機需要按指令運算，家電控制器則可能更重視成本及長期供貨。產品要求決定設計、測試和供應選擇，不能只看製程名稱。', intel, 'Intel 4004 起源於計算機客戶的具體需求，說明應用需要能引導晶片設計。'),
      competition: item('同一晶片訂單可能先由客戶提出功能，再由設計公司完成電路，交晶圓廠製造。若更換晶圓廠，客戶可能需要重新驗證設計和製程是否配合，因此交期與驗證能力也有價值。', intel, 'Busicom 提出計算機需要，Intel 開發晶片；這是客戶與供應商分工的例子。'),
      technology: item('可程式化處理器可透過指令執行不同工作，與只能完成固定操作的電路有所不同。晶片仍須配合記憶體和其他零件。', intel, '4004 展示將可程式化處理器整合到晶片的早期做法。'),
      policy: item('政府可能先作資助決定，再按工程進度或協議條件發放款項；企業也可能投入自己的資金。公告中的最高資助額、實際已付款項及廠房產量是三個不同概念。', chips, '美國 2024 年宣布資助，來源描述的是建廠計劃及資助安排，並非所有廠房已投產。'),
      risk: item('晶圓廠的設備及建廠需要長期投入，但客戶訂單可能隨產品需求變動。若產能已建成而訂單不足，固定支出仍可能持續，因此產能利用與財務安排很重要。', chips, '台積電亞利桑那項目反映大型建廠和政府支持，但其未來成本與需求仍要實際觀察。'),
      impact: item('評估新廠時，可分開看建造期與營運期：前者涉及工地及工作機會，後者涉及長期用水、電力和廢水處理。公司或政府預期的效益仍需用實際數據核對。', chips, '美國資助公告討論當地製造及工作機會；不能單憑公告推斷實際環境表現。'),
      metrics: item('計劃投資額表示企業預計為廠房及設備投入多少；政府資助是其中可能的資金來源。兩者都不是年度盈利，需再看投產時間、銷售收入及營運成本。', chips, '2024 年資助公告列出政府支持及計劃投資，這些數字不是工廠的已實現利潤。')
    },
    electronics: {
      market: item('把需求拆為購買時與使用後：拍攝功能可能影響選購，但電池壽命和維修成本會影響多年使用體驗。品牌亦可為不同預算的客戶設計不同產品組合。', iphone, 'Apple 的產品公告以相機控制和晶片功能介紹手機，但公告不能證明每個消費者都需要這些功能。'),
      competition: item('客戶買到產品後，軟件更新、維修渠道和零件供應仍影響使用年期。品牌提供哪些服務可能令兩部規格接近的產品，實際持有成本不同。', iphone, 'Apple 在發布會同時介紹相機、晶片及其他功能，顯示產品競爭包含多個部分。'),
      technology: item('一項相機功能不只需要鏡頭，還依賴感測器把光轉成訊號，以及處理器和軟件處理影像。若加入高解析度影片，也要考慮儲存、耗電和散熱。', iphone, 'iPhone 16 公告同時提到 A18 晶片及相機控制，展示多項技術整合。'),
      policy: item('廢電子產品可能含有需特別處理的物質；跨境運送和回收需要遵守適用規則。不同地方的要求和責任人未必相同。', epa, '美國執法案件記錄了回收聲稱與實際運送不符；這是具體案件，不可推斷所有回收商都如此。'),
      risk: item('產品生命週期不止生產與銷售，還包括退貨、維修和廢棄處理。選供應或回收商時，應核實承諾與實際做法。', epa, 'Total Reclaim 案件顯示，缺乏對回收去向的核實會帶來風險。'),
      impact: item('舊電子產品的外殼和金屬可能有回收價值，但某些部件亦可能含有有害物質。若拆解、儲存或運送方式不當，回收本身也可能帶來健康及環境問題。', epa, '美國環保局指出該案涉及含汞顯示器被運往香港處理。'),
      metrics: item('毛利先以銷售收入減去銷售成本；其後仍須支付研發和其他營運費用。若一家公司同時售賣硬件與服務，應先分清兩類收入及成本再比較。', appleAnnual, 'Apple 財務報表分開披露銷售與成本，不能只憑產品公告推算盈利。')
    },
    robotics: {
      market: item('先把任務拆開：焊接需要工具與精確位置，搬運則可能更重視負重和路線。若產品款式經常變動，重新編程與轉線所需時間亦會影響採購。', abb, 'ABB 的公告展示汽車生產對大型機械人的需求，不能推斷所有行業需要相同設備。'),
      competition: item('同一產線可能由機械人供應商提供設備，再由整合商連接夾具、感測器和安全設施。採購者要釐清故障時由誰支援，以及整條產線可否配合原有設備。', abb, 'ABB 向 BMW 車輛生產供應機械人，是設備供應商與使用者分工的例子。'),
      technology: item('關節控制手臂位置，末端工具則按任務更換，例如夾具或鑽具。若物件位置有偏差，系統可能需要量度及重新定位，不能只靠重複同一路徑。', mars, '毅力號把機械臂和科學儀器結合，用於火星研究任務。'),
      policy: item('風險評估要看正常操作、清潔、調校與維修，因人員在不同階段可能進入不同範圍。安全設施及程序是否足夠，須按場地和適用規則核實。', osha, '美國 OSHA 的 2023 年通知說明其舊指引被技術手冊取代；不能把舊版當成現行指引。'),
      risk: item('停機後，團隊要判斷故障出在機械、感測、電源還是控制程式。若備件或維修人員需要長時間到場，產線恢復時間也會受影響。', mars, 'NASA 的火星任務需要機械臂與科學儀器等部件配合；這不代表系統永不故障。'),
      impact: item('部分員工可能由手動重複動作轉為監察、調校或維修；這些工作需要不同訓練。就業及安全結果取決於企業如何重新安排工作，不能單憑設備數量判斷。', abb, '汽車工廠採用機械人是生產方式改變的例子；公告本身不能證明員工人數如何變化。'),
      metrics: item('估算回收期時，可先用初期總投入除以每年預期淨節省，再檢查節省是否扣除維修和培訓。公共科研任務的目標可能是取得科學資料，並非銷售回報。', marsCost, 'NASA 的數字是建造與發射任務的投入，不能當成單一機械臂售價。')
    },
    aerospace: {
      market: item('航空公司採購客機通常關心載客、使用成本和維修支援；科研機構購買火星發射服務則關心載荷和任務窗口。兩類客戶的成功標準和採購程序可能不同。', faa, 'NASA 為火星任務購買發射服務，是政府機構作為航天服務客戶的例子。'),
      competition: item('整合商需把發動機、控制及通訊等不同供應商的部件接成可運作系統。單一部件即使符合規格，接入後仍要檢查介面和整體表現。', faa, 'NASA 的合約把發射與整合等服務列入範圍，顯示客戶需要多項配合。'),
      technology: item('火箭、指令艙和登月艙要在不同階段完成不同工作，交接時也要保持通訊和導航。這種系統整合需要逐項測試接駁和操作程序。', apollo, '阿波羅 11 號使用不同艙體及系統完成登月與返回。'),
      policy: item('適航管理可包括設計審查、維修、檢查及運行條件，具體措施由相關主管機構決定。某次針對指定機型的處置不代表所有飛機都受同一限制。', faa737, '美國 FAA 當時要求特定機型檢查並限制擴產；措施只適用於公告所述情況。'),
      risk: item('檢查可能發現需要修復的問題，令飛機暫時不能投入服務；持續營運還要有維修人員和備件。製造商和營辦商因此都要管理安全與交付的關係。', faa737, 'FAA 在 2024 年事件後加強生產監督並要求檢查，說明產品品質問題可能影響營運。'),
      impact: item('公共科研任務可以產生科學資料和工程知識，但資金同時有其他可用用途。評估時要列明任務目標及投入，避免把科學成果直接等同商業收入。', mars, '毅力號任務以火星探測為目標，屬公共研究項目，不能以一般商品銷售量衡量。'),
      metrics: item('一份發射合約可能涵蓋火箭、整合、追蹤等項目，卻不包括整艘探測器的全部研發費。比較開支前，須先核對涵蓋範圍、期間及是預算還是實際支出。', faa, 'NASA 的發射合約金額包含服務及支援項目，不是整個火星任務的全部成本。')
    },
    materials: {
      market: item('材料選擇往往要同時滿足幾個條件：小型電子產品可能重視重量及可充電，汽車則有不同的容量和安全需要。同一材料的實驗結果不能直接代表所有用途可行。', lithium, 'Sony 早期可充電鋰離子電池應用於小型電子產品；用途會影響材料選擇。'),
      competition: item('客戶更換材料前，可能要在原有設備上試產並檢查產品壽命。若新材料性能較好但供應不穩或加工方式改變，仍會增加採購及驗證成本。', lithium, '鋰電池發展涉及多名研究人員及 Sony 產品化，展示研究與商業應用的不同角色。'),
      technology: item('電池的正極和負極使用不同材料；材料改變可能影響穩定性及能儲存多少能量。研究者還需檢查反覆充放電後的表現，才能評估實用性。', lithium, '能源部記錄電極研究及 Sony 的可充電電池，說明材料研究與產品之間的聯繫。'),
      policy: item('政府資助可降低企業或研究機構的部分前期投入，但獲選項目仍有條件及執行時間。應區分宣布資助、項目投運和實際回收量。', battery, '美國能源部的資助機會是 2023 年的政策例子，須與香港規則分開。'),
      risk: item('材料的供應風險可能來自上游開採或加工集中，而不只取決於某個供應商的售價。回收有機會提供另一來源，但收集、分揀和再處理都需要配合。', battery, '能源部資助機會針對電池收集與再處理，反映回收供應鏈需要投入。'),
      impact: item('電池用完後若能安全收集及回收，部分材料可能再用；但收集和處理也要消耗資源。判斷效益時應比較實際回收方法和替代處理方式。', battery, '電池回收資助把使用後的處理納入供應鏈考慮，並非證明所有電池都已回收。'),
      metrics: item('研發開支是某段時間的成本，可用來觀察公司投入，但未直接顯示每項新產品的收入。年報中集團數字可能包含多個業務，不能全數當成單一材料的費用。', basfAnnual, 'BASF 年報把研發費用列為一項指標；研究金額不能直接代表新材料的銷售或利潤。')
    },
    sensors: {
      market: item('手機相機需要在有限空間內捕捉畫面；工業設備可能要在震動或高溫環境下長期量度。兩者的採購要求不同，單看感測器尺寸或像素並不足夠。', sony, 'Sony 公告把 LYTIA 720 定位於手機主鏡頭，展示按用途設計產品。'),
      competition: item('比較兩個影像感測器時，應確認光線、拍攝速度及測試方法是否一致。供應商提供的規格有助篩選，但實際成像亦受鏡頭和後續處理影響。', sony, 'Sony 列出該感測器的規格及與舊型號比較的條件；這是公司測試，不代表所有產品結果。'),
      technology: item('影像感測器先把光轉成電訊號，再由轉換電路變成可供系統處理的數據。光線不足時，訊號與雜訊的差異會影響可辨識的細節。', sony, 'Sony 公告介紹影像感測與訊號轉換電路，用於手機攝影。'),
      policy: item('校準是把儀器讀數與可追溯的參考比較並記錄結果，並非保證之後永不出錯。不同用途可能要求不同校準頻率和容許誤差。', calibration, 'NIST 的校準服務可協助量度儀器特性，但服務不等於每個地區的法定要求。'),
      risk: item('加速度計若安裝方向偏差，不同方向的運動可能互相影響讀數。當系統再用讀數計算速度時，誤差可能累積，因此安裝與測試都很重要。', accel, 'NIST 發現不同實驗室的對準情況會影響三軸加速度計結果。'),
      impact: item('感測數據可能用於觸發警報或輔助判斷；錯誤讀數可能導致漏報或不必要的警報。若還收集人的位置和活動，應清楚界定誰可使用資料。', accel, 'NIST 說明加速度計廣泛用於車輛及醫療等產品，並提醒量度誤差的重要性。'),
      metrics: item('靈敏度描述輸入改變時輸出的反應，還要連同測試頻率及不確定度解讀。校準費用、維修與重新測試亦可能影響設備的長期使用成本。', calibration, 'NIST 提供加速度計校準服務，以特定測試條件量度靈敏度等表現。')
    },
    solar: {
      market: item('衛星需要在軌道上取得電力，屋頂項目則要考慮住戶用電與電網接駁。即使都使用光伏組件，工作環境、安裝方式和衡量效益的方法亦不同。', vanguard, '先鋒一號展示光伏早期的太空供電用途，不能直接推算屋頂系統回報。'),
      competition: item('一個報價可能包含安裝、保養和檢查，另一個可能只包含組件。比較時要先確認服務範圍，再估算多年維修及設備更換費用。', fit, '香港上網電價計劃涉及電力公司和系統申請人，能否受惠要看實際資格與安排。'),
      technology: item('光伏電池輸出會隨照射條件變化；組件如何連接和系統如何使用電力，也會影響設計。衛星供電與家庭交流電系統的配置不一定相同。', vanguard, '先鋒一號使用太陽能為衛星供電，展示光伏可在特定環境提供電力。'),
      policy: item('香港上網電價涉及申請、接駁和特定價格安排；計劃條件可隨時間改變。應區分是否合資格、何時開始計算，以及實際收到多少款項。', fit, '香港的計劃介紹列出申請條件及電力公司安排；規則可能更新。'),
      risk: item('發電量少於估計可能來自遮擋、設備故障或天氣差異；維修期間亦可能減少發電。要評估投資風險，應把不同發電情況和費用列為假設。', fit, '上網電價屬特定政策安排，申請人仍需核對系統和電力公司的實際條件。'),
      impact: item('光伏組件退役後可能進入再用、拆解或廢棄處理，每種方式都有運輸和處理成本。生命週期分析要把製造、使用與退役放在同一範圍比較。', pvRecycle, '美國能源部於 2021 年徵詢光伏退役和回收問題，顯示使用後處理也要規劃。'),
      metrics: item('千瓦是功率，千瓦時是某段時間產生或使用的電量；兩者不能互換。估算上網收入時要使用實際電量及適用價格，再扣除成本才可估計淨收益。', fit, '香港上網電價按特定安排收費；實際回報仍取決於合約、發電及成本。')
    }
  });
})();

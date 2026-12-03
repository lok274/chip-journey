(() => {
  const caseOf = (title, date, description, sourceTitle, sourceUrl) => ({title,date,description,sourceTitle,sourceUrl});
  const item = (explanation, source, lesson) => ({explanation,caseStudy:{...source,lesson}});
  const tourismArrivals = caseOf('香港訪客與過夜資料','2023','香港旅遊發展局於 2024 年公布 2023 年初步數據，全年訪港人次約 3,400 萬，約一半為過夜旅客。','香港旅遊發展局：2023 年初步訪客數據','https://www.discoverhongkong.com/content/dam/dhk/intl/corporate/newsroom/press-release/hktb/2024/01-2023-Full-Year-Arrivals-E.pdf');
  const hilton = caseOf('Hilton 的酒店收益與加盟','2023','Hilton 的 2023 年年報列出酒店管理及加盟收費，並披露可比較酒店的入住率、平均房價與每間可供出租客房收入。','Hilton：2023 年年報','https://www.sec.gov/Archives/edgar/data/1585689/000158568924000027/hlt-20231231.htm');
  const hiltonKey = caseOf('Hilton 手機房間鑰匙','2015','Hilton 指出，2015 年在其會員應用程式引入 Digital Key，讓部分住客可使用手機開房門。','Hilton：房間進出方式的演變','https://stories.hilton.com/hilton-history/room-access-through-the-years');
  const hotel = caseOf('香港旅館發牌制度','2020-06-11','香港《旅館業條例》修訂在 2020 年獲立法會通過，以加強發牌制度及執法，並於 2020 年 12 月生效。','香港政府：旅館業條例修訂','https://www.info.gov.hk/gia/general/202007/10/P2020070900434p.htm');
  const covid = caseOf('疫情對旅遊的衝擊','2020','聯合國 2021 年可持續發展目標報告指出，2020 年全球國際旅客人次較 2019 年大幅下降，旅遊業受到疫情嚴重影響。','聯合國：2021 年可持續發展目標報告','https://unstats.un.org/sdgs/report/2021/Goal-08/');
  const walmart = caseOf('Walmart 網購與門店自取','2024','Walmart 在 2024 財年年報介紹其網上購物、門店自取與送貨服務，並披露該財年的銷售收入。','Walmart：2024 財年年報','https://corporate.walmart.com/content/dam/corporate/documents/newsroom/2024/04/25/walmart-releases-2024-annual-report-and-proxy-statement/walmart-inc-2024-annual-report.pdf');
  const walmartPackaging = caseOf('Walmart 網購包裝計劃','2023-06-01','Walmart 宣布調整美國網購包裝，包括轉用紙質郵寄袋、調整包裝箱尺寸及提供合併運送選項；公告中的減廢數字屬預計效果。','Walmart：減少網購包裝廢物','https://corporate.walmart.com/news/2023/06/01/walmart-doubles-down-on-reducing-waste-to-create-more-sustainable-omnichannel-fulfillment-network');
  const amazon = caseOf('Amazon Prime 訂閱和解','2025','美國聯邦貿易委員會表示，2025 年的和解處理了其對 Amazon Prime 加入及取消流程的指控，並要求改變相關做法。','美國聯邦貿易委員會：Amazon Prime 和解','https://www.ftc.gov/news-events/news/press-releases/2025/09/ftc-secures-historic-25-billion-settlement-against-amazon');
  const netflixAds = caseOf('Netflix 廣告訂閱方案','2022-10-13','Netflix 宣布將在部分國家推出收費較低、含廣告的訂閱方案；各地價格和內容安排並不相同。','Netflix：含廣告方案公告','https://about.netflix.com/en/news/announcing-basic-with-ads-us');
  const netflixReport = caseOf('Netflix 的付費會員和收入','2023','Netflix 的 2023 年年報比較串流收入、平均付費會員數及每位付費會員的平均月收入。','Netflix：2023 年年報','https://www.sec.gov/Archives/edgar/data/1065280/000106528024000030/nflx-20231231.htm');
  const netflixCaption = caseOf('Netflix 字幕爭議','2012','美國司法部在一宗涉及 Netflix 串流影片字幕的案件中提交意見，案件討論殘障人士取得服務的問題。','美國司法部：2014 財政年度文件','https://www.justice.gov/sites/default/files/jmd/legacy/2014/05/11/crt-justification.pdf');
  const mcd = caseOf('McDonald’s 直營及加盟餐廳','2023','McDonald’s 的 2023 年年報分別披露直營餐廳銷售及相關費用，也列出加盟餐廳收入。','McDonald’s：2023 年年報','https://corporate.mcdonalds.com/content/dam/sites/corp/nfl/pdf/2023%20Annual%20Report_vf.pdf');
  const onions = caseOf('美國洋蔥食源性疾病調查','2024','美國食品及藥物管理局在 2024 年調查與部分 McDonald’s 餐廳洋蔥有關的大腸桿菌疫情，並記錄供應商召回。','美國 FDA：洋蔥疫情調查','https://www.fda.gov/food/outbreaks-foodborne-illness/outbreak-investigation-e-coli-o157h7-onions-october-2024');
  const fashionSafety = caseOf('孟加拉成衣廠安全協議','2013','Rana Plaza 建築物倒塌後，歐盟、孟加拉政府及國際勞工組織在 2013 年推動改善成衣業工廠安全及勞工權益的協議。','國際勞工組織：成衣業安全協議','https://www.ilo.org/resource/news/ilo-eu-bangladesh-government-adopt-new-compact-garment-factory-safety');
  const fashionAssess = caseOf('孟加拉工廠安全檢查','2023','國際勞工組織在 Rana Plaza 事件十周年回顧中，記錄其後針對出口成衣廠的安全評估和整改。','國際勞工組織：Rana Plaza 十年回顧','https://webapps.ilo.org/infostories/en-GB/Stories/Country-Focus/rana-plaza.html');
  const nike = caseOf('Nike 銷售、庫存與毛利','2023','Nike 2023 財年年報披露直銷收入，並說明促銷、產品及物流成本對毛利率的影響。','Nike：2023 財年年報','https://www.sec.gov/Archives/edgar/data/320187/000032018723000039/nke-20230531.htm');
  const looper = caseOf('H&M 舊衣分揀與回收','2023','H&M 集團披露與 REMONDIS 於 2023 年成立 Looper Textile Co.，處理舊衣分揀及再使用、回收相關工作。','H&M 集團：衣物收集','https://hmgroup.com/sustainability/circularity-and-climate/recycling/');
  const fps = caseOf('香港轉數快啟用','2018','香港金管局於 2018 年推出轉數快，讓參與銀行和電子錢包提供跨機構付款服務。','香港金管局：轉數快','https://www.hkma.gov.hk/chi/key-functions/international-financial-centre/financial-market-infrastructure/faster-payment-system-fps/');
  const fpsStats = caseOf('轉數快登記及跨境連接','2024','金管局在 2024 年回顧指出，轉數快登記數量截至 2023 年底達 1,360 萬，並在 2023 年連接泰國 PromptPay；登記數不是獨立用戶數。','香港金管局：轉數快五周年回顧','https://www.hkma.gov.hk/eng/news-and-media/insight/2024/03/20240327/');
  const fpsFraud = caseOf('轉數快可疑識別代號警示','2023','金管局資料記錄轉數快於 2023 年引入可疑識別代號警示，使用者在付款前可能收到相關風險提示。','香港金管局：轉數快五年發展','https://www.hkma.gov.hk/media/eng/publication-and-research/quarterly-bulletin/qb202403/fa2.pdf');
  const financePolicy = caseOf('香港金融產品銷售監管','2025','香港證監會及金管局在 2025 年公布對恒生銀行金融產品銷售操守的紀律行動。','香港金管局及證監會：紀律行動公告','https://www.hkma.gov.hk/eng/news-and-media/press-releases/2025/01/20250127-4/');
  const bankLiquidity = caseOf('國際清算銀行分析流動性風險','2024','國際清算銀行 2024 年的演說討論銀行在市場波動時可能面對的流動性問題。','國際清算銀行：銀行流動性','https://www.bis.org/speeches/20240523-banks-liquidity-volatile-macroeconomic-and-market-environments');
  const bankReport = caseOf('香港銀行貸款質素報告','2026-03','香港金管局 2026 年 3 月報告列出分類貸款佔總貸款的比率，並在附註說明分類定義。','香港金管局：2026 年 3 月半年度報告','https://www.hkma.gov.hk/media/eng/publication-and-research/bulletin/202603/E_Half-yearly_202603.pdf');
  const elderlyATM = caseOf('香港長者友善銀行服務指引','2026-01-21','香港金管局在 2026 年的通函介紹銀行公會長者友善銀行服務指引，涵蓋數碼可及性、實體設施及客戶教育等範疇。','香港金管局：長者友善銀行服務指引通函','https://brdr.hkma.gov.hk/eng/doc-ldg/docId/getPdf/20260120-2-EN/20260120-2-EN.pdf');
  const paypal = caseOf('PayPal 交易額與費用','2023','PayPal 的 2023 年年報披露總支付額、收入及交易費用，並說明不同產品組合對費用率的影響。','PayPal：2023 年年報','https://www.sec.gov/Archives/edgar/data/1633917/000163391724000024/pypl-20231231.htm');
  const ehkd = caseOf('數碼港元首輪先導計劃','2023-05-18','香港金管局啟動首輪數碼港元先導計劃，測試多種可能用途；當時尚未決定是否推出。','香港金管局：數碼港元先導計劃','https://www.hkma.gov.hk/eng/news-and-media/press-releases/2023/05/20230518-4/');
  const mediation = caseOf('香港調解程序指引','2010','香港司法機構指出，關於調解的實務指引於 2010 年 1 月生效，並設立調解資訊辦事處協助訴訟各方。','香港司法機構：調解資訊辦事處文件','https://mediation.judiciary.hk/en/doc/Mediation%20Information%20Office_Eng.pdf');
  const feeAward = caseOf('美國法院審視律師工時','2023-08-25','美國第五巡迴上訴法院在 Hoenninger 訴 Leasing Enterprises 的費用爭議中，說明可按合理工時與合理時薪計算費用，再考慮其他因素。','美國第五巡迴上訴法院：裁決','https://www.ca5.uscourts.gov/opinions/unpub/22/22-50765.0.pdf');
  const falseCases = caseOf('Mata 訴 Avianca 虛構判例','2023','美國聯邦法院在 Mata v. Avianca 案的 2023 年裁決中，處理律師提交由人工智能生成的虛構判例及相關制裁。','美國聯邦法院：制裁裁決','https://ctd.uscourts.gov/sites/default/files/Mata-v.-Avianca.pdf');
  const ifrs = caseOf('IFRS 15 收入準則','2014','國際會計準則理事會於 2014 年發布 IFRS 15，為與客戶合約有關的收入確認提供框架。','IFRS 基金會：IFRS 15','https://www.ifrs.org/supporting-implementation/supporting-materials-by-ifrs-standards/ifrs-15/');
  const xbrl = caseOf('美國 XBRL 財務申報','2009','美國證券交易委員會在 2009 年採用互動財務資料規則，要求適用企業以 XBRL 格式提供資料，並按當時安排分階段實施。','美國證券交易委員會：互動財務資料規則','https://www.sec.gov/rules-regulations/2009/04/interactive-data-improve-financial-reporting');
  const audit = caseOf('香港審計質量報告','2026-06-17','KPMG 公布其香港 2025 年審計質量報告及加強質量管理的計劃；這是機構對自身措施的披露。','KPMG：香港審計質量報告','https://kpmg.com/cn/en/media/press-releases/2026/06/kpmg-strengthens-system-of-quality-management-framework-to-drive-continuous-audit-quality-improvement-in-hk.html');
  const quality = caseOf('美國審計質量執法','2019','美國證券交易委員會在 2019 年公布對 KPMG 的執法和解，涉及其人員使用被挪用的審計檢查資料及培訓考試作弊。','美國證券交易委員會：KPMG 執法行動','https://www.sec.gov/newsroom/press-releases/2019-95');
  const cash = caseOf('IFRS 對現金流資料的說明','2016','英國財務報告局在 IFRS 基金會公開的 2016 年討論文件中，討論如何改善現金流量表提供的資訊。','IFRS 基金會：現金流量表討論文件','https://www.ifrs.org/content/dam/ifrs/meetings/2016/july/asaf/primary-financial-statements-improving-statement-of-cash-flow/ap4a-discussion-paper-frc.pdf');
  window.IndustryAngleDetails = Object.assign(window.IndustryAngleDetails || {}, {
    tourism: {
      market:item('需求不只取決於到訪人數，還要分辨過夜與即日旅客。過夜旅客通常會使用住宿，兩類旅客的消費結構和行程也可能不同。',tourismArrivals,'同一份統計將旅客分組，有助酒店及商戶考慮各自的需求；人次不等於房晚數。'),
      competition:item('酒店品牌可提供訂房、會員及管理服務，業主可能另行持有物業。比較時要看住客感受，也要理解品牌與業主的合作及收費。',hilton,'Hilton 的年報呈現加盟和管理收入，顯示酒店品牌未必擁有每一間酒店。'),
      technology:item('線上訂房方便比較，但系統要同步房間是否可售、價格與取消條款。住客入住後，手機鑰匙亦須配合門鎖及客戶服務。',hiltonKey,'手機鑰匙提供另一種進房方式，但設備是否支援及故障時如何處理仍須核對。'),
      policy:item('住宿政策關乎住客安全、處所用途及附近居民。發牌要求和條例會變，經營者應向所在地主管部門查核當時的要求。',hotel,'香港的例子顯示政府會因安全及無牌經營問題調整制度，不能直接套用到其他地方。'),
      risk:item('酒店部分成本即使房間空置仍要支付，例如租金和某些固定人手。當出行突然受限制時，收入下跌可能比成本減少更快。',covid,'疫情是一個重大需求衝擊的歷史例子；不能由一次事件預測每次淡季的跌幅。'),
      impact:item('旅客在住宿、餐飲和交通的消費可流向不同本地行業，但消費金額不是居民所得的純利。規劃仍要考慮交通容量、居民及資源使用。',tourismArrivals,'旅發局區分過夜與即日旅客，有助思考不同旅客可能使用哪些本地服務。'),
      metrics:item('房晚是可出租房間乘以天數；RevPAR 是客房收入除以可供出租房晚。它會受入住率和房價共同影響，但未扣除所有營運支出。',hilton,'年報同列入住率、平均房價和 RevPAR，可一起判斷變動來源；這些指標不等於利潤。')
    },
    retail: {
      market:item('顧客對選購、取貨和送貨的要求可能不同。企業要看網上訂單是否能按所承諾方式交付，而非只看網站訪問量。',walmart,'Walmart 把門店自取與送貨列入零售服務，展示不同渠道可服務不同需要。'),
      competition:item('零售競爭包括選品、價格、便利和售後，不同商戶的資源亦不同。擁有門店可能有利就近取貨，但租金及人手是需要管理的成本。',walmart,'其年報把門店、網購和履行服務放在同一策略中；不能單憑公司規模推斷每位顧客都受惠。'),
      technology:item('網上接單後，存貨記錄、揀貨及運送狀態需要配合。若記錄不同步，系統顯示有貨也可能無法履行訂單。',walmart,'Walmart 年報描述網上購物與門店自取，讓讀者想像訂單系統和門店庫存之間的連接。'),
      policy:item('訂閱、付款及取消流程須按當地消費者規則設計。是否合規要看具體介面、事實及適用制度，並非所有網購安排都相同。',amazon,'美國 2025 年的和解說明加入及取消流程可能引起監管問題；它並不自動代表香港適用同一規則。'),
      risk:item('庫存積壓會佔用資金，缺貨則可能失去銷售；預測太早或太晚均有代價。大型零售商亦在年報說明資訊系統和商品供應等風險。',walmart,'Walmart 的年報同時披露業務和風險因素，說明分析銷售渠道時也要查看其依賴的系統。'),
      impact:item('零售為社區提供商品與工作，但商品取得方式也會影響交通和包裝。較少的包裝要同時考慮保護商品及運輸安排。',walmartPackaging,'這是公司宣布的措施及預期效果，不能直接當作已達成的減廢結果。'),
      metrics:item('毛利要先扣除商品銷售成本，但未扣除租金、人手等全部費用。比較前要確認期間、業務範圍及銷售成本的計算方式。',walmart,'Walmart 在年報披露收入和銷售成本等不同項目，提醒讀者不要把收入當作利潤。')
    },
    media: {
      market:item('同一內容可以透過不同方案、價格和渠道接觸觀眾。較低價格可能吸引某些客戶，但廣告時間及內容權利也會影響選擇。',netflixAds,'2022 年 Netflix 公布含廣告方案，是針對不同付費偏好設計服務的一個例子。'),
      competition:item('平台競爭不只看訂閱費，還包括內容、裝置支援及使用體驗。製作方與平台可能合作，但內容授權及收益分配需由合約決定。',netflixAds,'Netflix 同時介紹含廣告和其他方案，顯示平台可用不同組合爭取觀眾。'),
      technology:item('串流服務涉及裝置、網絡、播放和廣告投放；任何一環不穩定都可能影響體驗。技術功能可擴展服務，但也需要測試與維護。',netflixAds,'Netflix 公告列出含廣告方案可使用的裝置和限制；這是當時特定市場的安排。'),
      policy:item('作品的製作與公開播放可能涉及不同權利；取得一種用途授權，不代表所有地區或平台都可使用。無障礙要求亦依所在地及個案而異。',netflixCaption,'美國字幕案件展示媒體服務的法律問題；其他地區是否適用相同要求要另查。'),
      risk:item('平台可能在訂閱收入到手之前，先承諾內容製作或授權費用。觀眾未必接受每部作品，內容支出及收入也不一定同步。',netflixReport,'Netflix 年報披露內容承諾和串流收入，讓讀者比較內容投入與收入風險。'),
      impact:item('字幕、語音描述和易操作介面可影響不同觀眾能否使用服務。提高可及性需要校對和維護，不能只看是否提供一個按鈕。',netflixCaption,'美國字幕案件反映部分觀眾對串流內容可及性的需要；案件不等同所有地區相同規則。'),
      metrics:item('會員數、每位會員平均收入與內容成本回答不同問題。會員增加不一定代表每位會員收入增加，也不能單獨判斷盈利。',netflixReport,'2023 年年報同時解釋付費會員及平均月收入的變化，示範需要一起看指標。')
    },
    'food-service': {
      market:item('餐飲收入來自實際售出的食物或服務，不同餐時及渠道的客群可不同。需求高峰需要配合人手、食材和能處理的訂單數量。',mcd,'年報列出直營及加盟業務，提醒讀者不能把餐廳銷售和品牌公司收入混為一談。'),
      competition:item('餐廳可以靠地點、食物品質、速度和價格競爭。加盟店使用共同品牌時仍需經營日常餐廳，合約安排亦會影響成本和責任。',mcd,'McDonald’s 年報分列直營和加盟收入，展示同一品牌可由不同經營者提供服務。'),
      technology:item('系統可記錄訂單和協助安排營運，但紀錄必須準確，食材來源及衛生仍要人工管理。工具減少某些重複工作，並不自動消除食品風險。',onions,'FDA 調查利用供應及流行病學資料追查洋蔥，顯示可追溯資料對調查的作用。'),
      policy:item('食品安全規則涵蓋製備、儲存及供應等環節，實際責任視地區與事實而定。召回與調查是處理已知或懷疑風險的不同步驟。',onions,'2024 年美國事件涉及供應商召回和多部門調查，不能把當時安排當作其他地區的法律。'),
      risk:item('即使餐廳本身備料流程良好，上游食材問題仍可能影響多個地點。停用、替換或召回需要核實來源與時間，亦可能影響供應和信任。',onions,'FDA 記錄洋蔥疫情及召回，說明供應鏈問題可影響餐飲服務；應留意調查期間資訊會更新。'),
      impact:item('餐飲服務與公共健康有關，食品事件可能影響顧客及社區。保護安全和減少浪費都重要，但不能為避免浪費而繼續供應不安全食物。',onions,'FDA 對事件的調查及召回記錄，說明追查食物來源對公眾健康的重要性。'),
      metrics:item('食材成本率只涵蓋部分成本；租金、工資、設備及服務費亦可能影響結果。應比較相同期間及同一經營模式的收入和成本。',mcd,'年報分別列出直營銷售及餐廳費用，示範分析前要先理解數字範圍。')
    },
    fashion: {
      market:item('服裝需求受用途、尺碼、季節及價格影響，不同渠道的需求亦可能不同。品牌在決定生產數量時，需要權衡缺貨與剩餘庫存。',nike,'Nike 的年報分列直銷等收入，可用來了解品牌如何透過不同渠道接觸顧客。'),
      competition:item('設計、品質、渠道和交貨速度可成為競爭因素，但加快生產並不保證品質。品牌亦要考慮供應商是否有能力在合適條件下交貨。',nike,'Nike 年報解釋直銷與產品組合，說明銷售方式會影響品牌的經營結果。'),
      technology:item('回收通常包括收集、分揀及選擇再用或回收途徑；不同纖維組合會影響可行性。收集衣物並不等於每件都會變回新衣。',looper,'Looper 的例子說明分揀是處理舊衣的其中一環；不能推斷全部衣物都已循環再造。'),
      policy:item('國際服裝供應鏈涉及多個地方的勞工及建築安全制度。品牌可有採購要求，但不能用品牌承諾代替工廠所在地的法律及實際檢查。',fashionSafety,'2013 年的協議顯示政府和國際機構可協調改善工廠安全；具體執行情況需另行查證。'),
      risk:item('供應中斷、工廠安全和庫存積壓都會影響交貨。即使產品售價有競爭力，嚴重事故仍可能造成人命、社會和營運損失。',fashionSafety,'Rana Plaza 後的行動顯示安全風險不能只用交期和價格衡量。'),
      impact:item('衣物生產帶來就業，同時涉及工作條件與資源使用。評估改善需看檢查、整改及後續追蹤，不能只看宣傳口號。',fashionAssess,'國際勞工組織的十年回顧整理了檢查與整改，有助分辨政策承諾和實際行動。'),
      metrics:item('庫存是未售出商品的價值；周轉需要結合一定期間的成本與平均庫存。大幅折扣可能加快銷售，同時壓低毛利。',nike,'Nike 年報將促銷清理庫存與毛利率變動一起解釋，說明銷售量與利潤並非同一概念。')
    },
    finance: {
      market:item('不同客戶需要存款、付款或融資等不同服務。銀行及市場機構的功能有所分別，客戶需要按產品條款選擇。',fps,'轉數快讓參與銀行及電子錢包提供跨機構付款，是特定支付需求的例子。'),
      competition:item('金融服務可以在費用、服務渠道、速度和客戶支援方面競爭。不同機構也可能共用支付基礎設施，合作與競爭可以同時存在。',fps,'參與機構透過共同支付系統連接客戶；系統不代表所有參與者的收費和服務相同。'),
      technology:item('付款指示要經相關系統處理，參與機構再向付款人及收款人提供服務。應確認實際到帳及相關規則，不能把所有金融產品都當成即時付款。',fps,'轉數快在 2018 年啟動，並於 9 月 30 日全面投入服務，展示支付基礎設施的作用。'),
      policy:item('不同金融產品可能涉及不同監管責任，銷售時也要看風險披露及客戶情況。監管結果應以相關機構公布的範圍和時期為準。',financePolicy,'2025 年香港監管行動說明銷售及披露做法可以受到審查；這是特定個案。'),
      risk:item('銀行可持有長期貸款，同時面對較早到期或可提取的資金。即使資產賬面價值高，若不能及時變現，也可能出現流動性壓力。',bankLiquidity,'國際清算銀行討論市場波動和銀行流動性，說明資產與負債的時間安排值得留意。'),
      impact:item('支付系統可讓不同參與機構之間更容易轉帳，但沒有手機、網絡或數碼技能的人不一定同樣受惠。制度設計及其他服務渠道都會影響可及性。',elderlyATM,'香港長者友善銀行服務指引涉及數碼及實體渠道，說明服務設計應考慮不同使用者的需要。'),
      metrics:item('分類貸款比率把按特定標準分類的貸款與總貸款比較，反映信貸質素的一個面向。它不是盈利率或流動性比率，跨地區比較前要核對定義。',bankReport,'金管局報告的資產質素表及附註提供一個有時間和地區界限的實際指標例子。')
    },
    fintech: {
      market:item('商戶需要收款，消費者需要方便安全地付款；提供技術的平台可服務其中一方或雙方。是否採用還取決於設備、費用及支持的付款方式。',fps,'轉數快透過參與銀行及電子錢包連接使用者，展示支付基礎設施如何回應需求。'),
      competition:item('支付平台和銀行可能提供互補服務，也可能在使用體驗或費用上競爭。選擇服務應看合約、接入方式、支援及後續處理。',fpsStats,'轉數快與泰國 PromptPay 連接，展示跨機構及跨地區協作，但不保證所有付款均適用。'),
      technology:item('數碼付款由介面、網絡及參與機構共同支援，測試環境的功能不等於已普遍推出。技術也要配合安全及清算安排。',ehkd,'數碼港元首輪是先導測試，而不是當時已決定向公眾發行。'),
      policy:item('監管會看實際活動，例如收款、存款或支付工具，而不是只看公司自稱科技企業。不同地區和試驗範圍可能有不同要求。',ehkd,'金管局的先導計劃有指定參與者和測試範圍；試驗安排不代表對所有產品免除要求。'),
      risk:item('用戶可能向錯誤或涉及詐騙的帳戶付款，平台亦可能中斷。警示可幫助用戶作判斷，但不是保證能識別所有風險。',fpsFraud,'2023 年可疑識別代號警示以已知資料提醒用戶；沒有警示不等同付款零風險。'),
      impact:item('更方便的支付可減少部分人的轉帳步驟，但仍要關注不能使用相關設備的人。防詐資訊、清晰介面和替代渠道都有助使用者。',fpsFraud,'轉數快加入付款風險警示，顯示便利和保障使用者需要一起考慮。'),
      metrics:item('支付額是透過平台處理的款項總額，通常不是平台收入。每筆服務費、付款處理成本和損失會影響最終結果。',paypal,'PayPal 年報分列支付量、收入及交易費用，說明高交易額不能直接當成利潤。')
    },
    legal: {
      market:item('有人需要法律協助時，需求可能是理解文件、協商或進行訴訟。不同程序和服務提供者的工作範圍及費用可以不同。',mediation,'香港司法機構設立調解資訊辦事處，展示爭議處理不一定只有法院判決一條途徑。'),
      competition:item('調解、協商和訴訟有不同程序及可能結果，不應只以價格或速度比較。是否適用取決於合約、事實和各方意願。',mediation,'香港調解指引讓訴訟各方了解相關程序，但不保證每宗案件都能達成協議。'),
      technology:item('生成式工具可協助整理資料，但可能生成不存在的判例或錯誤引文。專業人員仍須查看原文、法院及適用司法管轄區。',falseCases,'美國法院的真實裁決顯示，未核對 AI 生成的判例可能帶來嚴重後果。'),
      policy:item('專業責任會受所在地法院規則和執業制度約束。使用科技不會自動免除核實文件和引文的責任。',falseCases,'Mata 案是美國法院按當地規則處理的個案，不代表香港會有相同裁決。'),
      risk:item('事實、證據、時限和程序都可能影響法律工作。引用相似案件前，要核對它是否真實、仍有效及對本地法院有何作用。',falseCases,'該案涉及虛構判例，展示研究結果若沒有查證會損害案件處理。'),
      impact:item('有些人不熟悉法律程序或難以負擔費用，因此清楚的資訊和適合的服務途徑重要。是否有資格取得任何援助仍需按相關制度核查。',mediation,'香港司法機構提供調解資訊服務，展示向公眾解釋程序的一個途徑。'),
      metrics:item('工作時間可用來估算某項服務投入，但是否可計費須看合約。專業品質、結果及客戶能否理解意見，不能只憑工時計量。',feeAward,'美國法院的費用裁決會審視工時和時薪是否合理；這個特定程序不能直接當成香港收費規則。')
    },
    accounting: {
      market:item('企業需要記錄交易、編製報表，某些情況亦需要獨立審計。會計及審計工作的目的不同，服務範圍應在委託時釐清。',ifrs,'IFRS 15 是收入確認框架的一例，企業需要理解交易是否及何時符合適用要求。'),
      competition:item('審計服務涉及品質管理、專業能力和獨立性。報價較低不能單獨證明服務更好，亦不代表能忽略應做的審計工作。',audit,'KPMG 的香港報告介紹其品質管理措施，但機構自行披露並不保證每項工作都沒有問題。'),
      technology:item('工具可整理交易或標出異常，但資料不完整仍可能產生錯誤結果。專業人員要核對憑證，並理解系統如何處理數據。',xbrl,'XBRL 讓適用報表資料可以機器讀取和分析，但資料格式本身不能保證原始數字正確。'),
      policy:item('財務報告準則說明交易何時及如何列報，但適用與否要看地區、實體和準則版本。準則的發布與在某個地區生效是不同問題。',ifrs,'IFRS 15 於 2014 年發布，具體適用需按相關制度及報告期間核對。'),
      risk:item('報表可能受到錯誤、估計或舞弊影響；審計也有範圍和證據限制。品質管理若失效，報表使用者可能難以判斷資訊可靠性。',quality,'美國 SEC 的 2019 年行動揭示特定審計質量及操守問題，不能由此推斷所有審計都不可靠。'),
      impact:item('投資者、貸款人和其他人可能使用財務資料作決定。資訊可比較和審計可信度都會影響公眾信任，但報表不能保證企業未來表現。',quality,'美國監管機構在個案中指出審計工作的信任角色，說明品質管理的社會影響。'),
      metrics:item('盈利按適用會計準則計算，現金流記錄現金的流入與流出。兩者可能因收款及付款時間不同而不同，應一併閱讀附註。',cash,'IFRS 基金會公開的討論文件聚焦現金流資料，提醒讀者不要只憑盈利判斷現金狀況。')
    }
  });
})();

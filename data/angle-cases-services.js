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
      policy:item('申請旅館牌照時，經營者可能需要證明處所符合結構及消防要求；當地規則也可能考慮該處所的土地文件。不同地方的審查程序並不一樣，應向所在地主管機構查核。',hotel,'香港的例子顯示政府會因安全及無牌經營問題調整制度，不能直接套用到其他地方。'),
      risk:item('旅客突然減少時，空房不會產生客房收入，但酒店仍可能需要付固定租金及保留基本人手。若經常性開支高於實際收款，便要安排備用資金或調整營運。',covid,'疫情是一個重大需求衝擊的歷史例子；不能由一次事件預測每次淡季的跌幅。'),
      impact:item('旅客在住宿、餐飲和交通的消費可流向不同本地行業，但消費金額不是居民所得的純利。規劃仍要考慮交通容量、居民及資源使用。',tourismArrivals,'旅發局區分過夜與即日旅客，有助思考不同旅客可能使用哪些本地服務。'),
      metrics:item('假設酒店一天有 100 間可出租客房，賣出 50 間，每間房價 1,000 元，客房收入是 50,000 元，RevPAR 便是 500 元。這個例子未扣除清潔、人手及其他支出；房價與入住率變動都會影響結果。',hilton,'年報同列入住率、平均房價和 RevPAR，可一起判斷變動來源；這些指標不等於利潤。')
    },
    retail: {
      market:item('想盡快拿到商品的人可能選擇門店自取，而不方便出門的人可能偏好送貨。網站有很多訪客不等於有同樣多的完成訂單，商戶還要看有否缺貨或配送失敗。',walmart,'Walmart 把門店自取與送貨列入零售服務，展示不同渠道可服務不同需要。'),
      competition:item('門店兼作網購取貨點時，顧客可以節省等候送貨的時間，商戶也可能利用現有的門店網絡。若揀貨佔用員工時間或貨架空間，方便取貨的同時亦會增加營運壓力。',walmart,'其年報把門店、網購和履行服務放在同一策略中；不能單憑公司規模推斷每位顧客都受惠。'),
      technology:item('顧客下單後，系統需要為訂單保留商品，並通知門店或倉庫揀貨。若同一件貨品已在店內售出而庫存記錄未更新，網上訂單便可能無法完成。',walmart,'Walmart 年報描述網上購物與門店自取，讓讀者想像訂單系統和門店庫存之間的連接。'),
      policy:item('訂閱、付款及取消流程須按當地消費者規則設計。是否合規要看具體介面、事實及適用制度，並非所有網購安排都相同。',amazon,'美國 2025 年的和解說明加入及取消流程可能引起監管問題；它並不自動代表香港適用同一規則。'),
      risk:item('如果收銀或訂單系統中斷，即使貨物仍在倉庫，也可能無法正常結帳或安排配送。企業需要檢查供應商支援、備份及復原程序，但備援亦有成本。',walmart,'Walmart 的年報同時披露業務和風險因素，說明分析銷售渠道時也要查看其依賴的系統。'),
      impact:item('如果箱子太大，包裝材料和運輸空間可能被浪費；如果保護不足，商品損壞又可能產生退貨及額外運送。比較減包裝方案時，應一起考慮材料、貨損和整體運輸。',walmartPackaging,'這是公司宣布的措施及預期效果，不能直接當作已達成的減廢結果。'),
      metrics:item('假設一件貨品售價 100 元、進貨成本 60 元，毛利是 40 元，毛利率是 40%。若還有 25 元租金及人手分攤，剩下的金額便比毛利少；實際成本分類依公司報表而異。',walmart,'Walmart 在年報披露收入和銷售成本等不同項目，提醒讀者不要把收入當作利潤。')
    },
    media: {
      market:item('收費較低的方案可降低觀眾的金錢門檻，但觀眾需要接受插播廣告；不願看廣告的人可能選擇另一方案。平台因此需要同時考慮觀眾和廣告商兩類需求。',netflixAds,'2022 年 Netflix 公布含廣告方案，是針對不同付費偏好設計服務的一個例子。'),
      competition:item('同一平台可以提供多種方案，讓願意多付費與願意觀看廣告的人各有選擇。對手的節目版權、播放裝置及廣告體驗，也會影響觀眾是否轉換平台。',netflixAds,'Netflix 同時介紹含廣告和其他方案，顯示平台可用不同組合爭取觀眾。'),
      technology:item('含廣告串流方案除了播放節目，還需要安排廣告在合適時間插入及支援不同裝置。若某裝置不支援新格式，觀眾可能需要更新應用程式或使用其他方案。',netflixAds,'Netflix 公告列出含廣告方案可使用的裝置和限制；這是當時特定市場的安排。'),
      policy:item('平台購買節目播放權時，合同可能限定播出年期、地區及使用方式，期滿後未必可以繼續提供。字幕和其他無障礙安排也可能涉及另一組要求，須按所在地及個案查核。',netflixCaption,'美國字幕案件展示媒體服務的法律問題；其他地區是否適用相同要求要另查。'),
      risk:item('平台可能在節目上架前，已簽下製作或授權合約，需要在未來支付款項。即使作品的觀看表現不如預期，合約內不能取消的承諾仍可能需要履行。',netflixReport,'Netflix 年報披露內容承諾和串流收入，讓讀者比較內容投入與收入風險。'),
      impact:item('聽障觀眾可能需要字幕才能理解影片對話，而視障觀眾可能需要語音描述畫面。字幕即使存在，若內容錯誤或時間不同步，也可能影響理解。',netflixCaption,'美國字幕案件反映部分觀眾對串流內容可及性的需要；案件不等同所有地區相同規則。'),
      metrics:item('例如付費會員由 100 人增至 120 人，但每人月費由 100 元降至 80 元，月收入便由 10,000 元降至 9,600 元。這是假設數字；實際還需扣除製作、授權等成本。',netflixReport,'2023 年年報同時解釋付費會員及平均月收入的變化，示範需要一起看指標。')
    },
    'food-service': {
      market:item('午餐時段訂單集中，餐廳需要預先估計食材和安排人手；外賣訂單還要安排包裝與交付。客人排隊不一定會全部成交，廚房處理能力也可能限制銷售。',mcd,'年報列出直營及加盟業務，提醒讀者不能把餐廳銷售和品牌公司收入混為一談。'),
      competition:item('加盟商可能使用品牌的商標及營運系統，並依合同支付費用，但餐廳的日常人手及備料仍要安排。直營和加盟模式的收入及成本記錄不同，不能直接當成同一類數字比較。',mcd,'McDonald’s 年報分列直營和加盟收入，展示同一品牌可由不同經營者提供服務。'),
      technology:item('追溯紀錄可把食材批次、供應商和送貨地點連起來；若發現某批食材可能有問題，調查者可用紀錄縮小需要檢查的範圍。資料準確性和及時更新仍然重要。',onions,'FDA 調查利用供應及流行病學資料追查洋蔥，顯示可追溯資料對調查的作用。'),
      policy:item('當食材懷疑與疾病有關，調查可包括追查來源和採樣；召回則是通知相關商戶或消費者停止使用受影響產品。哪一方須採取甚麼行動，要看當地法律與調查結果。',onions,'2024 年美國事件涉及供應商召回和多部門調查，不能把當時安排當作其他地區的法律。'),
      risk:item('即使餐廳本身備料流程良好，上游食材問題仍可能影響多個地點。停用、替換或召回需要核實來源與時間，亦可能影響供應和信任。',onions,'FDA 記錄洋蔥疫情及召回，說明供應鏈問題可影響餐飲服務；應留意調查期間資訊會更新。'),
      impact:item('一批受污染的食材可能被配送到多間餐廳，影響範圍未必只限一間店。及時停止使用及通知相關人員，能幫助處理風險，但是否需要召回須由相關機構按情況決定。',onions,'FDA 對事件的調查及召回記錄，說明追查食物來源對公眾健康的重要性。'),
      metrics:item('假設一個月食材成本 3 萬元、餐飲銷售 10 萬元，食材成本率是 30%。即使比例下降，若租金或員工成本增加，最後剩下的利潤仍可能減少。',mcd,'年報分別列出直營銷售及餐廳費用，示範分析前要先理解數字範圍。')
    },
    fashion: {
      market:item('品牌可透過自家網站、門店或批發給其他商戶接觸買家。不同渠道的售價、費用及庫存安排可能不同，不能只看總銷售額來判斷哪個渠道的收益較高。',nike,'Nike 的年報分列直銷等收入，可用來了解品牌如何透過不同渠道接觸顧客。'),
      competition:item('縮短交貨期通常需要供應商有足夠產能，且材料能按時到達。品牌可以多付費加快交貨，但若測試及品質檢查不足，退貨或重做也可能增加成本。',nike,'Nike 年報解釋直銷與產品組合，說明銷售方式會影響品牌的經營結果。'),
      technology:item('回收通常包括收集、分揀及選擇再用或回收途徑；不同纖維組合會影響可行性。收集衣物並不等於每件都會變回新衣。',looper,'Looper 的例子說明分揀是處理舊衣的其中一環；不能推斷全部衣物都已循環再造。'),
      policy:item('一件衣物可能在一個地方設計、另一個地方製造，再出口到其他市場。工廠要核對所在地的安全及勞工要求，銷售市場亦可能有產品規定；品牌承諾本身不能代替檢查。',fashionSafety,'2013 年的協議顯示政府和國際機構可協調改善工廠安全；具體執行情況需另行查證。'),
      risk:item('供應中斷、工廠安全和庫存積壓都會影響交貨。即使產品售價有競爭力，嚴重事故仍可能造成人命、社會和營運損失。',fashionSafety,'Rana Plaza 後的行動顯示安全風險不能只用交期和價格衡量。'),
      impact:item('工廠檢查如果發現結構或消防問題，下一步仍需訂立整改、覆檢及跟進安排。檢查數量只能說明工作覆蓋，不能單憑數量證明每間工廠已安全。',fashionAssess,'國際勞工組織的十年回顧整理了檢查與整改，有助分辨政策承諾和實際行動。'),
      metrics:item('假設售出商品的成本是 120 萬元、期間平均庫存是 40 萬元，庫存周轉率便是 3 次。若靠大幅折扣加快周轉，毛利可能下降，所以要把兩個數字一起看。',nike,'Nike 年報將促銷清理庫存與毛利率變動一起解釋，說明銷售量與利潤並非同一概念。')
    },
    finance: {
      market:item('一家商店可能希望顧客能快速付款，一個家庭可能希望在不同銀行帳戶間轉錢；兩者都需要支付服務，但所用介面與收費安排可能不同。借貸則有還款及利息條款，需要另外比較。',fps,'轉數快讓參與銀行及電子錢包提供跨機構付款，是特定支付需求的例子。'),
      competition:item('當銀行和電子錢包接入同一支付系統，客戶可能在不同機構之間轉帳，但各機構的介面、支援及收費仍可不同。共用基礎設施因此不會自動令服務完全一樣。',fps,'參與機構透過共同支付系統連接客戶；系統不代表所有參與者的收費和服務相同。'),
      technology:item('付款人可透過參與機構發出指示，系統處理後再由收款機構更新相關帳戶。畫面提示、實際入帳和不同產品的結算安排未必完全相同，應核對收款狀態及服務條款。',fps,'轉數快在 2018 年啟動，並於 9 月 30 日全面投入服務，展示支付基礎設施的作用。'),
      policy:item('同一機構提供證券和銀行服務時，各項活動可能受到不同規則約束。銷售風險較高的產品時，客戶資料和風險披露是否適當也可能成為監管審查重點；具體義務需查核當時適用規則。',financePolicy,'2025 年香港監管行動說明銷售及披露做法可以受到審查；這是特定個案。'),
      risk:item('例如銀行的貸款十年後才到期，但部分存戶可能明天提取存款。即使貸款最終能收回，銀行仍需要安排足夠流動資金應付眼前提款。',bankLiquidity,'國際清算銀行討論市場波動和銀行流動性，說明資產與負債的時間安排值得留意。'),
      impact:item('如果一項服務只提供手機操作，沒有合適設備或不熟悉操作的人可能難以使用。較清楚的字體、員工協助及實體渠道可改善部分障礙，但不同人的需要仍要個別考慮。',elderlyATM,'香港長者友善銀行服務指引涉及數碼及實體渠道，說明服務設計應考慮不同使用者的需要。'),
      metrics:item('假設銀行按適用標準分類的貸款為 2 億元，總貸款為 100 億元，比率便是 2%。分母和分類方法改變都會影響比較；它不能告訴我們銀行有多少現金或盈利。',bankReport,'金管局報告的資產質素表及附註提供一個有時間和地區界限的實際指標例子。')
    },
    fintech: {
      market:item('小商戶可能想用現有手機接受付款，較大商戶則可能需要把收款紀錄連接收銀系統。服務提供者要了解交易量、支援需要和客戶是否能使用相關付款方式。',fps,'轉數快透過參與銀行及電子錢包連接使用者，展示支付基礎設施如何回應需求。'),
      competition:item('如果平台只能連接少數銀行或錢包，部分顧客可能無法使用；連接更多系統可擴大選擇，但整合和維護亦要投入。跨境服務還須核對支援地區、匯率及收費。',fpsStats,'轉數快與泰國 PromptPay 連接，展示跨機構及跨地區協作，但不保證所有付款均適用。'),
      technology:item('先導計劃讓機構在特定範圍測試技術及使用情境，例如付款如何運作。測試是否順利、是否適合大量用戶，以及最終會否推出，是不同問題。',ehkd,'數碼港元首輪是先導測試，而不是當時已決定向公眾發行。'),
      policy:item('一項支付試驗可能只允許指定參與者在受限條件下進行；如果之後轉為正式產品，仍需查核當時適用的牌照、資料保障及消費者要求。試驗許可不應理解為所有日後活動都獲批准。',ehkd,'金管局的先導計劃有指定參與者和測試範圍；試驗安排不代表對所有產品免除要求。'),
      risk:item('用戶可能向錯誤或涉及詐騙的帳戶付款，平台亦可能中斷。警示可幫助用戶作判斷，但不是保證能識別所有風險。',fpsFraud,'2023 年可疑識別代號警示以已知資料提醒用戶；沒有警示不等同付款零風險。'),
      impact:item('付款前的警示若用清楚文字解釋原因，可幫助用戶停下核對；過於複雜的提示則可能令人忽略。對不使用數碼服務的人，仍要考慮其他可用渠道。',fpsFraud,'轉數快加入付款風險警示，顯示便利和保障使用者需要一起考慮。'),
      metrics:item('假設商戶透過平台收到 1,000 元貨款，平台按合約收 20 元手續費，交易額是 1,000 元而平台收入是 20 元。平台還要支付處理成本，所以 20 元也不等於利潤；實際收費各異。',paypal,'PayPal 年報分列支付量、收入及交易費用，說明高交易額不能直接當成利潤。')
    },
    legal: {
      market:item('商戶遇到合約爭議時，可能先需要有人整理合約和往來紀錄，再考慮是否協商或訴訟。當事人對時間、保密和能否保留合作關係的重視程度，亦可能不同。',mediation,'香港司法機構設立調解資訊辦事處，展示爭議處理不一定只有法院判決一條途徑。'),
      competition:item('調解通常由中立人士協助雙方溝通，是否達成協議仍取決於各方；訴訟則由法院按程序處理。不同程序的保密、費用和結果效力可能不同，須按具體規則比較。',mediation,'香港調解指引讓訴訟各方了解相關程序，但不保證每宗案件都能達成協議。'),
      technology:item('工具給出案件名稱及引文後，研究者應先在可靠的判例資料庫尋找原文，再確認法院、判決日期及內容是否一致。即使判例存在，還要判斷它對處理中的案件是否有適用或參考價值。',falseCases,'美國法院的真實裁決顯示，未核對 AI 生成的判例可能帶來嚴重後果。'),
      policy:item('法律工作除了遵守一般法律，還須留意所在法院的程序及執業規則。律師向法院提交文件時，需要按適用規則對資料負責；使用工具的方便程度不會自行改變這些責任。',falseCases,'Mata 案是美國法院按當地規則處理的個案，不代表香港會有相同裁決。'),
      risk:item('假如研究工具把兩個司法管轄區的判例混在一起，表面相似的案件仍可能沒有相同法律效力。研究人員應查看判決原文及其後變化，並清楚說明尚待核實的資料。',falseCases,'該案涉及虛構判例，展示研究結果若沒有查證會損害案件處理。'),
      impact:item('當事人如果不知道調解是甚麼，可能無法判斷自己是否願意參與。提供清楚的程序資訊有助他們準備問題，但資訊服務與提供個別法律意見仍有分別。',mediation,'香港司法機構提供調解資訊服務，展示向公眾解釋程序的一個途徑。'),
      metrics:item('按時計費的例子中，若律師工作 5 小時、雙方約定時薪 1,000 元，基本費用可先估算為 5,000 元；仍須看合約是否容許收取及有沒有其他費用。法院審核訴訟費用的規則可能不同，不能只看總工時。',feeAward,'美國法院的費用裁決會審視工時和時薪是否合理；這個特定程序不能直接當成香港收費規則。')
    },
    accounting: {
      market:item('管理層需要根據合約及交易資料編製報表，審計師則按委託及適用準則取得證據，對報表發表意見。企業如果推出預付款服務，亦可能需要判斷何時已履行服務義務。',ifrs,'IFRS 15 是收入確認框架的一例，企業需要理解交易是否及何時符合適用要求。'),
      competition:item('審計服務報價受工作範圍、所需人員及交易複雜度影響。比較時除了費用，也要確認事務所能否保持獨立，以及如何安排質量管理和覆核。',audit,'KPMG 的香港報告介紹其品質管理措施，但機構自行披露並不保證每項工作都沒有問題。'),
      technology:item('XBRL 為財務資料加上可由電腦識別的標籤，使用者可較容易擷取和分析數字。不過，如果選錯標籤或源頭數據有誤，機器可讀也不代表資料正確。',xbrl,'XBRL 讓適用報表資料可以機器讀取和分析，但資料格式本身不能保證原始數字正確。'),
      policy:item('一項準則由制定機構發布後，各地可能需要另行採納或制定本地版本，生效日期和範圍也可能不同。研究特定企業時，要先確認所在地、報告期間及該企業適用甚麼規則。',ifrs,'IFRS 15 於 2014 年發布，具體適用需按相關制度及報告期間核對。'),
      risk:item('審計工作通常需要保留證據及覆核紀錄；若人員不當修改已完成的工作文件，檢查者可能難以了解原本做了甚麼。品質管理及獨立監督有助發現問題，但不能保證完全消除風險。',quality,'美國 SEC 的 2019 年行動揭示特定審計質量及操守問題，不能由此推斷所有審計都不可靠。'),
      impact:item('銀行考慮借貸、供應商評估客戶能否付款時，都可能參考企業報表。若資料有重大錯誤而使用者沒有察覺，決定便可能建立在不可靠資訊上；審計可降低部分風險，但不是絕對保證。',quality,'美國監管機構在個案中指出審計工作的信任角色，說明品質管理的社會影響。'),
      metrics:item('例如企業已完成服務並按適用準則確認收入，但客戶下月才付款，收入和現金流就可能出現在不同月份。企業可以在報表上有盈利，卻仍須安排足夠現金支付眼前帳單。',cash,'IFRS 基金會公開的討論文件聚焦現金流資料，提醒讀者不要只憑盈利判斷現金狀況。')
    }
  });
})();

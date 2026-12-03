window.IndustryAngles = Object.assign(window.IndustryAngles || {}, {
  tourism: {
    market: {description:'旅客出行可能為休閒、探親或商務；假期、交通費和目的地吸引力都會影響需求。酒店住客和本地遊客的需要亦不完全相同。',question:'如果主要客人由商務旅客轉為家庭旅客，酒店需要調整甚麼服務？',sourceIndices:[0,4]},
    competition: {description:'酒店可從地點、價格、設施和服務品質競爭，預訂平台則協助旅客搜尋和比較。平台與酒店既有合作，也可能在客戶關係和收費安排上需要協商。',question:'一家位置較遠的酒店，除降價外還可以怎樣吸引旅客？',sourceIndices:[1,2,8]},
    technology: {description:'網上預訂可讓旅客比較房型和條款，酒店亦可利用房態系統協調前台和房務。資料不準確或系統中斷仍可能影響入住安排。',question:'如果網上顯示有房但前台資料不同，應先核對甚麼？',sourceIndices:[2,5,8]},
    policy: {description:'旅遊服務可能涉及住宿安全、牌照、消費者和個人資料等要求；實際規定因目的地、服務和時間而異。出發前也要查看適用的入境和預訂條件。',question:'計劃在某地開設住宿前，應向哪類當地官方機構查核要求？',sourceIndices:[8]},
    risk: {description:'旅客數量可能因季節、交通中斷或其他事件而波動，但租金和部分員工成本仍要支付。旺季的客房收入不能保證淡季也一樣。',question:'酒店如何在淡季需求不確定時安排人手及預算？',sourceIndices:[0,7]},
    impact: {description:'旅遊可為當地住宿、交通和活動帶來收入；人流過於集中也可能增加居民生活和自然環境的壓力。管理人流要考慮旅客、居民及商戶不同需要。',question:'一個熱門景點如何同時照顧居民生活和旅客體驗？',sourceIndices:[6,7]},
    metrics: {description:'每間可供出租客房收入（RevPAR）是客房收入除以可供出租的房晚數，用來同時觀察房價與入住情況。它不計其他收入和成本，不能單獨代表酒店利潤。',question:'兩家酒店每間可供出租客房收入相同，但營運成本不同，利潤一定相同嗎？',sourceIndices:[],extraSources:[{title:'酒店集團年度報告：RevPAR 定義',url:'https://www.sec.gov/Archives/edgar/data/1585689/000158568926000025/a2025annualreportprint.pdf'}]}
  },
  retail: {
    market: {description:'顧客會按價格、品質、方便程度和需要選擇商品；節日或天氣亦可能改變需求。實體店和網購的顧客期望與配送安排不一定相同。',question:'如果促銷增加了訂單，店舖還要確認甚麼才知道能否按時交付？',sourceIndices:[1,6,8]},
    competition: {description:'零售商可透過選品、價格、取貨方便程度和售後服務競爭；品牌、供應商和平台的分工會影響議價及成本。便宜不代表每位顧客都會選擇同一商戶。',question:'小店無法與大型零售商比價格時，可怎樣建立特色？',sourceIndices:[0,1,3]},
    technology: {description:'銷售及庫存系統可幫助商戶記錄訂單和補貨，但紀錄錯誤仍會造成缺貨或重複銷售。結合線上和店內庫存時，需要安排資料更新和交付責任。',question:'網站顯示有貨但店內缺貨，應檢查哪些紀錄？',sourceIndices:[2,6,8]},
    policy: {description:'商品描述、付款、交貨及退貨可能涉及消費者保護規則；要求會隨地區和商品類型不同。交易前要核對商戶條款及適用的當地規定。',question:'網購貨品延遲送達時，為甚麼要先核對訂單條款和當地規則？',sourceIndices:[6,7]},
    risk: {description:'零售商可能因預測不準而缺貨或積壓庫存；促銷增加銷量也可能降低每件商品的利潤。運輸延誤和退貨會再影響現金與服務。',question:'訂入太多季節商品與訂得太少，各有甚麼風險？',sourceIndices:[1,8]},
    impact: {description:'零售提供商品和工作機會，也涉及包裝、運輸及未售商品的處理。減少浪費時仍須考慮商品安全和顧客需要。',question:'商戶減少包裝時，怎樣兼顧運送保護和廢棄物？',sourceIndices:[]},
    metrics: {description:'毛利率是銷售收入扣除銷售成本後的毛利，佔銷售收入的比例。它未扣除所有營運費用，不等同淨利潤率，也不能單獨評價公司。',question:'促銷讓收入增加，但毛利率下降，還需要查看甚麼費用？',sourceIndices:[4,8]}
  },
  media: {
    market: {description:'觀眾可能透過電影院、串流、遊戲或其他渠道接觸內容；語言、興趣和可負擔價格會影響選擇。同一內容在不同市場的觀眾規模亦可能不同。',question:'一套本地節目要面向海外觀眾，可能需要考慮甚麼？',sourceIndices:[1,7]},
    competition: {description:'製作公司、平台及發行商可能合作，也可能爭取觀眾、創作者和發行權。內容特色、宣傳和觀看方便程度，都可能影響競爭。',question:'小型製作團隊如何在大型平台眾多內容中讓觀眾認識作品？',sourceIndices:[4,8]},
    technology: {description:'數碼製作和網絡發行可改變內容製作及接觸觀眾的方式，但設備、資料保護和工作流程仍需管理。字幕可提高可及性，文字與時間仍要檢查。',question:'自動字幕有助節省時間，但公開前為甚麼仍要核對？',sourceIndices:[2,7]},
    policy: {description:'音樂、影像和劇本可能受版權保護；取得某一用途的許可，不代表自動取得所有用途或地區的權利。合約及適用法律須按個案查核。',question:'購買一首歌曲後，把它放進公開影片前應確認甚麼？',sourceIndices:[5,6,8]},
    risk: {description:'作品通常需要先投入製作和宣傳費用，但觀眾反應、授權收入及平台安排未必能預先確定。單一熱門作品的成績不能保證下一部同樣成功。',question:'如果作品製作成本已付出，但觀眾數量低於預期，團隊面對甚麼壓力？',sourceIndices:[6,8]},
    impact: {description:'媒體可讓不同文化及語言被看見，但發行渠道和資源分配也影響誰能發聲。字幕、描述及不同格式可幫助更多人接觸內容。',question:'一個平台如何令不同語言背景的觀眾更容易接觸作品？',sourceIndices:[1,7]},
    metrics: {description:'訂閱收入可用付費訂戶數及每位訂戶的平均收入來觀察，但仍需看訂閱取消、授權及製作成本。觀看次數也不等於利潤，不能單獨判斷企業價值。',question:'觀看次數增加，但訂閱收入與內容成本也有變化，應一起看哪些資料？',sourceIndices:[4,8]}
  },
  'food-service': {
    market: {description:'餐飲需求受客人數量、用餐時間、價格和口味影響；堂食、外賣及團膳的需要不同。天氣或附近活動也可能改變每天的客流。',question:'一間午市繁忙、晚市清淡的餐廳，如何安排備料？',sourceIndices:[3,6]},
    competition: {description:'餐廳可從菜式、價格、地點、食物品質和服務競爭。外賣平台可提供另一銷售渠道，但費用及交付安排會影響實際收入。',question:'一家小餐廳加入外賣平台前，應比較甚麼成本和服務？',sourceIndices:[0,3]},
    technology: {description:'點餐和銷售記錄可協助安排人手及估計備料，但數據只能反映已記錄的情況。食材驗收、溫度控制和清潔仍需要人員按指引執行。',question:'銷售記錄顯示某菜式受歡迎，為甚麼仍要留意食材保存？',sourceIndices:[0,4,6]},
    policy: {description:'餐飲須留意所在地的食物安全、衛生及經營要求；具體要求按場所和服務類型而異。食物安全指引包括清潔及把生熟食物分開等做法。',question:'餐廳提供外賣時，應如何查核當地適用的食物安全要求？',sourceIndices:[0,5],extraSources:[{title:'香港食環署：所需牌照種類',url:'https://www.fehd.gov.hk/english/faq/licence/what_types_of_licences.html'}]},
    risk: {description:'食材會變質，備料過多可能造成浪費；準備不足則可能失去訂單。原料價格及客流變動亦會影響支出和收入。',question:'一家餐廳怎樣利用銷售紀錄減少備料過多的風險？',sourceIndices:[3,6]},
    impact: {description:'餐飲提供食物及就業，也涉及食材來源、能源、包裝和廚餘。減廢要兼顧食品安全，不能把不安全食物繼續供應。',question:'餐廳如何在保持食物安全的同時減少剩食？',sourceIndices:[0,6]},
    metrics: {description:'食材成本率是食材成本佔餐飲銷售收入的比例，可用來觀察採購與定價。它不包括全部租金、人手及其他成本，不能單獨代表利潤。',question:'食材成本率下降，但租金上升，餐廳的淨利潤一定增加嗎？',sourceIndices:[3,6]}
  },
  fashion: {
    market: {description:'顧客購買衣物可能重視價格、尺寸、用途、款式或耐用程度；制服和時裝的需求也不同。天氣、季節及流行趨勢會影響庫存安排。',question:'學校採購制服時，除了價格還應比較甚麼？',sourceIndices:[2,6]},
    competition: {description:'品牌可從設計、品質、價格和交貨速度競爭；面料供應商、生產商和零售商也各有分工。較快推出產品可能需要調整採購及庫存安排。',question:'品牌想縮短交貨時間，為甚麼仍需檢查面料及製作品質？',sourceIndices:[2,6]},
    technology: {description:'新纖維、染整方法或設計工具可能改變物料與生產方式，但每種方法的表現要按實際產品評估。宣稱環保時，也要看評估範圍及證據。',question:'比較兩種衣物材料的環境影響時，為甚麼要看整個使用過程？',sourceIndices:[3,7]},
    policy: {description:'服裝供應鏈涉及不同地區的工作安全、勞工及產品規定；要求和責任須按所在地及合約核實。供應商的安全做法亦可能影響品牌採購。',question:'品牌跨地區採購衣物時，應如何了解工廠的工作安全安排？',sourceIndices:[0,1]},
    risk: {description:'款式或尺寸預測不準會造成缺貨或積壓，而生產和物流延誤亦可能錯過銷售時機。分批採購可減少部分不確定性，但也可能增加單件成本。',question:'先少量試售與一次大量採購，分別有甚麼取捨？',sourceIndices:[2,6]},
    impact: {description:'紡織與成衣生產提供工作機會，也涉及工作條件、用水、能源及廢棄物。維修或延長衣物使用時間可能有幫助，但效果取決於衣物和使用方式。',question:'怎樣同時考慮衣物耐用度、工人安全和材料影響？',sourceIndices:[1,4,7]},
    metrics: {description:'庫存周轉率通常用一定期間的銷售成本除以平均庫存，反映庫存流轉速度。計算方法及季節可影響比較，還需結合缺貨、折扣和利潤判斷。',question:'庫存周轉加快，但熱門尺寸經常缺貨，是否一定是好事？',sourceIndices:[4,6]}
  },
  finance: {
    market: {description:'家庭和企業需要付款、儲蓄、借貸、保險或融資，但不同產品的風險和保障不同。利率及經濟環境變化可能影響借貸需求。',question:'企業要借錢與要發行證券，為甚麼可能需要不同服務？',sourceIndices:[0,3]},
    competition: {description:'銀行、保險公司和證券機構提供不同服務，有些產品會互相競爭，也需要支付和市場基礎設施配合。比較時須看費用、服務範圍及適用條款。',question:'比較兩個付款服務時，除了費用還應看甚麼？',sourceIndices:[0,2,3]},
    technology: {description:'數碼支付可讓參與機構提供電子轉帳服務，但付款、清算及最終交收不一定在同一時刻完成。服務能否使用和到帳安排，要看系統及參與機構規則。',question:'付款畫面顯示成功，為甚麼仍可能要核對商戶是否已收到款項？',sourceIndices:[2]},
    policy: {description:'香港不同金融活動可能涉及不同監管機構及規則，例如銀行相關職能與證券市場監管各有分工。產品是否受保障和適用甚麼制度，要按產品和當時規則查核。',question:'一個平台同時提供銀行及證券服務，為甚麼要分別查核？',sourceIndices:[0,3]},
    risk: {description:'借款人可能無法還款；機構亦可能面對資金到期時間不一致或利率變動。資產總額充足不代表到期時一定有足夠現金。',question:'如果一筆大額貸款未到還款日，機構卻要先應付提款，可能面對甚麼問題？',sourceIndices:[0,3],extraSources:[{title:'國際清算銀行：銀行流動性及期限錯配（2024）',url:'https://www.bis.org/speeches/20240523-banks-liquidity-volatile-macroeconomic-and-market-environments'}]},
    impact: {description:'金融服務可幫助人們付款、儲蓄和融資，但使用者也需理解費用、風險及詐騙。數碼服務的便利程度，可能因使用者的設備或能力而不同。',question:'設計數碼金融服務時，如何照顧較少使用智能手機的人？',sourceIndices:[0,2,3]},
    metrics: {description:'香港金管局 2026 年 3 月報告以分類貸款總額佔貸款總額的比例觀察信貸品質；分類貸款包括次標準、可疑及損失類貸款。比較不同披露時要核對定義；此比例不能單獨衡量流動性、盈利或投資價值。',question:'兩間銀行分類貸款比率相近，為甚麼仍要比較它們的資金和盈利？',sourceIndices:[],extraSources:[{title:'香港金管局：2026 年 3 月貨幣與金融穩定情況半年度報告（資產質素表及附註）',url:'https://www.hkma.gov.hk/media/eng/publication-and-research/bulletin/202603/E_Half-yearly_202603.pdf'}]}
  },
  fintech: {
    market: {description:'金融科技服務可能面向商戶、金融機構或個人，例如提供付款工具或風險管理軟件。需求取決於服務是否方便、可靠和符合使用者需要。',question:'小商戶選擇數碼收款服務時，應先了解哪些需要？',sourceIndices:[0,1]},
    competition: {description:'支付服務商、銀行和技術供應商可能合作提供服務，也會在費用、速度和用戶體驗方面競爭。平台接入其他系統的安排會影響服務範圍。',question:'商戶比較兩個收款平台，除了手續費還要看甚麼？',sourceIndices:[0,1]},
    technology: {description:'手機應用程式、網絡和資料處理工具可支援付款或銀行服務；系統仍要管理權限、故障和安全。數碼介面上的成功訊息不一定表示所有後續流程已完成。',question:'支付服務中斷時，商戶和顧客可能需要甚麼備用安排？',sourceIndices:[1,2]},
    policy: {description:'金融科技不是單一牌照類別；服務是否受某項監管取決於它實際提供甚麼活動及所在地。香港的虛擬銀行牌照與支付服務安排各有適用範圍，應核對現行要求。',question:'推出一個付款應用前，為甚麼不能只看它是否稱為「科技公司」？',sourceIndices:[0,3]},
    risk: {description:'系統故障、網絡詐騙和資料洩露都可能影響交易及信任。若服務依賴其他機構，也要了解故障通報和復原責任。',question:'如果供應商發生故障，平台應如何通知受影響的商戶？',sourceIndices:[0,1]},
    impact: {description:'數碼服務可能降低部分使用者處理付款的時間，但沒有合適設備或網絡的人未必能同樣受惠。便利與資料保護、欺詐防範需要一起考慮。',question:'設計收款工具時，如何同時考慮易用性和防止詐騙？',sourceIndices:[0,1]},
    metrics: {description:'交易量可指一段時間的交易筆數或金額，應先確認單位；交易量高不代表收入或利潤同樣高。還要看收費、處理成本、退款及其他支出。',question:'交易金額上升，但每筆收費下降和成本上升，收入及利潤一定增加嗎？',sourceIndices:[0,1]}
  },
  legal: {
    market: {description:'個人、企業和公共機構可能因合約、爭議或其他事項需要法律服務。法律援助等公共服務也可能在符合條件時協助有需要人士。',question:'有人需要處理爭議時，為甚麼應先說明事實及需要？',sourceIndices:[3,8]},
    competition: {description:'法律服務機構可能按專業範圍、經驗、收費及服務方式區分，亦會與調解等其他處理方法並存。選擇須考慮個案，不同服務不能假設完全等同。',question:'比較訴訟與調解時，為甚麼不能只看費用？',sourceIndices:[6,8]},
    technology: {description:'法律研究工具可協助搜尋及整理資料，但自動摘要可能出錯，引用資料亦可能不適用。使用者仍需核對原文、法律效力及適用地區。',question:'系統提供一個判例摘要後，為甚麼仍要查看原文？',sourceIndices:[2,7]},
    policy: {description:'法律服務的執業、專業操守和程序要求因地區及工作性質而異。香港律師有適用的專業操守指引，具體責任須按事實與現行規則判斷。',question:'一名律師處理可能存在利益衝突的委託時，應先核對甚麼？',sourceIndices:[4,6]},
    risk: {description:'個案結果受證據、程序、適用法律和其他因素影響，不能根據相似標題保證結果。時間、費用及保密亦是委託人需要考慮的因素。',question:'兩宗爭議的表面情況相似，為甚麼結果未必相同？',sourceIndices:[1,6,8]},
    impact: {description:'法律服務可協助人們了解權利及處理爭議，但費用、語言及資訊取得方式可能影響能否使用。公共法律援助有資格和其他條件，需要逐案核查。',question:'怎樣令不熟悉法律程序的人更容易理解可用服務？',sourceIndices:[3,8]},
    metrics: {description:'可計費工時是按服務安排可向客戶收費的工作時間；實際收費仍取決於協議。工時多不等於服務品質或利潤高，還需看成本、結果及專業責任。',question:'兩項法律工作花費同樣時間，為甚麼不能只憑工時判斷哪項更有價值？',sourceIndices:[6,8]}
  },
  accounting: {
    market: {description:'企業和機構可能需要記帳、編製報表、稅務或審計等不同服務；需要甚麼取決於活動、規則和使用者。財務報表由管理層負責編製，審計師則按適用準則取得證據。',question:'需要編製報表與需要獨立審計，為甚麼是不同工作？',sourceIndices:[4,5]},
    competition: {description:'會計服務可按專業能力、行業經驗、品質管理和服務範圍區分。某些工作有獨立性要求，不能只用價格決定是否適合接受委託。',question:'企業選擇審計服務時，為甚麼除了費用也要看獨立性？',sourceIndices:[4,6]},
    technology: {description:'會計及審計軟件可協助整理紀錄和分析資料，但輸入錯誤或不完整資料仍可能影響結果。專業人員仍需判斷證據及適用準則。',question:'系統自動配對帳目後，為甚麼仍需調查異常差異？',sourceIndices:[3,4]},
    policy: {description:'財務報告及審計要求按地區、機構和工作類型而異；部分地區採用國際財務報告準則。查核時要留意適用版本及個案事實。',question:'比較兩地公司的報表，為甚麼要先了解各自採用甚麼準則？',sourceIndices:[0,2,7]},
    risk: {description:'資料缺漏、估計不準或內部控制不足都可能影響財務報表。審計通常提供合理而非絕對保證，並不能保證發現所有錯誤或舞弊。',question:'審計報告提供合理保證，是否代表報表絕對沒有錯誤？',sourceIndices:[4,5]},
    impact: {description:'清楚的財務報告有助投資者、貸款方和其他使用者了解機構財務情況，但數字仍需配合附註及背景。會計和審計的可信程度影響使用者能否作知情判斷。',question:'報表上的利潤數字，為甚麼要連同附註一起閱讀？',sourceIndices:[4,7]},
    metrics: {description:'經營現金流量反映一定期間主要經營活動的現金流入和流出；會計利潤則按適用準則計算，兩者不一定相同。單看其中一項不能完整評價財務狀況。',question:'公司報告有利潤，但客戶尚未付款，現金流可能有甚麼不同？',sourceIndices:[7,8],extraSources:[{title:'IFRS 基金會：IAS 7 現金流量表',url:'https://www.ifrs.org/issued-standards/list-of-standards/ias-7-statement-of-cash-flows.html/'}]}
  }
});

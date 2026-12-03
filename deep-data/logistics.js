window.INDUSTRY_DEEP_DIVE = {
 id:'logistics',title:'運輸與物流',intro:'從貨物需求、庫存、運輸及交付入手，理解供應鏈如何在速度、成本和可靠性之間取捨。',
 sections:[
  {title:'物流解決甚麼問題',objective:'識別物流不只是移動貨物。',paragraphs:['物流要讓合適數量及狀況的貨物，在適當時間到達指定地點。工作可能包括需求預測、包裝、庫存、倉儲、運輸、報關和交付，而不只是駕駛或配送。','不同貨物的限制各異：易腐物品要考慮溫度和時間，較大機械可能需要特殊設備及路線。先確認貨物性質和服務要求，才可比較方案。'],sourceIndices:[0,3]},
  {title:'庫存與運輸模式',objective:'比較倉儲、海運、空運和陸路的取捨。',paragraphs:['較多庫存可在需求波動或延誤時提供緩衝，但會佔用空間和資金，也可能過期或積壓；庫存太少則可能缺貨。適合的數量取決於交期及需求不確定性。','海、空和陸路在速度、容量、成本及可到達地點方面各有差異。真實路線常結合多種方式，還要計入轉運、清關、排隊及最後一公里。'],sourceIndices:[0,1]},
  {title:'資訊流與實體貨流',objective:'說明條碼、記錄和報關資料為何重要。',paragraphs:['實體貨物移動時，系統也需要傳遞訂單、位置、數量及狀態資料。條碼和掃描可協助核對，但輸入或標籤錯誤仍會影響記錄品質。','跨境貨物可能需要申報和其他文件；要求取決於貨物與地區。資料不完整可能延誤清關，因此倉庫、承運商及客戶需要及時核實。'],sourceIndices:[1,2,4]},
  {title:'服務、收入及職業',objective:'分析物流公司如何組織服務。',paragraphs:['貨主、貨運代理、倉儲、承運商及配送方可能由不同企業負責，也可能由同一企業整合。收費可以按重量、服務、距離或其他合約條件決定。','比較物流方案要考慮準時率、可靠性、損耗及退貨，而非只看運費。物流規劃、倉務、報關和數據分析人員需要共同處理例外情況。'],sourceIndices:[1,2]}
 ],
 diagram:{title:'貨物與資訊如何配合',kind:'roles',nodes:['貨主及訂單','倉庫及記錄','運輸與清關','配送及收件'],caption:'示意常見參與者；各方會交換資料並處理可能的延誤或退貨。'},
 realCase:{title:'廣州白雲國際貨站',date:'2026-11-16',description:'FedEx 宣布廣州白雲機場國際貨站啟用；公司介紹該設施結合倉儲、分揀及海關監管，支援跨境貨運。設計處理能力是設備規模指標，不等於每小時實際貨量。',sourceIndex:1},
 scenario:{title:'安排易腐貨物運輸',prompt:'假設一批易腐食品要跨境送到零售店，兩個選擇需如何比較？',options:[{label:'較快路線並安排溫度管理',impact:'或可減少時間和溫度風險，但運費、設備及記錄成本可能較高。'},{label:'採用較低運費的較長路線',impact:'運費或較低，但須先確認時間、溫度控制及損耗是否仍可接受。'}]},
 quiz:[
  {question:'為何倉庫不一定把庫存維持得越多越好？',options:['庫存越多一定沒有費用','庫存佔用資金及空間，也可能積壓','缺貨時不需要任何庫存'],answer:1,explanation:'庫存可提供緩衝，但過量會增加儲存及過期風險，應配合需求和補貨時間。'},
  {question:'物流中的資訊流包含甚麼？',options:['訂單、數量、位置和狀態記錄','只有貨車顏色','只包含運費'],answer:0,explanation:'各方需用訂單和狀態資料協調實體貨物，記錄出錯也可能影響交付。'},
  {question:'跨境貨物的文件要求應如何判斷？',options:['所有貨物及地區完全相同','只由收件人姓名決定','視貨物、路線及相關地區規定而定'],answer:2,explanation:'申報及許可要求可能隨貨物種類和地區不同，資料不完整可能導致延誤。'},
  {question:'FedEx 貨站公布的設計分揀能力應怎樣理解？',options:['不是每小時都必然達到的實際貨量','等於所有香港機場貨量','代表貨物永遠不會延誤'],answer:0,explanation:'設計或最高處理能力描述設施規模，實際貨量取決於需求和營運情況。'},
  {question:'運送冷藏食品時，最低運費為何未必最好？',options:['因為溫度不會影響食品','還要評估時間、溫度及可能損耗','因為高價格必定保證品質'],answer:1,explanation:'較慢或不符合溫度條件的運輸可能令食品損壞；需要比較整體風險和成本。'}
 ],
 sources:[
  {title:'美國運輸部：多模式貨運與供應鏈',url:'https://www.transportation.gov/freight/NFSP',accessed:'2026-12-03'},
  {title:'FedEx：廣州白雲機場貨站',url:'https://newsroom.fedex.com/newsroom/asia-english/fedex-launches-guangzhou-baiyun-airport-international-cargo-terminal-4-to-accelerate-gba-trade-and-global-connectivity',accessed:'2026-12-03'},
  {title:'香港運輸及物流局：現代物流發展行動綱領',url:'https://www.tlb.gov.hk/sc/legislative/transport/special/land/TLB-2-c1%20%28SC%29_new.pdf',accessed:'2026-12-03'},
  {title:'美國農業部：食品倉儲及運輸溫度需求',url:'https://www.ams.usda.gov/content/special-notice-third-party-logistic-3pl-firms-transportation-storage-and-distribution-food',accessed:'2026-12-03'},
  {title:'美國農業部：食品供應鏈追溯',url:'https://www.ers.usda.gov/amber-waves/2004/april/food-traceability-one-ingredient-in-a-safe-and-efficient-food-supply',accessed:'2026-12-03'}
 ]
};

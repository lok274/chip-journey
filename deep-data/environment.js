window.INDUSTRY_DEEP_DIVE = {
 id:'environment',title:'環境科技',intro:'學習先辨認污染和資源問題，再比較源頭減少、處理及監測的不同做法。',
 sections:[
  {title:'先界定問題與量度',objective:'說明為何先知道污染種類和來源。',paragraphs:['環境科技處理的問題包括污水、空氣污染、廢物和資源消耗。不同污染物和場景需要不同處理方法，不能因一種設備有效就假設適用所有情況。','例如污水可能含懸浮物、有機物或其他物質；處理前後需要適當採樣及檢測。結果需連同時間、地點和方法解讀，單次讀數未必代表長期情況。'],sourceIndices:[0]},
  {title:'源頭減少與末端處理',objective:'比較減少產生和事後處理的作用。',paragraphs:['源頭減少是在污染或廢物產生前改變做法，例如按需要調整採購及份量；末端處理則在產生後收集和處置。兩者可互相補充，並非只能選一個。','處理設施仍需要運輸、能源、操作和監測。若混入不適合的物料，可能影響處理效果；因此源頭分類、收集和設施設計都重要。'],sourceIndices:[1,2]},
  {title:'以廚餘為例看系統',objective:'說明分類、收運與處理如何連接。',paragraphs:['廚餘先在適合的來源分類，再安排收集和運送至可接收該物料的設施。污染或混入包裝可能增加前處理負擔；實際可接收物料要按設施要求確認。','香港 O·PARK1 處理源頭分類廚餘。處理能力和設施運作不代表任何廚餘都能直接接收，減少浪費和改善收集仍是系統一部分。'],sourceIndices:[2]},
  {title:'成本、政策及工作',objective:'評估環境方案的實際代價。',paragraphs:['設施需支付建造、能源、人手、檢驗、運輸和維修費；環境效果應與合規要求及替代方案一起比較。初期價格較低的設備，未必能處理現場污染物。','監管人員、工程師、營運商、化驗員及社區各自提供不同資訊。政策及排放要求會改變，項目需要查閱所在地當時規定並持續監測。'],sourceIndices:[0,1,2]}
 ],
 diagram:{title:'廚餘處理的系統',kind:'flow',nodes:['減少剩食','源頭分類','收集運輸','適當處理'],caption:'減少產生與後續處理可並行；實際接收條件因設施而異。'},
 realCase:{title:'香港 O·PARK1',date:'2018',description:'香港環保署資料指出，位於北大嶼山小蠔灣的 O·PARK1 在 2018 年 7 月全面運作，處理源頭分類廚餘，設計處理能力為每日 200 噸。這是設計能力，不等於每天實際處理量。',sourceIndex:2},
 scenario:{title:'學校減少剩食',prompt:'假設學校午餐出現大量剩食，兩項措施各有甚麼作用？',options:[{label:'先量度剩食，調整採購及份量',impact:'有機會減少源頭浪費，但要持續觀察學生需要並保留足夠食物。'},{label:'安排廚餘分類及合適收集',impact:'可處理已產生的部分廚餘，但需要人手和收運，也不能代替減少浪費。'}]},
 quiz:[
  {question:'選擇污水處理方案的起點是甚麼？',options:['只比較設備顏色','先了解污染種類、流量及要求','先假設所有污水相同'],answer:1,explanation:'不同污染物及流量需要不同處理能力，也要符合所在地適用排放要求。'},
  {question:'按實際食量調整採購，屬於哪個策略？',options:['源頭減少','增加混合廢物','只在排放後測試'],answer:0,explanation:'減少過量採購可在廢物產生前降低浪費，與後續分類處理互相配合。'},
  {question:'O·PARK1 的每日 200 噸是甚麼數字？',options:['每天必然實際處理量','全香港全部剩食量','設施設計處理能力'],answer:2,explanation:'官方資料描述的是處理能力，實際每日數量可能因收集及運作情況而不同。'},
  {question:'為何需在源頭分開廚餘及其他物料？',options:['可完全免除收集成本','可減少不合適物料影響後續處理','任何分類方式都可送所有設施'],answer:1,explanation:'不合適物料可能增加前處理或影響處理，接收要求仍須按實際設施確認。'},
  {question:'環境監測的單次結果應怎樣解讀？',options:['結合採樣地點、時間及方法','直接當成全年平均值','不需要考慮量度條件'],answer:0,explanation:'污染情況可隨時間和地點變化，單次讀數未必代表長期水平。'}
 ],
 sources:[
  {title:'美國環保局：清潔水法歷史',url:'https://www.epa.gov/laws-regulations/history-clean-water-act',accessed:'2026-12-03'},
  {title:'美國環保局：污染預防里程碑',url:'https://www.epa.gov/p2/pollution-prevention-list-milestones',accessed:'2026-12-03'},
  {title:'香港環保署：O·PARK1',url:'https://www.epd.gov.hk/epd/english/environmentinhk/waste/manage_facility/opark1.html',accessed:'2026-12-03'}
 ]
};

window.INDUSTRY_DEEP_DIVE = {
 id:'construction',title:'建築與建造',intro:'從使用需要、設計協調到施工與維護，理解建築如何在安全、時間及成本之間作決定。',
 sections:[
  {title:'把需要變成設計',objective:'解釋項目如何由用途發展成設計要求。',paragraphs:['建築項目先考慮使用者、土地、預算及適用規定。學校、住宅和醫療設施需要不同空間和設備；設計團隊須把這些需求轉成圖則及工程要求。','建築師與結構、機電及其他專業需協調，例如空間、承重、通風和設備走線可能互相影響。設計並非單一團隊完成後即可忽略其他專業。'],sourceIndices:[0,1]},
  {title:'地基、結構和機電',objective:'識別建築主要系統的不同功能。',paragraphs:['地基把建築荷載傳遞至地層，具體方案需考慮地質和設計；樑、柱、牆和樓板等結構組件共同承受及傳遞作用力，實際形式因建築而異。','供電、通風、給排水及其他設備支援使用。系統需要在設計和施工期間協調，避免空間衝突，並按適用要求測試及維護。'],sourceIndices:[1,3]},
  {title:'合約、工期和風險',objective:'分析建造價格與工期背後的取捨。',paragraphs:['業主、顧問、承建商及供應商以不同合約安排工作；採購價格、工期、材料交付和責任分配可能互相影響。最低報價不一定代表使用多年後成本最低。','施工期間若需改動設計，應評估安全、專業協調、成本及合約影響。圖則改動、分判工作和現場情況都需要紀錄及合適審核。'],sourceIndices:[4,5]},
  {title:'使用與維護',objective:'理解建築的生命週期成本與管理。',paragraphs:['樓宇交付後仍需要能源、檢查、清潔和維修。設計階段考慮日後保養空間及更換設備，可影響整個使用期的支出和營運安排。','香港私人建築工程受建築物條例及相關要求規管；特定樓宇的檢查及維修要求取決於適用制度。規定會演變，應向屋宇署及合資格專業人士查核。'],sourceIndices:[0,2]}
 ],
 diagram:{title:'建築項目的協作關係',kind:'roles',nodes:['業主與使用者','設計顧問','承建及供應','營運與維修'],caption:'不同參與者在多個階段協作，實際合約和分工可有差異。'},
 realCase:{title:'聖克拉拉行為健康大樓',date:'2026-11-12',description:'Arup 與合作方介紹美國聖克拉拉醫療中心行為健康大樓落成；Arup 提供結構、機電及照明等工程服務，說明醫療設施需要多個專業配合。',sourceIndex:1},
 scenario:{title:'預算有限的校舍項目',prompt:'假設兩套設備都符合設計要求，一套初期價格較低，另一套日後耗能及維護費預計較低，應如何比較？',options:[{label:'優先比較初期投入並確認可負擔',impact:'可減輕當前資金壓力，但要評估日後耗能、維修及替換費用。'},{label:'估算整個使用期的總成本',impact:'可比較長期開支，但結果依使用時間、能源價格和維護假設而變。'}]},
 quiz:[
  {question:'為何建築設計需要不同專業協調？',options:['因為結構、空間與設備可能互相影響','因為任何設備都能任意穿過結構','因為圖則完成後永不會變'],answer:0,explanation:'結構承重、通風和管線等可能爭用空間或產生衝突，需共同核對方案。'},
  {question:'地基方案通常需要考慮甚麼？',options:['只看建築外牆顏色','地質、荷載及工程設計','只看家具數量'],answer:1,explanation:'地基需要把荷載傳到地層，不同地質及設計可能需要不同方案。'},
  {question:'比較設備的生命週期成本，除了購買價格還要看甚麼？',options:['只看產品名稱','只看交付日期','能源、維修與更換等使用期支出'],answer:2,explanation:'設備使用多年會消耗能源並需要維護，較低購置價不一定代表總成本最低。'},
  {question:'施工期間需要改動設計時，較合適的做法是甚麼？',options:['先與相關團隊核對安全和合約影響','未經核實直接更改','只改外觀而不更新相關記錄'],answer:0,explanation:'改動可能影響結構、設備、工期或責任，需要適當協調和記錄。'},
  {question:'香港樓宇檢查要求是否可從一個舊案例直接推斷？',options:['可以，所有樓宇一樣','不可，要核對當時制度及樓宇情況','只取決於樓宇名稱'],answer:1,explanation:'適用要求依樓宇、工程和時期而異，應查閱主管部門資料及專業意見。'}
 ],
 sources:[
  {title:'香港屋宇署：建築物條例與法例',url:'https://www.bd.gov.hk/tc/resources/legal-matters/index.html',accessed:'2026-12-03'},
  {title:'Arup：聖克拉拉醫療中心項目',url:'https://www.arup.com/en-us/news/new-behavioral-health-pavilion-at-santa-clara-valley-medical-center-opens/',accessed:'2026-12-03'},
  {title:'香港屋宇署：強制驗樓計劃',url:'https://www.bd.gov.hk/en/safety-inspection/mbis/learn-more-about-MBIS/index.html',accessed:'2026-12-03'},
  {title:'香港屋宇署：地基設計守則',url:'https://www.bd.gov.hk/doc/en/resources/codes-and-references/code-and-design-manuals/FoundationCode2017.pdf',accessed:'2026-12-03'},
  {title:'香港發展局：公共工程設計變更及合約監察',url:'https://www.devb.gov.hk/en/legco_matters/replies_to_legco_questions/index_id_9158.html',accessed:'2026-12-03'},
  {title:'香港發展局：工程變更及成本、工期分析（第 193 頁）',url:'https://www.devb.gov.hk/filemanager/en/content_2460/DEVB%28W%29-2-e1.pdf#page=193',accessed:'2026-12-03'}
 ]
};

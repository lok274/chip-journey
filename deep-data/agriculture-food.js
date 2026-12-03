window.INDUSTRY_DEEP_DIVE = {
 id:'agriculture-food',title:'農業與食品',intro:'從作物生長、土地及食品處理，理解食物如何由生產者安全地到達消費者。',
 sections:[
  {title:'作物生長與環境',objective:'解釋土地、水和品種如何共同影響生產。',paragraphs:['農作物需要適合的水分、養分、光照和溫度；不同品種對環境和病蟲害的反應不同。農戶應根據當地氣候、土壤和市場需要選擇作物及耕作方法。','育種可選擇具所需性狀的植物，並非所有育種都使用基因工程。產量受到管理、天氣和資源等因素共同影響，不可只以單一品種推斷收成。'],sourceIndices:[0,1]},
  {title:'投入、風險與取捨',objective:'比較水、肥料及農藥管理的作用與限制。',paragraphs:['灌溉可在適當情況下補充水分，但設備及水源需要投入與維修；過量用水亦可能造成浪費。肥料及病蟲害管理需配合作物、土壤和適用規定。','高產量不能只看每株植物；土地、水、人手和投入成本都重要。改變耕作方式前，需要比較預期收益、天氣風險和環境影響。'],sourceIndices:[1,2]},
  {title:'由農場到餐桌',objective:'識別收穫、運輸、加工及食品安全之間的關係。',paragraphs:['收穫後食物可能經分級、儲存、運輸、加工和銷售。易腐食物的處理時間和溫度可能影響品質及安全；不同產品的適當條件不完全相同。','記錄來源與批次有助在發現問題時追查和處理。食品安全由多個環節共同管理，不能假設某個步驟做好後，後續就不再需要控制。'],sourceIndices:[3,4]},
  {title:'產業分工與職業',objective:'理解農戶、加工商和監管部門如何合作。',paragraphs:['農戶管理生產，設備與種苗供應商提供投入，物流和加工企業安排運輸及製作，零售商面向消費者；各環節的價格及損耗會影響整體收益。','香港漁護署的自願信譽農場計劃提供技術支援與監察，具體條件需查閱當時資料。農業技術員、食品安全員和供應鏈人員需共同理解現場情況。'],sourceIndices:[2,3]}
 ],
 diagram:{title:'食物供應中的多方分工',kind:'flow',nodes:['種苗及投入','農場生產','儲運與加工','零售及使用'],caption:'示意常見環節；不同食品的供應路徑和處理要求不同。'},
 realCase:{title:'商業雜交粟米',date:'1922',description:'美國 FDA 的農業改良時間軸記錄，1922 年已有商業生產及銷售的雜交粟米。雜交是選擇親本育種的例子，不能與所有基因工程方法混為一談。',sourceIndex:0},
 scenario:{title:'農場考慮改善灌溉',prompt:'假設農場旱季經常缺水，兩個方案需要考慮甚麼？',options:[{label:'安裝可控制供水的灌溉設備',impact:'可按需要管理供水，但須評估水源、購置、維護及操作能力。'},{label:'先調整種植時間或品種',impact:'或可減少某些時段用水壓力，但產量、市場及適合當地的品種仍需試驗。'}]},
 quiz:[
  {question:'農場收成除品種外還受到甚麼影響？',options:['氣候、用水及管理方式','只取決於種子包裝','只有售價決定'],answer:0,explanation:'作物生長受氣候、土壤、水分及管理共同影響，同一品種在不同環境亦可能表現不同。'},
  {question:'傳統雜交育種與基因工程是否完全相同？',options:['完全相同','不相同，兩者使用的方法不同','任何育種都不涉及性狀'],answer:1,explanation:'雜交通常選擇親本進行繁殖；基因工程採用不同的分子技術，不能把所有育種混為一談。'},
  {question:'為甚麼易腐食物需要注意運輸時間及溫度？',options:['只是為了貨車外觀','任何溫度均不影響食品','不適當條件可能影響品質及安全'],answer:2,explanation:'食品種類與儲運條件會影響變質及風險；應按產品和適用指引管理。'},
  {question:'記錄食物來源和批次有甚麼用途？',options:['協助發現問題後追查受影響範圍','保證永遠沒有食品安全問題','取代清潔和溫度管理'],answer:0,explanation:'批次記錄可協助追查及處理，但不能代替生產與運輸過程的安全控制。'},
  {question:'評估灌溉設備時應比較甚麼？',options:['只看廣告價','水源、作物需要、費用及維護','只看設備顏色'],answer:1,explanation:'設備是否合適取決於農場條件，還需要考慮安裝、供水和維修。'}
 ],
 sources:[
  {title:'美國 FDA：育種及食品改良歷史',url:'https://www.fda.gov/food/agricultural-biotechnology/science-and-history-gmos-and-other-food-modification-processes',accessed:'2026-12-03'},
  {title:'聯合國糧農組織：農業及綠色革命',url:'https://www.fao.org/4/AC621E/ac621e05.htm',accessed:'2026-12-03'},
  {title:'香港漁護署：信譽農場計劃',url:'https://www.afcd.gov.hk/english/agriculture/agr_accfarm/agr_accfarm_intro/files/AFS_leaflet_Eng.pdf',accessed:'2026-12-03'},
  {title:'香港食物安全中心：中心成立',url:'https://www.cfs.gov.hk/english/multimedia/multimedia_pub/multimedia_pub_fse_200602.html',accessed:'2026-12-03'},
  {title:'美國 FDA：鮮果蔬食品安全指引',url:'https://www.fda.gov/food/produce-plant-products-guidance-documents-regulatory-information/guide-minimize-microbial-food-safety-hazards-fact-sheet',accessed:'2026-12-03'}
 ]
};

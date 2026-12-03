window.INDUSTRY_DEEP_DIVE = {
  id:'renewable',title:'可再生能源',intro:'比較不同能源來源，理解發電、電網、環境及成本之間需要如何平衡。',
  sections:[
    {title:'不同來源如何轉換能量',objective:'比較風、水和陽光轉成電力的方式。',paragraphs:['風力機把流動空氣的動能轉成轉動，再帶動發電機；水力發電也利用流動或落差帶動機械。太陽光伏則以半導體直接把光能轉成電能。','資源可再生不代表每時每刻都能提供同樣功率。風況、日照、水流以及設備維修，均可能影響實際發電安排。'],sourceIndices:[0,1,4]},
    {title:'電力供需如何配合',objective:'解釋變動電源與電網協調。',paragraphs:['電力系統需要配合不同時段的用電需求。風和光伏的輸出隨環境變動，可以透過不同電源、電網連接、儲能或調整需求配合，但各地選擇不同。','儲能可把一段時間的電力轉移到另一時段，並非免費或無限容量；充放電有損耗，設備亦需空間及維護。設計須比較需求、成本及可靠性。'],sourceIndices:[5,6]},
    {title:'場址與環境取捨',objective:'識別建設再生能源的多方面影響。',paragraphs:['風力項目須評估風況、土地或海域、接駁電網及運輸維護；水力項目亦涉及水文和周邊土地。發電量與影響不能只由設備名稱判斷。','低排放發電仍需原材料、工程和退役安排；選址可能影響生態與社區。合理比較應交代範圍及假設，並聆聽受影響持份者。'],sourceIndices:[0,2]},
    {title:'商業和政策',objective:'認識項目如何取得收入及管理風險。',paragraphs:['開發商需要資金、設備、場址及供電安排，收入可能來自售電或合約。能源價格、利率、許可和實際發電量均會影響投資，不同合約風險分配不同。','香港上網電價提供合資格分布式可再生能源系統的申請安排，條件須按當時機電工程署及供電公司資料核實。工程師、電網人員及財務人員需要共同評估。'],sourceIndices:[2]}
  ],
  diagram:{title:'平衡電力需求的工具',kind:'roles',nodes:['不同電源','電網輸送','儲能及需求調整','用電負載'],caption:'各工具互相配合；實際組合取決於當地條件。'},
  realCase:{title:'香港的上網電價安排',date:'2018',description:'香港中電上網電價計劃於 2018 年 10 月開始，香港電燈的計劃於 2019 年 1 月開始。符合條件的太陽能或風能系統可申請；接納與收益仍須按當時條款及個別情況確認。',sourceIndex:3},
  scenario:{title:'社區規劃清潔電力',prompt:'假設社區日照良好但晚間用電高。應如何比較？',options:[{label:'加入光伏並依靠現有電網',impact:'配置較簡單，但晚上仍需要電網或其他來源供電。'},{label:'同時評估儲能及需求調整',impact:'可能增加供電安排的靈活性，但須比較設備成本、損耗和實際需要。'}]},
  quiz:[
    {question:'哪一項描述可再生能源較準確？',options:['來源可以自然補充，但輸出未必固定','任何時間都保證相同功率','建設不需要材料或土地'],answer:0,explanation:'可再生描述來源補充特性，實際輸出仍受天氣、季節和設備影響。'},
    {question:'風力機的主要能量轉換是甚麼？',options:['由煤直接變成電','由風的動能經轉動帶動發電','由電池產生風'],answer:1,explanation:'風推動葉片，轉動系統帶動發電機；不同機型的機械安排可有差異。'},
    {question:'為何評估儲能仍需考慮電網和其他電源？',options:['儲能完全沒有容量限制','儲能可憑空產生能源','儲能有容量、損耗和供電時段限制'],answer:2,explanation:'電池轉移部分先前儲存的能量，容量和效率都有限，需配合需求。'},
    {question:'風電場選址除了風速還應看甚麼？',options:['生態、社區及電網接駁','只比較葉片顏色','只看地圖上名稱'],answer:0,explanation:'土地或海域使用、施工維修、生態及接駁都可能影響項目可行性。'},
    {question:'香港上網電價是否保證任何屋頂系統都獲接納？',options:['一定保證','不是，須符合適用資格和技術要求','任何系統均毋須申請'],answer:1,explanation:'計劃有資格、技術和程序要求；應按當時官方及供電公司資料確認。'}
  ],
  sources:[
    {title:'美國能源部：風能及技術發展',url:'https://www.energy.gov/cmei/systems/history-us-wind-energy-0',accessed:'2026-12-03'},
    {title:'美國能源部：光伏系統設計',url:'https://www.energy.gov/cmei/systems/solar-photovoltaic-system-design-basics',accessed:'2026-12-03'},
    {title:'香港機電工程署：上網電價簡介',url:'https://re.emsd.gov.hk/tc_chi/fit/int/fit_int.html',accessed:'2026-12-03'},
    {title:'香港政府：兩間電力公司上網電價實施日期',url:'https://www.info.gov.hk/gia/general/201910/23/P2019102300390p.htm',accessed:'2026-12-03'},
    {title:'美國能源部：水力發電原理',url:'https://www.energy.gov/cmei/water/how-hydropower-works',accessed:'2026-12-03'},
    {title:'美國能源部：太陽能與儲能',url:'https://www.energy.gov/cmei/systems/solar-integration-solar-energy-and-storage-basics',accessed:'2026-12-03'},
    {title:'美國能源部：再生能源整合電網',url:'https://www.energy.gov/oe/renewable-energy-integration',accessed:'2026-12-03'}
  ]
};

Object.assign(window.SubjectExperiments ||= {}, {
  software: {
    subjectIndex: 1, topic: '指令與順序', mode: 'sequence', token: '數字',
    setup: '假設程式讀入 4，再乘 2。試吓改變執行次序。',
    prediction: {question: '依序執行後會顯示甚麼？', options: ['8', '4'], correct: 0, hint: '先讀入 4，然後計 4 × 2。'},
    actions: [
      {label: '讀入 → 乘 2 → 顯示', route: [0, 1, 2], result: '數字 4 經乘法變成 8，顯示 8。', valueLabel: '輸出 8'},
      {label: '讀入 → 直接顯示', route: [0, 2], blocked: [1], result: '跳過乘 2，畫面只顯示原本讀入的 4。', valueLabel: '輸出 4'}
    ],
    reason: {question: '為甚麼第一個流程會得到 8？', options: ['程式先讀入 4，再執行乘 2。', '顯示指令會自行把數字加倍。'], correct: 0, hint: '沿圖中數字走過的指令逐步追蹤。', explanation: '輸出取決於已執行的指令和先後次序。'},
    caveat: '這是只含三步的教學程式；實際程式亦可有分支和重複。',
    sourceUrl: 'https://studio.code.org/courses/csp-2024/units/3/lessons/5'
  },
  cybersecurity: {
    subjectIndex: 1, topic: '帳戶與驗證', mode: 'toggle', token: '登入',
    setup: '示意帳戶要求密碼及第二種身份證明。密碼已輸入正確。',
    prediction: {question: '第二因素未通過，可以登入嗎？', options: ['可以，密碼已正確。', '不可以，仍未完成驗證。'], correct: 1, hint: '這個示意帳戶有兩道驗證閘門。'},
    actions: [
      {label: '第二因素通過', route: [0, 1, 2], result: '兩道驗證都通過，示意帳戶放行。', valueLabel: '放行'},
      {label: '第二因素未通過', route: [0, 1], blocked: [2], result: '即使密碼正確，第二因素未通過也會停止登入。', valueLabel: '拒絕登入'}
    ],
    reason: {question: '加入第二因素主要改變了甚麼？', options: ['即使密碼外洩，仍要核對另一種身份證明。', '帳戶從此保證不會被入侵。'], correct: 0, hint: '比較只知道密碼和同時取得第二因素的差別。', explanation: '多因素驗證增加一道獨立檢查，可降低某些未授權登入風險，但不是絕對保證。'},
    caveat: '教學示意採兩道驗證；不同服務的第二因素及保護程度各異。',
    sourceUrl: 'https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf'
  },
  networks: {
    subjectIndex: 2, topic: '資料與封包', mode: 'route', token: '封包',
    setup: '一張圖片拆成三個封包。試吓關閉主路線，再睇有冇替代路。',
    prediction: {question: '一條路斷咗，圖片一定送唔到嗎？', options: ['一定送唔到。', '未必，視乎有冇可用路線及封包能否到齊。'], correct: 1, hint: '網絡可能有多於一條路，但唔係保證。'},
    actions: [
      {label: '主路斷開；有替代路', route: [0, 1, 2], nodeLabels:['完整資料','替代路傳封包','接收端'], nodeOffsets:[0,22,0], result: '封包沿可用路徑到達；三個到齊後才可重組圖片。', valueLabel: '3／3 到達'},
      {label: '主路斷開；無替代路', route: [0], blocked: [1,2], nodeLabels:['完整資料','替代路亦中斷','接收端'], result: '封包未能到齊，這次示意傳送無法重組完整圖片。', valueLabel: '0／3 到達'}
    ],
    reason: {question: '即使部分封包到達，為甚麼仍不能顯示完整圖片？', options: ['接收端還須取得足夠封包並按規則重組。', '任何一個封包本身就是整張圖片。'], correct: 0, hint: '想想「拆成三個」代表甚麼。', explanation: '完整資料可以分成封包傳送；是否能重組取決於封包及傳送規則。'},
    caveat: '路線、封包數與重送均為簡化模型，不能推斷真實網絡一定會改道。',
    sourceUrl: 'https://studio.code.org/courses/csp-2024/units/2/lessons/5/student'
  },
  fintech: {
    subjectIndex: 2, topic: '付款流程', mode: 'route', token: '付款',
    setup: '示例信用卡付款：顧客付款獲授權後，商戶仍等待結算。',
    prediction: {question: '授權成功等於商戶已收到可用款項嗎？', options: ['等於，兩件事是同一步。', '未必；結算仍是另一個環節。'], correct: 1, hint: '分清「批准這筆交易」與「完成資金轉移」。'},
    actions: [
      {label: '只完成授權', route: [0, 1], blocked: [2], result: '付款指令獲授權，但示意款項仍待結算。', valueLabel: '待結算'},
      {label: '授權後完成結算', route: [0, 1, 2], result: '示意付款流程已經過授權及結算，收款方收到款項。', valueLabel: '已結算'}
    ],
    reason: {question: '為甚麼畫面顯示「授權成功」仍要查後續狀態？', options: ['授權與結算用途不同，時間亦可能不同。', '收款人名稱一出現就代表資金已到帳。'], correct: 0, hint: '對照圖中支付服務與收款人兩個位置。', explanation: '數碼付款通常要先處理交易資料及批准，再完成相應結算；不能把兩個狀態混為一談。'},
    caveat: '只作流程示意；付款系統、到帳時間及爭議處理因服務和地區而異。',
    sourceUrl: 'https://www.visa.com/en-us/solutions/acceptance/payment-processing'
  },
  chip: {
    subjectIndex: 0, topic: '導體與絕緣體', mode: 'compare', token: '電荷',
    setup: '在同一個低電壓示意路徑中，分別放入較易導電與較難導電的材料。',
    prediction: {question: '哪類材料較容易讓電荷移動？', options: ['導體', '絕緣體'], correct: 0, hint: '「導電」就是讓電荷較容易通過。'},
    actions: [
      {label: '放入導體', route: [0], result: '導體讓電荷較容易通過，示意路徑有流動。', valueLabel: '較易通過'},
      {label: '放入絕緣體', route: [1], blocked: [0], result: '絕緣體較難讓電荷通過，示意流動受阻。', valueLabel: '較難通過'}
    ],
    reason: {question: '晶片為甚麼要用可控制導電情況的半導體？', options: ['可以按器件設計控制電流路徑。', '因為半導體等於把導體和絕緣體簡單混合。'], correct: 0, hint: '關鍵是「能控制」，唔係材料名稱。', explanation: '晶片利用半導體器件控制電流；導電情況取決於材料、結構與操作條件。'},
    caveat: '示意不是實測電阻，也不能代表所有導體、絕緣體或晶片器件的行為。',
    sourceUrl: 'https://www.energy.gov/cmei/systems/solar-photovoltaic-cell-basics'
  },
  electronics: {
    subjectIndex: 0, topic: '電路與電流', mode: 'toggle', token: '電荷',
    setup: '示意電池、開關及燈泡接成簡單電路。',
    prediction: {question: '開關斷開後，燈泡會點樣？', options: ['仍然亮起。', '熄滅。'], correct: 1, hint: '電流需要一條完整導電路徑。'},
    actions: [
      {label: '合上開關', route: [0, 1, 2, 3], result: '路徑閉合，電荷可沿示意路徑流動，燈泡亮起。', valueLabel: '燈亮'},
      {label: '斷開開關', route: [0, 1], blocked: [2, 3], result: '開關位置有缺口，電路不閉合，燈泡熄滅。', valueLabel: '燈熄'}
    ],
    reason: {question: '燈泡熄滅嘅直接原因係甚麼？', options: ['開關令電路出現缺口，路徑不完整。', '電池的電荷全部突然消失。'], correct: 0, hint: '留意圖中哪一段斷開。', explanation: '閉合電路提供完整路徑；斷路令這個簡單電路的電流停止。'},
    caveat: '這是低電壓教學示意，不作家居電路接線指引。',
    sourceUrl: 'https://www.energy.gov/articles/how-do-holiday-lights-work'
  },
  robotics: {
    subjectIndex: 1, topic: '輸入、處理與輸出', mode: 'toggle', token: '訊號',
    setup: '示意機械人已設定：感測器偵測到障礙時，控制器會叫馬達停止。',
    prediction: {question: '感測到障礙時，控制器應輸出甚麼？', options: ['停止馬達', '加快前進'], correct: 0, hint: '讀清楚圖中預先設定的處理規則。'},
    actions: [
      {label: '感測到障礙', route: [0, 1, 2], result: '感測訊號送到控制器；按預設規則輸出停止指令。', valueLabel: '馬達停止'},
      {label: '未偵測到障礙', route: [0, 1], blocked: [2], result: '這次沒有觸發停止條件，控制器維持前進指令。', valueLabel: '繼續前進'}
    ],
    reason: {question: '未偵測到障礙，是否保證前方安全？', options: ['不保證，感測有範圍及誤差。', '保證，因為感測器永遠不會漏看。'], correct: 0, hint: '考慮感測器睇唔到或量錯的可能。', explanation: '輸入資料會影響處理和輸出，但感測結果本身亦有局限。'},
    caveat: '只示意一條控制規則，不代表實際機械人的安全控制或認證。',
    sourceUrl: 'https://roboticsed.ri.cmu.edu/robotdoctor/lesson-102-sense-plan-act-framework/'
  },
  materials: {
    subjectIndex: 0, topic: '材料與成分', mode: 'compare', token: '材料',
    setup: '設計水瓶時，先記錄材料成分，再決定還要量度甚麼。',
    prediction: {question: '只知道成分，就能保證水瓶既輕又耐用嗎？', options: ['可以，毋須其他資料。', '不能，還要看結構和測試結果。'], correct: 1, hint: '材料性質不只與名字有關。'},
    actions: [
      {label: '只查看成分', route: [0], blocked: [1, 2], result: '只知道材料由甚麼組成，仍不能確定重量、耐用性或相容性。', valueLabel: '證據不足'},
      {label: '再檢查結構及性質', route: [0, 1, 2], result: '加入結構及量度資料，才可以比較是否適合這個用途。', valueLabel: '可作比較'}
    ],
    reason: {question: '為甚麼不能單靠材料名稱選水瓶？', options: ['成分、結構與實測性質都會影響用途。', '只要顏色相同，性質就一定相同。'], correct: 0, hint: '沿三個圖中節點看選材所需證據。', explanation: '選材需比較成分、結構及適用性，不能虛構性能數字。'},
    caveat: '圖解沒有對任何具體材料作性能保證；實際產品須測試與核對接觸物相容性。',
    sourceUrl: 'https://www.nist.gov/mml/about-mml'
  },
  chemicals: {
    subjectIndex: 0, topic: '物質與混合物', mode: 'compare', token: '糖粒',
    setup: '假設透明杯先裝純水，再試加入糖。',
    prediction: {question: '水加糖後，杯中仍只有一種物質嗎？', options: ['仍然只有水。', '有水和糖兩種物質。'], correct: 1, hint: '糖溶解後不會憑空消失。'},
    actions: [
      {label: '杯中只有純水', route: [0], blocked: [1], result: '假設杯中只有水（H₂O），可作純物質例子。', valueLabel: '只有水'},
      {label: '向水中加入糖', route: [0, 1], blocked: [2], result: '糖溶解後仍在水中，這杯含水和糖，屬混合物。', valueLabel: '水＋糖'}
    ],
    reason: {question: '糖睇唔見，為甚麼仍叫混合物？', options: ['糖仍存在於溶液，和水同時存在。', '糖一溶解就變成水。'], correct: 0, hint: '想想溶解與變成另一種物質是否相同。', explanation: '混合物含兩種或以上物質，成分比例可改變。'},
    caveat: '圖中的粒子數與比例並非按實際尺寸繪製，也不涉及飲用安全。',
    sourceUrl: 'https://www.acs.org/education/resources/k-8/inquiryinaction/fifth-grade/substances-have-characteristic-properties/lesson-2-1--using-dissolving-to-identify-substances.html'
  },
  solar: {
    subjectIndex: 0, topic: '光與能量', mode: 'toggle', token: '光點',
    setup: '在同一塊光伏板上比較光線充足與部分遮蔭；其餘條件先假設相同。',
    prediction: {question: '部分遮蔭後，輸出可能點樣變？', options: ['可能下降。', '一定按遮蔭面積同比例上升。'], correct: 0, hint: '入射光少咗，可轉換的能量通常唔會更多。'},
    actions: [
      {label: '光線充足', route: [0, 1, 2, 3], flowStrength:'normal', result: '光照到光伏電池，部分光能轉成電能，經設備送往用電端。', valueLabel: '光點較多'},
      {label: '部分遮蔭', route: [0, 1, 2, 3], flowStrength:'weak', result: '入射光減少，輸出可能下降；路徑仍可能有電力傳送。', valueLabel: '光點較少'}
    ],
    reason: {question: '逆變器主要改變甚麼？', options: ['把光伏板的直流電轉成可供家居系統使用的交流電。', '把所有未轉換的光能直接送進屋企。'], correct: 0, hint: '分清光伏電池與逆變器的工作。', explanation: '光伏電池把部分光能轉電能；逆變器處理電力形式。'},
    caveat: '遮蔭與輸出的關係受接線、旁路及設備設計影響；不以遮蔭百分比推算發電量。',
    sourceUrl: 'https://www.energy.gov/cmei/systems/solar-photovoltaic-cell-basics'
  },
  renewable: {
    subjectIndex: 0, topic: '能量轉換', mode: 'toggle', token: '能量',
    setup: '只看一台風機，切換有風及無風的情況。',
    prediction: {question: '無風時，這台風機仍會由風推動發電嗎？', options: ['會，因為發電機一直存在。', '不會，欠缺推動葉片的風。'], correct: 1, hint: '發電機要有令它轉動的來源。'},
    actions: [
      {label: '有足夠風推動', route: [0, 1, 2, 3], result: '風推葉片轉動，旋轉傳到發電機，產生電能。', valueLabel: '風機有輸出'},
      {label: '沒有風推動', route: [0], blocked: [1, 2, 3], result: '葉片沒有由風帶動，這台風機在示意中沒有風力輸出。', valueLabel: '風機無輸出'}
    ],
    reason: {question: '風能轉成電能之前，先出現甚麼形式的能量？', options: ['葉片旋轉的機械能。', '電能先變成風。'], correct: 0, hint: '沿葉片與發電機之間的箭頭看。', explanation: '風推動葉片，機械轉動再由發電機轉換成電能。'},
    caveat: '只比較這台風機；整個電網仍可由其他來源供電，亦省略啟動風速和損耗。',
    sourceUrl: 'https://www.energy.gov/cmei/systems/explore-wind-turbine-text-version'
  },
  water: {
    subjectIndex: 2, topic: '水循環', mode: 'sequence', token: '水滴',
    setup: '讓同一滴水由地表蒸發，再遇到較冷空氣。',
    prediction: {question: '水蒸氣遇冷後，下一步可能發生甚麼？', options: ['凝結成小水滴，再可能形成降雨。', '水必然憑空消失。'], correct: 0, hint: '水可以改變狀態，但不會憑空消失。'},
    actions: [
      {label: '蒸發 → 降雨 → 回到地表', route: [0, 1, 2], result: '水先蒸發，遇冷凝結；形成降水後回到地表或地下。', valueLabel: '完成示意循環'},
      {label: '只有蒸發，未凝結', route: [0], blocked: [1, 2], result: '水蒸氣留在空氣中；這次示意尚未進入降雨階段。', valueLabel: '仍在大氣中'}
    ],
    reason: {question: '水循環中，水蒸氣遇冷後改變了甚麼？', options: ['由氣態凝結成液態小水滴。', '直接變成全新的物質。'], correct: 0, hint: '想想「凝結」與「產生新物質」的分別。', explanation: '蒸發、凝結及降水會令水移動及轉變狀態。'},
    caveat: '三步是簡化路線；實際水循環還包含地下水、植物蒸散等過程，時間不固定。',
    sourceUrl: 'https://www.usgs.gov/special-topics/water-science-school/water-cycle'
  }
});

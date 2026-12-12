Object.assign(window.SubjectDeepDives = window.SubjectDeepDives || {}, {
  'software:university:0': {
    title: '由功能使用率估計抽樣誤差',
    goal: '能分辨按使用者與按互動抽樣，並解讀比例的信賴區間。',
    steps: [
      {label: '確認分母', text: '問多少人用過功能，應按使用者計算；按點擊抽樣會讓活躍使用者佔較多分量。'},
      {label: '分開抽樣變動與選樣偏差', text: '同一母體抽不同樣本會有波動。若某平台的使用者先被排除，增加其他平台樣本仍補不到這部分。'}
    ],
    model: {label: '二項比例的 Wilson 區間', expression: 'p̂ = x/n；用 x、n 與信心水平估計區間', explanation: '假設簡單隨機抽查 400 名獨立使用者，100 人用過功能，估計 25%。Wilson 95% 區間約為 21.0% 至 29.5%。95% 描述方法重複抽樣時的覆蓋率。'},
    application: '產品團隊可先按手機與桌面平台分層，再把各層結果按實際使用者組成加權。',
    misconception: {claim: '「樣本有幾千人便沒有偏差。」', correction: '樣本量增加能改善抽樣精度，母體的代表性仍取決於抽樣設計。'},
    question: '若遙測只覆蓋有打開某個設定的人，是否可用很窄的區間宣稱全站使用率？',
    answer: '現有區間只反映可被抽到的群體及抽樣波動。要估全站，需有涵蓋未開設定者的合法且代表性抽樣方法。',
    sources: [{label: 'NIST：二項比例信賴區間', url: 'https://www.itl.nist.gov/div898/software/dataplot/refman1/auxillar/propconf.htm'}]
  },
  'software:university:1': {
    title: '把排序成本計入搜尋取捨',
    goal: '能比較單次查找與大量查找的總成本，並說明二分搜尋的前提。',
    steps: [
      {label: '追蹤候選範圍', text: '在有序且可直接取中間項的陣列，與中間值比較可每次排除近一半候選項。'},
      {label: '分開前置與重複成本', text: '先排序要時間；維持有序、更新資料和讀取記憶體也會耗資源。大 O 用來比較增長量級。'}
    ],
    model: {label: '同一批資料查 q 次的比較', expression: '逐項搜尋 O(qn)；比較排序後二分搜尋 O(n log n + q log n)', explanation: '假設資料有 1,024 項且已排序，二分搜尋單次最多 11 次比較。未排序、只找一次時，逐項掃描省掉前置排序。兩種估算都沒有代入真實執行時間。'},
    application: '工程師會量度索引建立時間、更新頻率和查詢延遲，以真實工作量選結構。',
    misconception: {claim: '「O(log n) 的方法在任何情況都更快。」', correction: '大 O 描述規模增大時的趨勢，常數、資料準備和存取方式會影響實際結果。'},
    question: '一個小清單每次查詢前都整批換成未排序資料，只需要找一筆。應先試哪種做法？',
    answer: '先比較一次逐項掃描。若之後同一批要反覆查詢或本身有序，再實測排序加搜尋的總時間。',
    sources: [{label: 'Virginia Tech OpenDSA：在陣列搜尋', url: 'https://opendsa-server.cs.vt.edu/ODSA/Books/eu/dsa/spring-2025/EU/html/BinarySearch.html'}]
  },
  'software:university:2': {
    title: '回歸模型怎樣預測未見資料',
    goal: '能解讀線性回歸的斜率，並為有時間順序的資料安排驗證。',
    steps: [
      {label: '找輸入與輸出', text: '例如用過去活躍人數 x 估計當日支援查詢 y。斜率表示 x 改變一單位時，模型預測值的改變。'},
      {label: '按真正使用次序驗證', text: '只用過去期間訓練，留較後的資料驗證。標準化或缺值填補的規則也應從訓練期間算。'}
    ],
    model: {label: '線性預測和殘差', expression: 'ŷ = a + bx；殘差 = 實際值 − ŷ', explanation: '用示例模型 ŷ = 8 + 0.02x，x = 500 時估計 18 單。若實際 23 單，殘差 +5 單。要再看多天殘差及是否經常在某類日期低估。'},
    application: '支援團隊可把回歸與昨日需求等簡單基準比較，並另外查看新產品推出時的表現。',
    misconception: {claim: '「模型在已見資料貼得準，日後也必然準。」', correction: '測試期的分布可能轉變；訓練分數亦不能代表未知期間的預測。'},
    question: '團隊在拆分過去和未來兩個期間前，先用全部資料計算平均值補缺失。為何應調整？',
    answer: '過去的模型用到了當時未能知道的未來資料。改用訓練期平均值來填補，之後用相同規則驗證。',
    sources: [{label: 'NIST/SEMATECH：以殘差檢查模型配合度', url: 'https://www.itl.nist.gov/div898/handbook/pmd/section4/pmd44.htm'}, {label: 'scikit-learn：按時間分割資料', url: 'https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html'}]
  },
  'electronics:university:0': {
    title: '用門檻電壓推算 RC 訊號延遲',
    goal: '能由時間常數估算充電等待時間，並解釋元件容差帶來的偏差。',
    steps: [
      {label: '由電位差解釋變慢', text: '開始充電時電阻兩端電位差大，電流較大。電容電壓接近電源時，電流逐漸減小。'},
      {label: '用真正要跨過的門檻計算', text: '1τ 時電壓約等於最終值的 63.2%。若邏輯電路的門檻更高，需要多於一個時間常數。'}
    ],
    model: {label: '空電容在固定直流下充電', expression: 'V(t) = Vₛ[1 − exp(−t/RC)]', explanation: '若 R = 10 kΩ、C = 100 nF，τ = 1 ms。達到最終電壓 90% 要約 2.30τ，即 2.30 ms。例子假設理想元件和電源瞬間切換。'},
    application: '讀取類比輸入前，工程師估算等待至讀數在容許誤差內所需時間，並核對器件阻抗和溫度。',
    misconception: {claim: '「兩個時間常數後已經充滿。」', correction: '2τ 時約 86.5%。工程上先指定容許差，再決定何時可視為穩定。'},
    question: '若只把電阻提高 20%，同一個 90% 門檻的等待時間約變為多少？',
    answer: '時間與 RC 成正比，約 2.30 × 1.20 = 2.76 ms。這假設最終電壓及電容不變。',
    sources: [{label: 'OpenStax University Physics：RC Circuits', url: 'https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits'}]
  },
  'electronics:university:1': {
    title: '兩個讀數共用誤差時怎樣相減',
    goal: '能判斷何時要把兩個讀數的相關性納入差值的不確定度。',
    steps: [
      {label: '拆開每次變動及共同偏移', text: '量度前後電壓時，每次雜訊可能獨立；同一儀器的零位偏移則可能同時影響兩個讀數。'},
      {label: '依輸出公式決定相關項', text: '相減時，共同正向波動可能抵消一部分。相加時，相同的波動則可能累積。'}
    ],
    model: {label: '差值的標準不確定度', expression: 'u²(A − B) = u²(A) + u²(B) − 2 Cov(A,B)', explanation: '假設兩個讀數各含 2 mV 的完全共同加性偏移，另各有獨立 1 mV 雜訊。求差時共同部分消去，剩 √2 mV。這個結果依賴共同偏移在兩次量度期間保持一致。'},
    application: '設計電路量度時可把零位、重複性與增益各自列出，再決定使用同一儀器還是不同參考。',
    misconception: {claim: '「同一部儀器作差，所有誤差都消失。」', correction: '恆定加性偏移能相消，讀數雜訊、量度間漂移和與數值相關的增益誤差仍可能保留。'},
    question: '如果同樣讀兩次，但兩次差相隔一星期，能否沿用共同偏移完全抵消的假設？',
    answer: '須先檢查期間校準、溫度或零位是否改變。可用前後的參考讀數估計漂移，將剩餘量納入不確定度。',
    sources: [{label: 'NIST TN 1297：不確定度傳播公式', url: 'https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-law-propagation-uncertainty'}]
  },
  'electronics:university:2': {
    title: '用取樣和量化讀取硬件訊號',
    goal: '能區分 ADC 的時間取樣與電壓解析度，並指出各自會遺失甚麼。',
    steps: [
      {label: '先決定幾密讀一次', text: '取樣率決定觀察的時間間隔。高頻成分若未先濾除，較疏的取樣可能看成錯誤的低頻成分。'},
      {label: '再決定多少個數值等級', text: 'N 位元可編碼 2ᴺ 個等級；參考電壓和輸入範圍決定每格有多大。'}
    ],
    model: {label: '理想均勻 ADC 的電壓步距', expression: '步距 ≈ 輸入範圍 ÷ 2ᴺ', explanation: '0–3.3 V 的 10 位元設計約為 3.22 mV／格。若以 1 kHz 取樣，每 1 ms 取一次。輸入在格內如何四捨五入由轉換器定義，實際誤差還受參考電壓與雜訊影響。'},
    application: '嵌入式韌體可把時間戳、數值編碼與輸出決策分開記錄，方便辨認錯在何處。',
    misconception: {claim: '「增加位元便可避免漏看快速變化。」', correction: '位元主力改善幅度解析度；追蹤快速波形要看取樣率與類比帶寬。'},
    question: '同一電壓範圍改用 12 位元，但仍每 1 ms 取一次，改善了甚麼？',
    answer: '量化步距降約四倍至 0.81 mV，時間解析度保持 1 ms。若變化發生於兩次取樣之間，仍可能看不到。',
    sources: [{label: 'Microchip：Analog-to-Digital Conversion', url: 'https://onlinedocs.microchip.com/oxy/GUID-324A966D-1464-4B35-A7D1-DCAE052AC22C-en-US-5/GUID-096473B3-FC80-4189-A1CE-957E735CD96A.html'}, {label: 'Microchip：取樣頻率', url: 'https://onlinedocs.microchip.com/oxy/GUID-305A16EA-7774-429B-AE8B-CB4040A9DA86-en-US-5/GUID-3387B7E8-9778-40EB-A230-7239DA771E67.html'}]
  },
  'robotics:university:0': {
    title: '由自由體圖估算機械人的牽引力',
    goal: '能在指定方向把驅動、阻力和加速組成力的平衡式。',
    steps: [
      {label: '畫出所有受力方向', text: '平地上重力和支持力主要作用於垂直方向。把向前驅動力及反向阻力放在水平式。'},
      {label: '分清合力和馬達提供的力', text: '合力決定加速度；驅動力需要同時應付加速和沿路阻力。'}
    ],
    model: {label: '平地直線運動的簡化平衡', expression: 'F驅動 − F阻力 = ma', explanation: '假設搬運車連貨 60 kg、目標加速度 0.5 m/s²、阻力 12 N，水平方向所需驅動力為 42 N。未計輪胎打滑、起動阻力和馬達限值。'},
    application: '機械設計可先用簡化模型估算不同載荷的需求，再按路面與坡度實測牽引力。',
    misconception: {claim: '「速度固定時，馬達不用施力。」', correction: '定速時合力等於零。若有反向阻力，仍需同樣大小的正向力維持速度。'},
    question: '上例的車改為在同一平路定速，阻力保持 12 N。理論上需要的驅動力是多少？',
    answer: '12 N。在模型中 a = 0，驅動力與阻力互相抵銷。這不是給真實設備的額定負荷。',
    sources: [{label: 'OpenStax University Physics：牛頓第二定律', url: 'https://openstax.org/books/university-physics-volume-1/pages/5-3-newtons-second-law'}]
  },
  'robotics:university:1': {
    title: '比例回饋如何受延遲和飽和限制',
    goal: '能由目標與實測值算出比例指令，並辨認上限和回饋延遲的效果。',
    steps: [
      {label: '決定誤差方向', text: '以目標位置減去量到的位置。若低於目標，設定的正向指令應把位置推向目標。'},
      {label: '分清計算指令和實際輸出', text: '馬達有速度或功率限制，回饋亦需時間。控制器可能根據較早的讀數指揮已經變了的位置。'}
    ],
    model: {label: '設有對稱上限的比例控制', expression: 'u = Kₚe，再把 u 限制在可行範圍內', explanation: '假設目標 10 cm、量到 7 cm，Kₚ = 2 (cm/s)/cm，計算指令 +6 cm/s。最大允許速度 4 cm/s，因此實際下達 +4 cm/s。'},
    application: '控制工程師在安全模擬中查看過衝、反應速度及受外力時的剩餘誤差，再按設備限制驗證。',
    misconception: {claim: '「增益翻倍，反應亦一定快一倍。」', correction: '進入飽和後指令受同一上限約束，延遲、慣性等也可能令系統過衝或震盪。'},
    question: '上例增益改為 4，位置仍是 7 cm、速度上限一樣。當刻指令會怎樣？',
    answer: '未限制指令是 +12 cm/s，下達值仍為 +4 cm/s。這個瞬間結果不足以預測整段運動是否穩定。',
    sources: [{label: 'Northwestern University Modern Robotics：Motion Control with Velocity Inputs', url: 'https://modernrobotics.northwestern.edu/nu-gm-book-resource/11-3-motion-control-with-velocity-inputs-part-1-of-3/'}]
  },
  'robotics:university:2': {
    title: '把相機座標轉成機械人座標',
    goal: '能在二維例子依次套用旋轉和平移，並說明次序和參考座標的重要性。',
    steps: [
      {label: '交代資料屬於哪個座標系', text: '同一零件的位置，在相機與機械人底座用不同原點和軸向描述。'},
      {label: '令方向跟底座一致，再加原點偏移', text: '旋轉矩陣改方向；平移向量把相機的原點放到底座的正確位置。'}
    ],
    model: {label: '二維剛體座標變換', expression: 'p底座 = R p相機 + t', explanation: '假設相機中的 (2, 1) cm 先按逆時針 90° 轉為 (−1, 2) cm，底座座標中的相機原點是 (10, 0) cm，結果為 (9, 2) cm。'},
    application: '視覺機械臂把辨認到的物件位置轉入底座座標，再用已知標記點驗證校準。',
    misconception: {claim: '「旋轉和平移的順序可以任意交換。」', correction: '先移動再繞原點旋轉，連同移動向量也會轉向，結果一般不同。'},
    question: '若座標 (2, 1) 實際以 mm 表示，但平移 t 仍用 cm，應先怎樣做？',
    answer: '先把輸入換成 (0.2, 0.1) cm，旋轉得到 (−0.1, 0.2) cm，加 t 後為 (9.9, 0.2) cm。',
    sources: [{label: 'Northwestern University Modern Robotics：Homogeneous Transformation Matrices', url: 'https://modernrobotics.northwestern.edu/nu-gm-book-resource/3-3-1-homogeneous-transformation-matrices/'}]
  },
  'aerospace:university:0': {
    title: '從空氣動量變化理解民航引擎推力',
    goal: '能把單位時間的動量變化轉成力，並說明噴口壓力為何會帶來另一項貢獻。',
    steps: [
      {label: '以同一參考架比較', text: '以引擎為參考，比較空氣進入與離開時的速度，避免把地面速度混入。'},
      {label: '由每批空氣改為每秒空氣', text: '推力來自動量變化率。若進出質量流率近似相同，動量項可用空氣質量流率乘速度差。'}
    ],
    model: {label: '等質量流率、噴口與環境等壓的概念模型', expression: 'F ≈ ṁ(v出 − v入)', explanation: '假想單氣流模型每秒通過 20 kg 空氣，速度由 70 變成 100 m/s，動量項為 600 N。若噴口和環境壓力不同，還需計入出口面積乘壓差。'},
    application: '航空工程在比較同一航段的推進方案時，還會核對能源消耗、飛行速度、空氣密度和飛機阻力。',
    misconception: {claim: '「只要知道噴流離開得多快，便可算推力。」', correction: '同時需要質量流率、進入速度和相應壓力條件。'},
    question: '兩個假想風扇在同一等壓條件下，每秒帶動 20 kg 空氣。甲增速 30 m/s，乙增速 45 m/s。動量項差多少？',
    answer: '差 20 × (45 − 30) = 300 N。這個數值只比較動量項，不能直接判斷哪個在實際航班更省能。',
    sources: [{label: 'NASA Glenn：Engine Thrust Summary', url: 'https://www.nasa.gov/aeronautics/aeronautics-stem/bga/engine-thrust-summary/'}]
  },
  'aerospace:university:1': {
    title: '由量度不確定度判斷兩個讀數是否相差明顯',
    goal: '能區分實際誤差和估計的不確定度，並合併獨立輸入的不確定度。',
    steps: [
      {label: '找出不確定度來源', text: '同一測距器反覆讀數有變動，校準證書亦可能提供參考不確定度。應寫明各自的估計方法。'},
      {label: '用相同定義比較', text: '標準不確定度近似標準差。若報告使用擴展不確定度，先查證覆蓋因子與條件。'}
    ],
    model: {label: '兩個不相關來源的合成示例', expression: 'u合成 = √(u₁² + u₂²)', explanation: '假設重複性貢獻 0.30 m，校準貢獻 0.40 m，兩者不相關且已換成標準不確定度，合成為 0.50 m。若另選 k = 2，擴展不確定度為 1.0 m。'},
    application: '工程驗證會追蹤儀器、校準日期和量度條件，讓另一組人可以重做比較。',
    misconception: {claim: '「±1.0 m 代表讀數必定落在真值附近一米。」', correction: '要看 ± 下的數值怎樣定義。擴展不確定度用於表達覆蓋區間，仍有超出區間的可能。'},
    question: '相同測距器量兩個相近位置時，如果有同樣的零點偏移，差值還要計兩次這項偏移嗎？',
    answer: '若偏移是恆定的共同加性項，差值會相消。仍要檢查其是否保持一致，並保留各次獨立的波動。',
    sources: [{label: 'NIST TN 1297：合成標準不確定度', url: 'https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-5-combined-standard-uncertainty'}]
  },
  'aerospace:university:2': {
    title: '衛星像素、投影和地面面積',
    goal: '能由等面積格網的像素數估面積，並說明混合像素、雲和投影的限制。',
    steps: [
      {label: '先量格網每格代表甚麼', text: '像素是一塊地面的綜合訊號。海岸上的一格可能同時含有海水與陸地。'},
      {label: '選能支持比較的投影', text: '比較跨區地面面積可轉用合適等面積投影，並在相同解析度和有效觀測範圍比較。'}
    ],
    model: {label: '等面積格網上的簡化面積估計', expression: '面積 ≈ 有效目標像素數 × 單格地面面積', explanation: '假設每格 30 × 30 m，有 120 個有效像素被判為濕地，分類面積約 108,000 m²（10.8 公頃）。邊界混合與分類錯誤可改變結果。'},
    application: '遙感分析員標記雲遮範圍，避免把沒有觀測值的地方當成濕地消失。',
    misconception: {claim: '「把畫面放大，衛星本身便看得更仔細。」', correction: '放大已有像素只改變顯示；原始感測的地面解析度沒有增加。'},
    question: '兩年濕地分類各有 120 和 115 個像素，但第二年有 20 格被雲遮。能否直接報稱減了 5 格？',
    answer: '應先在兩年共同可見範圍比較，或者補充新的無雲觀測。20 格中可能包括原有濕地。',
    sources: [{label: 'NASA：Picturing a Pixel', url: 'https://science.nasa.gov/missions/landsat/picturing-a-pixel/'}, {label: 'Esri：Albers 等面積投影', url: 'https://pro.arcgis.com/en/pro-app/3.5/help/mapping/properties/albers.htm'}]
  },
  'materials:university:0': {
    title: '用槓桿定則還原相的份量',
    goal: '能分清相的成分和相的質量比例，並用成分守恆驗算。',
    steps: [
      {label: '讀出兩個端點', text: '在所選溫度畫水平連線，兩端給出 α 相和 β 相各自的平衡成分。'},
      {label: '把總成分當成加權平均', text: '總成分靠近 α 端，代表所需 α 相較多。計 α 比例用對邊距離。'}
    ],
    model: {label: '二元合金平衡、相與總成分同用質量百分比', expression: 'wα = (Cβ − C₀)/(Cβ − Cα)', explanation: '假設 Cα = 20%、Cβ = 70%、C₀ = 40%，α 相佔 60%，β 相佔 40%。驗算：0.60 × 20% + 0.40 × 70% = 40%。'},
    application: '工程師對照相圖、加工歷史和顯微照片。快冷時原子可能未及擴散到平衡，實際比例可不同。',
    misconception: {claim: '「α 成分為 20%，合金內就有 20% α 相。」', correction: '20% 是 α 相內某元素的質量佔比；整塊合金有多少 α 相，須連同總成分計。'},
    question: '端點仍是 20% 和 70%，總成分換成 65%，哪一相較多？',
    answer: 'α 比例 (70 − 65) ÷ (70 − 20) = 10%，β 為 90%。總成分接近 β 端，結果合理。',
    sources: [{label: 'University of Cambridge DoITPoMS：The Lever Rule', url: 'https://www.doitpoms.ac.uk/tlplib/phase-diagrams/phasediags2.php/lever.php'}]
  },
  'materials:university:1': {
    title: '把應力應變曲線用到零件判斷',
    goal: '能分別解讀曲線斜率、屈服與局部應力集中。',
    steps: [
      {label: '把力和延長換成可比較的量', text: '工程應力用原截面算，工程應變用原標距算。有共同定義才能比較尺寸不同的試件。'},
      {label: '由曲線判斷會否回復', text: '小變形的線彈性斜率是楊氏模量。屈服後卸載，試件可能保留永久變形。'}
    ],
    model: {label: '單軸、均勻、線彈性的示例', expression: 'σ = F/A；ε = ΔL/L₀；σ = Eε', explanation: '以 200 N 拉 20 mm² 截面，平均應力 10 MPa。若 E = 50 GPa，ε = 0.0002，長 100 mm 的均勻標距約伸長 0.02 mm。公式以遠離夾具和缺口的區域為前提。'},
    application: '材料工程師評估變形和承載時，分別查模量、屈服及疲勞資料，再核對零件孔位。',
    misconception: {claim: '「楊氏模量較高，就一定較不易斷裂。」', correction: '模量表示剛度。斷裂和降伏還受缺口、材料韌性及載荷歷史影響。'},
    question: '在試件中央鑽孔後，能否只用原有 10 MPa 判定孔邊不屈服？',
    answer: '應重新估算淨截面，並分析孔邊局部應力集中。原有均勻應力不代表孔邊應力。',
    sources: [{label: 'OpenStax University Physics：應力、應變與彈性模量', url: 'https://openstax.org/books/university-physics-volume-1/pages/12-3-stress-strain-and-elastic-modulus'}]
  },
  'materials:university:2': {
    title: '用存活機率看材料失效',
    goal: '能解讀指定使用時間的可靠度、分布尺度和未失效樣本。',
    steps: [
      {label: '先定義失效', text: '例如在固定載荷下首次見裂紋。破裂、裂紋或強度下降是不同指標，不能混作同一份失效時間。'},
      {label: '保留測試結束仍完好的樣本', text: '它們至少活到測試結束，稱右設限資料。忽略這些樣本會影響分布估計。'}
    ],
    model: {label: '兩參數 Weibull 的存活機率', expression: 'R(t) = exp[−(t/η)ᵝ]', explanation: '假想 η = 1,000 小時、β = 2，500 小時存活機率約 77.9%。η 是尺度參數，t = η 時 R 約 36.8%。應以相符試驗條件下的資料檢查模型。'},
    application: '材料團隊比較兩方案在顧客需要的服務年期前失效的機會，並同列樣本和試驗負荷。',
    misconception: {claim: '「平均壽命相同，任何時段的可靠度都相同。」', correction: '失效時間的散布可以不同。相同平均值仍可有不同早期失效比例。'},
    question: '十件樣本中八件在試驗結束仍正常，擬合時應否只保留那兩件失效？',
    answer: '應保留十件。八件的結束時間是右設限資訊；它們已證明至少活到該時點。小樣本下外推仍要小心。',
    sources: [{label: 'NIST/SEMATECH：Weibull 可靠度模型', url: 'https://www.itl.nist.gov/div898/handbook/apr/section1/apr162.htm'}, {label: 'NIST/SEMATECH：設限資料', url: 'https://www.itl.nist.gov/div898/handbook/apr/section1/apr131.htm'}]
  },
  'sensors:university:0': {
    title: '由校準曲線反推輸入與漂移',
    goal: '能用斜率和截距換算未知輸入，並檢查反推是否超出校準範圍。',
    steps: [
      {label: '用參考值建立模型', text: '以已知輸入取得多個輸出點，用校準曲線估計零點和靈敏度。'},
      {label: '看殘差及獨立核對點', text: '用實測減預測檢查是否有彎曲或漂移。單看相關係數容易漏掉系統性圖樣。'}
    ],
    model: {label: '線性模型的逆向換算', expression: 'y = ax + b → x̂ = (y − b)/a', explanation: '假設 0 至 80 kPa 的校準結果為 y = 0.020x + 0.40 V，讀到 1.40 V，估計 50 kPa。未知讀數若在已驗證範圍外，應標為外推。'},
    application: '儀器工程師用獨立標準件監察漂移，盡早發現同一指令在兩支儀器上換成不同物理量。',
    misconception: {claim: '「曲線越斜，任何量度都越準。」', correction: '斜率只描述靈敏度。偏差、雜訊和參考量本身的不確定度仍影響結果。'},
    question: '照同一公式把 2.40 V 換成 100 kPa，應如何報告？',
    answer: '100 kPa 是外推數字，超出 80 kPa 已驗證範圍。要先用更高的已知壓力校準，或換合適量程。',
    sources: [{label: 'NIST/SEMATECH：校準模型與驗證', url: 'https://itl.nist.gov/div898/handbook/mpc/section3/mpc365.htm'}, {label: 'NIST/SEMATECH：換算日後的量度值', url: 'https://www.itl.nist.gov/div898/handbook/mpc/section3/mpc366.htm'}]
  },
  'sensors:university:1': {
    title: '單次波動、平均精度與偏差',
    goal: '能分辨標準差與平均值的標準誤，並指出何時多量幾次沒有預期效果。',
    steps: [
      {label: '先看每次讀數的散布', text: '在同一目標和設定下重複量度，樣本標準差描述單次讀數的典型波動。'},
      {label: '再看平均值的精度', text: '多次獨立讀數的平均會降低隨機波動。若所有讀數同時受漂移或零位偏差影響，不能依獨立公式消去。'}
    ],
    model: {label: '穩定、獨立重複量度的標準誤', expression: 'u(平均) ≈ s/√n', explanation: '假設 16 次獨立讀數的樣本標準差為 0.8 mV，平均值的隨機標準不確定度約 0.2 mV。仍需另加參考和偏差等貢獻。'},
    application: '比較感測器時可分開報告短期重複性、不同日期漂移及相對標準件的偏離。',
    misconception: {claim: '「平均值很穩定，就一定接近參考值。」', correction: '重複性穩定與系統偏差是兩件事；讀數可以每次都一樣但整體偏高。'},
    question: '感測器每次約比參考件高 2 mV。把測量由 16 次增至 64 次能否消除這差距？',
    answer: '對獨立隨機誤差而言，平均值標準誤約減半；2 mV 的共同偏差需另行查校準或環境。',
    sources: [{label: 'NIST/SEMATECH：重複性與較長期變異', url: 'https://www.itl.nist.gov/div898/handbook/mpc/section3/mpc3332.htm'}, {label: 'NIST TN 1297：平均值標準不確定度', url: 'https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-law-propagation-uncertainty'}]
  },
  'sensors:university:2': {
    title: '把可檢出與可定量分開',
    goal: '能解釋空白雜訊、基質干擾及方法檢出限之間的關係。',
    steps: [
      {label: '先量背景', text: '空白是沒有目標物的操作樣本，應盡量保留相同基質和處理程序，才能反映雜訊與污染。'},
      {label: '再查目標物的訊號能否分開', text: '同一濃度在不同基質可有不同訊號；某些成分增強、遮蔽甚至模仿目標物。'}
    ],
    model: {label: '線性、背景相符的教學級檢出限初估', expression: '濃度檢出限估計 ≈ 3s空白/校準斜率', explanation: '若空白標準差 0.6 訊號單位、斜率為每 mg/L 增加 2 單位，初估 0.9 mg/L。實際方法要用低濃度樣本驗證誤報、漏報與定量精度。'},
    application: '分析員可比對基質空白、加標回收和獨立方法，查明弱訊號能否解讀。',
    misconception: {claim: '「低於檢出限表示樣本完全沒有目標物。」', correction: '在該方法和條件下，訊號與背景未能可靠分開，實際濃度仍可能大於零。'},
    question: '斜率保持不變，換樣本基質後空白標準差由 0.6 升到 1.2。簡化估算有何變化？',
    answer: '初估檢出限由 0.9 升到 1.8 mg/L。還要再驗證低濃度樣本，因為實際斜率或回收也可能變。',
    sources: [{label: 'Eurachem：分析方法適用性（2025 年第 3 版）', url: 'https://www.eurachem.org/images/stories/Guides/pdf/MV_guide_3rd_ed_V1_EN.pdf#page=28'}]
  },
  'solar:university:0': {
    title: '從照到組件的光推算電力',
    goal: '能用組件平面輻照度估算直流功率，並區分組件輸出與逆變器輸出。',
    steps: [
      {label: '先決定光照在甚麼表面', text: '傾斜組件接收到的日照與水平面不同。計算時用組件平面上的輻照度。'},
      {label: '沿用一致的測量位置', text: '組件輸出是直流，屋內或電網側是交流，中間有轉換和線路損失。'}
    ],
    model: {label: '條件固定、忽略其他損失的功率估算', expression: 'P直流 ≈ G平面 A η；P交流 ≈ P直流 η逆變器', explanation: '假設 G = 750 W/m²、面積 2 m²、組件效率 20%，直流約 300 W。逆變器效率 96% 時，交流約 288 W。效率會隨溫度和負載變化。'},
    application: '排查屋頂光伏時，工程師可同時觀察日照、組件溫度和交直流功率，分辨減產出自哪一段。',
    misconception: {claim: '「組件標示 20% 效率，屋頂任何時候都把 20% 日照送上電網。」', correction: '組件效率有測試條件，陣列、逆變器和線路還各有損失及限制。'},
    question: '同一 300 W 直流輸入下，逆變器輸出上限只有 250 W，能否仍估計送出 288 W？',
    answer: '最多約 250 W，其他保護或限電可再降低。超過上限的部分反映削頂，不能按效率無限增加輸出。',
    sources: [{label: '美國能源部：光伏性能與效率', url: 'https://www.energy.gov/cmei/systems/solar-photovoltaic-performance-and-efficiency-basics'}, {label: 'PVWatts 第 5 版模型手冊', url: 'https://www.nlr.gov/docs/fy14osti/62641.pdf'}]
  },
  'solar:university:1': {
    title: '容量因數怎樣反映期間和額定口徑',
    goal: '能從電量計算容量因數，並把不同系統調到一致的比較口徑。',
    steps: [
      {label: '期間和電量互相對應', text: '全年資料用當年完整小時數；只拿日照時間當分母會改變容量因數的定義。'},
      {label: '標明額定功率的位置', text: '組件名義直流功率和逆變器額定交流功率可能不同。分母口徑改了，比例亦會改變。'}
    ],
    model: {label: '容量因數比較（同一假想系統）', expression: 'CF = E ÷ (P額定 × t)', explanation: '假設非閏年交流發電 8,760 kWh。用交流額定 5 kW，CF = 20%；以直流額定 6 kW 作分母，則約 16.7%。應附標籤說明分子與分母。'},
    application: '做年度報告時記錄停機、天氣和限發時段，避免用一個百分比代替損失分析。',
    misconception: {claim: '「容量因數就是組件光電轉換效率。」', correction: '容量因數是電量與額定功率上限的期間比值；光電效率比較同一條件下光功率與電功率。'},
    question: '若兩站容量因數同為 20%，甲 5 kW、乙 10 kW，期間相同且口徑一致，電量是否一樣？',
    answer: '乙的額定功率是甲兩倍，按公式其電量也是兩倍。仍要確認兩站的計量期間。',
    sources: [{label: '美國能源資訊局：Capacity Factor 定義', url: 'https://www.eia.gov/tools/glossary/index.php?id=Capacity_factor'}]
  },
  'solar:university:2': {
    title: '用地區與屋頂兩層資料做光伏選址',
    goal: '能區分區域日照資源和單一屋頂的可發電量，並列出比較條件。',
    steps: [
      {label: '先看大尺度的氣候差異', text: '月度或年度日照圖反映雲量、季節等，但格網無法分辨每座樓的遮蔭。'},
      {label: '再把地圖落到屋頂', text: '核對可用面積、方位、傾角及鄰近建築遮蔭。方位的叫法要標清參考北向和角度。'}
    ],
    model: {label: '同等系統效率下比較兩處屋頂的示意估算', expression: '年發電量 ≈ 平面年輻照量 × 可用面積 × 整體換算比例', explanation: '假設甲有 40 m²、每年 1,200 kWh/m²，乙有 32 m²、1,450 kWh/m²。統一用 16% 換算，約得 7,680 和 7,424 kWh。這些數值是教學假設。'},
    application: '初步選址可用地圖剔除低可用面積屋頂，之後用逐時陰影、現場調查和接駁限制重新估算。',
    misconception: {claim: '「區域日照較高，所有屋頂的總發電量都較高。」', correction: '日照是其中一項，還需比較屋頂可用面積、遮蔭和系統效率。'},
    question: '兩座樓的年度日照圖讀數相同，甲冬季大部分下午被遮，乙沒有。哪項資料能改善比較？',
    answer: '取得逐時陰影或遮蔭時段，配合相同年度的組件平面輻照量。也要核對方位和可用面積。',
    sources: [{label: '美國能源部：Solar Rooftop Potential', url: 'https://www.energy.gov/cmei/systems/solar-rooftop-potential'}, {label: 'PVWatts 第 5 版模型手冊', url: 'https://www.nlr.gov/docs/fy14osti/62641.pdf'}]
  },
  'renewable:university:0': {
    title: '同一儲能循環的能量帳',
    goal: '能在一致量度邊界計算往返效率，並用 kW 和 kWh 分析不同限制。',
    steps: [
      {label: '把量度位置和起終狀態畫清楚', text: '若在系統交流側量度，充放電轉換損失都計入。起終剩餘能量應相近，否則要另計變化。'},
      {label: '分開能量與功率', text: '能量描述總共能交出多少；功率描述每一刻可交出多快。'}
    ],
    model: {label: '匹配充放電週期的簡化能量平衡', expression: 'E流失 = E充入 − E取出；η往返 = E取出/E充入', explanation: '假設同一交流計量點充入 50 kWh、取出 42 kWh，充電前後儲能狀態相同的一整個週期損失 8 kWh，往返效率 84%。輔助設備的計入範圍會改變結果。'},
    application: '調度人員用電網進出電量核對損耗，並獨立用功率上限評估能否支援尖峰負載。',
    misconception: {claim: '「有 42 kWh 可用，就一定能輸出 42 kW 一小時。」', correction: '還需達到 42 kW 的放電功率，並能在該功率下維持一小時。'},
    question: '假設設備能在交流端交出 42 kWh，但最大功率 10 kW，能否單獨支援 12 kW 的一小時負載？',
    answer: '總電量有餘，瞬時需求超過 10 kW。需要其他電源共同供應，或把負載降至上限內。',
    sources: [{label: '美國能源資訊局：電池及抽水蓄能的往返效率', url: 'https://www.eia.gov/todayinenergy/detail.php?id=46756'}]
  },
  'renewable:university:1': {
    title: '把能源設備的跨年開支放回同一天',
    goal: '能計算多期開支的現值，並檢查價格與折現率是否使用相同口徑。',
    steps: [
      {label: '建一條現金流時間線', text: '把採購、保養和更換各放到預計付款的年份。今天的付款不用折。'},
      {label: '配對名義和實質口徑', text: '若金額包括預期通脹，用名義折現率；若以同一年的購買力表示，配合實質折現率。'}
    ],
    model: {label: '每年年底支付、折現率固定', expression: 'PV = Σ Cₜ/(1 + r)ᵗ', explanation: '假設第一年末付 105 元、第二年末付 110.25 元，按 5% 折現，兩筆今日各值 100 元，現值共 200 元。這是示例利率與金額。'},
    application: '能源規劃可把維修方案的現值和停機風險分開呈現，按項目實際期間分析。',
    misconception: {claim: '「把各年金額相加就能公平比較全期成本。」', correction: '時間不同的現金流應換算至同一基準日，並核對是否含通脹。'},
    question: '同樣在第二年末付 110.25 元，折現率改為 10%，現值變大還是變小？',
    answer: '變小，約 110.25 ÷ 1.10² = 91.12 元。要比較方案，所有相同類別現金流都應按一致口徑重算。',
    sources: [{label: 'NIST Handbook 135：能源項目全期成本分析', url: 'https://nvlpubs.nist.gov/nistpubs/hb/2025/NIST.HB.135e2025.pdf#page=95'}]
  },
  'renewable:university:2': {
    title: '用現值與敏感度比較能源投資',
    goal: '能把淨現值讀成條件式判斷，並找出可能改變決策的假設。',
    steps: [
      {label: '比較相對基準的變化', text: '以維持現狀為基準，列出新增建設費、電費節省及保養等差額。若收入和成本來自同一筆效益，勿重複計。'},
      {label: '用情境試探判斷邊界', text: '把發電量、電價或設備壽命逐項改動，找出何時排序翻轉。可靠性及環境影響可另列。'}
    ],
    model: {label: '假設單一建設成本及兩年末淨節省', expression: 'NPV = −I + S₁/(1 + r) + S₂/(1 + r)²', explanation: '假設建設 1,000 元、兩年各淨省 550 元，利率 5%，NPV 約 +22.68 元。正值幅度小，輸入改變可翻轉。例子沒有市場回報承諾。'},
    application: '比較能源項目時可連同發電平穩程度、併網能力和可負擔性，把數字交回具體工作取捨。',
    misconception: {claim: '「正淨現值表示方案任何時候都值得採用。」', correction: '結果依賴預測和已納入的影響，應展示不利情境和未反映的取捨。'},
    question: '若每年只淨省 500 元，其他假設保持，結論如何？',
    answer: 'NPV ≈ −70.29 元。在這個假設下節省不足補回建設開支的現值。原有正值易受節省預測變動影響。',
    sources: [{label: 'NIST Handbook 135：現值與全期成本', url: 'https://nvlpubs.nist.gov/nistpubs/hb/2025/NIST.HB.135e2025.pdf#page=106'}]
  },
  'environment:university:0': {
    title: '用濃度和流量追蹤污染物去向',
    goal: '能把濃度換成質量流率，並區分轉移到其他物流與化學分解。',
    steps: [
      {label: '畫出水處理單元的邊界', text: '列出入流水、出流水、污泥及其他流出。在液體中，濃度乘流量才得到每小時的質量。'},
      {label: '先問有沒有累積與轉化', text: '當水箱正在改變液位，或污染物被分解，不宜只把水中入口和出口直接相等。'}
    ],
    model: {label: '穩態且指定物質沒有化學轉化的簡化帳目', expression: '入流水負荷 = 出流水負荷 + 其他輸出負荷', explanation: '假設入流水 2 m³/h、濃度 10 mg/L，負荷 20 g/h。若出流水流量相同、濃度 4 mg/L，出水 8 g/h。其餘 12 g/h 應在其他輸出中找到。'},
    application: '環境工程分析移除效果時，會同時量度出水和污泥的去向，並檢查採樣時間和流量。',
    misconception: {claim: '「出水濃度下降就代表污染物被消滅。」', correction: '濃度可因稀釋而下降，也可能只是轉移到污泥。質量平衡協助區分原因。'},
    question: '若加清水使流量翻倍、濃度減半，原有物質的每小時負荷如何改變？',
    answer: '負荷不變。2Q × C/2 = QC；仍要查總排放時間及其他物流。',
    sources: [{label: '美國 EPA：污染物負荷計算', url: 'https://echo.epa.gov/trends/loading-tool/resources/loading-calculations'}]
  },
  'environment:university:1': {
    title: '由污染源追蹤到誰真正接觸',
    goal: '能畫出「來源、途徑、受體」的暴露鏈，並以假設數據比較吸入量。',
    steps: [
      {label: '先找完整的暴露途徑', text: '由污染源開始，追蹤傳輸介質、接觸位置和接觸者。例如空氣中的粒子可由工作點傳到走廊，再被在場人士吸入。'},
      {label: '用量度代表實際活動時間', text: '濃度、呼吸量和停留時間共同決定吸入量。應寫明平均值涵蓋哪些時段。'}
    ],
    model: {label: '固定條件下的吸入質量示例', expression: '吸入質量 ≈ 空氣濃度 × 呼吸體積率 × 時間', explanation: '假設 10 µg/m³、0.6 m³/h、接觸 2 h，估算吸入 12 µg。此處僅估吸入質量，吸收劑量還取決於物質及個人條件。'},
    application: '調查兩個工區差異時，把固定監測點和人員的實際活動時間結合，選擇後續量度位置。',
    misconception: {claim: '「濃度相同就代表兩群人的接觸相同。」', correction: '即使濃度相同，停留時間、活動量和接觸方式都會改變暴露。'},
    question: '沿用其他條件，一人在該區逗留 4 h，另一人 1 h。簡化吸入量相差多少？',
    answer: '分別是 24 和 6 µg，前者為後者四倍。推算後果還需要毒性資料與實際接觸條件。',
    sources: [{label: '美國 EPA：Exposure Calculations', url: 'https://www.epa.gov/expobox/exposure-calculations'}]
  },
  'environment:university:2': {
    title: '先定義保護對象，再解讀生態風險',
    goal: '能由壓力來源選出保護目標與可量度指標，並解釋單一篩查比值的限制。',
    steps: [
      {label: '把「保護生態」變成可檢驗目標', text: '若要保護河段魚群繁殖，應講清楚保護哪段河、哪種族群和甚麼時期。'},
      {label: '分開暴露和生物反應', text: '濃度代表壓力，孵化率或繁殖成功率代表一項反應。棲地、溫度和其他壓力也可能影響反應。'}
    ],
    model: {label: '已配對同一介質與生物端點的簡化篩查', expression: '篩查比值 = 暴露估計 ÷ 參考效應水平', explanation: '假設河水樣本估為 3 µg/L，假想相符篩查參考為 2 µg/L，則比值 1.5，應進一步檢查。這是合成數字，不代入真實地點或標準。'},
    application: '生態團隊結合上游及下游對照、水質時間序列和繁殖資料，分辨不同可能原因。',
    misconception: {claim: '「比值 1.5 就表示生物受害程度是 50%。」', correction: '比值是有待調查的篩查訊號。不能直接由比值換算受影響比例。'},
    question: '若下游魚苗較少，但上游和下游的水溫也不同，還需要甚麼才可追查污染因素？',
    answer: '比較多個時段或相似河段、量度污染物和水溫，並核對棲地資料，看看污染暴露與繁殖反應有否一致模式。',
    sources: [{label: '美國 EPA：如何進行生態風險評估', url: 'https://www.epa.gov/risk/conducting-ecological-risk-assessment'}]
  },
  'agriculture-food:university:0': {
    title: '為何族群增長最快的時刻會過去',
    goal: '能用邏輯斯蒂模型比較不同族群大小的即時增長率，並辨認承載量的假設。',
    steps: [
      {label: '觀察兩股相反作用', text: '族群大時個體較多，有機會增加更多；但越接近承載量，資源限制越強。'},
      {label: '把即時速率和總數分開', text: '速率變慢時總數仍可能上升，只要速率仍大於零。'}
    ],
    model: {label: '環境與參數固定的假想族群', expression: 'dN/dt = rN(1 − N/K)，在 N = K/2 時模型增長最快', explanation: '取 K = 400、r = 0.1／日，N = 100 或 300 時都約增加 7.5 個／日；N = 200 時約 10 個／日。這是連續模型的即時速率，實際計數為離散。'},
    application: '農業研究可從長期普查判斷固定承載量的假設是否合理，例如比較雨季和旱季的變化。',
    misconception: {claim: '「一到 K/2，族群數便不再增加。」', correction: 'K/2 是增長速率峰值；到 K 時速率才為零。季節變化可能令實際 K 改變。'},
    question: '同一模型內，觀察到 N 由 200 增至 300。此刻族群仍增長嗎？是比原來快還是慢？',
    answer: '仍增長，由每刻約 10 個／日降至約 7.5 個／日。模型只表示當刻，不能直接當接下來每天固定增幅。',
    sources: [{label: 'OpenStax Calculus Volume 2：The Logistic Equation', url: 'https://openstax.org/books/calculus-volume-2/pages/4-4-the-logistic-equation'}]
  },
  'agriculture-food:university:1': {
    title: '抽查不同地塊後，怎樣估整個農場產量',
    goal: '能按地塊面積或抽樣單位權重合併樣本平均，並解釋空間相近樣本的限制。',
    steps: [
      {label: '按已知土地差異分層', text: '先把地形、灌溉或栽種期相近的土地分成幾組，在每組內抽取相同面積的樣方。'},
      {label: '按目標母體加權', text: '若某組樣本多是為了掌握變動，合併時仍須用土地本身的面積比例。'}
    ],
    model: {label: '以各層面積佔比估計全場單位面積產量', expression: '全場平均估計 = Σ 面積佔比 × 各層平均產量', explanation: '假設甲地佔 75%、乙地佔 25%，樣方平均分別為 8 與 4 kg/m²，全場估計 7 kg/m²。樣本須在各層中具代表性。'},
    application: '研究員分開記錄地塊、樣方位置和抽樣時間，勿把同一位置多次讀數當成獨立地塊。',
    misconception: {claim: '「每種地形各抽五個點，直接平均就代表全場。」', correction: '各種地形面積若不等，同等樣本數會給小面積地形過高份量。'},
    question: '若甲地只佔 25%、乙地佔 75%，兩層平均不變，估計全場平均是多少？',
    answer: '0.25 × 8 + 0.75 × 4 = 5 kg/m²。也應報告樣本量和空間覆蓋。',
    sources: [{label: 'OpenStax：抽樣與數據變異', url: 'https://openstax.org/books/introductory-statistics-2e/pages/1-2-data-sampling-and-variation-in-data-and-sampling'}, {label: 'FAO：Introduction to Sampling', url: 'https://elearning.fao.org/pluginfile.php/945789/block_mtfaocourse/attachment3/1012/NFI3_TextVersion_EN.pdf#page=52'}]
  },
  'agriculture-food:university:2': {
    title: '沿價值鏈查找損耗發生的位置',
    goal: '能用各環節的投入作分母計算損耗，並說明怎樣比較改善機會。',
    steps: [
      {label: '先定義「損耗」的口徑', text: '固定產品、可食部分、鏈段起終點及期間。按規格改作另一用途的數量，可以另外記錄。'},
      {label: '沿鏈追蹤物料和激勵', text: '分級、儲存和運輸的損耗各在不同位置。成本可能落在與受惠者不同的業者身上。'}
    ],
    model: {label: '各段按該段流入量計算', expression: '最終保留比例 = (1 − 損耗率₁) × (1 − 損耗率₂)', explanation: '假設 100 kg 水果在分級後留 90 kg，運輸再損耗該 90 kg 的 10%，售前剩 81 kg。全程損耗 19%。'},
    application: '食品商比較改善方案時可同時列每公斤成本、可能減少的損耗與量度方式，確認是哪個環節改變。',
    misconception: {claim: '「兩段各損耗 10%，合計正好 20%。」', correction: '第二段的分母已減為第一段剩餘量，故同一批合計 19%。'},
    question: '若前段損耗由 10% 降至 5%，運輸仍損耗 10%，100 kg 原料最終多了多少？',
    answer: '從 81 kg 增至 95 × 0.9 = 85.5 kg，多 4.5 kg。再比較保住的價值與改善成本和附帶影響。',
    sources: [{label: 'FAO：沿食品供應鏈量度損耗', url: 'https://www.fao.org/platform-food-loss-waste/food-loss/food-loss-measurement/en'}]
  },
  'cybersecurity:university:0': {
    title: '看告警時先問事件原本有幾常見',
    goal: '能以真陽性與假陽性估算告警可信度，並說明基準率的作用。',
    steps: [
      {label: '分清兩個條件方向', text: '在已知真實事件下能偵測多少，與在已收到告警下有多少是真的，是兩個不同問題。'},
      {label: '把機率轉成人數或事件數', text: '先分開正常和真正異常的群體，對兩群套用各自比率，再合併告警。'}
    ],
    model: {label: '用同一批經標記資料估計告警精確率', expression: '告警精確率 = 真陽性 ÷ (真陽性 + 假陽性)', explanation: '假設 10,000 筆紀錄中有 50 筆真異常，偵測率 80% 得 40 筆真告警；其餘 9,950 筆若各有 1% 誤報機率，預期 99.5 筆假告警。以預期筆數估算，告警中約 28.7% 為真。'},
    application: '防守團隊可用分類後的紀錄核對需要覆查的告警數量和漏報，並分開評估不同服務。',
    misconception: {claim: '「偵測率 80%，意思是八成告警都是真的。」', correction: '偵測率以實際異常為分母，告警精確率以所有告警為分母。'},
    question: '若偵測率和誤報率不變，真正異常在另一個服務中較少出現，該服務的告警可信度通常怎樣？',
    answer: '會下降。異常群體縮小令真告警減少，正常群體仍可產生不少假陽性。應用在新服務時重估基準率。',
    sources: [{label: 'MIT OpenCourseWare：條件機率與 Bayes 定理', url: 'https://ocw.mit.edu/courses/9-07-statistics-for-brain-and-cognitive-science-fall-2016/c253650367960f524be6611392e79c53_MIT9_07F16_lec1.pdf#page=9'}]
  },
  'cybersecurity:university:1': {
    title: '服務端為何只保存密碼驗證資料',
    goal: '能分辨密碼驗證摘要、鹽與可逆加密，並理解專用密碼雜湊的作用。',
    steps: [
      {label: '釐清服務端要回答甚麼', text: '登入只需核對提交憑證是否相符。以雜湊驗證的服務不需要從自己的記錄還原密碼。'},
      {label: '分開鹽和計算成本的角色', text: '每個憑證使用不同隨機鹽，令相同密碼一般不留下相同摘要。成本參數讓每次驗證有刻意的計算開支。'}
    ],
    model: {label: '密碼驗證概念流程', expression: '提交的密碼 + 該帳戶的鹽及方案參數 → 驗證資料比對', explanation: '同一密碼在兩個帳戶可以因鹽不同而產生不同驗證值。驗證可用存有的參數重新比較，服務仍須管理重設、帳戶保護和資料存取。'},
    application: '編寫系統需求時，可要求供應商交代是否保存可還原密碼、如何管理驗證器升級及如何保護重設流程。',
    misconception: {claim: '「隨機鹽是一把要還原密碼的金鑰。」', correction: '鹽是各筆憑證不同的輸入，用於分開驗證結果；雜湊驗證流程沒有解密一步。'},
    question: '某服務說忘記密碼時可以把用戶原有密碼寄回。這與只保存不可逆驗證資料的設計是否相容？',
    answer: '這個描述與只保存不可逆驗證資料不相容。應核實是否保存可還原密碼，並提供設立新憑證的重設流程。',
    sources: [{label: 'NIST SP 800-63B：數碼身分與密碼驗證', url: 'https://pages.nist.gov/800-63-4/sp800-63b.html'}]
  },
  'cybersecurity:university:2': {
    title: '把保安風險交給清楚的責任人',
    goal: '能用具體事件寫出風險，並分辨控制、驗證和接受剩餘風險。',
    steps: [
      {label: '先寫影響，再選措施', text: '交代某個服務出現甚麼事件、誰會受影響、最難恢復的後果是甚麼。'},
      {label: '指定決策人和覆核證據', text: '治理層明確訂下誰負責、何時覆核、用甚麼證據確認措施有效，以及誰授權接受剩餘風險。'}
    ],
    model: {label: '用風險紀錄連接情境與證據', expression: '事件情境 → 影響 → 控制與責任人 → 演練證據 → 剩餘風險', explanation: '校務系統假想情境：非上課時段服務中斷。後備復原演練用了 90 分鐘，而容許中斷為 60 分鐘。已有備份，仍須處理 30 分鐘差距。'},
    application: '團隊可把殘餘差距、處理期限與負責人寫進風險清單，方便資源和優先次序決策。',
    misconception: {claim: '「已買保安服務，風險便已移走。」', correction: '服務只覆蓋合約訂明範圍。機構仍需評估實際控制效果和營運責任。'},
    question: '外判系統的供應商呈報最近演練結果，機構應至少核對哪些事？',
    answer: '核對演練涵蓋自己的服務、證據日期、達到哪項復原目標、差距由誰處理，以及誰可接受未解決風險。',
    sources: [{label: 'NIST：Cybersecurity Framework 2.0', url: 'https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20'}]
  },
  'networks:university:0': {
    title: '比較增闊頻寬與降低雜訊的效果',
    goal: '能轉換分貝表示的訊雜比，在指定模型下比較容量。',
    steps: [
      {label: '先把訊雜比換成線性值', text: '訊雜比是信號功率除以雜訊功率。以 dB 表示時，10 dB 對應線性 10，0 dB 則對應 1。'},
      {label: '交代改頻寬時哪些量固定', text: '指定線性訊雜比不變時，容量和頻寬成正比。若雜訊功率隨頻寬增加，訊雜比也要重算。'}
    ],
    model: {label: '加性高斯白雜訊模型的容量上限', expression: 'C = B log₂(1 + S/N)', explanation: 'B = 2 MHz、S/N = 10 時，C ≈ 6.92 Mbit/s。若同頻寬 S/N 變成 20，C ≈ 8.78 Mbit/s，增加約 27%。示例保持其他模型條件。'},
    application: '通訊工程師用模型了解頻寬、功率和雜訊的取捨，並用實測吞吐量及覆蓋修正。',
    misconception: {claim: '「訊號功率翻倍，資料速率也翻倍。」', correction: '指定模型中的依賴是對數。實際鏈路另有編碼、干擾和錯誤率要求。'},
    question: 'B = 2 MHz、S/N = 0 dB 時，理論容量是否為零？',
    answer: '線性 S/N 是 1，所以 C = 2 × log₂2 = 2 Mbit/s。0 dB 表示兩種功率一樣。',
    sources: [{label: 'MIT OpenCourseWare：Gaussian Channels', url: 'https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/24fb44b6a101e847c32ffe38bbeeea6e_MIT6_441S16_chapter_17.pdf#page=5'}]
  },
  'networks:university:1': {
    title: '服務負載接近上限時，等候為何急升',
    goal: '能分開花在隊列與服務上的時間，並解釋高利用率的取捨。',
    steps: [
      {label: '先計利用率', text: '到達率 λ 與服務率 μ 都用每秒件數。λ/μ 接近 1 表示可消化突發的餘量少。'},
      {label: '分開總時間和純等候', text: '平均總時間由入列到完成，包含平均服務時間 1/μ。'}
    ],
    model: {label: '符合 M/M/1 假設時的穩態平均', expression: '總時間 W = 1/(μ − λ)；等候 Wq = W − 1/μ', explanation: '若 μ = 10 件／秒、λ = 8 件／秒，W = 0.5 秒，Wq = 0.4 秒。λ 升到 9，W = 1 秒。模型假設到達獨立且為泊松、服務時間獨立且為指數分布。'},
    application: '容量規劃會看使用高峰的分位延遲，並糾正平均時段掩蓋擠塞的情況。',
    misconception: {claim: '「負載還沒達 100%，等待時間就一定很短。」', correction: '即使平均尚未飽和，短期到達波動仍可堆積隊列。'},
    question: '如果 λ 及 μ 都是 10 件／秒，能否用公式報一個穩定的平均等待？',
    answer: '模型要求 λ < μ 才有穩態；兩者相等時沒有有限的穩態平均，應降低到達負載或增加服務能力。',
    sources: [{label: 'MIT OpenCourseWare：Queueing Notes', url: 'https://ocw.mit.edu/courses/15-763j-manufacturing-system-and-supply-chain-design-spring-2005/22f4805864deb06eee85acc1601463ba_queueing_note.pdf#page=3'}]
  },
  'networks:university:2': {
    title: '從重傳看可靠性和尾部延遲',
    goal: '能解釋重傳怎樣改善資料交付，同時令部分使用者等待更久。',
    steps: [
      {label: '分清原始封包與服務結果', text: '網絡偶爾遺失封包，可靠傳輸可補發；應用仍可完整收到資料，但可能過了使用者期望的時限。'},
      {label: '同時量正常和慢速時段', text: '平均值可掩蓋少數慢請求。按固定期間記錄延遲分位、成功率與重傳，才能看完整體驗。'}
    ],
    model: {label: '100 次假想操作的經驗分布', expression: 'P95 = 排序後第 95 個值（最近秩）', explanation: '假設 94 次用 40 ms、6 次因補發用 240 ms，平均 52 ms、P95 為 240 ms。100% 最終成功仍可能有 6% 過慢。'},
    application: '服務值班人員可把異常時段的重傳和應用延遲對照，並查伺服器處理時間再歸因。',
    misconception: {claim: '「所有資料最終到達，代表網絡體驗一定好。」', correction: '交付成功和按時交付是兩個指標；互動服務尤其要看尾部延遲。'},
    question: '同一例子若承諾 100 ms 內完成，有多少比例未達目標？',
    answer: '6%。即使最終全部完成，6 次用 240 ms 均超出 100 ms，應與平均延遲及最終成功率分開報。',
    sources: [{label: 'IETF RFC 9293：TCP 可靠傳輸', url: 'https://www.rfc-editor.org/rfc/rfc9293.html'}, {label: 'IETF RFC 6298：TCP 重傳計時器', url: 'https://www.rfc-editor.org/rfc/rfc6298.html'}]
  }
});

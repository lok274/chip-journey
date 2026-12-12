Object.assign(window.SubjectExperiments ||= {}, {
  aerospace: {
    subjectIndex: 0, topic: '力的方向', mode: 'compare',
    setup: '同一架飛機的垂直受力示意：調整升力，再與向下的重力比較。', token: '飛機',
    prediction: {question: '升力剛好等於重力時，淨垂直力指向哪邊？', options: ['向上', '沒有淨垂直力'], correct: 1, hint: '兩個方向相反、大小相同的力會互相抵銷。'},
    actions: [
      {label: '升力較小', route: [0, 1], liftRatio: .65, result: '向下重力較大，淨垂直力指向下方。', valueLabel: '升力 < 重力｜淨力向下'},
      {label: '兩力相等', route: [0, 1], liftRatio: 1, result: '升力與重力抵銷，淨垂直力為零。', valueLabel: '升力 = 重力｜淨力為零'},
      {label: '升力較大', route: [0, 1], liftRatio: 1.35, result: '向上升力較大，淨垂直力指向上方。', valueLabel: '升力 > 重力｜淨力向上'}
    ],
    reason: {question: '為何不能只看升力，就說飛機一定向上飛？', options: ['還要比較重力及飛機原本的運動狀態', '只要有升力就必然立即向上移動'], correct: 0, hint: '力決定加速度，並不直接等於此刻的移動方向。', explanation: '要比較相反方向的力；淨力方向不等於飛機立刻轉向。'},
    caveat: '只比較垂直方向的簡化受力；沒有模擬推力、阻力、速度或真實飛行控制。',
    sourceUrl: 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/four-forces-on-an-airplane/'
  },
  sensors: {
    subjectIndex: 0, topic: '量度與感測', mode: 'calculator',
    setup: '教學假設：環境實際為 25 °C，試比較校準讀數與有 +2 °C 偏差的讀數。', token: '訊號',
    prediction: {question: '若感測器多報 2 °C，畫面會顯示幾度？', options: ['25 °C', '27 °C'], correct: 1, hint: '顯示值＝實際溫度＋示例偏差。'},
    controlGroups: [{label: '感測器狀態', options: ['已校準', '示例偏差 +2 °C']}],
    actions: [
      {label: '已校準', route: [0, 1, 2], metricValue:25, result: '實際 25 °C，示例讀數亦是 25 °C。', valueLabel: '實際 25 °C → 顯示 25 °C'},
      {label: '示例偏差 +2 °C', route: [0, 1, 2], metricValue:27, result: '實際仍是 25 °C，但加入示例偏差後顯示 27 °C。', valueLabel: '實際 25 °C → 顯示 27 °C'}
    ],
    reason: {question: '為何感測器顯示值不一定等於實際環境值？', options: ['量度可能有偏差，需要核對或校準', '只要有數字就不會有誤差'], correct: 0, hint: '回想兩次實驗：環境沒有變，變的是感測器狀態。', explanation: '感測器把環境變化變成讀數，但儀器及量度條件會影響結果。'},
    caveat: '+2 °C 純屬教學假設，並非任何產品的準確度規格；不能用來判斷真實設備是否合格。',
    sourceUrl: 'https://www.nist.gov/pml/sensor-science/thermodynamic-metrology/mercury-thermometer-alternatives/mercury-thermometer-7'
  },
  electricity: {
    subjectIndex: 0, topic: '功率與電能', mode: 'calculator',
    setup: '教學假設：電器在所選時段維持固定功率。改功率或使用時間，觀察電能用量。', token: '電能',
    prediction: {question: '功率不變，使用時間由 1 小時變 2 小時，用電量會怎樣？', options: ['維持不變', '變成兩倍'], correct: 1, hint: '電能＝功率 × 時間；先把 W 換成 kW。'},
    controlGroups: [{label: '電器功率', options: ['100 W', '500 W']}, {label: '使用時間', options: ['1 小時', '2 小時']}],
    actions: [
      {label: '100 W × 1 小時', route: [0, 1, 2], metricValue:.1, result: '0.1 kW × 1 小時＝0.1 kWh。', valueLabel: '0.1 kWh'},
      {label: '100 W × 2 小時', route: [0, 1, 2], metricValue:.2, result: '0.1 kW × 2 小時＝0.2 kWh。', valueLabel: '0.2 kWh'},
      {label: '500 W × 1 小時', route: [0, 1, 2], metricValue:.5, result: '0.5 kW × 1 小時＝0.5 kWh。', valueLabel: '0.5 kWh'},
      {label: '500 W × 2 小時', route: [0, 1, 2], metricValue:1, result: '0.5 kW × 2 小時＝1.0 kWh。', valueLabel: '1.0 kWh'}
    ],
    reason: {question: '為何 W 與 kWh 不能互相當成同一單位？', options: ['W 是功率，kWh 包含使用時間，表示電能', 'W 和 kWh 都只表示使用了幾小時'], correct: 0, hint: '同一部電器用 1 小時與 2 小時，功率相同但總用量不同。', explanation: '瓦特表示使用能量的快慢；千瓦時表示一段時間的電能用量。'},
    caveat: '固定功率、忽略待機及損耗的練習模型；結果不是電費或實際電網負荷預測。',
    sourceUrl: 'https://www1.eere.energy.gov/education/pdfs/basics_intermediateenergyinfobook.pdf'
  },
  environment: {
    subjectIndex: 0, topic: '污染物與濃度', mode: 'calculator',
    setup: '教學假設：同樣 2 mg 污染物均勻混在 1 L 或 2 L 水中。改變水量，看濃度而非污染物總量。', token: '污染物',
    prediction: {question: '污染物總量仍是 2 mg，水量加倍後濃度會怎樣？', options: ['變成一半', '污染物會消失'], correct: 0, hint: '濃度按每公升有多少毫克計算；總量沒有改變。'},
    controlGroups: [{label: '水量', options: ['1 L', '2 L']}],
    actions: [
      {label: '混入 1 L 水', route: [0, 1, 2], metricValue:2, result: '2 mg ÷ 1 L＝2 mg/L；污染物仍有 2 mg。', valueLabel: '2 mg/L'},
      {label: '混入 2 L 水', route: [0, 1, 2], metricValue:1, result: '2 mg ÷ 2 L＝1 mg/L；污染物仍有 2 mg。', valueLabel: '1 mg/L'}
    ],
    reason: {question: '濃度降低，為何不能說污染物已被清除？', options: ['只是分散在更多水中，總量仍相同', '濃度少了一半，污染物總質量也必然少一半'], correct: 0, hint: '比較兩次圖中固定的污染物質量。', explanation: '加水只改變示例濃度，沒有移除污染物；風險仍要看物質種類及接觸情況。'},
    caveat: '2 mg、1–2 L 是假設且忽略化學反應；不能用濃度一個數字判斷飲用或環境安全。',
    sourceUrl: 'https://www.epa.gov/npdes/three-keys-bmp-performance-concentration-volume-and-total-load'
  },
  waste: {
    subjectIndex: 1, topic: '有機物與分解', mode: 'classify',
    setup: '在廚餘處理入口試放入食物殘餘或一般塑膠包裝，觀察能否進入微生物處理路徑。', token: '物料',
    prediction: {question: '一般塑膠包裝混進廚餘後，可以直接當堆肥原料嗎？', options: ['可以，不用理會', '要先按設施要求分開'], correct: 1, hint: '堆肥設施通常要求物料避免混入不適合的包裝。'},
    actions: [
      {label: '已分類的食物殘餘', route: [0, 1, 2], result: '符合這個示例入口的有機物，進入受控的微生物分解流程。', valueLabel: '進入分解路徑'},
      {label: '混入一般塑膠包裝', route: [0], blocked: [1, 2], result: '這個示例先停下並挑出不合適包裝，才可按設施規則處理廚餘。', valueLabel: '先分類，再處理'}
    ],
    reason: {question: '為甚麼廚餘處理前要看清楚混入了甚麼？', options: ['不同物料能否進入處理設施，取決於其性質和設施規定', '所有包裝都會像食物一樣被微生物分解'], correct: 0, hint: '食物殘餘與一般塑膠包裝在這個處理流程中的結果不同。', explanation: '微生物可分解部分有機物；一般塑膠包裝會妨礙這個示例的堆肥流程。'},
    caveat: '可接收物料和操作方法因地區與設施而異；這個示意不保證分解速度或成品質量。',
    sourceUrl: 'https://www.epa.gov/sustainable-management-food/composting'
  },
  'agriculture-food': {
    subjectIndex: 0, topic: '植物生長', mode: 'compare',
    setup: '兩盆同種植物的光照和土壤保持相同，只比較合適供水與暫無供水。', token: '水滴',
    prediction: {question: '其他條件相同，暫無供水一段時間後較可能怎樣？', options: ['生長可能受阻', '一定立即枯死'], correct: 0, hint: '缺水可能影響生長，但不能保證立即出現某種結果。'},
    actions: [
      {label: '合適供水', route: [0, 1, 2], result: '在示例的相同光照與土壤下，水分可支持植物正常生長。', valueLabel: '有合適水分'},
      {label: '暫無供水', route: [0, 1], blocked: [2], result: '缺乏水分可能令生長受阻；實際變化須持續觀察，不能只看一瞬間。', valueLabel: '缺少水分'}
    ],
    reason: {question: '比較兩盆植物時，為何要令光照和土壤相同？', options: ['才較能把觀察差異連到供水條件', '因為光照和土壤完全不影響植物'], correct: 0, hint: '受控比較要盡量只改一項條件。', explanation: '保持其他條件相近，才能較公平地觀察水分對這個示例的影響。'},
    caveat: '這是受控比較示意；植物品種、時間、過量澆水及其他環境因素都會改變結果。',
    sourceUrl: 'https://www.youtube.com/watch?v=tkFPyue5X3Q'
  },
  'medical-devices': {
    subjectIndex: 0, topic: '量度與單位', mode: 'calculator',
    setup: '同一個示例溫度在兩種單位下顯示；數字必須與 °C 或 °F 一起讀。', token: '讀數',
    prediction: {question: '單看儀器顯示「37」而沒有單位，能確定是甚麼溫度嗎？', options: ['不能，還要看單位', '可以，所有溫度計都一樣'], correct: 0, hint: '攝氏與華氏的數字尺度不同。'},
    controlGroups: [{label: '顯示單位', options: ['攝氏 °C', '華氏 °F']}],
    actions: [
      {label: '攝氏顯示', route: [0, 1, 2], thermometerFraction: .56, result: '同一個示例溫度記作 37 °C。', valueLabel: '37 °C'},
      {label: '華氏顯示', route: [0, 1, 2], thermometerFraction: .56, result: '用 °F＝°C × 1.8＋32 換算，同一示例溫度為 98.6 °F。', valueLabel: '98.6 °F'}
    ],
    reason: {question: '為何「37」與「98.6」可以表示同一個溫度？', options: ['單位不同，按換算規則代表同一狀態', '兩個數字相差很大，所以絕不可能相同'], correct: 0, hint: '對照畫面旁邊的 °C 與 °F。', explanation: '量度結果要把數字和單位一起看；這兩個值經溫標換算等值。'},
    caveat: '只教單位和換算，不是體溫診斷、醫療器材校準或健康建議。',
    sourceUrl: 'https://www.nist.gov/pml/owm/si-units-temperature'
  },
  sports: {
    subjectIndex: 0, topic: '肌肉與運動', mode: 'toggle',
    setup: '切換肌肉放鬆或收縮，沿簡化圖觀察訊號與動作的關係。', token: '肌肉',
    prediction: {question: '前臂彎曲時，骨骼會自行收縮來移動嗎？', options: ['會，骨頭自己縮短', '不會，肌肉收縮牽動骨骼'], correct: 1, hint: '骨骼是被肌肉經連接組織帶動的。'},
    actions: [
      {label: '肌肉放鬆', route: [0], blocked: [1, 2], result: '此示意保持原本姿勢；沒有顯示這組肌肉造成的彎曲動作。', valueLabel: '原本姿勢'},
      {label: '肌肉收縮', route: [0, 1, 2], result: '肌肉牽動骨骼，前臂在肘關節處彎曲。', valueLabel: '前臂彎曲'}
    ],
    reason: {question: '這幅圖中，哪個部位提供拉力，哪個部位讓前臂轉動？', options: ['肌肉提供拉力，關節容許骨骼轉動', '骨骼自己縮短，肌肉只跟著移動'], correct: 0, hint: '看神經訊號、肌肉收縮、身體動作的次序。', explanation: '神經訊號引發肌肉收縮；肌肉牽動骨骼，關節讓動作發生。'},
    caveat: '簡化一組手臂肌肉；真實動作涉及多組肌肉和負荷，不作訓練處方。',
    sourceUrl: 'https://www.niams.nih.gov/health-topics/educational-resources/health-lesson-learning-about-muscles'
  },
  finance: {
    subjectIndex: 0, topic: '百分率與利息', mode: 'calculator',
    setup: '教學假設：存滿一年、按單利計息、本金不變。改本金和年利率，觀察一年利息。', token: '利息',
    prediction: {question: '本金 1,000 元、年利率 2%，一年單利是多少？', options: ['20 元', '200 元'], correct: 0, hint: '2%＝0.02；將本金乘 0.02。'},
    controlGroups: [{label: '本金', options: ['1,000 元', '2,000 元']}, {label: '年利率', options: ['2%', '3%']}],
    actions: [
      {label: '1,000 元 × 2%', route: [0, 1], metricValue:20, result: '1,000 × 0.02＝20 元一年單利。', valueLabel: '20 元'},
      {label: '1,000 元 × 3%', route: [0, 1], metricValue:30, result: '1,000 × 0.03＝30 元一年單利。', valueLabel: '30 元'},
      {label: '2,000 元 × 2%', route: [0, 1], metricValue:40, result: '2,000 × 0.02＝40 元一年單利。', valueLabel: '40 元'},
      {label: '2,000 元 × 3%', route: [0, 1], metricValue:60, result: '2,000 × 0.03＝60 元一年單利。', valueLabel: '60 元'}
    ],
    reason: {question: '為何 2,000 元按 3% 一年單利得到 60 元？', options: ['3%＝0.03，本金乘年利率得到 60 元', '把 3% 當成 3 元，再直接加到本金'], correct: 0, hint: '把百分率先改寫成每一元的比例。', explanation: '單利例子的一年利息＝本金 × 年利率；2,000 × 0.03＝60。'},
    caveat: '數值只是假設；沒有複利、稅費或存款條款，不能當成真實產品回報或理財建議。',
    sourceUrl: 'https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/brokered-cds-investor-bulletin'
  },
  legal: {
    subjectIndex: 0, topic: '事實與意見', mode: 'classify',
    setup: '把兩句送貨陳述放到「可核實事實」或「個人意見」位置，再看收據可證實甚麼。', token: '陳述',
    prediction: {question: '哪一句較能直接拿文件核實？', options: ['「貨品於 3 月 2 日送到」', '「送貨太慢」'], correct: 0, hint: '哪一句有可比對的日期紀錄？'},
    actions: [
      {label: '「3 月 2 日送到」', route: [0, 2], result: '可核對送貨紀錄或收據，確認日期是否屬實。', valueLabel: '日期可核實'},
      {label: '「送貨太慢」', route: [1, 2], result: '這是評價；要了解是否合理，還要看約定時間與具體情況。', valueLabel: '評價待說明'}
    ],
    reason: {question: '「送貨太慢」為何不能只憑一句話當成已證實事實？', options: ['它是評價，仍需時間標準和證據支持', '意見必然是假的，不必記錄'], correct: 0, hint: '區分「可查日期」與「對速度的看法」。', explanation: '意見可以有理據，但須與可核實的資料分開整理。'},
    caveat: '只是陳述分類練習，不判定合同義務、過失或法律責任；實際適用法律視地區和案件而異。',
    sourceUrl: 'https://www.youtube.com/watch?v=d9KNt3pxTus'
  },
  accounting: {
    subjectIndex: 1, topic: '資產與負債', mode: 'calculator',
    setup: '教學假設：期初資產 800 元、負債 300 元、權益 500 元；試借入 100 元現金。', token: '借款',
    prediction: {question: '借到 100 元現金，企業是否因此賺了 100 元？', options: ['不是，現金和還款義務會一起增加', '是，收入和權益必然加 100 元'], correct: 0, hint: '借款收到了現金，也增加了需要償還的負債。'},
    controlGroups: [{label: '示例交易', options: ['未借款', '借入 100 元']}],
    actions: [
      {label: '未借款', route: [0, 1, 2], balance: {assets:800, liabilities:300, equity:500}, result: '資產 800 元＝負債 300 元＋權益 500 元。', valueLabel: '800＝300＋500 元'},
      {label: '借入 100 元', route: [0, 1, 2], balance: {assets:900, liabilities:400, equity:500}, result: '現金資產和借款負債各增 100 元：900＝400＋500 元。', valueLabel: '900＝400＋500 元'}
    ],
    reason: {question: '為何借款後資產增了，權益仍可不變？', options: ['同時增加等額負債，資產增加不等於賺到收入', '負債會自動變成權益，所以兩者都增加'], correct: 0, hint: '比較等式左右兩邊：哪些數字同時增加？', explanation: '借款帶來現金，也帶來償還義務；資產＝負債＋權益仍平衡。'},
    caveat: '只展示一筆假設借款，沒有利息、費用、其他交易或會計政策差異；非財務報表建議。',
    sourceUrl: 'https://www.accountingcoach.com/accounting-equation/explanation'
  },
  insurance: {
    subjectIndex: 1, topic: '風險分擔', mode: 'route',
    setup: '在多人共同繳費的示意圖中，切換事故是否符合預先約定的保障條款。', token: '索償',
    prediction: {question: '已買保險後，任何損失都一定獲賠嗎？', options: ['是，所有損失必然獲賠', '不是，仍要看保單條款'], correct: 1, hint: '保障範圍和除外事項由合約訂明。'},
    actions: [
      {label: '示例事故符合條款', route: [0, 1, 2], result: '這個示例的索償可進入審核；實際金額及是否賠付仍須按合約確認。', valueLabel: '可進入索償審核'},
      {label: '示例事故不符合條款', route: [0, 1], blocked: [2], result: '此示例的保障路徑停在條款核對，不能把不受保的損失直接當作獲賠。', valueLabel: '條款不符，路徑停止'}
    ],
    reason: {question: '保險分擔的是甚麼，不能做到甚麼？', options: ['按合約分擔受保損失，但不能令事故不發生', '購買保險可阻止事故，而且任何損失都會獲賠'], correct: 0, hint: '比較事故是否發生與事故後誰承擔費用。', explanation: '保險安排的是符合條款時的財務分擔，不是事故預防或無條件賠付。'},
    caveat: '只說明一般保險概念；保單地區、免賠額、除外事項和實際審核結果沒有在圖中模擬。',
    sourceUrl: 'https://content.naic.org/consumer/how-does-insurance-work'
  }
});

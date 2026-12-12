Object.assign(window.SubjectDeepDives = window.SubjectDeepDives || {}, {
  'ev:university:0': {
    title: '把牽引功率換成每公里耗電',
    goal: '能把車輪輸出、電池供電及行駛能耗分開計算，並解釋輔助負載對慢速行車的影響。',
    steps: [
      {label: '先定能量邊界', text: '車輪克服阻力所需的功率為 Fv。傳動有損耗，所以車輪輸出要除以傳動效率，才估到電池供給傳動系統的功率。'},
      {label: '把功率除以速度', text: '在固定條件下，行駛一公里所用的時間等於一公里除以車速。把電池功率以 kW、車速以 km/h 表示，相除便得 kWh/km。'}
    ],
    model: {
      label: '示例：平路、恆速、固定負載',
      expression: '每 100 km 用電量 = 100 × 電池功率（kW）÷ 車速（km/h）',
      explanation: '假設車速 72 km/h，傳動系統從電池取 9 kW，空調等輔助設備取 1.8 kW。合計 10.8 kW，換算為每 100 km 用 15 kWh，其中 2.5 kWh 來自輔助設備。'
    },
    application: '車輛測試按段落記錄速度、坡度和用電，累計能量後再除以總里程，才方便比較整段行程。',
    misconception: {claim: '「車速低一半，每公里所有用電必然減半。」', correction: '車輛行得慢，同一公里會花更多時間。若空調功率固定，空調每公里的耗電反而上升。'},
    question: '輔助設備一直取 1.8 kW，車速由 72 降至 36 km/h。只計輔助設備，每百公里多用多少電？',
    answer: '由 100 × 1.8 ÷ 72 = 2.5 kWh 增至 5 kWh，多用 2.5 kWh。總耗電還要加上新速度下的牽引耗電。',
    sources: [{label: 'OpenStax：功率與力、速度的關係', url: 'https://openstax.org/books/university-physics-volume-1/pages/7-4-power'}]
  },
  'ev:university:1': {
    title: '比容量、質量口徑與可用能量',
    goal: '能從電子轉移量推算每克活性物質的理論容量，並指出整顆電池比較所需的額外資料。',
    steps: [
      {label: '數每莫耳轉移的電子', text: '假設完整反應時，每莫耳活性物質轉移 z 莫耳電子。乘以法拉第常數可得庫侖，再按 1 mAh = 3.6 C 換算。'},
      {label: '固定質量口徑', text: '活性物質的每克容量使用活性物質質量。整顆電池的分母還包括另一電極、殼體及其他部件。比較時須先對齊分母。'}
    ],
    model: {
      label: '示例：按活性物質換算理論比容量',
      expression: '理論比容量（mAh/g）= zF ÷ (3.6 × 莫耳質量)',
      explanation: '虛構材料每莫耳質量 50 g，可轉移 0.5 莫耳電子，理論比容量約為 0.5 × 96,485 ÷ (3.6 × 50) = 268 mAh/g。公式假設全部對應的電子轉移量可被收集。'
    },
    application: '研發比較材料時先用統一質量口徑估上限，再用劃一的電壓範圍、倍率和老化狀態比較實際結果。',
    misconception: {claim: '「mAh/g 較高代表電池每克儲存的能量較多。」', correction: '電荷量和能量是兩種量。比較能量還需要放電時的電壓，並確認分母包括哪些零件。'},
    question: '同一質量口徑下，假設 A 和 B 同為 200 mAh/g，平均放電電壓為 3 V 和 4 V。按簡化模型各有多少 Wh/kg？',
    answer: '200 mAh/g 等於 200 Ah/kg。假設電壓是按放電電荷加權的平均值，A 約 600 Wh/kg，B 約 800 Wh/kg。兩數仍使用原來的質量口徑。',
    sources: [
      {label: 'NIST/CODATA：法拉第常數', url: 'https://physics.nist.gov/cgi-bin/cuu/Results?search_for=faraday'},
      {label: 'OpenStax：電勢差與單位電荷所帶的能量', url: 'https://openstax.org/books/college-physics-ap-courses-2e/pages/19-1-electric-potential-energy-potential-difference'}
    ]
  },
  'ev:university:2': {
    title: '用回歸預測耗電，再檢查錯在哪裏',
    goal: '能讀懂耗電模型中的係數和殘差，並用新路線檢查模型的預測能力。',
    steps: [
      {label: '先定預測量及輸入', text: '例如以 kWh/100 km 作結果，以車速、氣溫和載重作輸入。每個係數只在模型其餘變數相同的解讀條件下比較。'},
      {label: '按行程保留測試資料', text: '用一部分行程擬合模型，再用另一批路線或日期檢查。把同一行程的相鄰片段分到兩邊，可能令評估過於樂觀。'}
    ],
    model: {
      label: '示例：只在 50–80 km/h 的乾地恆速資料內使用',
      expression: '預測耗電 = 10 + 0.08 ×（車速 − 50），殘差 = 實測 − 預測',
      explanation: '虛構模型在 75 km/h 預測 12 kWh/100 km。若另一條符合條件的路線實測是 14，殘差為 +2，表示模型在這次行程偏低。'
    },
    application: '製作續航估算時按不同天氣、坡度和負載查看殘差，找出應收集甚麼新資料，以及是否需要重新校準。',
    misconception: {claim: '「原有資料擬合得好，便能可靠預測任何速度。」', correction: '擬合只反映觀察到的範圍。在未見過的速度、天氣或路線，模型誤差可能改變。'},
    question: '模型在試驗集平均殘差接近零，但上斜多數偏低、落斜多數偏高。平均值有甚麼問題？',
    answer: '正負殘差會互相抵銷。分坡度看殘差、平均絕對誤差及樣本數，再在獨立路線檢查加入坡度後有否改善。',
    sources: [{label: 'NIST/SEMATECH：用殘差檢查已擬合模型', url: 'https://www.itl.nist.gov/div898/handbook/pri/section6/pri619.htm'}]
  },
  'medical-devices:university:0': {
    title: '重複度高，讀數仍可能有偏差',
    goal: '能區分讀數散布、平均值的標準不確定度與共同偏差。',
    steps: [
      {label: '分開平均與分散', text: '樣本標準差 s 描述單次讀數波動。對條件相同且獨立的重複量度，平均值來自這一來源的標準不確定度是 s/√n。'},
      {label: '另外比較參考值', text: '若每次讀數都有同一方向的偏移，多量幾次通常不能消除這個偏移。參考器具本身也有不確定度。'}
    ],
    model: {
      label: '虛構台架讀數，單位採任意刻度',
      expression: '重複性分量 = s/√n',
      explanation: '同一輸入量得 101、102、103，平均 102，樣本標準差 1。重複性分量約 0.58。若參考值為 100，觀察到的差值是 +2，仍須核查參考值及其他來源。'
    },
    application: '器材驗證人員以多個參考點比較偏移和散布，並記錄夾具、環境和參考器具，方便別人重現台架條件。',
    misconception: {claim: '「重複讀數愈集中，結果就一定愈接近真值。」', correction: '集中只描述重複度。校準偏移可以令整組讀數一致地偏高或偏低。'},
    question: '四個獨立讀數的 s = 2，若在同樣條件量 16 次且 s 仍為 2，哪個數會改變？',
    answer: '平均值的重複性分量由 2/√4 = 1 降至 2/√16 = 0.5；單次讀數的散布及共同偏差並未因重複次數增加而消失。',
    sources: [{label: 'NIST TN 1297：重複觀察與量測不確定度傳播', url: 'https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-law-propagation-uncertainty'}]
  },
  'medical-devices:university:1': {
    title: '放在同一張表，辨認四種檢測結果',
    goal: '能把靈敏度、特異度與陽性預測值對應到不同分母。',
    steps: [
      {label: '先用參考標準分欄', text: '以有、無目標狀況分欄，再以檢測陽性、陰性分列。靈敏度和特異度各問真實狀況已知後的測試結果。'},
      {label: '換到陽性那一列', text: '陽性預測值從已測出陽性的所有人出發。兩個分母方向不同，不能把靈敏度倒過來當成陽性預測值。'}
    ],
    model: {
      label: '虛構驗證樣本：2,000 人、當中 100 人有目標狀況',
      expression: '陽性預測值 = 真陽性 ÷（真陽性 + 假陽性）',
      explanation: '假設靈敏度 80%、特異度 95%，真陽性為 80 人，假陽性為 1,900 × 5% = 95 人，因此陽性預測值約為 46%。換一個基礎比例便要重算。'
    },
    application: '閱讀器材驗證報告時，核對招募人群、參考標準和未能判讀的結果是否有被排除。',
    misconception: {claim: '「靈敏度 80%，所以陽性結果有 80% 機會正確。」', correction: '80% 是有目標狀況的人測出陽性的比例。陽性預測值還受假陽性及基礎比例影響。'},
    question: '在同一個虛構樣本，真陽性保持 80 人，假陽性降至 20 人。陽性預測值及靈敏度分別是多少？',
    answer: '陽性預測值為 80/100 = 80%，靈敏度也是 80/100 = 80%。這次兩數剛好相等，各自的分母仍然有不同含義。',
    sources: [{label: '美國 FDA：診斷測試研究的統計報告原則', url: 'https://www.fda.gov/regulatory-information/search-fda-guidance-documents/statistical-guidance-reporting-results-studies-evaluating-diagnostic-tests-guidance-industry-and-fda'}]
  },
  'medical-devices:university:2': {
    title: '把器材的技術表現與臨床主張對上',
    goal: '能判斷台架測試、使用研究和臨床比較各回答哪一條問題。',
    steps: [
      {label: '先把主張寫得可測', text: '「感測器讀數在台架上接近參考值」和「使用器材後某項健康結果改善」的研究對象和觀察指標都不同。'},
      {label: '對齊使用情境', text: '臨床證據須說明參與者、比較條件、主要結果及跟進時間。器材版本、操作方式或場地不同都會影響證據的適用性。'}
    ],
    model: {
      label: '示例：三項證據各有對應主張',
      expression: '台架 → 讀數表現　操作研究 → 操作錯誤　臨床比較 → 健康結果',
      explanation: '虛構感測器的台架誤差下降，但模擬操作中，20 人有 6 人讀錯畫面提示。這支持改善提示設計，並提供後續研究的問題。'
    },
    application: '開發團隊可把產品主張逐項連到證據，並記下未測試的人群或使用環境。',
    misconception: {claim: '「台架讀數準確，就證明器材能改善健康結果。」', correction: '讀數表現只是其中一環。提出健康結果的主張，須量度該結果並考慮臨床設計和比較條件。'},
    question: '一份報告只量過器材發出提示的速度。若要判斷提示能否減少操作錯誤，下一步需要觀察甚麼？',
    answer: '在預定使用情境，用預先界定的任務和錯誤分類記錄實際操作，並使用適當比較條件。提示發得快仍未說明人能否理解並執行。',
    sources: [{label: '美國 FDA：醫療器材關鍵臨床研究設計指引', url: 'https://www.fda.gov/regulatory-information/search-fda-guidance-documents/design-considerations-pivotal-clinical-investigations-medical-devices'}]
  },
  'education:university:0': {
    title: '由完整示例過渡到獨立解題',
    goal: '能按學生已有知識調整提示，並用新題分辨照抄與真正理解。',
    steps: [
      {label: '辨認學生卡住的步驟', text: '先用短題分辨學生未懂概念，還是同時要閱讀太多分散的資料。兩種問題需要不同調整。'},
      {label: '逐步收起支援', text: '教師可先示範完整推理，再出一道留一兩步給學生完成的題。學生能解釋做法後，再安排題材有變化的新題。'}
    ],
    model: {
      label: '示例：用同一概念逐步提高獨立程度',
      expression: '完整示例 → 補全步驟 → 獨立作答 → 新情境解釋',
      explanation: '先用 $80 貨品減價 25% 示範如何找原價和折扣，再把相同概念放到反推原價的題目。若學生不懂為何要除以 0.75，可回到「售價佔原價幾多」的圖說。'
    },
    application: '教材編排可把圖、單位與關鍵解說置於同一處，並用短檢查題決定何時減少提示。',
    misconception: {claim: '「例題寫得愈長，初學者一定學得愈深。」', correction: '冗長說明會分散注意力。例題要集中在關鍵推理，再按學生表現加入適量細節和變化。'},
    question: '學生照着例題全部答對，但換成不同數字和題材就找錯基準。下一步應檢查甚麼？',
    answer: '請學生先指出哪個量是基準，並用自己的話說明。再給一題只改題材而保持算式結構相同的題，確認困難是辨識基準還是計算。',
    sources: [{label: '新南威爾士州教育部：課堂認知負荷與完整示例', url: 'https://education.nsw.gov.au/about-us/education-data-and-research/cese/publications/practical-guides-for-educators-/cognitive-load-theory-in-practice'}]
  },
  'education:university:1': {
    title: '用共同權重看清組別比例的影響',
    goal: '能計算合併平均數，並辨認同一群體的前後比較何時受到組成改變影響。',
    steps: [
      {label: '先看同一組前後', text: '若測驗口徑相同，可先分開比較初階班和高階班。再看兩期各有多少學生，找出整體變化由哪裏來。'},
      {label: '如要比較，說明共同權重', text: '把兩期組平均套用同一組班別權重，可以回答「若班別比例相同，整體會如何」。這是標準化比較。'}
    ],
    model: {
      label: '示例：班內都提高，合併數值卻下降',
      expression: '合併平均 = Σ（組別人數 × 組別平均）÷ 總人數',
      explanation: '第一期初階班 20 人平均 60，高階班 80 人平均 80，合計 76。第二期初階班 80 人平均 65，高階班 20 人平均 85，合計 69。逐組都加 5 分，整體下降來自組成改變。'
    },
    application: '呈報訓練成效時並列組別人數、組內變化及整體平均，方便同事判斷是否需要再按起點分組。',
    misconception: {claim: '「整體平均降低，所有類型的學生都退步。」', correction: '班別比例改變可以拉低整體值，即使各班各自有進步。'},
    question: '上例若每期都用初階班和高階班各 50% 作權重，兩期標準化平均各是多少？',
    answer: '第一期（60 + 80）/2 = 70，第二期（65 + 85）/2 = 75。這對應兩班各佔一半的比較條件。要推斷課程效果還要考慮學生選入班別及其他影響。',
    sources: [
      {label: 'OpenStax 商業統計：中心量數與加權平均', url: 'https://openstax.org/books/introductory-business-statistics-2e/pages/2-3-measures-of-the-center-of-the-data'},
      {label: 'Simpson’s Paradox: Examples（全篇）', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC5936043/'}
    ]
  },
  'education:university:2': {
    title: '用「想量甚麼」設計評量證據',
    goal: '能從預定的學習成果倒推題目和評分方法，說明題目在哪些條件下支持結論。',
    steps: [
      {label: '先定要作甚麼推論', text: '如果要判斷學生能否把比例概念用在陌生情境，就要看到他解釋關係和選擇基準的證據。'},
      {label: '核對題目引出的證據', text: '題目若只需背公式，便很難看出遷移能力。若文字難度過高，也可能混入閱讀能力的影響。'}
    ],
    model: {
      label: '評量三角：認知、觀察、詮釋',
      expression: '學習目標 → 可觀察作答 → 按證據作判斷',
      explanation: '虛構新題要求學生比較兩張不同尺寸地圖的比例尺。評分分開記「選對基準」和「算術正確」，便可區分概念已掌握但算錯與根本找錯基準。'
    },
    application: '教研團隊可先用少量學生試題並詢問他們怎樣得出答案，再修訂評分規準和模糊字句。',
    misconception: {claim: '「題目容易改、評分一致，就可以量度任何想測的能力。」', correction: '評分一致描述可靠程度，仍要看任務和結果能否支持某個特定的解讀。'},
    question: '兩位學生同樣得 8 分。甲在新題說明了基準，乙靠熟悉題型套算式。可否由同分推斷兩人都會遷移？',
    answer: '分數可相同，但支持遷移能力的證據不同。加入陌生情境與推理評分，才有較直接的證據比較。',
    sources: [{label: '美國國家科學、工程及醫學院：Knowing What Students Know，評量三角', url: 'https://www.nationalacademies.org/read/10019/chapter/4'}]
  },
  'healthcare:university:0': {
    title: '沿感染鏈檢查防護有沒有覆蓋缺口',
    goal: '能把一項防護措施對應到感染鏈環節，並區分風險途徑與已證實感染。',
    steps: [
      {label: '畫出哪些環節要連在一起', text: '感染鏈把來源、離開來源的途徑、傳播、進入人體及易感者等條件連起來。某個環節存在，仍未能單獨證實有傳播。'},
      {label: '逐條途徑核對', text: '同一場所可有多種接觸機會。教學分析先列出可能路徑，再分別說明某個措施針對哪一段，以及要用甚麼觀察判斷它有否落實。'}
    ],
    model: {
      label: '示例：診所教育情境，沒有實際病原體資料',
      expression: '可能來源 → 接觸途徑 → 可能暴露；逐段配對控制措施',
      explanation: '假設觀察到取用共用物品後沒有完成既定清潔紀錄。這顯示一個流程缺口，仍需查核紀錄與實際操作，也未能單憑缺口判定哪個人受到感染。'
    },
    application: '感染防控團隊可用事件時序、環境和流程紀錄整理假設，依當地指引及專業評估釐清。',
    misconception: {claim: '「見到一項措施做齊，就證明所有感染路徑都受控。」', correction: '措施往往針對特定環節或途徑。完整評估要核對各條相關路徑及實際執行情況。'},
    question: '一項改善針對共用物件的接觸情境。報告寫成「同時消除了所有吸入風險」，這個結論欠缺甚麼？',
    answer: '欠缺針對吸入途徑的措施及證據。接觸與吸入的暴露路徑有別，應分別列出假設和可支持的觀察。',
    sources: [{label: '美國 CDC/NIOSH：感染鏈的組成', url: 'https://www.cdc.gov/niosh/learning/safetyculturehc/module-2/3.html'}]
  },
  'healthcare:university:1': {
    title: '兩個服務群組的陽性數怎樣合併',
    goal: '能按各組陽性人數加權合併預測值，並指出合併結果會遮掩哪些差異。',
    steps: [
      {label: '固定報告的分母', text: '先分清服務接觸人次、接受測試的人數及陽性人數。陽性預測值的分母只包括陽性結果。'},
      {label: '合併四格表的計數', text: '合併服務資料時，先加總各組真陽性與假陽性的數量，再算比例。這等於按組別陽性人數加權。'}
    ],
    model: {
      label: '虛構教學例子：兩組接受相同測試',
      expression: '合併陽性預測值 =（各組真陽性總數）÷（各組陽性總數）',
      explanation: '甲組 10 個陽性中有 2 個真陽性，乙組 90 個陽性中有 45 個真陽性。兩組分別是 20% 及 50%，合併為 47/100 = 47%。'
    },
    application: '服務分析可並列不同轉介來源的報告資料，另註明各組的驗證方式及參考標準，以免誤用整體數字。',
    misconception: {claim: '「兩組陽性預測值的簡單平均，就是服務整體的比例。」', correction: '各組陽性人數不同，所以陽性較多的組別對合併比例影響更大。'},
    question: '乙組數量降至 20 個陽性，當中一半為真陽性，而甲組維持原例。合併比例如何改變？',
    answer: '真陽性為 2 + 10 = 12，陽性總數為 10 + 20 = 30，合併比例變成 40%。兩組本身的比率沒變，改變的是服務的組成。',
    sources: [{label: '美國 FDA：診斷測試研究結果與統計報告', url: 'https://www.fda.gov/regulatory-information/search-fda-guidance-documents/statistical-guidance-reporting-results-studies-evaluating-diagnostic-tests-guidance-industry-and-fda'}]
  },
  'healthcare:university:2': {
    title: '用覆述確認交接有落到責任人手上',
    goal: '能從模擬交接找出責任、期限和確認步驟的缺口。',
    steps: [
      {label: '分開已知資訊和待辦', text: '把當前狀態、尚待確認的資訊及下一項任務說清楚，讓接收者知道哪些內容需要跟進。'},
      {label: '安排接收者覆述', text: '發送者提出待辦與期限，接收者用自己的話覆述，發送者核對。覆述可揭露雙方原來用同一詞語指不同工作。'}
    ],
    model: {
      label: '模擬行政交接的完成條件',
      expression: '任務＋責任人＋期限 → 接收者覆述 → 發送者核對',
      explanation: '例如檢查預約系統未同步的紀錄。若接收者覆述成「明天查」，但原安排是本班結束前核對，覆述讓雙方即時澄清期限。'
    },
    application: '跨專業團隊可用固定交接架構整理資訊，再保留提問或雙向確認的時間。',
    misconception: {claim: '「群組發送成功，就等於有人接手。」', correction: '傳送紀錄只表示訊息已送出。接手要有人確認收到，並明白由誰在甚麼時候處理。'},
    question: '模擬交接寫着「報告未到，之後再看」，接收者只回覆「收到」。還缺哪些可核對資料？',
    answer: '寫清楚誰負責查看、何時查看、沒收到時按哪項既定流程跟進，再請對方覆述任務和期限。',
    sources: [{label: '美國 AHRQ TeamSTEPPS：交接與覆述確認', url: 'https://www.ahrq.gov/teamstepps-program/curriculum/communication/overview/index.html'}]
  },
  'tourism:university:0': {
    title: '從單一距離改為出發時間的可達性',
    goal: '能把步行、等候及轉乘納入門到門時間，解釋景點排名如何因旅客和時段而改變。',
    steps: [
      {label: '列出整段行程', text: '從酒店步行到車站、等車、乘車、轉乘，最後走到景點入口。任何一段都可能令直線距離較近的地點反而更難到達。'},
      {label: '按旅客需求與時段作比較', text: '同一條路線的班次、升降機和步行條件可能不同。不能把上午的結果直接套到晚上。'}
    ],
    model: {
      label: '示例：按 30 分鐘門到門時間篩選景點',
      expression: '門到門時間 = 步行 + 等候 + 乘車 + 轉乘',
      explanation: '虛構景點甲合計 6 + 8 + 10 + 3 = 27 分鐘，景點乙為 4 + 2 + 20 + 6 = 32 分鐘。就這一班次，只有甲在 30 分鐘範圍內。'
    },
    application: '規劃行程時可為不同出發時間及交通方式各畫一張圖，標明資料日期和無障礙路線是否已確認。',
    misconception: {claim: '「地圖上的 30 分鐘範圍對所有旅客都一樣。」', correction: '步行能力、所需設施、等候和班次足以改變邊界。應交代採用哪一組條件。'},
    question: '如果甲晚上等車變成 18 分鐘，乙仍是 32 分鐘，排序及 30 分鐘範圍如何改變？',
    answer: '甲變成 37 分鐘，乙較快，兩者都超過 30 分鐘。若旅客有不同的步行或轉乘需要，還要重新計算。',
    sources: [{label: '國際運輸論壇：以交通時間和可到達目的地衡量可達性', url: 'https://www.oecd.org/en/publications/benchmarking-accessibility-in-cities_4b1f722b-en.html'}]
  },
  'tourism:university:1': {
    title: '把旺淡需求與房間上限一起計算',
    goal: '能按不同需求情境扣除容量限制，並描述平均貢獻與淡市風險。',
    steps: [
      {label: '先在每個情境限制銷量', text: '同一晚的售出房數受可售房量限制。每種需求情境分別取需求和容量的較小值，再乘機率。'},
      {label: '比較正常和偏低的表現', text: '除了求預期貢獻，還可列出每個情境實際會有多少貢獻。相同的期望值可對應不同的收入波動。'}
    ],
    model: {
      label: '虛構示例：同一晚可售 80 房',
      expression: '預期貢獻 = Σ〔情境機率 × min（需求，可售房量）× 單房貢獻〕',
      explanation: '需求 50 房及 110 房各有一半機率，售出 50 或 80 房。單房貢獻 $300，預期貢獻是 65 × $300 = $19,500。淡市情境為 $15,000，尚未扣固定成本。'
    },
    application: '酒店可用情境比較定價和容量選擇，並把取消、不同房型和渠道費分開建模。',
    misconception: {claim: '「只要先算平均需求，便可以用它算預期售房數。」', correction: '遇到容量上限時，旺市未能賣出的需求不能補回淡市空置。應在每個情境先套用容量。'},
    question: '假設容量 100 房，需求 60 或 140 房各一半機率，單房貢獻 $250。預期貢獻多少？',
    answer: '預期售出 0.5 × 60 + 0.5 × 100 = 80 房，貢獻 $20,000。用平均需求 100 直接計會高估 $5,000。',
    sources: [{label: 'OpenStax 統計：離散結果的期望值', url: 'https://openstax.org/books/statistics/pages/4-2-mean-or-expected-value-and-standard-deviation'}]
  },
  'tourism:university:2': {
    title: '用同星期預測，再留出未見過的測試日',
    goal: '能建立旅遊需求的簡單季節基準，並用日期順序比較預測誤差。',
    steps: [
      {label: '從週期基準開始', text: '若星期六普遍比周一繁忙，可用上星期同一日的數量預測今星期。可另標明公眾假期、活動和停業日期。'},
      {label: '保留未來時段作測試', text: '模擬當時的決策，只用預測當刻已知的資訊。用同一批日期評估不同模型，再按日型拆看誤差。'}
    ],
    model: {
      label: '示例：衡量每日預測平均差多遠',
      expression: '平均絕對誤差 = Σ |實際數量 − 預測數量| ÷ 日數',
      explanation: '某景點三個測試日預測 80、100、70 人，實際是 90、80、75 人。平均絕對誤差是 (10 + 20 + 5)/3 ≈ 11.7 人／日。'
    },
    application: '酒店會區分已完成預訂和未受容量限制的需求。例如滿房日只看到售出的房晚，未必看到所有被拒的預訂。',
    misconception: {claim: '「使用後來發生的訂單資料，會令當時的短期預測更準。」', correction: '後來的訂單在原決策時尚未收到。用它評估過去的預測會高估實際表現。'},
    question: 'A 的整體誤差較小，B 在節日預測較準。如果教材情境只為節日排人手，還要比較哪一部分？',
    answer: '比較兩者在多個未見過節日中的誤差、偏高偏低方向及樣本數，並考慮人手不足與過剩的代價。',
    sources: [{label: 'Forecasting: Principles and Practice：季節基準、誤差及時間序列驗證', url: 'https://otexts.com/fpp3/toolbox.html'}]
  },
  'construction:university:0': {
    title: '面積誤差如何受量度工具影響',
    goal: '能比較長、闊讀數對估算面積的影響，辨認共用儀器造成的相關性。',
    steps: [
      {label: '先比較哪個尺寸影響較大', text: '長或闊的少量變化對面積的影響，分別約等於變化量乘另一邊長度。先算兩個來源各會帶來多少平方米的變化。'},
      {label: '留意兩個讀數是否一起偏移', text: '同一儀器若有尺度偏差，長闊可能同向偏高。這樣簡單地把兩項當獨立平方相加，會遺漏共變異。'}
    ],
    model: {
      label: '示例：只考慮小幅及互相獨立的量度標準不確定度',
      expression: 'u(A) ≈ √[(W × u(L))² + (L × u(W))²]',
      explanation: '虛構板面長 12 m、闊 3 m。若長的不確定度是 0.02 m，闊是 0.05 m，兩項約影響 0.06 m² 和 0.60 m²，合成約 0.60 m²。闊的量度是主要來源。'
    },
    application: '工程數量核對可把圖則差異、尺寸量度和物料損耗分開記錄，再檢查哪項對落單數量影響最大。',
    misconception: {claim: '「兩個獨立的量度讀數，必然來自兩項互相獨立的誤差。」', correction: '分開讀數仍可能共用校準、比例尺或操作者偏差。要從量度過程判斷相關性。'},
    question: '長和闊使用同一比例尺，後來發現每邊都被高估 1%。算出的面積約高估多少？',
    answer: '兩邊各乘 1.01，面積乘 1.01² = 1.0201，高估 2.01%。這是共同尺度偏差的教學例子，與獨立隨機讀數波動不同。',
    sources: [{label: 'NIST TN 1297：量測不確定度的靈敏係數與共變異項', url: 'https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-law-propagation-uncertainty'}]
  },
  'construction:university:1': {
    title: '用兩條平衡條件找支撐反力',
    goal: '能用合力與合力矩兩條條件分析簡化的雙支點示意。',
    steps: [
      {label: '畫出外力和支點', text: '先標出每個力的方向及作用點，再選一個轉動參考點。遇到通過該點的力，其力臂為零。'},
      {label: '用力矩求一邊、用合力求另一邊', text: '順時針和逆時針力矩要採一致正負號。解出一個反力後，再用上方與下方的總力平衡核對。'}
    ],
    model: {
      label: '課堂模型：忽略自重的雙支點模型',
      expression: 'ΣF = 0，ΣM = 0',
      explanation: '兩個支點相距 4 m，100 N 向下力位於左端支點右方 1 m。以左支點做力矩中心，右反力 × 4 = 100 × 1，所以右反力 25 N、左反力 75 N。'
    },
    application: '先用簡圖理解支點如何分擔力，再辨認真實結構要另處理的材料變形、自重、連接和荷載組合。',
    misconception: {claim: '「兩個支點各分一半重量。」', correction: '在這個模型中，兩邊各半只適用於總外力作用在正中等具對稱的情形。'},
    question: '上例把同一個力移到離左支點 3 m，反力怎樣變化？',
    answer: '右反力為 100 × 3/4 = 75 N，左反力為 25 N。向右移動後，右支點要提供更大的反力以維持力矩平衡。',
    sources: [{label: 'OpenStax 大學物理：靜力平衡的兩個條件', url: 'https://openstax.org/books/university-physics-volume-1/pages/12-1-conditions-for-static-equilibrium'}]
  },
  'construction:university:2': {
    title: '把風險登記變成有責任人和觸發點的行動',
    goal: '能把模糊的工程風險轉成可監察的事件、後果、責任及覆核條件。',
    steps: [
      {label: '分開原因、事件和後果', text: '寫「因供應商尚未確認交貨，物料可能遲到，導致安裝次序要改」。只寫「安裝風險高」很難知道要監察甚麼。'},
      {label: '安排覆核與升級', text: '列出觀察訊號、責任人、當時須採取的預先措施及覆核日期。已經發生的事件要進入問題處理，並保留跟進紀錄。'}
    ],
    model: {
      label: '示例：虛構裝修項目的供應跟進',
      expression: '觸發點 → 指定責任人 → 備選行動 → 覆核結果',
      explanation: '假設星期三未有交付確認，採購主任在例會提出替代物料個案，團隊再核對工期、成本及文件。觸發訊號不等於事件已發生。'
    },
    application: '工程經理按影響、可監察程度和處理期限安排資源，並定期檢查措施執行後還剩甚麼風險。',
    misconception: {claim: '「填好紅黃綠等級，便完成風險管理。」', correction: '顏色分級可協助排序，仍須安排責任、行動、證據和覆核。'},
    question: '登記寫着「交通受阻，物料可能遲到」，但沒有指派責任人。下一次例會需要補上哪些資料？',
    answer: '列出何時核實運輸狀態、誰核實、哪個訊號啟動後備安排、安排對工序的影響，以及覆核日期。',
    sources: [{label: '英國財政部 Orange Book：風險的辨識、處理和監察', url: 'https://www.gov.uk/government/publications/orange-book/the-orange-book-management-of-risk-principles-and-concepts'}]
  },
  'logistics:university:0': {
    title: '平均需求相同，缺貨機會可以截然不同',
    goal: '能從需求分布計算簡化的缺貨機率與預期缺貨量。',
    steps: [
      {label: '先定缺貨的時段及容量', text: '假設每日開始時只有固定數量可供應，日內無補貨。需求超過供應，就在這個模型中記一次缺貨。'},
      {label: '分開缺貨頻率與缺貨幅度', text: '前者把缺貨情境的機率相加。後者把每個情境的欠貨件數乘其機率再加總。'}
    ],
    model: {
      label: '虛構示例：一天供應 100 件',
      expression: '預期缺貨件數 = Σ［情境機率 × max（需求 − 供應，0）］',
      explanation: '甲店需求總是 100 件，預期缺貨為零。乙店需求為 60 或 140 件，各一半機率，平均同為 100，但缺貨機率是 50%，預期每天缺 20 件。'
    },
    application: '物流規劃可比較同平均需求但波動不同的貨品，再考慮到貨期、存貨成本和目標服務水平。',
    misconception: {claim: '「庫存夠應付平均需求，就不會經常缺貨。」', correction: '需求可以常常高於平均值。要看分布的高需求一側以及補貨速度。'},
    question: '上例乙店把可供應量提高到 120 件。缺貨機率和預期缺貨件數分別是多少？',
    answer: '需求為 140 的情境仍缺貨，機率仍是 50%。每次缺 20 件，乘 0.5 得平均每天缺 10 件。',
    sources: [{label: 'OpenStax 統計：離散情境的期望值與波動', url: 'https://openstax.org/books/statistics/pages/4-2-mean-or-expected-value-and-standard-deviation'}]
  },
  'logistics:university:1': {
    title: '最短路徑還要過時間窗這一關',
    goal: '能先判斷路線是否符合交收時間，再比較路程與可靠性。',
    steps: [
      {label: '為每段路選擇一致權重', text: '如目標是早到，就用時間。遇到要換車、排隊或等候場地開放，要把這些時間納入。'},
      {label: '先剔除不可行路線', text: '路程最短的方案可能在限制時間外到達。要先檢查可交收時間、車輛限制及已知關閉路段。'}
    ],
    model: {
      label: '示例：倉庫 9:00 出發，10:00 起收貨',
      expression: '最早開始交收 = max（預計到達，場地開放時間）',
      explanation: '直達需 40 分鐘，到 9:40 要等 20 分鐘。另一條路需 55 分鐘，到 9:55 要等 5 分鐘。兩線都最早在 10:00 開始交收。'
    },
    application: '派車團隊把客戶時間窗、已知交通變動和轉運接駁放入規劃，並保留路線假設方便臨場重算。',
    misconception: {claim: '「公里最少的路線，一定最早送到。」', correction: '距離只是其中一項成本。行車速度、等待時間和交收限制可能改變結果。'},
    question: '10:00–10:15 才可交收。甲路線到達 10:20，乙路線到達 9:55。可等候的情況下何者可行？',
    answer: '乙等到 10:00 可交收。甲的到達時間已過截止時間。還要按實際交收所需時間核對整項操作可否完成。',
    sources: [{label: 'Google OR-Tools：有時間窗的車隊路線規劃', url: 'https://developers.google.com/optimization/routing/vrptw'}]
  },
  'logistics:university:2': {
    title: '同一貨件多次掃描，如何整理成一段歷程',
    goal: '能區分貨件識別碼、事件識別碼、發生時間及入庫時間。',
    steps: [
      {label: '分清物件和事件', text: '貨件 ID 指向哪一件貨。一次掃描或狀態更新各是一個事件，應能獨立辨認，不把同一貨件的所有紀錄視為重複。'},
      {label: '同時保存兩種時間', text: '事件可以在離線時發生，系統稍後才收到。如果只依接收時間重排狀態，歷程可能看似倒退。'}
    ],
    model: {
      label: '示例：一筆離線紀錄比後續紀錄遲到',
      expression: '辨認同一事件 → 保留發生時間與記錄時間 → 檢視狀態變更',
      explanation: '虛構貨件的出倉事件在 09:00 發生，12:00 才上傳。配送站收件在 11:00 發生並即時記錄。查運輸歷程時按事件時間看，系統稽核仍保留兩筆實際入庫時間。'
    },
    application: '整合倉庫與運輸系統時可使用共通事件欄位，為重複傳送、時區或時間缺失先定處理規則。',
    misconception: {claim: '「最後收到的更新，必然是最新的貨物狀態。」', correction: '網絡或離線作業可令接收次序與發生次序不同。還要檢查事件識別和來源。'},
    question: '收到貨件相同、事件 ID 相同的一筆資料兩次，另有不同 ID 的同一貨件新掃描。應如何處理？',
    answer: '如來源與內容也一致，重送事件可視為同一筆。不同 ID 的掃描要按發生時間和流程規則核對，再決定是否是有效的新事件。',
    sources: [{label: 'GS1 EPCIS：供應鏈事件共通資料標準', url: 'https://ref.gs1.org/standards/epcis/'}]
  },
  'biopharma:university:0': {
    title: '受體佔用增加時，為甚麼會越來越接近上限',
    goal: '能用無量綱的配體濃度與解離常數比值，解釋佔用曲線的飽和。',
    steps: [
      {label: '把游離濃度換成相對倍數', text: '簡化平衡模型以游離濃度 C 除以解離常數 Kd。相對倍數等於 1 時，約一半位點被佔用。'},
      {label: '看上限造成的非線性', text: '可佔用位點有限。當佔用率已接近上限，再提高濃度只會帶來有限的額外佔用。'}
    ],
    model: {
      label: '純數學示意：單一、互不影響的位點處於平衡',
      expression: '若 x = C/Kd，佔用率 θ = x/(1 + x)',
      explanation: 'x = 1 時佔用率為 50%，x = 2 時約 67%，x = 9 時為 90%。曲線漸近 100%。這裏只比較同一簡化模型的比例。'
    },
    application: '讀研究圖表時，把佔用率曲線與功能反應曲線分開找出量度終點。兩者可能有不同的形狀和半數點。',
    misconception: {claim: '「佔用率 90%，就有 90% 的功能反應或療效。」', correction: '功能反應還可能受訊號傳遞和受體特性影響。臨床結果需另有研究證據。'},
    question: '在這個模型中，x 從 1 增至 2 和 x 從 8 增至 16，同樣為一倍增幅。哪一段的佔用率提高較多？',
    answer: '前者約由 50% 到 67%，增加約 17 個百分點。後者約由 89% 到 94%，增加約 5 個百分點。後者靠近飽和。',
    sources: [{label: 'British Journal of Pharmacology：配體結合與反應模型的研究回顧', url: 'https://bpspubs.onlinelibrary.wiley.com/doi/10.1111/bph.14988'}]
  },
  'biopharma:university:1': {
    title: '同一風險差，需要配上不確定度',
    goal: '能比較原始事件率、絕對風險差與區間，並辨認何時不宜把結果說成無差異。',
    steps: [
      {label: '先統一終點和分母', text: '比較兩組時，要使用相同的事件定義與跟進時間，並交代分母是所有納入者還是紀錄完整者。'},
      {label: '指出差值的不確定程度', text: '相同百分點差可以來自不同樣本數。樣本數較小時抽樣誤差通常較大，可能同時容許負差和正差。'}
    ],
    model: {
      label: '虛構研究示例：獨立兩組，每組 200 個觀察',
      expression: '風險差 = p₁ − p₂，近似 95% 區間 = 風險差 ± 1.96 × SE',
      explanation: '甲組 40/200 = 20%，乙組 60/200 = 30%。差為 −10 個百分點，標準誤約 4.30 個百分點，近似區間為 −18.4 至 −1.6 個百分點。這是常態近似且只表達抽樣變異。'
    },
    application: '閱讀研究摘要時可先看每組事件數，再對照研究預先定義的終點、比較方向和區間。',
    misconception: {claim: '「區間包含零，就證明兩組完全一樣。」', correction: '區間包含零表示按這項分析無法排除零差；同一區間仍可容許一定幅度的差異。'},
    question: '另一項虛構研究的風險差也是 −10 個百分點，區間卻為 −23 至 +3。怎樣表達結果較準確？',
    answer: '點估計仍為 −10 個百分點，但區間容許負差、沒有差異或小幅正差。需看樣本數、缺失及研究設計，並按照預先訂明的判準解讀。',
    sources: [{label: 'OpenStax 統計：比較兩個獨立樣本的比例', url: 'https://openstax.org/books/introductory-statistics-2e/pages/10-3-comparing-two-independent-population-proportions'}]
  },
  'biopharma:university:2': {
    title: '讓別人從報告追回原始紀錄',
    goal: '能說明來源、時間、版本及更正理由如何支持臨床資料完整性。',
    steps: [
      {label: '先記資料出處和責任', text: '一個研究數值要能追溯由甚麼記錄取得、何時輸入和由誰處理。引用紙本和電子資料時都要說明來源。'},
      {label: '更正時保留前後的路徑', text: '保留原有紀錄及更動時間、責任和理由，讓獨立覆核者可分辨有根據的更正與無法解釋的改動。'}
    ],
    model: {
      label: '示例：虛構分析表發現時間欄錯置',
      expression: '來源紀錄 → 匯入版本 → 更正理由 → 覆核證據',
      explanation: '覆核者由分析表追到來源紀錄，發現日期的日與月被對調。修訂後可保留前後版本和來源對照，讓其他人知道哪些列受到影響。'
    },
    application: '研發團隊可在研究各階段安排覆核，使報告結果能回溯到資料擷取與處理過程。',
    misconception: {claim: '「最終表上的數值正確，便不需要知道之前版本。」', correction: '保留改動紀錄讓人核對更正範圍和理由，也能重現當時的分析。'},
    question: '兩份匯出檔的樣本數不同，但檔名沒有版本，亦沒有排除紀錄。可否挑一份直接作最終分析？',
    answer: '先核對來源、匯出時間、納入規則和資料排除原因，再按研究程序覆核並保留決定。差異本身未說明哪份有效。',
    sources: [{label: '美國 FDA 發布的 ICH E6(R3)：良好臨床規範與資料治理', url: 'https://www.fda.gov/regulatory-information/search-fda-guidance-documents/e6r3-good-clinical-practice-gcp'}]
  },
  'retail:university:0': {
    title: '由賣多幾件推算促銷實際貢獻',
    goal: '能比較折扣前後貢獻，並求出在簡化條件下需要補回的銷量。',
    steps: [
      {label: '列表比較每件貢獻', text: '扣除每件隨銷量變動的貨品、包裝和交易成本。若有退貨，也要對齊計算期和淨銷量的口徑。'},
      {label: '再看全店受到甚麼影響', text: '促銷可能令顧客轉買折扣商品或提前購買。若研究問題是促銷對全店的作用，須把被替換的銷售及活動成本算進去。'}
    ],
    model: {
      label: '虛構例子：比較同一貨品兩種售價',
      expression: '貢獻 =（售價 − 每件變動成本）× 淨銷量',
      explanation: '原價 $100、成本 $60、賣 50 件，貢獻 $2,000。折扣價 $90、每件成本相同，每件貢獻 $30，至少賣 67 件才達原來貢獻。'
    },
    application: '零售團隊會另外列出一次性折扣推廣費、其他商品銷量和活動後退貨，核對淨效果。',
    misconception: {claim: '「促銷後營業額上升，貢獻必定上升。」', correction: '售價下調會壓縮每件貢獻。營業額增加的幅度未必足以補回變動成本。'},
    question: '上例折扣期間賣了 65 件。營業額比原價時高嗎？貢獻又如何？',
    answer: '營業額為 $5,850，高於原來 $5,000；貢獻是 65 × $30 = $1,950，低於原來 $2,000。兩項指標回答不同問題。',
    sources: [{label: 'OpenStax 管理會計：邊際貢獻與成本銷量利潤分析', url: 'https://openstax.org/books/principles-managerial-accounting/pages/3-summary'}]
  },
  'retail:university:1': {
    title: '用中點法比較兩種售價的需求彈性',
    goal: '能計算弧彈性，並區分描述銷量改變和識別由售價造成的改變。',
    steps: [
      {label: '用兩個觀察值的平均作基準', text: '兩個價位之間的需求變化用平均需求量作分母，價格變化用平均價格作分母。倒轉起點與終點仍會得到一樣的彈性。'},
      {label: '檢查其他條件', text: '季節、競爭對手、缺貨或廣告亦會改變銷量。量度價格作用時，要盡量比較背景相近的時段或組別。'}
    ],
    model: {
      label: '示例：兩個虛構價位和需求量',
      expression: '中點彈性 =（需求量差 ÷ 平均需求量）÷（價格差 ÷ 平均價格）',
      explanation: '售價由 $100 降至 $80，需求由 100 升至 150 件。需求變幅為 50/125 = 40%，價格變幅為 −20/90 ≈ −22.2%，彈性約為 −1.8。'
    },
    application: '零售商可用弧彈性描述兩個價位之間的反應，再用對照或隨機試驗核實價格是否主要原因。',
    misconception: {claim: '「算出的 −1.8 適用於同一貨品的任何價位。」', correction: '這個數值只代表例子中的價位區段。換價位、客群及促銷背景後，反應可以不同。'},
    question: '上例降價時剛巧增加首頁推廣。中點彈性仍算得出嗎？能否單獨歸因於價格？',
    answer: '算式仍可描述觀察到的價格與數量變化，但推廣同時改變，單憑前後數據無法分開兩者的影響。',
    sources: [{label: 'OpenStax 經濟學：需求價格彈性及中點法', url: 'https://openstax.org/books/principles-economics-2e/pages/5-1-price-elasticity-of-demand-and-price-elasticity-of-supply'}]
  },
  'retail:university:2': {
    title: '用對照組量度優惠帶來的額外購買',
    goal: '能由促銷組和對照組的購買率算出增量，並說明比較條件。',
    steps: [
      {label: '先定群組和量度時段', text: '把符合條件的顧客隨機分配到優惠組與對照組。比較同一期間、同一購買定義下的結果。'},
      {label: '計算絕對差，保留原分母', text: '優惠組交易有些本來就會發生。用兩組購買率的差估計增量，另核對優惠是否傳到對照組及客群數是否足夠。'}
    ],
    model: {
      label: '虛構隨機分組：每組 500 人',
      expression: '購買率增量 = 優惠組購買率 − 對照組購買率',
      explanation: '優惠組 55 人購買，即 11%；對照組 40 人購買，即 8%。觀察差為 +3 個百分點，對應每 500 人約多 15 人購買。'
    },
    application: '營銷團隊可再比較確實收到的商品貢獻、優惠成本及活動之後的退貨，評估短期增加是否值得。',
    misconception: {claim: '「55 筆優惠組交易全部由優惠造成。」', correction: '對照組也有交易。增量估算只把超過對照基準的差額歸到優惠。'},
    question: '若對照組也可透過轉發取得優惠碼，還能把比較看成一組全有優惠、一組全無優惠嗎？',
    answer: '兩組實際接觸條件已有重疊。先保留隨機指定組別的結果，再記錄優惠流入對照組的情況，解釋兩組差值可能被拉近。',
    sources: [{label: 'Google Ads：促銷／廣告實驗中的增量衡量', url: 'https://developers.google.com/google-ads/api/docs/experiments/lift-reporting'}]
  },
  'media:university:0': {
    title: '同一組數據如何因分母及呈現方式改變焦點',
    goal: '能比較兩個標題取用的事實和範圍，寫出可核對且交代背景的版本。',
    steps: [
      {label: '把變化量和比率放在一起', text: '當總人數也改變，單計宗數和按比例計算可得不同方向。讀者要知道原始數目、分母及時間範圍。'},
      {label: '分開觀察和歸因', text: '即使兩項變化同時發生，標題仍要有足夠證據才可寫成因果。還要核對兩期資料定義是否相同。'}
    ],
    model: {
      label: '示例：虛構平台的兩期有效投訴',
      expression: '投訴比例 = 有效投訴宗數 ÷ 同期活躍帳戶數',
      explanation: '上期 20 宗／2,000 個帳戶為 1%。本期 30 宗／6,000 個帳戶為 0.5%。宗數多了 10，比例跌了 0.5 個百分點。'
    },
    application: '編輯可將數據來源、分母和變量定義隨圖附上，避免裁切圖軸或只挑一段日期令視覺變化誇大。',
    misconception: {claim: '「只要標題數字沒有抄錯，讀者就必然得到完整意思。」', correction: '缺少分母或範圍，即使個別數字正確，亦可能令讀者對趨勢作錯誤判斷。'},
    question: '如何用一句話寫出例子中的兩種方向，而不推斷變化原因？',
    answer: '「本期有效投訴由 20 增至 30 宗，同期活躍帳戶由 2,000 增至 6,000 個，按帳戶計的投訴比例由 1% 降至 0.5%。」',
    sources: [{label: 'Reuters：報道準確性、背景及編輯標準', url: 'https://reutersagency.com/about/standards-values/'}]
  },
  'media:university:1': {
    title: '大樣本仍可能只反映願意答問卷的人',
    goal: '能分開隨機抽樣波動、覆蓋不足和無回應偏差。',
    steps: [
      {label: '先畫出由目標群體到回應者的路徑', text: '問卷可能只接觸到某一類觀眾。即使有機會接觸，願意填的人也可能與沒填的人不同。'},
      {label: '按已知資料檢查組成', text: '對照觀眾已知的年齡、收看渠道或使用頻率。即使加權後已知組成接近，組內未量到的差異仍可能令比例偏移。'}
    ],
    model: {
      label: '示例：原回應權重與目標人群權重不同',
      expression: '加權估算 = Σ（目標組別比重 × 組別回應比例）',
      explanation: '虛構回應者中重度觀眾佔 80%、輕度佔 20%，各組滿意率為 90% 和 50%，原加總是 82%。若目標群體實為各半，按組別加權得 70%，仍依賴組內回應者可代表其組別。'
    },
    application: '發布媒體民調時交代招募方式、涵蓋群體、回應率和加權欄位，讓讀者清楚結論可推及誰。',
    misconception: {claim: '「有十萬份回應，所以自願網上投票自然有代表性。」', correction: '更多回應可減少某些隨機波動，但自選及覆蓋偏差可以持續存在。'},
    question: '問卷按收看頻率加權後，發現同一頻率組別內仍多數是追星讀者。還有甚麼問題？',
    answer: '頻率權重修正了已知組別比例，仍未修正每組內部的自選差異。需要更合適的抽樣或其他可比資料，並交代尚未解決的限制。',
    sources: [{label: 'AAPOR：網上樣本的招募、覆蓋與資料品質', url: 'https://aapor.org/reports/data-quality-metrics-for-online-samples-considerations-for-study-design-analysis/'}]
  },
  'media:university:2': {
    title: '推薦系統先找候選，再排序及調整',
    goal: '能分辨推薦流程三個階段，指出點擊率在哪些情況下會誤導。',
    steps: [
      {label: '先找相關候選內容', text: '從大量內容選出一批可能相關的候選。這一步若漏掉某類節目，後面的排序再精細也排不到它。'},
      {label: '排序後可按任務再調整', text: '排序可估計完成播放或回訪的可能性。最後再按重複度、內容類別和使用者已說明的偏好調整展示順序。'}
    ],
    model: {
      label: '示例：教學平台推薦三部短片',
      expression: '候選生成 → 按預測分數排序 → 依展示條件重排',
      explanation: 'A1、A2、B1 的示意分數為 0.80、0.75、0.70。若首兩格設定為不同系列，A1 和 B1 會先顯示。分數的高低與實際學習成效仍要用不同指標檢查。'
    },
    application: '內容團隊可一併觀察曝光範圍、觀看完成或使用者回饋，避免只提升一個容易量度的數字。',
    misconception: {claim: '「得到較多點擊的片，必然最受全部觀眾歡迎。」', correction: '展示位置和曝光次數也能推高點擊。較少被展示的片沒有同等機會被選到。'},
    question: '一部內容在所有候選清單中都沒有出現。應先查哪個環節？',
    answer: '先查候選生成，包括該內容是否已索引、是否落入候選條件和能否被取回。若候選中有它再查看排序與重排。',
    sources: [{label: 'Google 機器學習教材：推薦系統的三階段架構', url: 'https://developers.google.com/machine-learning/recommendation/overview/types'}]
  },
  'food-service:university:0': {
    title: '從合成增長曲線辨認倍增模型的適用範圍',
    goal: '能從無量綱示意數據檢查是否近似每段倍增，並解釋它和實際食品風險的界線。',
    steps: [
      {label: '比較相同區間的倍數', text: '指數模型假設相同長度的觀察區間有相近的倍數。若只有兩個點，尚未足夠分辨趨勢是否持續。'},
      {label: '辨認不同曲線階段', text: '示意增長曲線可出現起初變化少、中段較快、後段趨平的情況。只可在符合假設的中間段用固定倍增描述。'}
    ],
    model: {
      label: '課堂合成數據：五個等距觀察點',
      expression: '各段倍數 = 下一點的相對指數 ÷ 這一點的相對指數',
      explanation: '示意指數 1、1.1、2.2、4.4、4.5。中間兩段約各為 2 倍，首尾兩段變化較小。數據是抽象模型，沒有實際時間、菌種或食品條件。'
    },
    application: '看食品研究報告時分清說明曲線形狀的模型和實際量度資料。不同樣品所觀察的量、時段及條件需要逐項對照。',
    misconception: {claim: '「前兩段翻倍，便可用同一速度推算全部觀察期。」', correction: '越出有證據支持的階段，增長倍數也可能改變。應檢查後續數據。'},
    question: '另一組指數是 2、4、8、9。哪兩段支持倍增近似，最後一段能否用同一比值描述？',
    answer: '2 到 4 及 4 到 8 各為兩倍，8 到 9 僅約為 1.13 倍。資料只在首兩段支持倍增近似。判斷實際食品風險須另有適用的量度和證據。',
    sources: [{label: 'OpenStax 數學：指數模型與倍增時間', url: 'https://openstax.org/books/precalculus/pages/4-7-exponential-and-logarithmic-models'}]
  },
  'food-service:university:1': {
    title: '餐單組合變動會令損益平衡點移動',
    goal: '能按餐單組合計算平均每份貢獻，並交代銷售比例改變時要重算。',
    steps: [
      {label: '把每款餐點的貢獻分開', text: '由售價扣除每份變動成本，再用估算的銷售份數比例作權重。'},
      {label: '用完整組合向上取整', text: '若模型以固定組合出售，可按一整組的貢獻計算。要達損益平衡，組數須取整，並檢查時間段內是否能供應。'}
    ],
    model: {
      label: '虛構示例：一組由甲、甲、乙三份餐點組成',
      expression: '平衡組數 = 固定成本 ÷ 每組貢獻，結果向上取整',
      explanation: '甲每份貢獻 $15、乙每份 $30，一組貢獻 $60。假設期間固定成本 $1,500，需要 25 組，即 75 份。'
    },
    application: '餐飲團隊可按堂食、外賣和不同菜式分別估算貢獻，避免使用錯誤的餐點比例或漏記平台費。',
    misconception: {claim: '「上月的損益平衡份數可直接套用在這個月。」', correction: '當售價、成本、固定支出或餐單組合改變，原分界可能移動。'},
    question: '若上例改為一份甲、兩份乙一組，其他假設相同，多少份可達平衡？',
    answer: '每組貢獻為 $15 + $60 = $75。需要 20 組即 60 份，因為模型假設高貢獻餐點的比例提高了。',
    sources: [{label: 'OpenStax 管理會計：損益平衡與銷售組合', url: 'https://openstax.org/books/principles-managerial-accounting/pages/3-summary'}]
  },
  'food-service:university:2': {
    title: '從每小時容量找出餐廳真正的瓶頸',
    goal: '能計算串聯站點的上限，說明改善不同站點的效果。',
    steps: [
      {label: '把每站容量換成同一單位', text: '收單、配餐和交付用每小時完成的同類訂單作比較。不要直接把員工人數當作每站產出。'},
      {label: '找最小容量，再觀察排隊', text: '若每張單都經過各站、沒有平行替代且現有需求足夠，最小容量限制整體可達產出。改善後重新尋找最小值。'}
    ],
    model: {
      label: '虛構示例：不計故障及轉換時間的三站模型',
      expression: '理想最大產出 = min（各站每小時容量）',
      explanation: '收單 80、配餐 45、交付 60 單／小時，整體上限 45。若只把收單加至 100，產出上限仍是 45，配餐前的等候反而可能增加。'
    },
    application: '經理可對照時段訂單與現場排隊變化，尤其要分清短暫需求高峰和長時間容量不足。',
    misconception: {claim: '「每個崗位都做得更快，整體出餐就會按比例加快。」', correction: '加快某一站只有在限制解除或減少其他阻塞時才提高整體上限。實際速度還受需求與波動影響。'},
    question: '配餐提高至每小時 70 單，交付和收單維持原例。新上限是多少？',
    answer: '最小容量變為交付的 60 單／小時。若需求只有每小時 40 單，實際產出也無需達到 60。',
    sources: [{label: 'MIT OpenCourseWare：產能規劃與瓶頸管理', url: 'https://ocw.mit.edu/courses/15-772j-d-lab-supply-chains-fall-2014/1dd429bbbdc60f253a127439dada6ef2_MIT15_772JF14_Lec06.pdf'}]
  },
  'fashion:university:0': {
    title: '用整數限制比較兩款服裝的生產組合',
    goal: '能寫出兩款衣物共同使用物料的限制，並檢查整件生產的可行性。',
    steps: [
      {label: '先選目標及決策變數', text: '以甲款件數 x、乙款件數 y 作決策變數。目標可以是訂單完成量或總貢獻，兩種目標可能得到不同方案。'},
      {label: '核對每種布和最低訂單', text: '相同資源不能分開花兩次，兩款用量的總和要小於存量。件數是非負整數，也須遵守已確認的最低交付數。'}
    ],
    model: {
      label: '虛構示例：甲款每件用 2 m，乙款每件用 1 m',
      expression: '2x + y ≤ 19；x、y 是整數；x ≥ 4',
      explanation: '假設只有 19 m 同款面布且要交至少 4 件甲。在這個模型中做 4 件甲後可做 11 件乙，總數 15。要再做一件甲，須少做兩件乙，總數會減少。'
    },
    application: '排產團隊在數量模型之外再看布幅、花紋方向、尺寸配搭和裁剪浪費，確定模型列出的組合是否可做。',
    misconception: {claim: '「算出的用布長度剛好，就保證排樣可行。」', correction: '長度只是一條限制。紙樣形狀、布幅、花紋或品質檢查都可能改變可用裁剪量。'},
    question: '仍用 19 m，如果最低交付改為 6 件甲，而且其他條件固定，最多可做多少件乙和多少件總量？',
    answer: '甲用 12 m，餘 7 m 可做 7 件乙，合共 13 件。可另外核對是否有足夠配件和實際版型用布。',
    sources: [{label: 'Google OR-Tools：目標、限制和整數變數', url: 'https://developers.google.com/optimization/mip'}]
  },
  'fashion:university:1': {
    title: '把吸濕、導濕、乾燥和耐磨分開量度',
    goal: '能讀懂四類紡織物性資料，按用途提出可比較的量度方案。',
    steps: [
      {label: '分清水分發生甚麼事', text: '吸收描述布料收了多少水，導濕描述液體怎樣在織物內移動，乾燥則問水分離開樣本所需時間。三項須各自說明測試條件。'},
      {label: '比較時記下結構和整理', text: '相同纖維名稱的布仍可能有不同織法、厚度及表面處理。要把這些差異與量度條件一併記錄。'}
    ],
    model: {
      label: '示例：用兩項指標說清不同表現',
      expression: '保留水量 = 參考時刻濕重 − 乾重',
      explanation: '兩件虛構樣本乾重同為 10 g，固定參考時刻濕重為 12 或 11 g，分別保留 2 或 1 g 水。這個量度沒有提供達指定乾重的所需時間，亦沒有量度耐磨。'
    },
    application: '材料團隊按產品用途定義測試與優先次序，避免把單一實驗結果直接寫成整件衣服的性能。',
    misconception: {claim: '「保留水少，便證明布乾得較快而且更耐磨。」', correction: '保留水量只反映指定時間的狀態。乾燥要看隨時間變化，耐磨要另外量度磨損。'},
    question: '甲吸收較多水但導濕較慢。若問題是汗水能否移離接觸面，應先看哪項資料？',
    answer: '先看與接觸面和使用方向一致的導濕或液體轉移量度。吸收量仍有參考價值，但單靠它不足以判斷水分移到哪裏。',
    sources: [
      {label: 'AATCC TM195：織物液態水分管理測試概覽', url: 'https://members.aatcc.org/store/tm195/591/'},
      {label: '北卡州立大學紡織學院：舒適及服用表現', url: 'https://textiles.ncsu.edu/tpacc/comfort-performance/'}
    ]
  },
  'fashion:university:2': {
    title: '用穿着任務找出原型問題',
    goal: '能設計一項穿着任務，比較觀察到的行為與使用者表達的偏好。',
    steps: [
      {label: '先找真實使用條件', text: '研究產品在哪裏穿、怎樣穿脫、要配合甚麼動作。招募時考慮尺碼、活動能力及相關使用經驗。'},
      {label: '把親眼看到和聽到的意見分開', text: '有人說喜歡外觀但仍難以穿脫。記錄完成情況、卡住的位置和使用者解釋，再決定下一版要試哪個改動。'}
    ],
    model: {
      label: '示例：從可觀察行為安排原型迭代',
      expression: '任務 → 觀察 → 原因假設 → 修改後再測',
      explanation: '六位受試者同時比較兩款虛構外套，有四人用單手時卡在其中一款拉鏈。可先檢查拉鏈拉環是否難以握穩，下一次再用相同任務比較改動後表現。'
    },
    application: '試穿結果可用於改善版型、扣件和尺碼說明。整理資料時要同時記錄不同人群的需求與觀察條件。',
    misconception: {claim: '「身邊的人都說好看，便代表原型容易使用。」', correction: '外觀喜好和穿着操作是不同問題。廣泛的使用者需求也需要有代表性的招募與任務。'},
    question: '五名同一尺碼的參加者都順利扣上原型外套。要判斷其他尺碼是否同樣合用，還須取得甚麼證據？',
    answer: '邀請其他目標尺碼和使用條件的參加者完成相同任務，記錄哪一步受阻和是否有尺寸相關的共同問題，再安排修改。',
    sources: [{label: '英國政府數碼服務手冊：設計如何運用使用者研究', url: 'https://www.gov.uk/service-manual/user-research/how-user-research-improves-service-design'}]
  }
});

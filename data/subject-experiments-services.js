Object.assign(window.SubjectExperiments ||= {}, {
  ev: {
    subjectIndex: 1, topic: '電池中的離子', mode: 'route', token: '鋰離子',
    setup: '在同一個鋰離子電池模型中切換放電與充電，留意電池內外有兩條不同路徑。',
    prediction: {
      question: '電池放電時，邊一種粒子經電解質在電池內移動？',
      options: ['鋰離子', '電子'], correct: 0,
      hint: '電解質讓離子移動；電子經外部電路。'
    },
    actions: [
      {label: '放電：為馬達供電', route: [0,1,3], routes: [[0,1,3],[0,2,3]], valueLabel: '鋰離子與電子都由負極方向移向正極，但分走內外兩路。', result: '鋰離子走電解質，電子走外部電路；兩條路配合供電。'},
      {label: '充電：接上充電器', route: [3,1,0], routes: [[3,1,0],[3,2,0]], valueLabel: '鋰離子與電子的移動方向相對放電倒轉。', result: '充電器提供能量，離子仍在電池內移動，電子仍走外部電路。'}
    ],
    reason: {
      question: '為何不能把鋰離子和電子畫成同一條線？',
      options: ['它們分別經電解質和外部電路。', '只有電子會移動，離子一直不動。', '兩者都直接穿過電解質。'],
      correct: 0, hint: '比較電池內部與外部的通道。',
      explanation: '電子流動經外部電路，鋰離子在電池內的電解質移動。'
    },
    caveat: '只示意可充電鋰離子電池的方向與通道；沒有呈現具體化學反應、電芯設計或安全操作。',
    sourceUrl: 'https://www.energy.gov/science/doe-explainsbatteries'
  },
  logistics: {
    subjectIndex: 1, topic: '位置與路線', mode: 'route', token: '貨件',
    setup: '一張虛構地圖上，倉庫和店舖直線相距 5 公里；沿路必須過河。',
    prediction: {
      question: '橋封閉時，估算車程可否仍用地圖上的 5 公里直線距離？',
      options: ['不可以，要找可行道路。', '可以，車會沿直線到達。'], correct: 0,
      hint: '貨車要走可通行的道路，未必能走直線。'
    },
    actions: [
      {label: '橋可通行', route: [0,1,2], nodeLabels: ['倉庫','經橋過河','店舖'], nodeOffsets:[0,0,0], metricValue:6, valueLabel: '示例道路：6 公里', result: '貨件沿橋面道路送抵店舖；道路距離仍長過直線。'},
      {label: '橋封閉，改走繞道', route: [0,1,2], nodeLabels: ['倉庫','繞河道路','店舖'], nodeOffsets:[0,22,0], metricValue:8, valueLabel: '示例道路：8 公里', result: '路線改經另一條可行道路，示例路程增至 8 公里。'}
    ],
    reason: {
      question: '點解封橋後要重新估算路線？',
      options: ['直線距離無反映可通行道路。', '所有貨車都可以穿過河流。', '貨件重量會改變地圖位置。'],
      correct: 0, hint: '睇清起點同終點之間實際可行的通道。',
      explanation: '位置不變，但可行道路變了；安排運送要按實際路線。'
    },
    caveat: '地圖及 5、6、8 公里均為教學假設，不含實時路況或真實送貨時間。',
    sourceUrl: 'https://developers.google.com/maps/documentation/routes/alternative-routes'
  },
  construction: {
    subjectIndex: 1, topic: '力與支撐', mode: 'toggle', token: '荷載',
    setup: '示意樓板承受同一件物件的重量，試下有支柱與移走支柱時的傳力路徑。',
    prediction: {
      question: '移走圖中的支柱後，原本經支柱傳到地基的力路徑會點變？',
      options: ['原有路徑中斷，需要重新評估。', '路徑完全一樣，毋須檢查。'], correct: 0,
      hint: '支柱係原本承接荷載的一部分。'
    },
    actions: [
      {label: '支柱在位', route: [0,1,2], nodeLabels: ['上方荷載','樓板與支柱','地基'], result: '向下的荷載可沿示意路徑由樓板傳到支柱，再到地基。'},
      {label: '移走支柱', route: [0], blocked: [1], nodeLabels: ['上方荷載','支柱已移走','地基'], result: '原本的支撐路徑不再完整；實際結構須由專業人士重新分析。'}
    ],
    reason: {
      question: '靜止的結構為何仍要考慮力？',
      options: ['重力仍作用，支撐構件要承受並傳遞荷載。', '靜止代表重力消失。', '只有移動物體才有受力。'],
      correct: 0, hint: '想想書本放在桌上時的重力與桌面支撐力。',
      explanation: '物件即使靜止仍受力；在這個簡化模型中，支撐路徑要承接上方荷載。'
    },
    caveat: '圖只解釋荷載路徑，不能預測實際建築物是否倒塌，亦不可當作結構設計指引。',
    sourceUrl: 'https://www.youtube.com/watch?v=8m0H39uOG30'
  },
  property: {
    subjectIndex: 2, topic: '土地與用途', mode: 'classify', token: '地塊',
    setup: '虛構城市的甲地塊標成住宅區；試放入不同用途，再睇示例規劃說明。',
    prediction: {
      question: '一幅地塊可以唔可以只按價格高低決定用途？',
      options: ['不可以，仍要看規劃用途和社區條件。', '可以，價格高就一定可作任何用途。'], correct: 0,
      hint: '土地用途會受規劃文件約束。'
    },
    actions: [
      {label: '放入住宅用途', route: [0,2], nodeLabels: ['住宅方案','其他用途','虛構住宅區規則'], valueLabel: '示例：容許', result: '在這張虛構分區圖內，住宅用途符合示例規則。'},
      {label: '放入大型商業用途', route: [1,2], blocked: [2], nodeLabels: ['住宅方案','商業方案','虛構住宅區規則'], valueLabel: '示例：不可直接採用', result: '商業方案要先核對分區用途與可能的許可程序，不能單看地價。'}
    ],
    reason: {
      question: '睇真實土地用途時，應先核對甚麼？',
      options: ['該地塊適用的規劃圖及附註。', '只看附近樓宇的最高售價。', '只看網上廣告的用途稱呼。'],
      correct: 0, hint: '規劃圖和附註列出不同分區的用途規則。',
      explanation: '用途是否可行取決於適用規劃文件和程序，亦要考慮需求、設施與社區影響。'
    },
    caveat: '分區圖與容許結果完全虛構，不代表香港任何實際地塊或法定許可決定。',
    sourceUrl: 'https://www.pland.gov.hk/pland_en/resources/faq/index.html'
  },
  biopharma: {
    subjectIndex: 0, topic: '細胞與蛋白質', mode: 'sequence', token: '蛋白質',
    setup: '細胞已按遺傳資訊製造目標蛋白質；你要檢查後續加工路徑。',
    prediction: {
      question: '細胞產出目標蛋白質之後，係咪可以即刻當成已完成的藥物？',
      options: ['不可以，仍要分離並檢查。', '可以，見到蛋白質就代表已可使用。'], correct: 0,
      hint: '細胞培養液仲可能含其他物質。'
    },
    actions: [
      {label: '分離、純化，再檢查', route: [0,1,2], nodeLabels: ['細胞培養','目標蛋白質分離','品質檢查'], valueLabel: '完成示意流程，仍未代表獲批准', result: '圖中目標蛋白質經分離及檢查；真實產品仍需符合更多要求。'},
      {label: '略過分離與檢查', route: [0,1], blocked: [2], nodeLabels: ['細胞培養','未分離的混合物','品質檢查未做'], valueLabel: '未完成檢查', result: '只知道細胞可能製造蛋白質，並不足以判定產品品質或用途。'}
    ],
    reason: {
      question: '點解細胞產出蛋白質唔等於藥物已可用？',
      options: ['仍須分離、檢查品質，並符合適用審批要求。', '因為蛋白質一定有害。', '因為所有藥物都不含蛋白質。'],
      correct: 0, hint: '分辨「細胞製造」和「產品適用」兩件事。',
      explanation: '生產只是開端；還要分離目標物、檢查品質和按用途符合相關要求。'
    },
    caveat: '這是製程概念圖，沒有模擬具體藥物、療效、臨床試驗或監管批准。',
    sourceUrl: 'https://pubmed.ncbi.nlm.nih.gov/31482494/'
  },
  education: {
    subjectIndex: 2, topic: '注意與記憶', mode: 'compare', token: '知識',
    setup: '學生剛學一個概念；比較只看原題和先回想、再試新情境的做法。',
    prediction: {
      question: '原題做對一次，是否已證明可以在新情境運用？',
      options: ['未必，要再試新情境。', '一定可以，毋須再檢查。'], correct: 0,
      hint: '記得一個答案與理解到能應用，並非完全相同。'
    },
    actions: [
      {label: '只看一次原題答案', route: [0,1], blocked: [2], nodeLabels: ['集中注意','再次閱讀原題','新情境尚未測試'], valueLabel: '未核對應用', result: '學生可能記得眼前答案，但這個做法沒有顯示他能否解新題。'},
      {label: '先自己回想，再試新題', route: [0,1,2], nodeLabels: ['集中注意','主動回想','試新情境'], valueLabel: '可觀察理解', result: '先從記憶提取，再用新情境檢查；答題結果能提供更多學習線索。'}
    ],
    reason: {
      question: '點解要用不同情境再試一次？',
      options: ['可檢查學生能否運用概念，而非只記住原題。', '因為重新讀一次必然令每個人記得一世。', '因為新題一定比原題容易。'],
      correct: 0, hint: '留意「記住原答案」和「轉用概念」的分別。',
      explanation: '回想及新情境應用可提供理解的線索；不應把一次答對當成永久學會。'
    },
    caveat: '不顯示虛構的記憶提升百分比，也不保證這種做法對每個學生都有相同效果。',
    sourceUrl: 'https://educationendowmentfoundation.org.uk/news/eef-blog-not-another-quiz-refining-retrieval-practice'
  },
  healthcare: {
    subjectIndex: 0, topic: '器官與系統', mode: 'route', token: '氧氣',
    setup: '沿示意路線追蹤吸入的氧氣，睇肺、血液和心臟點樣協作。',
    prediction: {
      question: '氧氣到達肺之後，係咪毋須血液同心臟都可以沿圖送到全身？',
      options: ['不是，仍要靠循環系統運送。', '是，只靠肺就足夠。'], correct: 0,
      hint: '肺進行氣體交換，血液要把氧帶往組織。'
    },
    actions: [
      {label: '追蹤肺、血液與心臟', route: [0,1,2], nodeLabels: ['肺泡氣體交換','血液與心臟運送','身體組織'], result: '氧氣由肺進入血液，再隨循環送往身體組織。'},
      {label: '只看肺部', route: [0], blocked: [1], nodeLabels: ['肺泡氣體交換','循環路徑未顯示','身體組織'], result: '只看肺部，便無法在這張圖解釋氧氣如何送到全身。'}
    ],
    reason: {
      question: '呢個例子展示咗身體系統嘅甚麼特點？',
      options: ['不同器官與系統分工並互相配合。', '一個器官獨立完成所有工作。', '血液不參與氣體運送。'],
      correct: 0, hint: '肺部同循環系統各做邊一段？',
      explanation: '肺負責氣體交換，心臟和血管幫助血液把氧運到身體各處。'
    },
    caveat: '只示意正常生理路線，不能用來判斷個人的呼吸或循環健康。',
    sourceUrl: 'https://www.nhlbi.nih.gov/health/lungs/respiratory-system'
  },
  tourism: {
    subjectIndex: 2, topic: '搜尋與預訂', mode: 'toggle', token: '訂單',
    setup: '虛構酒店搜尋中，旅客想訂 7 月 10 日住兩晚、一位成人。',
    prediction: {
      question: '若將入住日期輸入錯，搜尋結果仲可以直接用嚟確認預訂嗎？',
      options: ['不可以，要先重新核對日期和房型。', '可以，日期不影響預訂結果。'], correct: 0,
      hint: '日期會影響房間是否可訂及顯示的方案。'
    },
    actions: [
      {label: '正確日期與人數', route: [0,1,2], nodeLabels: ['7 月 10 日・1 人','比較虛構房型','核對後提交'], valueLabel: '條件已核對', result: '顯示符合輸入條件的示例房型，提交前仍要查看條款。'},
      {label: '日期誤設 8 月 10 日', route: [0,1], blocked: [2], nodeLabels: ['8 月 10 日・1 人','結果條件不同','暫停提交'], valueLabel: '條件有誤', result: '搜尋結果對應另一日期；先修正條件，再重新核對房型及價格。'}
    ],
    reason: {
      question: '提交虛構訂單前，最需要再確認甚麼？',
      options: ['日期、人數、房型、價格及取消條款。', '只需看圖片是否漂亮。', '只需確認網頁顏色。'],
      correct: 0, hint: '想想搜尋輸入和實際住宿需求是否一樣。',
      explanation: '搜尋條件錯誤會導向不同結果；預訂前應逐項核對重要資料。'
    },
    caveat: '酒店、房型、日期及結果均為虛構，沒有真實價格、庫存、登入或付款。',
    sourceUrl: 'https://www.youtube.com/watch?v=WWumN8KpueA'
  },
  retail: {
    subjectIndex: 1, topic: '需求與選擇', mode: 'compare', token: '顧客',
    setup: '虛構店舖有一款商品。先看到降價後賣多了，再揭示同時做過宣傳。',
    prediction: {
      question: '商品降價後賣多咗，可否只靠呢個結果斷定全部由降價造成？',
      options: ['不可以，仍要看其他同時改變的條件。', '可以，銷量變化只有一個原因。'], correct: 0,
      hint: '同時做宣傳，亦可能影響顧客選擇。'
    },
    actions: [
      {label: '只見到降價與銷量', route: [0,1,2], nodeLabels: ['商品降價','顧客選擇','示例銷量增加'], valueLabel: '原因未確定', result: '圖上只觀察到同時出現的變化，未足以證明降價是唯一原因。'},
      {label: '揭示同期亦有宣傳', route: [0,1,2], nodeLabels: ['降價＋宣傳','顧客選擇','示例銷量增加'], valueLabel: '有混雜因素', result: '宣傳也是可能因素；需要更好的比較，才可估計各因素的影響。'}
    ],
    reason: {
      question: '點解唔可以即刻把銷量增加全歸因於降價？',
      options: ['同期宣傳等因素也可能改變購買決定。', '因為價格永遠不影響選擇。', '因為店舖無法記錄銷量。'],
      correct: 0, hint: '分清「同時發生」和「證明唯一原因」。',
      explanation: '價格與宣傳同時改變，單看前後銷量不能拆分各自的作用。'
    },
    caveat: '銷量變化是虛構示例，不代表任何商品的真實需求或銷售預測。',
    sourceUrl: 'https://openstax.org/books/principles-economics-3e/pages/3-2-shifts-in-demand-and-supply-for-goods-and-services'
  },
  'food-service': {
    subjectIndex: 0, topic: '微生物與食物', mode: 'route', token: '微生物',
    setup: '虛構廚房同時處理生肉和即食沙律；觀察器具是否分開。',
    prediction: {
      question: '生肉汁液接觸未清潔砧板，再切沙律，會唔會有轉移風險？',
      options: ['可能令微生物轉到沙律。', '肯定完全沒有轉移可能。'], correct: 0,
      hint: '微生物可經接觸面轉移。'
    },
    actions: [
      {label: '共用未清潔砧板', route: [0,1,2], nodeLabels: ['生肉汁液','未清潔砧板','即食沙律'], valueLabel: '有交叉污染路徑', result: '圖中汁液可接觸砧板，再有機會接觸即食食物。'},
      {label: '分開器具並清潔', route: [0], blocked: [1], nodeLabels: ['生肉汁液','分開並清潔器具','即食沙律'], valueLabel: '這條接觸路徑中止', result: '示意中生肉汁液不再沿共用砧板傳到沙律；其他衛生條件仍要檢查。'}
    ],
    reason: {
      question: '點解要將處理生肉同即食蔬菜嘅器具分開或徹底清潔？',
      options: ['減少微生物沿接觸面轉移。', '因為所有蔬菜都一定有毒。', '因為冷藏會消除全部微生物。'],
      correct: 0, hint: '睇住汁液、砧板和沙律之間的接觸路徑。',
      explanation: '分開及清潔器具可減少交叉污染；不能只靠外觀判斷食物安全。'
    },
    caveat: '圖示的是可能風險與一條接觸路徑，不宣稱個別食物必然安全或必然致病。',
    sourceUrl: 'https://www.fda.gov/food/people-risk-foodborne-illness/separating-food-food-safety-moms-be'
  },
  fashion: {
    subjectIndex: 1, topic: '纖維與布料', mode: 'sequence', token: '纖維',
    setup: '同樣一塊機織布示例，試由棉纖維或棉與聚酯混紡纖維製成。',
    prediction: {
      question: '衣物標籤寫 60% 棉、40% 聚酯，可否叫佢做純棉？',
      options: ['不可以，包含兩種纖維。', '可以，只要棉佔多數就等於純棉。'], correct: 0,
      hint: '「純棉」與「混紡」代表不同成分。'
    },
    actions: [
      {label: '棉纖維紡紗再織布', route: [0,1,2], nodeLabels: ['棉纖維','棉紗線','機織布'], valueLabel: '示意：棉纖維', result: '纖維先紡成紗，再由紗線交織成示例機織布。'},
      {label: '棉＋聚酯混紡再織布', route: [0,1,2], nodeLabels: ['棉＋聚酯纖維','混紡紗線','機織布'], valueLabel: '示例標籤：60% 棉／40% 聚酯', result: '布料仍經紡紗和織布；成分標籤清楚顯示不是純棉。'}
    ],
    reason: {
      question: '點解看見棉纖維，仍要睇整件衣物嘅成分標籤？',
      options: ['布料可能混入其他纖維，比例要看實際標籤。', '所有布料都只含一種纖維。', '織法會自動把聚酯變成棉。'],
      correct: 0, hint: '比較「棉紗」和「棉＋聚酯混紡紗」。',
      explanation: '纖維可混紡，標籤才說明各種纖維的比例；性能亦受織法與加工影響。'
    },
    caveat: '只示意紗線構成的機織布；針織布及非織造布的製作方式不同。60／40 是假設例子。',
    sourceUrl: 'https://cottonworks.com/learning-hub/weaving/weaving-basics/'
  },
  media: {
    subjectIndex: 2, topic: '檔案與格式', mode: 'compare', token: '圖標',
    setup: '同一幅有透明背景的標誌，要輸出成圖片檔案。',
    prediction: {
      question: '只把檔名尾端改成 .jpg，是否就完成圖片格式轉換？',
      options: ['不是，要重新編碼或匯出。', '是，副檔名本身會轉換圖像資料。'], correct: 0,
      hint: '檔名與檔案內部記錄圖像的方式不是同一件事。'
    },
    actions: [
      {label: '真正匯出 PNG', route: [1,3], nodeLabels: ['其他媒體','透明標誌','其他媒體','PNG 格式'], valueLabel: '透明背景保留', result: 'PNG 可以記錄透明度，放在格仔背景上仍見到透明區。'},
      {label: '真正匯出 JPEG', route: [1,3], nodeLabels: ['其他媒體','透明標誌','其他媒體','JPEG 格式'], valueLabel: '無透明通道', result: 'JPEG 不支援 alpha 透明度；匯出時需要填入背景顏色。'}
    ],
    reason: {
      question: '點解透明標誌要留意格式，而唔只睇副檔名？',
      options: ['真正編碼方式決定是否能保存透明度。', '只改副檔名就會增加透明度。', '所有圖片格式都保存相同資料。'],
      correct: 0, hint: '比較 PNG 和 JPEG 對透明通道的支援。',
      explanation: 'PNG 可保存 alpha 通道，JPEG 沒有；改檔名不能替代重新匯出。'
    },
    caveat: '只比較透明標誌的格式選擇，不代表 PNG 在所有用途都比 JPEG 好。',
    sourceUrl: 'https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types'
  },
  advertising: {
    subjectIndex: 2, topic: '構圖與層次', mode: 'compare', token: '視線',
    setup: '同一張虛構廣告有主標題、圖片及行動提示；比較兩種字級和對比。',
    prediction: {
      question: '主標題與背景幾乎同色時，重點會更容易看清嗎？',
      options: ['不會，低對比可能令文字難讀。', '會，越難看越吸引所有人。'], correct: 0,
      hint: '比較字與底色是否分得清。'
    },
    actions: [
      {label: '高對比、清楚層次', route: [0,1,2], nodeLabels: ['清楚主標題','主圖','行動提示'], valueLabel: '較易辨認文字', result: '大小與顏色對比讓主標題、主圖及提示在示例中較易分辨。'},
      {label: '低對比、字級相近', route: [0,1,2], nodeLabels: ['淡色主標題','主圖','細小提示'], valueLabel: '示意：重點不清', result: '圖中主標題與背景接近，示例文字較難讀；要再測試可讀性。'}
    ],
    reason: {
      question: '點解設計廣告要檢查字級同對比？',
      options: ['讓重要資訊較容易被辨認和理解。', '因為高對比必然提高銷售。', '因為內容真假不影響設計。'],
      correct: 0, hint: '視覺層次影響哪項資訊先被看見，但不保證效果。',
      explanation: '字級與對比幫助建立閱讀次序；實際受眾理解仍需測試，內容亦須準確。'
    },
    caveat: '不保證所有人的視線順序或廣告成效；真實設計仍需無障礙與受眾測試。',
    sourceUrl: 'https://www.canva.com/design-school/lessons/make-it-pop/'
  }
});

Object.assign(window.SubjectDeepDives = window.SubjectDeepDives || {}, {
  'chip:university:0': {
    title: '載子濃度、遷移率與導電率',
    goal: '能說明摻雜如何改變可移動載子，並指出為何載子增加不代表導電率必然按同一比例上升。',
    steps: [
      {label: '先分清電子和電洞', text: '電子可在導帶中移動；電洞是價帶中可移動的正電荷等效描述。兩者都能參與電流。'},
      {label: '再看摻雜帶來甚麼', text: '施主或受主雜質會改變電子與電洞的平衡濃度；溫度、補償雜質及摻雜程度都會影響實際載子數。'},
      {label: '最後看載子移動得多順', text: '遷移率 μ 描述載子在電場下移動的容易程度。晶格振動、缺陷和雜質散射會改變遷移率。'}
    ],
    model: {
      label: '低電場、均勻材料的導電率近似',
      expression: 'σ ≈ q(nμₙ + pμₚ)',
      explanation: 'q 是基本電荷量；n、p 分別是電子與電洞濃度；μₙ、μₚ 是兩者的遷移率。若 n、p 用 m⁻³，遷移率用 m²/(V·s)，σ 的單位是 S/m。這是低電場模型，器件幾何、接觸和高電場效應還要另外處理。'
    },
    application: '電晶體工程師會同時考慮通道載子、遷移率、閘極電場、材料界面和器件尺寸。摻雜是設計變數之一，不是單獨決定電流的旋鈕。',
    misconception: {
      claim: '「摻雜越多，導電率一定越高。」',
      correction: '摻雜可提高某類載子濃度，但較多雜質亦可能增加散射、降低遷移率；導電率要看濃度和遷移率的合成結果。'
    },
    question: '假設某區域由電子主導導電，電子濃度變成原來 2 倍，但遷移率變成一半；在低電場且其他條件不變時，這個模型預測導電率如何改變？',
    answer: 'σ ≈ qnμ。新值約為 q × (2n) × (μ/2) = qnμ，所以模型預測導電率不變。這只是單一載子、低電場近似；真實器件還可能有電洞、接觸電阻、界面散射和高電場效應。',
    sources: [
      {label: 'MIT OpenCourseWare：Introduction to Semiconductors（講義）', url: 'https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/resources/mit6_012f09_lec01/'},
      {label: 'NPTEL：Fundamentals of Semiconductor Devices（課程大綱）', url: 'https://nptel.ac.in/courses/108108122?tab=lessons'}
    ]
  },
  'chip:university:1': {
    title: '從反應速率到蝕刻結果',
    goal: '能解釋反應速率常數如何受溫度影響，並辨認晶圓蝕刻流程中可能限制整體速度的不同步驟。',
    steps: [
      {label: '反應級數是模型，不是反應名稱', text: '一級反應在固定條件下可用 −dC/dt = kC 描述；這代表速率與該反應物濃度成正比。只有數據和機理支持時才採用。'},
      {label: '溫度改變速率常數', text: 'Arrhenius 模型 k = A exp(−Eₐ/RT) 描述一定溫度範圍內的溫度效應；T 要用絕對溫度 K，Eₐ 和 R 要用一致的能量單位。'},
      {label: '整個蝕刻還有傳輸與表面步驟', text: '電漿蝕刻包括活性物種生成、到達表面、吸附、表面反應、揮發產物脫附及移走。當中任何較慢的步驟都可能限制整體速率。'}
    ],
    model: {
      label: 'Arrhenius 兩溫度比值（示例假設）',
      expression: 'k₂/k₁ = exp[(Eₐ/R)(1/T₁ − 1/T₂)]',
      explanation: '假設 Eₐ = 60 kJ/mol、T₁ = 400 K、T₂ = 410 K，並假設反應機理與前因子 A 在這個窄溫區不變，則 k₂/k₁ 約 1.55。這只預測單一步驟的速率常數，並非某條產線的蝕刻率或產品品質數據。'
    },
    application: '實際蝕刻要一起觀察蝕刻率、選擇比、側壁形狀、均勻度和表面損傷。若反應物供應或副產物移除成為瓶頸，提高溫度未必能按 Arrhenius 比例提高總蝕刻率。',
    misconception: {
      claim: '「升溫會令整個蝕刻流程按同一比例加快，而且品質會更好。」',
      correction: 'Arrhenius 式描述的是指定反應步驟的速率常數。整個電漿流程還受離子、自由基、傳輸、表面反應與副產物移除影響；升溫亦可能改變選擇性和表面結果。'
    },
    question: '模型估計某表面反應的 k 變成原來的 1.55 倍。整片晶圓的蝕刻率會變成原來的 1.55 倍，側壁也會更直嗎？',
    answer: '不能。先要確認該表面反應是限制步驟，並檢查離子／自由基通量、傳輸、遮罩、晶圓位置及副產物移除；側壁形狀還取決於方向性和化學反應的比例。這個數值只是假設機理不變時的速率常數比。',
    sources: [
      {label: 'OpenStax Chemistry：Collision Theory and the Arrhenius Equation', url: 'https://openstax.org/books/chemistry-atoms-first/pages/17-5-collision-theory'},
      {label: 'MIT OpenCourseWare：Considerations in Dry Etching（講義）', url: 'https://ocw.mit.edu/courses/6-772-compound-semiconductor-devices-spring-2003/4d9d298eafa44c9daad1b57d9bda90a5_lec8_insert3.pdf'},
      {label: 'University of Texas at Austin：Introduction to Plasma Etching（講義）', url: 'https://willson.cm.utexas.edu/Teaching/LithoClass2017/Files/Introduction%20to%20Plasma%20Etching_Lecture_101917_Day1_Sntzd.pdf'}
    ]
  },
  'chip:university:2': {
    title: '為甚麼晶圓尺寸合格仍要查製程',
    goal: '能分辨製程管制界限和產品規格，並在製程穩定的假設下解讀製程能力。',
    steps: [
      {label: '用規格判斷產品', text: '設計部門會定出尺寸上限和下限。工程師用這些界限判斷量得的尺寸是否符合要求。'},
      {label: '用管制圖判斷製程', text: '管制圖亦稱控制圖，按時間排列同一種量度，例如每批抽樣的線寬。以穩定基準建立管制界限，再觀察越界或持續偏移等訊號。'},
      {label: '確認穩定才估算製程能力', text: '穩定表示波動可用同一基準描述。製程能力再問平均值離規格有多遠，而波動有多大。量測系統若有明顯漂移或誤差，應先釐清讀數的可信度。'}
    ],
    model: {
      label: '假設製程穩定、數據接近常態分布，而且有雙邊規格',
      expression: 'Cpk = min[(USL − μ)/(3σ), (μ − LSL)/(3σ)]',
      explanation: 'USL 和 LSL 是規格上、下限，μ 是製程平均，σ 是製程標準差。假設線寬規格是 48 至 52 nm，平均 51 nm，標準差 0.5 nm。上側距離是 1 nm，下側是 3 nm。各除以 1.5 nm，取較小值，得到 Cpk 約 0.67。先靠近上限的一側限制了製程能力。'
    },
    application: '晶圓廠可按批次追蹤線寬。看到異常訊號時，工程師先對照設備維護、材料批次及量測校準紀錄，逐步縮小可能原因。',
    misconception: {
      claim: '「所有抽查尺寸都合格，製程就一定穩定。」',
      correction: '規格回答這批量得的尺寸是否合格。即使全部合格，持續偏移仍值得調查，因為未來製程未必維持原來的波動模式。'
    },
    question: '假設產品規格是 48 至 52 nm，基準管制界限為 49 至 51 nm。一件抽樣量得 51.3 nm。它符合產品規格嗎？管制圖又提示甚麼？',
    answer: '51.3 nm 落在規格內，因此符合這項尺寸要求。但它超過管制上限 51 nm，是查找製程變化的訊號。單靠這個讀數還無法分辨原因。',
    sources: [
      {label: 'NIST／SEMATECH 工程統計手冊：管制圖', url: 'https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc31.htm'},
      {label: 'NIST／SEMATECH 工程統計手冊：製程能力', url: 'https://www.itl.nist.gov/div898/handbook/pmc/section1/pmc16.htm'}
    ]
  }
});

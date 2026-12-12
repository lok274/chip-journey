window.SubjectDeepDives = {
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
    ],
    nextStep: {label: '接續專業實務：熱阻與結溫', href: 'subjects.html?industry=chip&level=professional#subject-1'}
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
    question: '模型估計某表面反應的 k 增加 1.55 倍，能否據此斷定整片晶圓的蝕刻率也增加 1.55 倍，而且側壁更直？',
    answer: '不能。先要確認該表面反應是限制步驟，並檢查離子／自由基通量、傳輸、遮罩、晶圓位置及副產物移除；側壁形狀還取決於方向性和化學反應的比例。這個數值只是假設機理不變時的速率常數比。',
    sources: [
      {label: 'OpenStax Chemistry：Collision Theory and the Arrhenius Equation', url: 'https://openstax.org/books/chemistry-atoms-first/pages/17-5-collision-theory'},
      {label: 'MIT OpenCourseWare：Considerations in Dry Etching（講義）', url: 'https://ocw.mit.edu/courses/6-772-compound-semiconductor-devices-spring-2003/4d9d298eafa44c9daad1b57d9bda90a5_lec8_insert3.pdf'},
      {label: 'University of Texas at Austin：Introduction to Plasma Etching（講義）', url: 'https://willson.cm.utexas.edu/Teaching/LithoClass2017/Files/Introduction%20to%20Plasma%20Etching_Lecture_101917_Day1_Sntzd.pdf'}
    ],
    nextStep: {label: '接續專業實務：製程實驗設計', href: 'subjects.html?industry=chip&level=professional#subject-2'}
  },
  'chip:university:2': {
    title: '由讀數估計結果的不確定度',
    goal: '能從量測模型找出主要誤差來源，並在獨立、小幅不確定度的條件下估算合成標準不確定度。',
    steps: [
      {label: '先寫出量度模型', text: '不要只對一個讀數計算誤差。先寫出欲報告的量 Y 如何由輸入量 X₁、X₂ 等計算，例如電阻率 ρ = RA/L。'},
      {label: '看每個輸入對結果有多敏感', text: '對模型各輸入量的偏導數是靈敏係數；同樣的讀數誤差，對結果的影響會因公式及工作點而不同。'},
      {label: '處理相關性並說清楚近似', text: '一階傳播公式可包括輸入量之間的共變異數。只有輸入量獨立時，協方差項才可略去；模型高度非線性或輸入相關時，簡單平方和不夠。'}
    ],
    model: {
      label: '獨立且小幅不確定度時，ρ = RA/L 的相對標準不確定度近似',
      expression: 'uᵣ(ρ) ≈ √[(u(R)/R)² + (u(A)/A)² + (u(L)/L)²]',
      explanation: '假設 R = 100 ± 1 Ω、A = 4.0 ± 0.1 mm²、L = 2.00 ± 0.04 mm，且三個標準不確定度互相獨立。估計 ρ = 200 Ω·mm，相對合成標準不確定度約 3.35%，即 u(ρ) 約 6.7 Ω·mm。數值是教學假設，不是晶圓量測結果。'
    },
    application: '量測薄膜或測試結構時，儀器校準、探針位置、試片尺寸、接觸狀況和環境都可能影響報告值。工程師要先定義量度方式，再判斷哪些不確定度可忽略、哪些需要改善或納入報告。',
    misconception: {
      claim: '「所有百分比誤差直接相加，就是結果誤差。」',
      correction: '對獨立且小幅的標準不確定度，通常以靈敏係數加權後合併變異數；若有相關性，就要加入協方差項。合成標準不確定度也不自動等於 95% 範圍。'
    },
    question: '兩個獨立量測的相對標準不確定度分別為 3% 和 4%。若結果是兩者的乘積或商，且不確定度夠小，合成相對標準不確定度約多少？',
    answer: '約 √(3² + 4²)% = 5%。這是假設兩個輸入獨立並使用一階近似；如兩項共用同一校準來源，可能相關，須考慮協方差。',
    sources: [
      {label: 'NIST Technical Note 1297：Law of Propagation of Uncertainty', url: 'https://www.nist.gov/pml/nist-technical-note-1297/nist-tn-1297-appendix-law-propagation-uncertainty'},
      {label: 'NIST/SEMATECH e-Handbook：Propagation of Error Considerations', url: 'https://www.itl.nist.gov/div898/handbook/mpc/section5/mpc55.htm'}
    ],
    nextStep: {label: '接續專業實務：統計製程控制', href: 'subjects.html?industry=chip&level=professional#subject-3'}
  }
};

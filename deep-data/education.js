window.INDUSTRY_DEEP_DIVE = {
  "id": "education",
  "title": "教育與培訓",
  "intro": "教育服務如何把學習目標變成可檢查的進步？從學生、教師到教材機構，看看背後的判斷和合作。",
  "sections": [
    {
      "title": "由學習目標倒推活動",
      "objective": "解釋目標、活動和評估如何互相配合。",
      "paragraphs": [
        "學習目標是學習者完成後能做出的事，例如用自己的話比較兩種方法，而不只是「看過影片」。先了解學生已有甚麼知識和常見誤解，才安排例子及練習。",
        "如果目標是解釋原因，評估便不應只要求背誦名稱。教師可先看學生如何推理，再按錯因調整說明；一個標準答案未必能反映所有合理表達。"
      ],
      "sourceIndices": [
        3,
        4
      ]
    },
    {
      "title": "課堂、評估與回饋",
      "objective": "分辨形成性評估和總結性評估。",
      "paragraphs": [
        "形成性評估發生在學習途中：小問題、觀察或草稿能告訴師生下一步需要甚麼。總結性評估通常在一段學習結束後檢視成果；同一項任務如何使用，決定其用途。",
        "有效回饋指出具體困難及下一步，例如「先解釋條件，再比較結果」，而非只有分數。若只追求可量度的分數，團隊可能忽略溝通、合作及需要較長時間建立的能力。"
      ],
      "sourceIndices": [
        3,
        5
      ]
    },
    {
      "title": "教育服務如何協作",
      "objective": "說明不同參與者提供的資源與責任。",
      "paragraphs": [
        "學校與教師安排教學，教材出版商、評估機構和軟件公司提供內容或工具；政府與非牟利組織也可能資助、提供服務或訂定框架。不同地區的制度和收費安排不同。",
        "教材或平台可以按訂閱、授權或課程收費，但使用量不等於學習成效。採購時除了比較費用，還要看內容是否適切、學生能否使用、資料私隱及教師是否有時間支援。"
      ],
      "sourceIndices": [
        1,
        2,
        6
      ]
    },
    {
      "title": "科技、職業與取捨",
      "objective": "評估教育科技的機會及限制。",
      "paragraphs": [
        "系統可協助整理練習和提供多種呈現方式，但輸出可能錯誤，也未必理解學生的背景。教師需要檢查內容和觀察學習反應，不能只因工具有答案便視為正確。",
        "教育設計師、教師、無障礙設計師及平台工程師各有工作。使用人工智能時，先界定用途和資料權限，再評估是否改善學習；缺乏網絡或裝置的學生可能需要其他途徑。"
      ],
      "sourceIndices": [
        0,
        2
      ]
    }
  ],
  "diagram": {
    "title": "教學如何形成回饋循環",
    "kind": "flow",
    "nodes": [
      "了解起點",
      "設計活動",
      "觀察學習",
      "調整教學"
    ],
    "caption": "示意循環可重複；實際活動和評估順序會因課程而異。"
  },
  "realCase": {
    "title": "埃及教師的 AI 能力框架",
    "date": "2026-06-03",
    "description": "聯合國教科文組織與埃及教育及技術教育部於 2026 年 6 月 3 日推出教師人工智能能力框架，教科文組織在 7 月 21 日介紹這項工作，目的是支援教師在教育中運用 AI。框架的公布不代表所有教師已完成培訓。",
    "sourceIndex": 0
  },
  "scenario": {
    "title": "模擬：班上設備差異",
    "prompt": "學校想使用線上練習，但部分學生未必有穩定網絡。如何安排？",
    "options": [
      {
        "label": "只使用線上平台",
        "impact": "資源較集中，但網絡不足的學生可能無法參與；仍需檢查私隱和可及性。"
      },
      {
        "label": "提供線上及可離線的等效練習",
        "impact": "製作和協調需要更多時間，但可減少設備差異造成的障礙。"
      }
    ]
  },
  "quiz": [
    {
      "question": "學習目標要求學生比較兩個方案並解釋原因，哪項評估最能提供直接證據？",
      "options": [
        "只要求學生辨認兩個方案名稱",
        "要求學生指出差異、條件並解釋選擇",
        "只計算學生觀看課程的次數"
      ],
      "answer": 1,
      "explanation": "評估應讓學生展示目標中的比較與推理，觀看或辨認名稱未必足夠。"
    },
    {
      "question": "學生連續答錯同一概念，但答案不同，教師應如何使用這些證據？",
      "options": [
        "把相同分數的學生一律視為同一錯因",
        "只增加題量，不查看學生如何作答",
        "先找出各自錯因，給提示並觀察再嘗試的推理"
      ],
      "answer": 2,
      "explanation": "同一分數可能來自不同誤解，針對錯因的回饋有助調整下一步。"
    },
    {
      "question": "平台使用量上升，但部分學生欠缺網絡，能否單憑登入數判定學習成果改善？",
      "options": [
        "不能；需看學習證據、使用限制及不同學生情況",
        "可以；登入次數與理解程度必定相同",
        "可以；只要平台有更多功能就能保證成效"
      ],
      "answer": 0,
      "explanation": "使用量不等於學習成效；還要考慮學習證據及學生能否使用。"
    },
    {
      "question": "教師用 AI 生成例題，內容看似通順但無來源，發給學生前應怎樣？",
      "options": [
        "直接採用，因通順即代表內容正確",
        "核對事實、答案及私隱，並按目標調整",
        "只檢查字數，不需核對答案及學生需要"
      ],
      "answer": 1,
      "explanation": "AI 輸出可能錯誤或忽略背景，教師仍需查證並判斷是否適合。"
    },
    {
      "question": "小測後教師用錯誤分布調整下節課，這與只在學期末記錄成績有何不同？",
      "options": [
        "前者必定是最終成績，後者一定不能提供回饋",
        "兩者只因題目形式不同，與使用結果無關",
        "前者用學習中的證據調整教學，後者可作總結"
      ],
      "answer": 2,
      "explanation": "形成性或總結性用途取決於評估結果如何使用，而非僅看題型。"
    }
  ],
  "sources": [
    {
      "title": "UNESCO：埃及教師 AI 能力框架",
      "url": "https://www.unesco.org/en/articles/national-artificial-intelligence-competency-framework-teachers-launched-egypt?hub=378",
      "accessed": "2026-12-03"
    },
    {
      "title": "UNESCO：教育權利與國際文書",
      "url": "https://www.unesco.org/en/right-education/legal-instruments?hub=70224",
      "accessed": "2026-12-03"
    },
    {
      "title": "UNESCO：教師在 AI 時代的角色",
      "url": "https://www.unesco.org/en/articles/teachers-cannot-be-coded?hub=66722",
      "accessed": "2026-12-03"
    },
    {
      "title": "UNESCO：學習評估",
      "url": "https://www.unesco.org/en/learning-assessments?hub=343",
      "accessed": "2026-12-03"
    },
    {
      "title": "印第安納大學：倒推課程設計",
      "url": "https://citl.indiana.edu/teaching-resources/course-design/backward-course-design/index.html",
      "accessed": "2026-12-03"
    },
    {
      "title": "Education Endowment Foundation：教學回饋",
      "url": "https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/feedback/",
      "accessed": "2026-12-03"
    },
    {
      "title": "UNESCO：教育融資",
      "url": "https://www.unesco.org/en/education-financing",
      "accessed": "2026-12-03"
    }
  ]
};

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
      "question": "目標要求學生解釋比較，哪項評估最能提供證據？",
      "options": [
        "只計登入次數",
        "要求學生說明兩種方案的理由",
        "讓學生記住頁碼"
      ],
      "answer": 1,
      "explanation": "解釋及比較需要看到學生的理由；登入次數只能說明使用情況。"
    },
    {
      "question": "學生連續答錯同一概念，下一步宜如何？",
      "options": [
        "先找出錯因再換例子解釋",
        "直接加快進度",
        "只增加題量而不看作答"
      ],
      "answer": 0,
      "explanation": "先找出困難才能針對誤解調整；單純增加題量未必改善理解。"
    },
    {
      "question": "學校比較兩個平台時，甚麼不能單獨證明學習成效？",
      "options": [
        "學生能解釋所學",
        "學習前後的具體作品",
        "登入數量增加"
      ],
      "answer": 2,
      "explanation": "登入只代表使用，不直接證明學生理解或能運用知識。"
    },
    {
      "question": "使用 AI 產生教材時，教師應先做甚麼？",
      "options": [
        "因為速度快就原樣使用",
        "檢查正確性、適切性及資料權限",
        "只看字數是否足夠"
      ],
      "answer": 1,
      "explanation": "AI 可能產生錯誤或不適合某班的內容；資料使用也可能涉及私隱。"
    },
    {
      "question": "形成性評估的主要用途是甚麼？",
      "options": [
        "在學習途中調整教學及提供回饋",
        "只在結業後排名",
        "取代所有學習活動"
      ],
      "answer": 0,
      "explanation": "形成性評估收集學習過程中的證據，幫助師生決定下一步。"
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

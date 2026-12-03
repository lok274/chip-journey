window.INDUSTRY_DEEP_DIVE = {
  "id": "chemicals",
  "title": "深入認識化工與石化",
  "intro": "理解原料、反應、供應鏈及安全，並比較不同產業選擇的代價。此教材不提供化學品操作指示。",
  "sections": [
    {
      "title": "一、原料與能源的角色",
      "objective": "分辨原料和製程所需能源",
      "paragraphs": [
        "原料是構成產品或參與生產的物質；能源則提供製程所需的熱或電，兩者可能來自相同來源，但用途不同。",
        "國際能源署的氨報告說明天然氣既可提供部分氫原料，也可供應製程能量；不同工廠的來源及排放會不同。"
      ],
      "sourceIndices": [
        0
      ]
    },
    {
      "title": "二、基礎化學品與下游",
      "objective": "解釋產業鏈分工及設計能力",
      "paragraphs": [
        "一個基礎化學品可以供應不同下游用途；產品可能經過分離、聚合、配方和加工等不同環節。",
        "巴斯夫湛江裝置設計年乙烯產能一百萬噸是設備能力，不能直接推算某年實際產量或收入。"
      ],
      "sourceIndices": [
        1
      ]
    },
    {
      "title": "三、安全與監管",
      "objective": "理解危害、暴露和規管範圍",
      "paragraphs": [
        "危害描述物質可能造成的傷害；實際風險還涉及暴露途徑、程度、設備、管理與應急條件。",
        "美國環保署指出二氯甲烷的部分規則有不同時期和法院變化；查閱制度時必須核對地區及最新狀態。"
      ],
      "sourceIndices": [
        6
      ]
    },
    {
      "title": "四、回收與環境取捨",
      "objective": "比較回收選擇與生命週期",
      "paragraphs": [
        "機械及化學回收都需要合適的廢物收集及分類，也須考慮產品品質、能源消耗、實際產出和剩餘廢物。",
        "企業宣布投資或預計投運不等於設施已達目標產量；評估環境效益時也須留意計算方法與系統邊界。"
      ],
      "sourceIndices": [
        2
      ]
    }
  ],
  "diagram": {
    "kind": "roles",
    "title": "化工產業分工",
    "nodes": [
      "原料供應",
      "基礎化學品",
      "配方與材料",
      "產品使用與回收"
    ],
    "caption": "不同產品的路線與參與者不同，箭頭不代表唯一流程。"
  },
  "realCase": {
    "title": "湛江蒸汽裂解裝置",
    "date": "2026-01-07",
    "description": "巴斯夫公布湛江蒸汽裂解裝置已啟用，乙烯設計年產能約一百萬噸，並向園區下游裝置供應基礎化學品。設計能力不代表實際產量。",
    "sourceIndex": 1
  },
  "scenario": {
    "title": "比較塑膠處理方式",
    "prompt": "假設你在研究一批混合塑膠的處理方法，這是教學情境，並非真實投資建議。",
    "options": [
      {
        "label": "先改善分類並評估機械回收",
        "impact": "可能取得較合適的回收原料，但分類和收集需要成本，亦須檢查材料品質。"
      },
      {
        "label": "評估化學回收",
        "impact": "可能提供另一條處理路線，但需查核能耗、產出、成本及剩餘廢物。"
      }
    ]
  },
  "quiz": [
    {
      "question": "天然氣在氨生產中可能扮演甚麼角色？",
      "options": [
        "只能是成品包裝",
        "可能既提供部分原料，也供應能源",
        "完全沒有用途"
      ],
      "answer": 1,
      "explanation": "原料和能源用途需分開計算，兩者可能使用同一來源。"
    },
    {
      "question": "裝置設計年產能為一百萬噸，代表甚麼？",
      "options": [
        "某年已實際生產一百萬噸",
        "所有下游產品都重一百萬噸",
        "設備設計能力，實際量須另查"
      ],
      "answer": 2,
      "explanation": "實際運行時間、利用率與維修等都會影響產量。"
    },
    {
      "question": "判斷化學品風險應看甚麼？",
      "options": [
        "危害及實際暴露情況",
        "只看產品顏色",
        "只看廠房大小"
      ],
      "answer": 0,
      "explanation": "風險涉及危害及暴露，還要考慮控制措施。"
    },
    {
      "question": "比較回收路線時，哪種做法較合理？",
      "options": [
        "只看企業宣傳名稱",
        "比較收集、能耗、產出和廢物",
        "假設所有材料可無限回收"
      ],
      "answer": 1,
      "explanation": "應比較各路線實際條件及生命週期影響。"
    },
    {
      "question": "一項宣布中的投資項目代表甚麼？",
      "options": [
        "保證已投入營運",
        "保證已達最高產量",
        "仍須核對建設及投運進度"
      ],
      "answer": 2,
      "explanation": "計劃和實際成果不同，日期及狀態可能改變。"
    }
  ],
  "sources": [
    {
      "title": "國際能源署：氨技術路線圖",
      "url": "https://www.iea.org/reports/ammonia-technology-roadmap/executive-summary",
      "accessed": "2026-12-03"
    },
    {
      "title": "巴斯夫：湛江蒸汽裂解裝置啟用",
      "url": "https://www.basf.com/global/en/media/news-releases/2026/01/p-26-007",
      "accessed": "2026-12-03"
    },
    {
      "title": "LyondellBasell：2025 年報行政總裁信",
      "url": "https://www.lyondellbasell.com/en/media-insights/2025-annual-report-ceo-letter/",
      "accessed": "2026-12-03"
    },
    {
      "title": "聯合國臭氧秘書處：蒙特利爾議定書",
      "url": "https://ozone.unep.org/treaties/montreal-protocol",
      "accessed": "2026-12-03"
    },
    {
      "title": "美國化學安全委員會：已完成的事故調查",
      "url": "https://www.csb.gov/investigations/completed-investigations/?Type=2&pg=4",
      "accessed": "2026-12-03"
    },
    {
      "title": "BASF：2026 年第三季部門數據",
      "url": "https://www.basf.com/dam/jcr%3Ad63ca250-9d54-4373-8c23-927ab41c1061/basf/www/global/documents/en/investor-relations/calendar-and-publications/calendar/2026/BASF_Reporting-Factsheet_Q3-2026.pdf",
      "accessed": "2026-12-03"
    },
    {
      "title": "美國環保署：二氯甲烷風險管理",
      "url": "https://www.epa.gov/assessing-and-managing-chemicals-under-tsca/risk-management-methylene-chloride",
      "accessed": "2026-12-03"
    },
    {
      "title": "Dow：2026 年第三季業績",
      "url": "https://investors.dow.com/en/news/news-details/2026/Dow-reports-third-quarter-2026-results/default.aspx",
      "accessed": "2026-12-03"
    }
  ]
};

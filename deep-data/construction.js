window.INDUSTRY_DEEP_DIVE = {
  "id": "construction",
  "title": "建築與建造",
  "intro": "從使用需要、設計協調到施工與維護，理解建築如何在安全、時間及成本之間作決定。",
  "sections": [
    {
      "title": "把需要變成設計",
      "objective": "解釋項目如何由用途發展成設計要求。",
      "paragraphs": [
        "建築項目先考慮使用者、土地、預算及適用規定。學校、住宅和醫療設施需要不同空間和設備；設計團隊須把這些需求轉成圖則及工程要求。",
        "建築師與結構、機電及其他專業需協調，例如空間、承重、通風和設備走線可能互相影響。設計並非單一團隊完成後即可忽略其他專業。"
      ],
      "sourceIndices": [
        0,
        1
      ]
    },
    {
      "title": "地基、結構和機電",
      "objective": "識別建築主要系統的不同功能。",
      "paragraphs": [
        "地基把建築荷載傳遞至地層，具體方案需考慮地質和設計；樑、柱、牆和樓板等結構組件共同承受及傳遞作用力，實際形式因建築而異。",
        "供電、通風、給排水及其他設備支援使用。系統需要在設計和施工期間協調，避免空間衝突，並按適用要求測試及維護。"
      ],
      "sourceIndices": [
        1,
        3
      ]
    },
    {
      "title": "合約、工期和風險",
      "objective": "分析建造價格與工期背後的取捨。",
      "paragraphs": [
        "業主、顧問、承建商及供應商以不同合約安排工作；採購價格、工期、材料交付和責任分配可能互相影響。最低報價不一定代表使用多年後成本最低。",
        "施工期間若需改動設計，應評估安全、專業協調、成本及合約影響。圖則改動、分判工作和現場情況都需要紀錄及合適審核。"
      ],
      "sourceIndices": [
        4,
        5
      ]
    },
    {
      "title": "使用與維護",
      "objective": "理解建築的生命週期成本與管理。",
      "paragraphs": [
        "樓宇交付後仍需要能源、檢查、清潔和維修。設計階段考慮日後保養空間及更換設備，可影響整個使用期的支出和營運安排。",
        "香港私人建築工程受建築物條例及相關要求規管；特定樓宇的檢查及維修要求取決於適用制度。規定會演變，應向屋宇署及合資格專業人士查核。"
      ],
      "sourceIndices": [
        0,
        2
      ]
    }
  ],
  "diagram": {
    "title": "建築項目的協作關係",
    "kind": "roles",
    "nodes": [
      "業主與使用者",
      "設計顧問",
      "承建及供應",
      "營運與維修"
    ],
    "caption": "不同參與者在多個階段協作，實際合約和分工可有差異。"
  },
  "realCase": {
    "title": "聖克拉拉行為健康大樓",
    "date": "2026-11-12",
    "description": "Arup 與合作方介紹美國聖克拉拉醫療中心行為健康大樓落成；Arup 提供結構、機電及照明等工程服務，說明醫療設施需要多個專業配合。",
    "sourceIndex": 1
  },
  "scenario": {
    "title": "預算有限的校舍項目",
    "prompt": "假設兩套設備都符合設計要求，一套初期價格較低，另一套日後耗能及維護費預計較低，應如何比較？",
    "options": [
      {
        "label": "優先比較初期投入並確認可負擔",
        "impact": "可減輕當前資金壓力，但要評估日後耗能、維修及替換費用。"
      },
      {
        "label": "估算整個使用期的總成本",
        "impact": "可比較長期開支，但結果依使用時間、能源價格和維護假設而變。"
      }
    ]
  },
  "quiz": [
    {
      "question": "設計圖上的通風管道與結構樑衝突，且改動可能影響高度和費用，應如何處理？",
      "options": [
        "由相關專業比較安全、空間、成本及設計修改",
        "只讓施工隊自行移除樑，不通知設計人員",
        "只維持原圖，忽略現場發現的衝突"
      ],
      "answer": 0,
      "explanation": "建築、結構及機電需要協調，修改應按程序審核並記錄影響。"
    },
    {
      "question": "兩處場地建築用途相同，但地層不同，地基方案應怎樣決定？",
      "options": [
        "因用途相同，兩處必須採相同地基",
        "依地質調查、荷載及當地要求分別評估",
        "只看建築外觀，不考慮地下條件"
      ],
      "answer": 1,
      "explanation": "地質和結構設計影響承載及地基安排，不能只依建築用途決定。"
    },
    {
      "question": "兩款空調購入價接近，一款維修與用電成本較高，如何比較？",
      "options": [
        "只比較最初報價，不計後續費用",
        "只比較設備重量，忽略保養空間",
        "估計使用期的能源、維修及更換成本"
      ],
      "answer": 2,
      "explanation": "生命週期成本不止購入價，能源、維修和可更換性亦影響長期開支。"
    },
    {
      "question": "施工期間業主要求更改設計，哪項安排最合理？",
      "options": [
        "記錄變更並評估安全、工期、成本及合約影響",
        "立即施工，之後才決定是否需要專業審核",
        "只核對材料顏色，不查工期或責任"
      ],
      "answer": 0,
      "explanation": "設計變更可能牽涉多專業及合約，應記錄並依適用程序評估。"
    },
    {
      "question": "查到某舊樓的驗樓案例，新項目可否直接套用相同要求？",
      "options": [
        "可以；所有樓宇的檢查期限必然一致",
        "不可；須按樓宇情況及現行制度核對",
        "只看案例年份即可決定現行法定責任"
      ],
      "answer": 1,
      "explanation": "適用要求取決於樓宇及制度，舊案例不能替代現行規定。"
    }
  ],
  "sources": [
    {
      "title": "香港屋宇署：建築物條例與法例",
      "url": "https://www.bd.gov.hk/tc/resources/legal-matters/index.html",
      "accessed": "2026-12-03"
    },
    {
      "title": "Arup：聖克拉拉醫療中心項目",
      "url": "https://www.arup.com/en-us/news/new-behavioral-health-pavilion-at-santa-clara-valley-medical-center-opens/",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港屋宇署：強制驗樓計劃",
      "url": "https://www.bd.gov.hk/en/safety-inspection/mbis/learn-more-about-MBIS/index.html",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港屋宇署：地基設計守則",
      "url": "https://www.bd.gov.hk/doc/en/resources/codes-and-references/code-and-design-manuals/FoundationCode2017.pdf",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港發展局：公共工程設計變更及合約監察",
      "url": "https://www.devb.gov.hk/en/legco_matters/replies_to_legco_questions/index_id_9158.html",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港發展局：工程變更及成本、工期分析（第 193 頁）",
      "url": "https://www.devb.gov.hk/filemanager/en/content_2460/DEVB%28W%29-2-e1.pdf#page=193",
      "accessed": "2026-12-03"
    }
  ]
};

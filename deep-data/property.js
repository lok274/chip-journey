window.INDUSTRY_DEEP_DIVE = {
  "id": "property",
  "title": "房地產業",
  "intro": "深入分析土地權益、資金、租賃、營運與社區影響，練習分辨數據和假設。",
  "sections": [
    {
      "title": "土地、權益與規劃",
      "objective": "區分土地權益與可發展用途。",
      "paragraphs": [
        "香港土地制度與政府批租有關；地契列明條件，不能把持有權益簡化成任何用途均可。",
        "土地規劃、建築批准及契約條件各有作用；其他地方可能採用不同制度。項目須按地點及當時規定查核。"
      ],
      "sourceIndices": [
        1
      ]
    },
    {
      "title": "收入、成本和現金流",
      "objective": "分辨收入與可用現金。",
      "paragraphs": [
        "出租物業收入來自租金等款項；空置、管理、保險、維修及利息會影響實際現金流。",
        "毛租金回報若只把年租金除以價格，沒有反映成本及空置；淨額估算則須明列扣除項目，兩者不可直接混同。"
      ],
      "sourceIndices": [
        3
      ]
    },
    {
      "title": "開發與營運風險",
      "objective": "解釋不同階段的風險如何連結。",
      "paragraphs": [
        "從土地、設計、建造到交付可能相隔多年；延期會增加持有或融資成本。",
        "交付後亦需保養、吸引租戶和處理設備老化；預留現金及情景分析可協助準備，但不保證結果。"
      ],
      "sourceIndices": [
        4,
        5
      ]
    },
    {
      "title": "物業與社區",
      "objective": "從使用者和社區角度理解樓宇價值。",
      "paragraphs": [
        "住宅不只是單位數目；交通、服務、公共空間及可負擔程度會影響居住體驗。",
        "維修和更新需考慮住戶負擔、施工安排及環境影響。各方需要在費用、便利和安全之間協商。"
      ],
      "sourceIndices": [
        0,
        4
      ]
    }
  ],
  "diagram": {
    "title": "物業如何連接不同角色",
    "kind": "flow",
    "nodes": [
      "土地及規劃",
      "資金及設計",
      "建造與交付",
      "租售及管理",
      "維修與更新"
    ],
    "caption": "此圖用來理解主要關係；真實項目可能反覆調整，並非固定流程。"
  },
  "realCase": {
    "title": "領展香港零售物業的出租率",
    "date": "2024-11-06",
    "description": "領展在 2024／25 中期業績報告，截至 2024 年 9 月底香港零售物業組合出租率為 97.8%。這個數字描述該組合當時的出租情況，不能代表所有類型或地區的物業。",
    "sourceIndex": 3
  },
  "scenario": {
    "title": "舊樓維修怎樣安排？",
    "prompt": "物業管理團隊發現設備老化，需要協調維修。應比較哪些選擇？",
    "options": [
      {
        "label": "先檢查並規劃分階段維修",
        "impact": "有助了解狀況及安排資金，但檢查和協調需時，緊急問題仍須即時處理。"
      },
      {
        "label": "一次更換所有相關設備",
        "impact": "可能減少多次施工，但初期支出較大，應先確認實際需要。"
      }
    ]
  },
  "quiz": [
    {
      "question": "土地已取得權益，是否代表任何用途都獲批准？",
      "options": [
        "是，所有用途均可",
        "不一定，仍須核對規劃及相關條件",
        "只要有資金便可以"
      ],
      "answer": 1,
      "explanation": "土地權益、規劃及其他批准是不同層次。"
    },
    {
      "question": "年租金除以物業價格的簡化毛回報，漏掉甚麼？",
      "options": [
        "成本、空置和融資安排",
        "物業地址以外所有資料",
        "只漏掉面積"
      ],
      "answer": 0,
      "explanation": "毛回報未扣除相關費用，不能當成淨收益。"
    },
    {
      "question": "若工程延期，哪項可能受到影響？",
      "options": [
        "所有費用必定不變",
        "持有和融資成本可能增加",
        "土地自動變成另一地區"
      ],
      "answer": 1,
      "explanation": "延期可能令支出持續、收入推遲，實際影響取決於合約及資金安排。"
    },
    {
      "question": "領展公布的 97.8% 出租率應如何理解？",
      "options": [
        "代表全球所有房地產",
        "代表所有年份的平均",
        "指當時指定香港零售組合"
      ],
      "answer": 2,
      "explanation": "比較出租率時要先看日期、物業類型及統計範圍。"
    },
    {
      "question": "評估樓宇更新方案時，為甚麼要聆聽住戶？",
      "options": [
        "住戶會直接受施工和費用安排影響",
        "住戶可取代所有專業檢查",
        "因為成本與安全無關"
      ],
      "answer": 0,
      "explanation": "住戶的生活、支出和服務需要是評估方案的一部分。"
    }
  ],
  "sources": [
    {
      "title": "香港房屋委員會：公共房屋發展",
      "url": "https://www.housingauthority.gov.hk/en/about-us/public-housing-heritage/public-housing-development/index.html",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港地政總署：土地制度及土地政策",
      "url": "https://www.landsd.gov.hk/en/resources/land-info-stat/land-tenure-system-land-policy.html",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港金融管理局：置業按揭",
      "url": "https://www.hkma.gov.hk/eng/smart-consumers/mortgages/",
      "accessed": "2026-12-03"
    },
    {
      "title": "領展：2024／25 中期業績",
      "url": "https://www.linkreit.com/en/media/news-releases/link-announces-solid-results-targets-diversification-to-deliver--resilience-and-growth/",
      "accessed": "2026-12-03"
    },
    {
      "title": "市區重建局：樓宇復修策略",
      "url": "https://www.ura.org.hk/en/news-centre/managing-director-s-blog/mdblog_20250614",
      "accessed": "2026-12-03"
    },
    {
      "title": "新鴻基地產：2024／25 年度業績",
      "url": "https://www.shkp.com/en-US/media/press-releases/sun-hung-kai-properties-202425-annual-results-announcement",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港房屋協會：2024 年租金調整",
      "url": "https://www.hkhs.com/en/media/press_release_detail/id/516",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港綠色建築議會：既有建築評估",
      "url": "https://hkgbc.org.hk/eng/beam-plus/beam-plus-existing-buildings/index.jsp",
      "accessed": "2026-12-03"
    }
  ]
};

window.INDUSTRY_DEEP_DIVE = {
  "id": "materials",
  "title": "新材料",
  "intro": "認識材料結構、性能、製作和實際應用之間的關係。",
  "sections": [
    {
      "title": "結構與性能",
      "objective": "說明材料結構與性質如何相關",
      "paragraphs": [
        "材料由原子或分子組成，其排列、成分和缺陷會影響強度、導電或耐熱等性質。例如同樣含碳的材料可因結構不同而表現不同。",
        "性能需在特定條件下量度；強度高不代表一定耐腐蝕或容易加工。選材要先說明使用溫度、負載、環境及預期壽命。"
      ],
      "sourceIndices": [
        1,
        3
      ]
    },
    {
      "title": "實驗到製造",
      "objective": "理解研究成果如何變成產品",
      "paragraphs": [
        "研究人員在實驗室製備材料並測量性能，再檢查批次一致性及能否放大製程。實驗室樣品的好結果，不保證大量生產後仍能以相同成本和品質提供。",
        "製程、原料純度、檢測和設備都影響成品。企業需要和產品設計者、製造商及測試機構合作，確認材料在實際組件中的表現。"
      ],
      "sourceIndices": [
        0,
        3
      ]
    },
    {
      "title": "取捨與成本",
      "objective": "比較強度、重量、加工和生命週期",
      "paragraphs": [
        "飛機可能重視材料重量與疲勞表現，電池則需考慮能量、壽命及安全；沒有一種材料在所有指標上都最好。材料選擇還受成本、供應及回收條件影響。",
        "例如較輕材料若難以修復或製造成本高，整體效益未必較好。比較環境影響時應說明範圍，包括生產、使用和處理階段，不能只看單一環節。"
      ],
      "sourceIndices": [
        0,
        3
      ]
    },
    {
      "title": "職業與風險",
      "objective": "認識材料研究及應用工作",
      "paragraphs": [
        "材料科學家研究結構與性能，製程工程師設計製備方法，品質團隊檢測批次，產品工程師則把材料整合到實際裝置。",
        "新材料的可靠性和安全需按用途驗證；實驗數據、供應穩定性及法規可能影響採用速度。研究進展不等於已具備大規模商用條件。"
      ],
      "sourceIndices": [
        3
      ]
    }
  ],
  "diagram": {
    "title": "材料開發到應用",
    "kind": "flow",
    "nodes": [
      "需求及選材",
      "實驗與量測",
      "製程放大",
      "產品驗證"
    ],
    "caption": "各步會反覆修正；成功的實驗不保證量產一定可行。"
  },
  "realCase": {
    "title": "鋰離子電池材料研究",
    "date": "2019",
    "description": "美國能源部在 2019 年介紹獲諾貝爾化學獎肯定的鋰離子電池研發工作，指出材料研究對手機及電動車等應用的重要性。",
    "sourceIndex": 0
  },
  "scenario": {
    "title": "選擇產品外殼材料",
    "prompt": "模擬情境：團隊設計耐用的手提儀器，預算有限並需要維修。",
    "options": [
      {
        "label": "只按材料最輕選擇",
        "impact": "重量可能降低，但若耐用、加工及維修要求不符，整體成本可能更高。"
      },
      {
        "label": "比較重量、耐用度、加工和維修條件",
        "impact": "需要較多測試，但可依實際使用情境評估總體效果。"
      }
    ]
  },
  "quiz": [
    {
      "question": "同樣由碳組成的材料，性能是否一定相同？",
      "options": [
        "不一定，結構和排列可能不同",
        "一定，因元素名稱相同",
        "一定，因不需測量"
      ],
      "answer": 0,
      "explanation": "成分之外，結構、缺陷和處理方式也會影響材料性質。"
    },
    {
      "question": "實驗室樣品性能良好能否直接保證量產成功？",
      "options": [
        "一定能，所有批次完全相同",
        "不能，還須驗證規模、品質與成本",
        "一定能，因設備不重要"
      ],
      "answer": 1,
      "explanation": "放大量產可能改變製程條件及一致性，須作進一步驗證。"
    },
    {
      "question": "為產品選材時最重要的是甚麼？",
      "options": [
        "只看材料名稱是否新穎",
        "只看單一最高強度數字",
        "按用途比較性能、成本、製造及壽命"
      ],
      "answer": 2,
      "explanation": "不同產品的負載、環境和成本要求不同，沒有單一最佳材料。"
    },
    {
      "question": "比較材料環境影響時應注意甚麼？",
      "options": [
        "說明生產、使用及處理的比較範圍",
        "只看材料的顏色",
        "假設所有回收方法都一樣"
      ],
      "answer": 0,
      "explanation": "不同生命週期階段可能有不同影響，沒有共同範圍便難以比較。"
    },
    {
      "question": "材料研究團隊為何需要和製造商合作？",
      "options": [
        "研究不需要任何測量",
        "確認材料能否穩定製造並符合產品要求",
        "只需在宣傳中使用名稱"
      ],
      "answer": 1,
      "explanation": "實際應用需要製程一致性、成本、可靠性及組件整合。"
    }
  ],
  "sources": [
    {
      "title": "美國能源部：鋰離子電池研發",
      "url": "https://www.energy.gov/science/articles/charging-development-lithium-ion-batteries",
      "accessed": "2026-12-03"
    },
    {
      "title": "諾貝爾基金會：石墨烯與物理學獎",
      "url": "https://www.nobelprize.org/uploads/2018/06/popular-physicsprize2010.pdf",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港科技大學研究庫：石墨烯研究",
      "url": "https://researchportal.hkust.edu.hk/en/studentTheses/probing-density-of-states-of-graphene-covered-by-metal-through-ca/",
      "accessed": "2026-12-03"
    },
    {
      "title": "NIST：材料結構量測與製造",
      "url": "https://www.nist.gov/programs-projects/structural-metrology-advanced-manufacturing-processes",
      "accessed": "2026-12-03"
    }
  ]
};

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
      "question": "兩種材料都含碳，但一種易導電、另一種性質不同。哪個解釋較合理？",
      "options": [
        "除成分外，原子排列、結構及缺陷也會影響性質",
        "只要元素相同，所有物理性質一定相同",
        "不同表現只可能來自材料名稱"
      ],
      "answer": 0,
      "explanation": "材料性質受結構及處理等因素影響，不能只用元素名稱判斷。"
    },
    {
      "question": "材料樣本在實驗室性能理想，製造商想量產。下一步應怎樣？",
      "options": [
        "直接假設大量生產與小樣本完全一致",
        "驗證放大製程、批次一致性及成本",
        "只核對樣本照片"
      ],
      "answer": 1,
      "explanation": "製程規模和原料等條件會影響一致性和成本，需要再測試。"
    },
    {
      "question": "兩種候選材料強度相同，但一種較難加工及維修。選擇時應如何比較？",
      "options": [
        "只看同一強度數字",
        "只選名稱較新的材料",
        "結合用途、加工、壽命、成本及後續處理"
      ],
      "answer": 2,
      "explanation": "單一性能不能代表整體適用性，需按產品要求綜合比較。"
    },
    {
      "question": "甲材料生產耗能較高但使用時較輕，乙相反。比較環境影響時應注意甚麼？",
      "options": [
        "先界定生產、使用和處理的共同比較範圍",
        "只比較材料顏色",
        "不列明用途及使用年期也能直接比較"
      ],
      "answer": 0,
      "explanation": "不同生命週期階段的影響不同，需以一致範圍和條件分析。"
    },
    {
      "question": "材料研究員得到良好結果後，為何需跟產品工程師及製造商合作？",
      "options": [
        "研究結果已有一次數據便不需再確認",
        "確認材料可否穩定製造並在實際組件中達到要求",
        "只需商討市場宣傳名稱"
      ],
      "answer": 1,
      "explanation": "商用需要批次一致、製程、成本與產品整合共同符合要求。"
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

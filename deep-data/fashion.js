window.INDUSTRY_DEEP_DIVE = {
  "id": "fashion",
  "title": "時裝與紡織",
  "intro": "由纖維到衣服、由設計到穿用與維修，理解材料、供應鏈、工作及環境之間的關係。",
  "sections": [
    {
      "title": "材料如何影響產品",
      "objective": "比較纖維、紗線和面料的角色。",
      "paragraphs": [
        "天然或合成纖維可經加工成紗線，再以織造或針織形成面料；染色和整理亦會影響外觀及性能。不同材料的耐用度、觸感及保養要求各異。",
        "選材要結合用途、氣候、舒適度、成本及供應條件，不能只憑一個標籤判斷整件衣服的環境影響。混合材料有時可改善性能，但亦可能令回收更複雜。"
      ],
      "sourceIndices": [
        3,
        4
      ]
    },
    {
      "title": "設計到製衣",
      "objective": "說明打版、剪裁及品質檢查的目的。",
      "paragraphs": [
        "設計團隊決定款式及尺寸，打版把設計轉成各部件的形狀；工廠再按紙樣剪裁、縫製和檢查。尺寸、工藝或面料選擇都會影響合身與耐用。",
        "大批量生產可能降低每件成本，但若估計需求錯誤，未售出的庫存與減價也會產生成本。樣衣及檢查可減少問題，但需要時間和人手。"
      ],
      "sourceIndices": [
        4
      ]
    },
    {
      "title": "供應鏈與工作條件",
      "objective": "說明品牌、工廠及員工的不同角色。",
      "paragraphs": [
        "一件衣服可能涉及原料供應、紡紗、織布、染整、製衣、物流及零售。品牌可能自行擁有部分環節，也可能向外部供應商採購；實際安排各異。",
        "價格與交期壓力可能影響工廠安排，工資、工作時數及職業安全亦需受到重視。國際勞工組織討論紡織及成衣業中的體面工作與合作，具體規定以當地法律為準。"
      ],
      "sourceIndices": [
        1,
        4
      ]
    },
    {
      "title": "使用、運輸及改善",
      "objective": "解釋延長衣物壽命及運輸選擇的取捨。",
      "paragraphs": [
        "適當保養、維修及再使用可延長衣物用途；是否適合回收則取決於材料、設施及收集系統。單一「環保」字樣不等於已證明整個生命週期影響較低。",
        "服裝企業也需安排運輸與包裝。新運輸技術可能改善某些環節，但其整體影響取決於路線、能源及實際使用；採購、設計、物流和品質人員需要一起評估。"
      ],
      "sourceIndices": [
        0,
        3
      ]
    }
  ],
  "diagram": {
    "title": "服裝的不同環節",
    "kind": "flow",
    "nodes": [
      "纖維與紗線",
      "面料與染整",
      "製衣及銷售",
      "使用與維修"
    ],
    "caption": "示意主要環節；衣物可維修再用，不是所有材料都能在本地回收。"
  },
  "realCase": {
    "title": "Nike 越南電動駁船",
    "date": "2026-10-28",
    "description": "Nike 宣布與 CMA CGM 和 Gemadept 合作，在越南引入電動內河駁船運送 Nike 產品。這是一段特定運輸方案，不能單憑公告推斷所有服裝運輸均已電動化。",
    "sourceIndex": 0
  },
  "scenario": {
    "title": "模擬：選購校服外套",
    "prompt": "學校需訂購外套；一款較便宜但易損，另一款較耐用且可更換鈕扣。",
    "options": [
      {
        "label": "比較初始價格、耐用度、合身及維修",
        "impact": "評估需時，且實際使用年期不確定，但可避免只看一次購買價。"
      },
      {
        "label": "只看最低報價，不考慮使用和維修",
        "impact": "初期費用可能較低；若較快損壞或不合身，後續更換成本可能增加。"
      }
    ]
  },
  "quiz": [
    {
      "question": "紗線與面料之間通常有甚麼關係？",
      "options": [
        "紗線可透過織造或針織製成面料",
        "面料一定自然長成成衣",
        "所有紗線都來自同一種材料"
      ],
      "answer": 0,
      "explanation": "纖維可加工成紗線，再以不同方法形成面料；材料不只一種。"
    },
    {
      "question": "混合纖維衣物的回收是否必然容易？",
      "options": [
        "必然容易，所有設施都能處理",
        "不一定，取決於材料及可用設施",
        "只要顏色漂亮就能回收"
      ],
      "answer": 1,
      "explanation": "混合材料的分離及回收能力取決於技術與實際收集系統。"
    },
    {
      "question": "採購時只看最低單價有甚麼限制？",
      "options": [
        "沒有，最低價保證最耐用",
        "可以忽略交貨與品質",
        "可能忽略品質、交期及後續更換成本"
      ],
      "answer": 2,
      "explanation": "成本應連同品質、供應和使用壽命評估，最低單價不必然是最低整體成本。"
    },
    {
      "question": "服裝品牌與製衣工廠的關係必定是甚麼？",
      "options": [
        "必定是同一公司",
        "可能是外部供應關係，也可能由同一集團負責",
        "工廠不涉及任何人手"
      ],
      "answer": 1,
      "explanation": "不同企業的垂直整合與外包程度不同，不能一概而論。"
    },
    {
      "question": "一個電動運輸項目可證明甚麼？",
      "options": [
        "所有產品運輸都已零排放",
        "不需再比較其他環節",
        "特定路線採用新方案，整體影響仍需評估"
      ],
      "answer": 2,
      "explanation": "單一項目只描述特定範圍，能源、路線及其他環節都會影響整體結果。"
    }
  ],
  "sources": [
    {
      "title": "Nike：越南電動駁船",
      "url": "https://about.nike.com/en/newsroom/releases/nike-reduces-supply-chain-emissions-with-the-introduction-of-the-first-electric-barge-in-vietnam",
      "accessed": "2026-12-03"
    },
    {
      "title": "國際勞工組織：紡織與成衣產業",
      "url": "https://www.ilo.org/topics-and-sectors/industries-and-sectors/textiles-apparel-leather-and-related-products",
      "accessed": "2026-12-03"
    },
    {
      "title": "國際勞工組織：成衣業工作條件",
      "url": "https://www.ilo.org/resource/improving-working-conditions-ready-made-garment-industry-progress-and",
      "accessed": "2026-12-03"
    },
    {
      "title": "Textile Exchange：材料生命週期評估",
      "url": "https://textileexchange.org/lca-faq/",
      "accessed": "2026-12-03"
    },
    {
      "title": "國際勞工組織：紡織及服裝產業鏈",
      "url": "https://www.ilo.org/sites/default/files/wcmsp5/groups/public/%40ed_dialogue/%40sector/documents/publication/wcms_300463.pdf",
      "accessed": "2026-12-03"
    }
  ]
};

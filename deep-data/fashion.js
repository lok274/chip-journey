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
      "question": "品牌想改善運動外套的舒適度，但混合纖維可能較難回收，應怎樣比較？",
      "options": [
        "同時評估用途、耐用、材料及可用回收設施",
        "只要標示環保，就假設整個生命週期影響最低",
        "只看纖維價格，不看使用及處理"
      ],
      "answer": 0,
      "explanation": "材料選擇涉及性能與後續處理，不可只憑單一標籤判斷。"
    },
    {
      "question": "工廠擬大量生產新款服裝，單件成本降低但需求不確定，主要取捨是甚麼？",
      "options": [
        "大批生產必定全部售出，無庫存成本",
        "規模效益與庫存、減價及需求風險",
        "只要單件成本下降，交期不再重要"
      ],
      "answer": 1,
      "explanation": "大量生產可能降低單件成本，但預測失準會導致積壓及減價。"
    },
    {
      "question": "品牌向外部工廠採購並要求縮短交期，還應檢查甚麼？",
      "options": [
        "只看最快交期，不需核對工廠安排",
        "假設品牌名稱可代替供應商責任核查",
        "品質、工時、安全及供應鏈安排"
      ],
      "answer": 2,
      "explanation": "價格和時間壓力可能影響工作安排；具體責任須按合約和法律。"
    },
    {
      "question": "兩件舊衣物一件可維修，一件混合材質且當地無回收設施，最合理的做法是？",
      "options": [
        "按衣物狀況和當地可用處理方式分別評估",
        "兩件都保證可在任何地區完全回收",
        "只看標籤顏色，不評估實際設施"
      ],
      "answer": 0,
      "explanation": "再使用與回收可行性取決於衣物、材料及當地設施。"
    },
    {
      "question": "某品牌以電動駁船運貨，能否直接推斷其所有產品全生命週期影響為零？",
      "options": [
        "可以；單一運輸環節代表所有生產及使用影響",
        "不能；還要看路線、能源及其他生命週期環節",
        "可以；只要有新技術就不用收集實際使用資料"
      ],
      "answer": 1,
      "explanation": "運輸方案可能改變某些環節，整體影響仍取決於能源、路線與其他階段。"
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

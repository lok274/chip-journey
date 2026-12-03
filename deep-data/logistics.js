window.INDUSTRY_DEEP_DIVE = {
  "id": "logistics",
  "title": "運輸與物流",
  "intro": "從貨物需求、庫存、運輸及交付入手，理解供應鏈如何在速度、成本和可靠性之間取捨。",
  "sections": [
    {
      "title": "物流解決甚麼問題",
      "objective": "識別物流不只是移動貨物。",
      "paragraphs": [
        "物流要讓合適數量及狀況的貨物，在適當時間到達指定地點。工作可能包括需求預測、包裝、庫存、倉儲、運輸、報關和交付，而不只是駕駛或配送。",
        "不同貨物的限制各異：易腐物品要考慮溫度和時間，較大機械可能需要特殊設備及路線。先確認貨物性質和服務要求，才可比較方案。"
      ],
      "sourceIndices": [
        0,
        3
      ]
    },
    {
      "title": "庫存與運輸模式",
      "objective": "比較倉儲、海運、空運和陸路的取捨。",
      "paragraphs": [
        "較多庫存可在需求波動或延誤時提供緩衝，但會佔用空間和資金，也可能過期或積壓；庫存太少則可能缺貨。適合的數量取決於交期及需求不確定性。",
        "海、空和陸路在速度、容量、成本及可到達地點方面各有差異。真實路線常結合多種方式，還要計入轉運、清關、排隊及最後一公里。"
      ],
      "sourceIndices": [
        0,
        1
      ]
    },
    {
      "title": "資訊流與實體貨流",
      "objective": "說明條碼、記錄和報關資料為何重要。",
      "paragraphs": [
        "實體貨物移動時，系統也需要傳遞訂單、位置、數量及狀態資料。條碼和掃描可協助核對，但輸入或標籤錯誤仍會影響記錄品質。",
        "跨境貨物可能需要申報和其他文件；要求取決於貨物與地區。資料不完整可能延誤清關，因此倉庫、承運商及客戶需要及時核實。"
      ],
      "sourceIndices": [
        1,
        2,
        4
      ]
    },
    {
      "title": "服務、收入及職業",
      "objective": "分析物流公司如何組織服務。",
      "paragraphs": [
        "貨主、貨運代理、倉儲、承運商及配送方可能由不同企業負責，也可能由同一企業整合。收費可以按重量、服務、距離或其他合約條件決定。",
        "比較物流方案要考慮準時率、可靠性、損耗及退貨，而非只看運費。物流規劃、倉務、報關和數據分析人員需要共同處理例外情況。"
      ],
      "sourceIndices": [
        1,
        2
      ]
    }
  ],
  "diagram": {
    "title": "貨物與資訊如何配合",
    "kind": "roles",
    "nodes": [
      "貨主及訂單",
      "倉庫及記錄",
      "運輸與清關",
      "配送及收件"
    ],
    "caption": "示意常見參與者；各方會交換資料並處理可能的延誤或退貨。"
  },
  "realCase": {
    "title": "廣州白雲國際貨站",
    "date": "2026-11-16",
    "description": "FedEx 宣布廣州白雲機場國際貨站啟用；公司介紹該設施結合倉儲、分揀及海關監管，支援跨境貨運。設計處理能力是設備規模指標，不等於每小時實際貨量。",
    "sourceIndex": 1
  },
  "scenario": {
    "title": "安排易腐貨物運輸",
    "prompt": "假設一批易腐食品要跨境送到零售店，兩個選擇需如何比較？",
    "options": [
      {
        "label": "較快路線並安排溫度管理",
        "impact": "或可減少時間和溫度風險，但運費、設備及記錄成本可能較高。"
      },
      {
        "label": "採用較低運費的較長路線",
        "impact": "運費或較低，但須先確認時間、溫度控制及損耗是否仍可接受。"
      }
    ]
  },
  "quiz": [
    {
      "question": "某商品需求波動，增加庫存可減少缺貨，但佔用倉庫和資金，如何決定？",
      "options": [
        "庫存越多越好，無需考慮過期或資金",
        "比較需求不確定性、交期、缺貨及持貨成本",
        "庫存越少越好，不需評估補貨延誤"
      ],
      "answer": 1,
      "explanation": "庫存有緩衝作用，也有空間、資金及過期風險；需按需求與交期評估。"
    },
    {
      "question": "掃描記錄顯示貨物已出庫，但收件人未收到，應先核對甚麼？",
      "options": [
        "只更新商品價格，不查運送記錄",
        "假設條碼資料一定正確，直接結案",
        "訂單、掃描位置、配送狀態與實際貨物"
      ],
      "answer": 2,
      "explanation": "資訊流可能有漏掃或輸入錯誤，需與實際貨物流向互相核對。"
    },
    {
      "question": "同一貨物經不同國家轉運，文件可否照搬另一條路線？",
      "options": [
        "按貨品、目的地及途經地的要求逐項核對",
        "貨品名稱相同便可忽略路線差異",
        "只要承運商相同，各地申報要求必然一致"
      ],
      "answer": 0,
      "explanation": "跨境要求取決於貨物和地區；資料不完整可能導致延誤。"
    },
    {
      "question": "貨站公布每小時設計分揀能力，客戶能否以此保證每件貨物準時送達？",
      "options": [
        "可以；設計能力等於每件貨物的交付時間",
        "不能；還要看實際運作、清關及後續配送",
        "可以；只要貨站運作，路線和人手均不影響交期"
      ],
      "answer": 1,
      "explanation": "設計能力與實際負載不同，清關和後續運送也影響完成時間。"
    },
    {
      "question": "運送冷藏食品有兩條路線：便宜但時間較長、較貴但可穩定控溫，選前應確認甚麼？",
      "options": [
        "只按最低運費決定，忽略產品條件",
        "只看配送車顏色，不看途中溫度",
        "產品允許的溫度與時間、服務可靠性及總成本"
      ],
      "answer": 2,
      "explanation": "冷鏈必須配合產品條件；較低運費不一定代表整體風險及成本較低。"
    }
  ],
  "sources": [
    {
      "title": "美國運輸部：多模式貨運與供應鏈",
      "url": "https://www.transportation.gov/freight/NFSP",
      "accessed": "2026-12-03"
    },
    {
      "title": "FedEx：廣州白雲機場貨站",
      "url": "https://newsroom.fedex.com/newsroom/asia-english/fedex-launches-guangzhou-baiyun-airport-international-cargo-terminal-4-to-accelerate-gba-trade-and-global-connectivity",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港運輸及物流局：現代物流發展行動綱領",
      "url": "https://www.tlb.gov.hk/sc/legislative/transport/special/land/TLB-2-c1%20%28SC%29_new.pdf",
      "accessed": "2026-12-03"
    },
    {
      "title": "美國農業部：食品倉儲及運輸溫度需求",
      "url": "https://www.ams.usda.gov/content/special-notice-third-party-logistic-3pl-firms-transportation-storage-and-distribution-food",
      "accessed": "2026-12-03"
    },
    {
      "title": "美國農業部：食品供應鏈追溯",
      "url": "https://www.ers.usda.gov/amber-waves/2004/april/food-traceability-one-ingredient-in-a-safe-and-efficient-food-supply",
      "accessed": "2026-12-03"
    }
  ]
};

window.INDUSTRY_DEEP_DIVE = {
  "id": "agriculture-food",
  "title": "農業與食品",
  "intro": "從作物生長、土地及食品處理，理解食物如何由生產者安全地到達消費者。",
  "sections": [
    {
      "title": "作物生長與環境",
      "objective": "解釋土地、水和品種如何共同影響生產。",
      "paragraphs": [
        "農作物需要適合的水分、養分、光照和溫度；不同品種對環境和病蟲害的反應不同。農戶應根據當地氣候、土壤和市場需要選擇作物及耕作方法。",
        "育種可選擇具所需性狀的植物，並非所有育種都使用基因工程。產量受到管理、天氣和資源等因素共同影響，不可只以單一品種推斷收成。"
      ],
      "sourceIndices": [
        0,
        1
      ]
    },
    {
      "title": "投入、風險與取捨",
      "objective": "比較水、肥料及農藥管理的作用與限制。",
      "paragraphs": [
        "灌溉可在適當情況下補充水分，但設備及水源需要投入與維修；過量用水亦可能造成浪費。肥料及病蟲害管理需配合作物、土壤和適用規定。",
        "高產量不能只看每株植物；土地、水、人手和投入成本都重要。改變耕作方式前，需要比較預期收益、天氣風險和環境影響。"
      ],
      "sourceIndices": [
        1,
        2
      ]
    },
    {
      "title": "由農場到餐桌",
      "objective": "識別收穫、運輸、加工及食品安全之間的關係。",
      "paragraphs": [
        "收穫後食物可能經分級、儲存、運輸、加工和銷售。易腐食物的處理時間和溫度可能影響品質及安全；不同產品的適當條件不完全相同。",
        "記錄來源與批次有助在發現問題時追查和處理。食品安全由多個環節共同管理，不能假設某個步驟做好後，後續就不再需要控制。"
      ],
      "sourceIndices": [
        3,
        4
      ]
    },
    {
      "title": "產業分工與職業",
      "objective": "理解農戶、加工商和監管部門如何合作。",
      "paragraphs": [
        "農戶管理生產，設備與種苗供應商提供投入，物流和加工企業安排運輸及製作，零售商面向消費者；各環節的價格及損耗會影響整體收益。",
        "香港漁護署的自願信譽農場計劃提供技術支援與監察，具體條件需查閱當時資料。農業技術員、食品安全員和供應鏈人員需共同理解現場情況。"
      ],
      "sourceIndices": [
        2,
        3
      ]
    }
  ],
  "diagram": {
    "title": "食物供應中的多方分工",
    "kind": "flow",
    "nodes": [
      "種苗及投入",
      "農場生產",
      "儲運與加工",
      "零售及使用"
    ],
    "caption": "示意常見環節；不同食品的供應路徑和處理要求不同。"
  },
  "realCase": {
    "title": "商業雜交粟米",
    "date": "1922",
    "description": "美國 FDA 的農業改良時間軸記錄，1922 年已有商業生產及銷售的雜交粟米。雜交是選擇親本育種的例子，不能與所有基因工程方法混為一談。",
    "sourceIndex": 0
  },
  "scenario": {
    "title": "農場考慮改善灌溉",
    "prompt": "假設農場旱季經常缺水，兩個方案需要考慮甚麼？",
    "options": [
      {
        "label": "安裝可控制供水的灌溉設備",
        "impact": "可按需要管理供水，但須評估水源、購置、維護及操作能力。"
      },
      {
        "label": "先調整種植時間或品種",
        "impact": "或可減少某些時段用水壓力，但產量、市場及適合當地的品種仍需試驗。"
      }
    ]
  },
  "quiz": [
    {
      "question": "示意試驗中，A 品種產量較高但耗水較多；當地供水不穩時，最適合先做甚麼？",
      "options": [
        "只選 A，因最高產量必定保證收益",
        "只選 B 的包裝較小，不用評估種植條件",
        "比較產量、可用水、成本和不同天氣風險"
      ],
      "answer": 2,
      "explanation": "作物決策須同時看水、投入及天氣，沒有足夠資料便不能保證哪款最好。"
    },
    {
      "question": "團隊用傳統雜交選育高產品種，另一團隊使用基因工程，哪項說法較準確？",
      "options": [
        "兩者方法不同，應按具體性狀及方法評估",
        "所有育種方法都是相同的基因工程",
        "只要品種改良，便不再受環境影響"
      ],
      "answer": 0,
      "explanation": "育種可透過多種方法進行，不應把傳統雜交和基因工程視為完全相同。"
    },
    {
      "question": "配送公司以較便宜路線運易腐食品但需多一天，決定前應核對甚麼？",
      "options": [
        "只比較油費，不考慮食品條件",
        "產品允許的時間及溫度、品質風險和運費",
        "只要包裝完整，時間和溫度均不影響品質"
      ],
      "answer": 1,
      "explanation": "易腐食品的時間及溫度可能影響安全和品質，適當條件依產品而異。"
    },
    {
      "question": "零售商發現某批食品可能有問題，哪些資料最有助縮小處理範圍？",
      "options": [
        "只保留商品照片，不留批次記錄",
        "只查看所有商品的平均售價",
        "來源、批次及配送記錄"
      ],
      "answer": 2,
      "explanation": "來源和批次記錄有助追查影響範圍，但仍須按實際情況處理。"
    },
    {
      "question": "灌溉設備可降低人手，但需維修和用電，如何評估？",
      "options": [
        "比較可用水、人手、能耗、維修及預期收成",
        "只比較設備購買價，不看水源",
        "只看一次試用的收成，假設所有年份相同"
      ],
      "answer": 0,
      "explanation": "灌溉成本與收益受水源、天氣、設備及使用方式共同影響。"
    }
  ],
  "sources": [
    {
      "title": "美國 FDA：育種及食品改良歷史",
      "url": "https://www.fda.gov/food/agricultural-biotechnology/science-and-history-gmos-and-other-food-modification-processes",
      "accessed": "2026-12-03"
    },
    {
      "title": "聯合國糧農組織：農業及綠色革命",
      "url": "https://www.fao.org/4/AC621E/ac621e05.htm",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港漁護署：信譽農場計劃",
      "url": "https://www.afcd.gov.hk/english/agriculture/agr_accfarm/agr_accfarm_intro/files/AFS_leaflet_Eng.pdf",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港食物安全中心：中心成立",
      "url": "https://www.cfs.gov.hk/english/multimedia/multimedia_pub/multimedia_pub_fse_200602.html",
      "accessed": "2026-12-03"
    },
    {
      "title": "美國 FDA：鮮果蔬食品安全指引",
      "url": "https://www.fda.gov/food/produce-plant-products-guidance-documents-regulatory-information/guide-minimize-microbial-food-safety-hazards-fact-sheet",
      "accessed": "2026-12-03"
    }
  ]
};

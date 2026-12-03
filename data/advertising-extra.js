window.IndustryPerspectives = Object.assign(window.IndustryPerspectives || {}, {
  "advertising": {
    "business": {
      "customers": "品牌、商戶及機構可聘請代理或向媒體及平台購買廣告服務。",
      "revenue": "代理可能按服務費或合約收費；媒體及平台可能收取廣告費，計價依合約而異。",
      "costs": "人員、製作、技術、研究及媒體投放等成本需按服務模式分辨；營業額不等於利潤。"
    },
    "map": [
      {
        "role": "廣告主",
        "detail": "決定預算與目標，提供產品資料。"
      },
      {
        "role": "策略與創意團隊",
        "detail": "研究受眾，構思並製作訊息。"
      },
      {
        "role": "媒體及平台",
        "detail": "提供版位與投放工具；條件依合約而異。"
      },
      {
        "role": "受眾",
        "detail": "接觸訊息，可能查詢、購買或忽略。"
      }
    ],
    "scenario": {
      "prompt": "假設新品牌預算有限，應如何選擇推廣渠道？",
      "options": [
        {
          "label": "集中兩個相關渠道",
          "benefit": "可能更容易管理及比較結果。",
          "cost": "可能接觸較少其他受眾。",
          "uncertainty": "受眾反應和每次行動成本不一定如預期。"
        },
        {
          "label": "分散到多個渠道",
          "benefit": "可嘗試接觸不同受眾。",
          "cost": "每個渠道的預算較少，管理較複雜。",
          "uncertainty": "未必能收集足夠資料公平比較。"
        }
      ]
    },
    "sourceIndices": [
      0,
      1
    ]
  }
});
window.IndustryAngles = Object.assign(window.IndustryAngles || {}, {
  "advertising": {
    "market": {
      "description": "需求研究如何影響品牌訊息",
      "question": "如何避免把一項調查結果當成所有人的想法？",
      "sourceIndices": [
        0
      ]
    },
    "competition": {
      "description": "競爭不只發生在創意代理",
      "question": "廣告主和媒體各需要甚麼選擇？",
      "sourceIndices": [
        1
      ]
    },
    "technology": {
      "description": "AI 改變廣告製作和展示",
      "question": "如何核對 AI 生成的廣告資訊及標示？",
      "sourceIndices": [
        8
      ]
    },
    "policy": {
      "description": "規管須按地區及內容判斷",
      "question": "為甚麼讀者需要知道代言者與品牌的關係？",
      "sourceIndices": [
        2
      ]
    },
    "risk": {
      "description": "追蹤資料有私隱及合規風險",
      "question": "在追蹤受眾之前，應確認甚麼？",
      "sourceIndices": [
        3
      ]
    },
    "impact": {
      "description": "廣告形象會影響社會討論",
      "question": "如何分辨企業的社會主張和實際影響？",
      "sourceIndices": [
        0
      ]
    },
    "metrics": {
      "description": "收入、增長和利潤需要分開",
      "question": "除了收入，還需要哪些資料才能理解營運表現？",
      "sourceIndices": [
        5
      ]
    }
  }
});
window.IndustryAngleDetails = Object.assign(window.IndustryAngleDetails || {}, {
  "advertising": {
    "market": {
      "explanation": "研究要區分調查結果、受訪樣本與整個市場。受眾的回答不一定等於實際購買行為。",
      "caseStudy": {
        "title": "Dove 真實美麗調查",
        "date": "2004",
        "description": "Unilever 表示，Dove 在十個國家訪問 3,000 名女性後推出真實美麗活動。",
        "lesson": "企業自述呈現其策略，但樣本和提問方式會影響結果，也不能單憑調查證明銷售成效。",
        "sourceTitle": "Unilever：Dove 品牌與真實美麗活動",
        "sourceUrl": "https://www.unilever.com/news/news-search/2023/behind-the-brand-doves-products-purpose-and-commitment-to-care/"
      }
    },
    "competition": {
      "explanation": "數碼展示廣告涉及廣告主、媒體和中介；不同環節的市場力量會影響價格及選擇。",
      "caseStudy": {
        "title": "英國檢視 Google 廣告技術",
        "date": "2024-09-06",
        "description": "英國競爭及市場管理局就 Google 展示廣告技術提出反對意見，當時屬暫定調查結果。",
        "lesson": "暫定意見不是最終裁定；應區分市場結構、監管指控與最終結果。",
        "sourceTitle": "英國競爭及市場管理局：展示廣告技術調查",
        "sourceUrl": "https://www.gov.uk/government/news/cma-objects-to-googles-ad-tech-practices-in-bid-to-help-uk-advertisers-and-publishers"
      }
    },
    "technology": {
      "explanation": "生成式 AI 可協助製作或解釋廣告資訊，但準確性、商業標示與適用範圍仍需檢查。",
      "caseStudy": {
        "title": "Google 測試 AI 搜尋廣告",
        "date": "2026-05-20",
        "description": "Google 宣布正測試兩種使用 Gemini 的 AI Mode 搜尋廣告格式；其公告稱相關廣告會標示為贊助內容。",
        "lesson": "測試不等於已在所有地區推出；平台對功能的描述亦不代表成效已被獨立證實。",
        "sourceTitle": "Google：2026 年搜尋廣告 AI 新格式",
        "sourceUrl": "https://blog.google/products/ads-commerce/google-marketing-live-search-ads/"
      }
    },
    "policy": {
      "explanation": "不同地區可對廣告宣稱、評論與商業關係設定不同要求；指南與法律規則亦有不同效力。",
      "caseStudy": {
        "title": "美國更新代言指南",
        "date": "2023-06-29",
        "description": "美國聯邦貿易委員會更新代言指南，涵蓋社交媒體、虛假評論及清晰披露。",
        "lesson": "這是美國機構的指南，不能假設直接適用於香港；具體個案須看適用法律。",
        "sourceTitle": "美國聯邦貿易委員會：2023 年代言指南",
        "sourceUrl": "https://www.ftc.gov/news-events/news/press-releases/2023/06/federal-trade-commission-announces-updated-advertising-guides-combat-deceptive-reviews-endorsements"
      }
    },
    "risk": {
      "explanation": "投放可能涉及個人資料；團隊應了解資料來源、用途、選擇機制及各地要求。",
      "caseStudy": {
        "title": "英國博彩網站廣告 cookies 事件",
        "date": "2024-09-17",
        "description": "英國資訊專員公署因 Sky Betting and Gaming 在用戶選擇前處理廣告 cookies 所涉個人資料，向其發出譴責。",
        "lesson": "主管機關指出其處理不合法、欠透明和不公平；結論適用該個案及英國制度。",
        "sourceTitle": "英國資訊專員公署：Sky Betting and Gaming 事件",
        "sourceUrl": "https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2024/09/action-taken-against-sky-betting-and-gaming-for-using-cookies-without-consent"
      }
    },
    "impact": {
      "explanation": "廣告不只傳遞產品資訊，也可能影響人們對身份、外貌和消費的理解；效果不能單憑企業宣稱推斷。",
      "caseStudy": {
        "title": "Dove 的真實美麗活動",
        "date": "2004",
        "description": "Unilever 表示，Dove 自 2004 年以真實美麗活動挑戰狹窄的美貌形象。",
        "lesson": "品牌目的及社會影響可被討論，但活動影響需要獨立證據支持。",
        "sourceTitle": "Unilever：Dove 品牌與真實美麗活動",
        "sourceUrl": "https://www.unilever.com/news/news-search/2023/behind-the-brand-doves-products-purpose-and-commitment-to-care/"
      }
    },
    "metrics": {
      "explanation": "比較廣告經濟數據時，要先看期間、地區及計算方法；收入不是利潤，也不是客戶新增銷售。",
      "caseStudy": {
        "title": "Alphabet 第三季搜尋廣告收入",
        "date": "2026-10-28",
        "description": "Alphabet 表示，2026 年第三季 Google 搜尋及其他廣告收入為 633 億美元。",
        "lesson": "這是 Google 某類廣告的季度收入，並不代表整個廣告市場或廣告主的利潤。",
        "sourceTitle": "Alphabet：2026 年第三季業績電話會議",
        "sourceUrl": "https://abc.xyz/investor/events/event-details/2026/2026-Q3-Earnings-Call-2026-Ujou16CTw9/default.aspx"
      }
    }
  }
});

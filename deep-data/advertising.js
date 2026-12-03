window.INDUSTRY_DEEP_DIVE = {
  "id": "advertising",
  "title": "廣告與市場推廣",
  "intro": "從研究、創意、媒體投放到衡量和資料保護，理解推廣決策的取捨。",
  "sections": [
    {
      "title": "研究與目標",
      "objective": "理解受眾、樣本與目標之間的關係",
      "paragraphs": [
        "受眾研究可包括訪談、問卷或既有數據，但每種方法都有樣本及解讀限制。調查表達的態度不等於所有人實際會購買。",
        "品牌認知、查詢和購買是不同目標；先定義目標及時間範圍，才可選擇與之對應的衡量方式。"
      ],
      "sourceIndices": [
        0
      ]
    },
    {
      "title": "創意與可信度",
      "objective": "理解訊息、證據及商業關係",
      "paragraphs": [
        "創意把產品特點轉化為受眾容易理解的訊息，但宣稱仍要有適當證據，圖片和音樂亦須獲得適當授權。",
        "有商業關係的推薦需要按適用規則作清晰披露。美國 FTC 的指南與香港的規管制度不能混為一談。"
      ],
      "sourceIndices": [
        0,
        2
      ]
    },
    {
      "title": "渠道與資料",
      "objective": "理解版位、追蹤和隱私取捨",
      "paragraphs": [
        "搜尋、社交平台和戶外媒體有不同接觸方式、計價和受眾；廣告代理、平台及出版者可能各自參與。",
        "資料使用與追蹤須看目的、技術和適用法律。英國 ICO 的執法個案說明未經適當選擇便處理個人資料的風險，香港規則須另行核對。"
      ],
      "sourceIndices": [
        1,
        3,
        4
      ]
    },
    {
      "title": "衡量與因果",
      "objective": "分辨曝光、點擊與額外成效",
      "paragraphs": [
        "曝光是展示次數，觸及通常是人數估計；同一人看到多次會產生多次曝光。點擊也未必等同購買。",
        "歸因模型可用來整理接觸點，但顧客也可能因價格、季節或其他渠道購買。合適的比較或實驗有助估計增量，但仍受樣本和執行限制。"
      ],
      "sourceIndices": [
        5
      ]
    }
  ],
  "diagram": {
    "title": "從需求到衡量",
    "kind": "roles",
    "nodes": [
      "研究受眾",
      "設定目標",
      "製作訊息",
      "投放與衡量"
    ],
    "caption": "這是簡化流程；不同企業可能反覆調整，並須按個案檢查規則。"
  },
  "realCase": {
    "title": "英國博彩網站廣告 cookies 事件",
    "date": "2024-09-17",
    "description": "英國資訊專員公署因 Sky Betting and Gaming 在用戶選擇前處理廣告 cookies 所涉個人資料而作出譴責；案例涉及英國制度。",
    "sourceIndex": 3
  },
  "scenario": {
    "title": "測試推廣方案",
    "prompt": "假設一間店舖希望知道網上廣告是否增加銷售，如何設計檢查？",
    "options": [
      {
        "label": "只看廣告被展示多少次",
        "impact": "可了解展示量，但無法單獨證明額外銷售。"
      },
      {
        "label": "先定義目標並比較合適的受眾或時段",
        "impact": "可改善對結果的理解，但仍需處理季節、樣本和其他活動的影響。"
      }
    ]
  },
  "quiz": [
    {
      "question": "曝光與觸及有甚麼不同？",
      "options": [
        "曝光通常是展示次數；觸及通常是估計人數",
        "兩者必定一樣",
        "曝光必然等於購買"
      ],
      "answer": 0,
      "explanation": "同一人可能看到多次，且不同平台定義可能不同。"
    },
    {
      "question": "一項網上調查是否能代表所有消費者？",
      "options": [
        "必定可以",
        "不一定，須檢查樣本及方法",
        "問卷越長越能代表所有人"
      ],
      "answer": 1,
      "explanation": "樣本選擇和問題設計均會影響結果。"
    },
    {
      "question": "何時可以使用別人的音樂製作廣告？",
      "options": [
        "確認並取得適用授權後",
        "只要內容在網上便可自由使用",
        "只需標示歌名"
      ],
      "answer": 0,
      "explanation": "使用權依素材、用途及協議而異。"
    },
    {
      "question": "英國私隱個案是否自動代表香港法律相同？",
      "options": [
        "是",
        "不是，須核對香港適用規則",
        "所有平台自訂規則均取代法律"
      ],
      "answer": 1,
      "explanation": "不同司法管轄區的規則與執法安排不同。"
    },
    {
      "question": "點擊增加是否必然證明廣告造成額外銷售？",
      "options": [
        "必然",
        "不一定，要考慮轉換與其他因素",
        "點擊必然是虛假"
      ],
      "answer": 1,
      "explanation": "點擊不等同銷售，也不能單獨證明因果。"
    }
  ],
  "sources": [
    {
      "title": "Unilever：Dove 品牌與真實美麗活動",
      "url": "https://www.unilever.com/news/news-search/2023/behind-the-brand-doves-products-purpose-and-commitment-to-care/",
      "accessed": "2026-12-03"
    },
    {
      "title": "英國競爭及市場管理局：展示廣告技術調查",
      "url": "https://www.gov.uk/government/news/cma-objects-to-googles-ad-tech-practices-in-bid-to-help-uk-advertisers-and-publishers",
      "accessed": "2026-12-03"
    },
    {
      "title": "美國聯邦貿易委員會：2023 年代言指南",
      "url": "https://www.ftc.gov/news-events/news/press-releases/2023/06/federal-trade-commission-announces-updated-advertising-guides-combat-deceptive-reviews-endorsements",
      "accessed": "2026-12-03"
    },
    {
      "title": "英國資訊專員公署：Sky Betting and Gaming 事件",
      "url": "https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2024/09/action-taken-against-sky-betting-and-gaming-for-using-cookies-without-consent",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港個人資料私隱專員公署：商場會員計劃",
      "url": "https://www.pcpd.org.hk/english/news_events/media_statements/press_20190425.html",
      "accessed": "2026-12-03"
    },
    {
      "title": "Alphabet：2026 年第三季業績電話會議",
      "url": "https://abc.xyz/investor/events/event-details/2026/2026-Q3-Earnings-Call-2026-Ujou16CTw9/default.aspx",
      "accessed": "2026-12-03"
    },
    {
      "title": "Publicis Groupe：2026 年第三季收入",
      "url": "https://www.publicisgroupe.com/en/news/press-releases/publicis-groupe-third-quarter-2026-revenue",
      "accessed": "2026-12-03"
    },
    {
      "title": "美國聯邦貿易委員會：消費者評論規則問答",
      "url": "https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers",
      "accessed": "2026-12-03"
    },
    {
      "title": "Google：2026 年搜尋廣告 AI 新格式",
      "url": "https://blog.google/products/ads-commerce/google-marketing-live-search-ads/",
      "accessed": "2026-12-03"
    }
  ]
};

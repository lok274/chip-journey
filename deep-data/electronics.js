window.INDUSTRY_DEEP_DIVE = {
  "id": "electronics",
  "title": "電子產品",
  "intro": "從產品需求到回收，理解電子元件如何整合成可使用的裝置。",
  "sections": [
    {
      "title": "系統如何合作",
      "objective": "認識供電、感測、運算和輸出",
      "paragraphs": [
        "一個電子產品通常把電源、感測器、處理器和輸出元件結合；例如溫度計量度環境後處理訊號，再顯示讀數。每部分的精度和耗電都影響整體表現。",
        "感測值可能有雜訊或誤差，工程師需要校準及在不同溫度、電壓下測試。單一元件規格好，不保證整台產品已可靠。"
      ],
      "sourceIndices": [
        3
      ]
    },
    {
      "title": "設計與製造",
      "objective": "了解電路板及組裝限制",
      "paragraphs": [
        "產品設計包括電路圖、零件選型、電路板布局和軟件配合。生產時需考慮零件供應、焊接、組裝、散熱和維修；小型化可能令散熱及更換零件更困難。",
        "樣板可先驗證功能，之後仍要檢查大量製造的公差與測試方法。錯誤可能來自零件、韌體或連接，應定位問題而非只更換外殼。"
      ],
      "sourceIndices": [
        3,
        4
      ]
    },
    {
      "title": "品質與商業",
      "objective": "比較性能、可靠性與成本",
      "paragraphs": [
        "製造商會評估材料、測試、物流和保養成本；零售價格不等於純利。選擇便宜零件可能降低初期成本，但若失效率高，維修及退貨也會產生費用。",
        "產品經理、電子工程師、採購和品質團隊需共同判斷。對涉及安全的設備，須按其用途和地區核實適用標準，不應以一次正常運作代替安全驗證。"
      ],
      "sourceIndices": [
        4
      ]
    },
    {
      "title": "維修與循環",
      "objective": "說明電子廢物與資料保護",
      "paragraphs": [
        "電子產品含金屬、塑膠和其他材料，部分物料可回收；電池及某些元件需依實際規定和合適設施處理，不能假定所有材料都能完整回收。",
        "捐贈或回收前應按裝置指引保護個人資料並處理帳戶；延長使用、維修和再用有助減少部分廢棄，但也要考慮安全、效能及支援期限。"
      ],
      "sourceIndices": [
        0,
        1
      ]
    }
  ],
  "diagram": {
    "title": "電子產品生命週期",
    "kind": "flow",
    "nodes": [
      "需求與設計",
      "元件與組裝",
      "使用及維修",
      "回收處理"
    ],
    "caption": "回收不代表所有材料都可再用；實際處理依物料及設施而異。"
  },
  "realCase": {
    "title": "香港 WEEE · PARK",
    "date": "2018-03",
    "description": "香港 WEEE · PARK 於 2018 年 3 月全面投入運作，處理受規管的廢電器電子產品，透過拆解和處理回收可用物料。",
    "sourceIndex": 0
  },
  "scenario": {
    "title": "採購校園平板",
    "prompt": "模擬情境：學校需要一批平板，預算和使用年期有限。",
    "options": [
      {
        "label": "只按最低購買價決定",
        "impact": "初期支出較低，但可能忽略維修、軟件支援及更換成本。"
      },
      {
        "label": "比較總使用成本、支援年期與可維修性",
        "impact": "選購需較多資料，但可把採購、維護和退役一併考慮。"
      }
    ]
  },
  "quiz": [
    {
      "question": "電子產品讀數有誤時，合理的第一步是甚麼？",
      "options": [
        "立即斷定螢幕必定損壞",
        "檢查感測、校準、供電和處理環節",
        "只更換包裝"
      ],
      "answer": 1,
      "explanation": "測量經過多個環節，應根據測試定位原因。"
    },
    {
      "question": "標稱低價零件一定令整體成本最低嗎？",
      "options": [
        "不一定，亦須計算失效率及維修",
        "一定，因售後不會有成本",
        "一定，因所有零件可靠性相同"
      ],
      "answer": 0,
      "explanation": "故障、退貨及維修可能抵消初期節省，需比較整體成本。"
    },
    {
      "question": "回收舊手機前應注意甚麼？",
      "options": [
        "把所有個人帳戶保持登入",
        "不用檢查資料",
        "依裝置指引保護及移除個人資料"
      ],
      "answer": 2,
      "explanation": "舊設備可能含個人資料，需按適用指引備份、登出及清理。"
    },
    {
      "question": "原型正常運作是否代表大量生產不需測試？",
      "options": [
        "是，所有零件永不變動",
        "不是，仍須測試製造差異與可靠性",
        "是，只要外形相同"
      ],
      "answer": 1,
      "explanation": "大量製造時元件公差、裝配和環境都可能影響品質。"
    },
    {
      "question": "電子廢物是否全部可直接完整回收？",
      "options": [
        "不一定，取決於材料及設施",
        "一定，所有材料都無損回收",
        "只需要投入普通垃圾"
      ],
      "answer": 0,
      "explanation": "不同材料和危險物需要適當分類和設施，回收有實際限制。"
    }
  ],
  "sources": [
    {
      "title": "香港環保署：廢電器處理設施",
      "url": "https://www.epd.gov.hk/epd/english/environmentinhk/waste/pro_responsibility/index.html",
      "accessed": "2026-12-03"
    },
    {
      "title": "美國環保局：電子產品捐贈和回收",
      "url": "https://www.epa.gov/recycle/electronics-donation-and-recycling",
      "accessed": "2026-12-03"
    },
    {
      "title": "電腦歷史博物館：半導體時間軸",
      "url": "https://www.computerhistory.org/siliconengine/timeline/",
      "accessed": "2026-12-03"
    },
    {
      "title": "Analog Devices：電子學課程及電路基礎",
      "url": "https://wiki.analog.com/university/courses/electronics",
      "accessed": "2026-12-03"
    },
    {
      "title": "NIST：微電子測量、測試與品質",
      "url": "https://www.nist.gov/publications/2024-ectc-special-session-report-advancing-metrology-next-generation-microelectronics",
      "accessed": "2026-12-03"
    }
  ]
};

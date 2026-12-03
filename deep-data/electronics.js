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
      "question": "溫度計讀數偏高，電池和螢幕看似正常。下一步應怎樣定位？",
      "options": [
        "立即判定只有螢幕損壞",
        "比較感測器、校準、處理及供電環節的測試結果",
        "只更換產品包裝再重測"
      ],
      "answer": 1,
      "explanation": "讀數由多個環節共同產生，須用量測區分誤差來源。"
    },
    {
      "question": "零件甲價格較低但退貨較多，乙較貴且可靠性更高；選購時應怎樣？",
      "options": [
        "只比較單件初始價格",
        "因零件乙較貴就推斷總成本一定較高",
        "估算採購、故障、維修和退貨的整體成本"
      ],
      "answer": 2,
      "explanation": "初始節省可能被故障及售後成本抵消，須按數據和用途比較。"
    },
    {
      "question": "樣板在實驗室正常，但量產後部分產品故障。哪項調查最有用？",
      "options": [
        "檢查元件批次、公差、焊接及裝配差異",
        "只檢查產品是否採用同樣外形",
        "先假設樣板測試已證明所有批次可靠"
      ],
      "answer": 0,
      "explanation": "量產可能引入材料、製程或裝配差異，樣板成功不能取代批次驗證。"
    },
    {
      "question": "一部待回收手機仍登入帳戶並有相片，如何兼顧循環與私隱？",
      "options": [
        "先捐出手機，資料日後自然會消失",
        "按裝置指引備份、登出及清理資料，再交合適回收渠道",
        "只移除 SIM 卡便假設裝置沒有任何資料"
      ],
      "answer": 1,
      "explanation": "裝置可能仍含本機及帳戶資料，應按適用指引處理後再回收。"
    },
    {
      "question": "較緊湊的產品設計可能減少體積，團隊應如何衡量？",
      "options": [
        "只比較產品厚度",
        "假設體積較小一定更可靠",
        "同時評估散熱、安全、維修及製造成本"
      ],
      "answer": 2,
      "explanation": "小型化可能影響散熱、維修和製造，須按具體使用條件測試。"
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

window.IndustryPerspectives = Object.assign(window.IndustryPerspectives || {}, {
  "chemicals": {
    "business": {
      "customers": "農業、建築、包裝、電子和其他製造企業；終端用途因物質而異。",
      "revenue": "企業可銷售基礎化學品、材料或配方產品；價格及合約受市場影響。",
      "costs": "原料、能源、設備、維修、人員、安全、運輸與合規等成本。"
    },
    "map": [
      {
        "role": "原料供應商",
        "detail": "提供天然氣、石油餾分、礦物或其他原料。"
      },
      {
        "role": "基礎化學品企業",
        "detail": "把部分原料轉化為可供其他企業使用的化學品。"
      },
      {
        "role": "配方與材料企業",
        "detail": "將化學品加工成材料、塗料或其他配方產品。"
      },
      {
        "role": "客戶及回收服務",
        "detail": "製造和使用產品，並按地區制度處理廢棄物。"
      }
    ],
    "scenario": {
      "prompt": "假設工廠需選擇原料供應策略，如何平衡價格與供應風險？",
      "options": [
        {
          "label": "只用一家低價供應商",
          "benefit": "採購管理可能較簡單。",
          "cost": "單一供應中斷時替代空間可能較小。",
          "uncertainty": "價格和供應穩定性可能改變。"
        },
        {
          "label": "建立合資格替代供應商",
          "benefit": "可能增加供應選擇。",
          "cost": "需要額外驗證及管理成本。",
          "uncertainty": "替代來源不一定能在任何情況供應。"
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
  "chemicals": {
    "market": {
      "description": "需求來自農業、包裝、建築等下游，但一種產品的需求不能代表所有化工市場。",
      "question": "肥料需求如何影響上游原料？",
      "sourceIndices": [
        0
      ]
    },
    "competition": {
      "description": "化工企業可因原料供應、規模、技術、能源及與下游客戶的距離而有不同成本；規模本身不保證賺錢。",
      "question": "一體化對供應和成本有何可能影響？",
      "sourceIndices": [
        1
      ]
    },
    "technology": {
      "description": "化學回收嘗試把合適的廢塑膠轉為可用作製造新材料的原料；實際效益須看能耗與產出。",
      "question": "評估此技術時還需要哪些實際數據？",
      "sourceIndices": [
        2
      ]
    },
    "policy": {
      "description": "各地對化學品製造、使用與處置的規則有差異；國際協定需要透過各地制度執行。",
      "question": "為甚麼替代品仍需要評估？",
      "sourceIndices": [
        3
      ]
    },
    "risk": {
      "description": "化工事故可影響員工、社區、供應及設施；預防依賴設備完整性、程序、人員及應急安排。",
      "question": "哪些資料有助判斷工廠風險？",
      "sourceIndices": [
        4
      ]
    },
    "impact": {
      "description": "原料、能源與產品廢棄階段都可能造成環境影響；評估須分清直接和間接排放。",
      "question": "為甚麼要區分直接和間接排放？",
      "sourceIndices": [
        0
      ]
    },
    "metrics": {
      "description": "銷售額是收入指標；經調整 EBITDA 不等同淨利潤或現金，數字還需看期間和部門。",
      "question": "銷售額上升是否必然代表利潤上升？",
      "sourceIndices": [
        5
      ]
    }
  }
});
window.IndustryAngleDetails = Object.assign(window.IndustryAngleDetails || {}, {
  "chemicals": {
    "market": {
      "explanation": "氨可用於生產化肥，需求會受到農產品市場、施肥方式、供應成本和各地政策影響。企業需要量度具體產品、時間及地區的需求；全球估算不能代替某一公司的訂單。",
      "caseStudy": {
        "title": "氨與肥料需求",
        "date": "2021",
        "description": "國際能源署 2021 年報告指出，氨是氮肥生產的重要原料，全球氨產量和貿易受農業與工業需求影響。",
        "lesson": "比較需求要分清氨、肥料及不同區域，不可直接把某公司的銷售等同整個市場。",
        "sourceTitle": "國際能源署：氨技術路線圖",
        "sourceUrl": "https://www.iea.org/reports/ammonia-technology-roadmap/executive-summary"
      }
    },
    "competition": {
      "explanation": "同一工業園區的不同工廠可共享部分設施，亦可把一間工廠產出的物料供給另一間，減少部分運輸和協調需要。但集中投資昂貴，設備停運和需求變動仍可能帶來損失。",
      "caseStudy": {
        "title": "湛江一體化供應",
        "date": "2026-01-07",
        "description": "巴斯夫宣布湛江裂解裝置啟用，向同一園區多個裝置供應乙烯及丙烯。",
        "lesson": "一體化可改變物流與協作方式，但競爭力仍受市場、設備和成本影響。",
        "sourceTitle": "巴斯夫：湛江蒸汽裂解裝置啟用",
        "sourceUrl": "https://www.basf.com/global/en/media/news-releases/2026/01/p-26-007"
      }
    },
    "technology": {
      "explanation": "化學回收與機械回收處理物料的方式不同；前者可能把某些塑膠轉成可再利用的化學原料。其表現取決於分揀品質、能源來源、實際產出與剩餘物，不能只憑設計能力判斷環境效益。",
      "caseStudy": {
        "title": "德國 Wesseling 化學回收項目",
        "date": "2026-04-10",
        "description": "LyondellBasell 稱其德國設施仍在興建，當時預期 2027 年開始營運，設計年產能 5 萬噸。",
        "lesson": "預期投運與設計能力不是已實現的處理量；收集、分類與成本仍很重要。",
        "sourceTitle": "LyondellBasell：2025 年報行政總裁信",
        "sourceUrl": "https://www.lyondellbasell.com/en/media-insights/2025-annual-report-ceo-letter/"
      }
    },
    "policy": {
      "explanation": "消耗臭氧層的物質曾廣泛用於冷卻等用途，國際協定要求受管制物質逐步減量。各地具體履約方式及時間表可能不同，而替代品的溫室效應及安全性也需要分開考慮。",
      "caseStudy": {
        "title": "蒙特利爾議定書",
        "date": "1987",
        "description": "蒙特利爾議定書於 1987 年簽署、1989 年生效，目的是逐步淘汰消耗臭氧層的受管制物質。",
        "lesson": "政策可改變物質選擇；替代物也需要獨立評估其環境及安全影響。",
        "sourceTitle": "聯合國臭氧秘書處：蒙特利爾議定書",
        "sourceUrl": "https://ozone.unep.org/treaties/montreal-protocol"
      }
    },
    "risk": {
      "explanation": "化工廠可能存在易燃物、壓力設備與複雜管線，設備管理、程序及緊急應變都會影響事故後果。事故調查提供需要檢查的問題，但單一案例不能用來推斷所有設施有相同缺陷。",
      "caseStudy": {
        "title": "美國 TPC 化工廠爆炸",
        "date": "2019-11-27",
        "description": "美國化學安全委員會記錄德州 Port Neches 的 TPC 化工廠於 2019 年發生爆炸和火災，並於 2022 年發布最終調查報告。",
        "lesson": "真實事故說明應獨立核查危險與應急安排，不能假設所有工廠情況一樣。",
        "sourceTitle": "美國化學安全委員會：已完成的事故調查",
        "sourceUrl": "https://www.csb.gov/investigations/completed-investigations/?Type=2&pg=4"
      }
    },
    "impact": {
      "explanation": "製造氨既需要含氫原料也需能源，常規化石燃料路線會產生直接排放。電力供應和肥料使用亦可產生間接影響；應註明計算邊界，避免把一部分排放誤當作整個生命週期。",
      "caseStudy": {
        "title": "全球氨生產排放估計",
        "date": "2021",
        "description": "國際能源署 2021 年路線圖估計當時全球氨生產直接二氧化碳排放約 4.5 億噸，並另列間接排放。",
        "lesson": "比較排放必須註明年份、範圍與計算方法，不可把直接排放當成全部影響。",
        "sourceTitle": "國際能源署：氨技術路線圖",
        "sourceUrl": "https://www.iea.org/reports/ammonia-technology-roadmap/executive-summary"
      }
    },
    "metrics": {
      "explanation": "銷售額反映對外銷售，特殊項目前 EBITDA 則是一個扣除部分營運成本並作調整的指標，尚未反映全部項目。若要判斷盈利和現金，還要核對折舊、利息、稅項、投資及現金流。",
      "caseStudy": {
        "title": "BASF 化學品部門數據",
        "date": "2026-09",
        "description": "BASF 披露 2026 年首九個月化學品部門對第三方銷售額為 96.51 億歐元，特殊項目前 EBITDA 為 10.19 億歐元。",
        "lesson": "兩個數字採不同口徑，部門數據不等同集團淨利潤，也不能單獨用作投資判斷。",
        "sourceTitle": "BASF：2026 年第三季部門數據",
        "sourceUrl": "https://www.basf.com/dam/jcr%3Ad63ca250-9d54-4373-8c23-927ab41c1061/basf/www/global/documents/en/investor-relations/calendar-and-publications/calendar/2026/BASF_Reporting-Factsheet_Q3-2026.pdf"
      }
    }
  }
});

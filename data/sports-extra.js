window.IndustryPerspectives = Object.assign(window.IndustryPerspectives || {}, {
  "sports": {
    "business": {
      "customers": "參與者、觀眾、場館使用者、贊助商及媒體；公共體育服務亦有不同目的。",
      "revenue": "私人服務可能收取會員費、門票、贊助或轉播費；公共設施也可能依靠公共資源。",
      "costs": "場租、設備、維護、人手、保險及賽事製作均可能產生成本；收入並非利潤。"
    },
    "map": [
      {
        "role": "參與者與觀眾",
        "detail": "參與活動、使用設施或觀看賽事。"
      },
      {
        "role": "教練與運動員",
        "detail": "提供教學、訓練或參與競賽。"
      },
      {
        "role": "場館與主辦方",
        "detail": "安排空間、安全及活動。"
      },
      {
        "role": "供應商、媒體及贊助商",
        "detail": "提供用品、內容及按協議支持活動。"
      }
    ],
    "scenario": {
      "prompt": "假設社區場地及預算有限，如何安排活動？",
      "options": [
        {
          "label": "增加低收費社區班",
          "benefit": "可能擴大參與機會。",
          "cost": "需要人手和補貼，場地時段可能較少。",
          "uncertainty": "實際報名率和是否能吸引不同人群仍未知。"
        },
        {
          "label": "增加收費活動",
          "benefit": "可能增加活動收入。",
          "cost": "費用可能令部分居民較難參加。",
          "uncertainty": "收入取決於需求、成本和合約安排。"
        }
      ]
    },
    "sourceIndices": [
      0,
      5
    ]
  }
});
window.IndustryAngles = Object.assign(window.IndustryAngles || {}, {
  "sports": {
    "market": {
      "description": "市場需求包括日常運動、健身服務和賽事觀看，參與與付費並不相同。",
      "question": "運動不足的人是否一定會購買健身會員？",
      "sourceIndices": [
        0
      ]
    },
    "competition": {
      "description": "私人健身、公共設施及不同運動活動在價格、地點和服務上各有特點。",
      "question": "大型場館的座位數能否代表所有社區需求？",
      "sourceIndices": [
        1
      ]
    },
    "technology": {
      "description": "數碼工具可支援訓練、轉播與運動員保障，也需要審視私隱和判斷錯誤。",
      "question": "AI 判斷能否完全取代人工核實？",
      "sourceIndices": [
        2
      ]
    },
    "policy": {
      "description": "體育組織有比賽與反禁藥規範；政府法律和不同地區制度另有適用範圍。",
      "question": "世界反禁藥規範是否自動等同所有地區的法律？",
      "sourceIndices": [
        3
      ]
    },
    "risk": {
      "description": "大型活動面對人流、場地、天氣、財務和聲譽等風險，需要按活動條件管理。",
      "question": "場館座位容量與活動實際出席人次有何分別？",
      "sourceIndices": [
        5
      ]
    },
    "impact": {
      "description": "場館和賽事可帶來社區參與，但亦消耗資源，應評估長期使用和環境影響。",
      "question": "使用現有或臨時場地是否代表活動完全沒有碳排放？",
      "sourceIndices": [
        4
      ]
    },
    "metrics": {
      "description": "收入、毛利率、會員數及出席人次各回答不同問題，需要看時間和計算範圍。",
      "question": "收入增加是否必然代表利潤增加？",
      "sourceIndices": [
        6
      ]
    }
  }
});
window.IndustryAngleDetails = Object.assign(window.IndustryAngleDetails || {}, {
  "sports": {
    "market": {
      "explanation": "需求受健康、時間、收入及場地影響，活動不足的估計不能直接當作商業客戶人數。",
      "caseStudy": {
        "title": "全球成人活動不足估計",
        "date": "2024-06-26",
        "description": "世衞報告估計 2022 年全球約 31% 成人未達建議體能活動水平。",
        "lesson": "估計數據說明公共健康需要，不能推算全部人願意或有能力付費。",
        "sourceTitle": "世界衞生組織：2022 年成人體能活動不足估計",
        "sourceUrl": "https://www.who.int/news/item/26-06-2024-nearly-1.8-billion-adults-at-risk-of-disease-from-not-doing-enough-physical-activity"
      }
    },
    "competition": {
      "explanation": "機構除價格外，亦在地點、課程、時間和設施可達性方面提供不同選擇。",
      "caseStudy": {
        "title": "啟德體育園開幕",
        "date": "2025-03-01",
        "description": "香港啟德體育園開幕，設有 5 萬座主場館、1 萬座體育館及 5 千座青年運動場。",
        "lesson": "不同規模的場地服務不同活動；容量並非實際使用率。",
        "sourceTitle": "香港政府：啟德體育園開幕",
        "sourceUrl": "https://www.info.gov.hk/gia/general/202503/01/P2025030100504.htm"
      }
    },
    "technology": {
      "explanation": "數據處理可協助處理大量訊息，但演算法可能出錯，政策、平台與人員的核實仍然重要。",
      "caseStudy": {
        "title": "巴黎奧運網上辱罵監測",
        "date": "2024",
        "description": "國際奧委會表示，巴黎奧運期間使用 AI 工具分析 240 萬則貼文及留言，協助識別辱罵內容。",
        "lesson": "監測量並非受害人數；自動標記亦需要進一步核實及支援。",
        "sourceTitle": "國際奧委會：數碼化與巴黎奧運 AI 工具",
        "sourceUrl": "https://www.olympics.com/ioc/olympic-agenda-reforms/digitalisation"
      }
    },
    "policy": {
      "explanation": "國際組織的規範、各項目的實施規則與政府法律並不相同。參與者須確認所屬組織及賽事要求。",
      "caseStudy": {
        "title": "2021 世界反禁藥規範",
        "date": "2021-01-01",
        "description": "世界反運動禁藥組織年報記載，2021 年版規範及國際標準在 2021 年 1 月 1 日生效。",
        "lesson": "規範協調體育組織的反禁藥安排，不應概括為所有國家的刑事法律。",
        "sourceTitle": "世界反運動禁藥組織：2021 年報",
        "sourceUrl": "https://www.wada-ama.org/sites/default/files/2023-02/wada_ar_2021_en_wv18_16feb2023.pdf"
      }
    },
    "risk": {
      "explanation": "要評估活動風險及可持續性，需同時了解排期、入場及離場安排，以及營運成本。",
      "caseStudy": {
        "title": "啟德主場館的體育活動",
        "date": "2026-05-27",
        "description": "香港政府表示，開幕至 2026 年 4 月底主場館的 19 個體育活動日累計逾 58.3 萬入場人次，不包括搭建及拆卸日。",
        "lesson": "累計人次不是獨立觀眾數，也不能單獨證明活動盈利或交通零風險。",
        "sourceTitle": "香港政府：啟德體育園的體育活動",
        "sourceUrl": "https://www.info.gov.hk/gia/general/202605/27/P2026052700240.htm"
      }
    },
    "impact": {
      "explanation": "重新使用場地可能減少新建工程，但運輸、能源與臨時設施仍會產生影響；需看完整評估。",
      "caseStudy": {
        "title": "巴黎奧運的場地使用",
        "date": "2024",
        "description": "國際奧委會最終報告指出，巴黎 2024 年奧運 95% 競賽場地為既有或臨時設施。",
        "lesson": "場地比例不是整個賽事的碳排放量，不能推斷活動沒有環境影響。",
        "sourceTitle": "國際奧委會：巴黎 2024 最終報告",
        "sourceUrl": "https://stillmed.olympics.com/media/Documents/Olympic-Games/Paris-2024/2024-12-IOC-final-report-on-Paris-2024.pdf"
      }
    },
    "metrics": {
      "explanation": "商品企業的營收不等於利潤；評估表現還需看銷售成本、營運費用及期間。",
      "caseStudy": {
        "title": "NIKE 2026 財政年度業績",
        "date": "2026-07-15",
        "description": "NIKE 2026 財政年度報告列出集團收入約 464 億美元，該年度截至 2026 年 5 月 31 日。",
        "lesson": "這是單一公司的全年收入，不代表整個體育產業規模，也不是利潤。",
        "sourceTitle": "NIKE：2026 財政年度報告",
        "sourceUrl": "https://investors.nike.com/sec-filings/all-sec-filings/content/0000320187-26-000088/nke-20260531.htm"
      }
    }
  }
});

window.IndustryPerspectives = window.IndustryPerspectives || {};
Object.assign(window.IndustryPerspectives, {
  "electricity": {
    "business": {
      "customers": "家庭、商業、工業及公共服務等用電者。",
      "revenue": "售電及相關服務收入取決於地區制度、電價和合約；香港電力公司受本地規管安排約束。",
      "costs": "燃料、發電及電網投資、維護、員工、安全與合規成本。"
    },
    "map": [
      {
        "role": "能源與燃料供應",
        "detail": "為發電提供燃料或自然資源；天然氣供應亦涉及接收和運輸。"
      },
      {
        "role": "發電企業",
        "detail": "營運電站，把其他形式能源轉成電力。"
      },
      {
        "role": "輸電及配電營運者",
        "detail": "管理電網、變電站、保護系統及維修。"
      },
      {
        "role": "調度及用戶",
        "detail": "調度人員配合供需，家庭、企業和公共服務使用電力。"
      }
    ],
    "scenario": {
      "prompt": "假設你負責電力供應規劃：炎熱天氣用電上升，你會選擇甚麼方案？",
      "options": [
        {
          "label": "提早協調可用電源及需求",
          "benefit": "有助處理高峰，但需預測和協調成本。",
          "cost": "需要額外的規劃與投資。",
          "uncertainty": "實際成效取決於設備、需求及當地條件。"
        },
        {
          "label": "忽略預測，等供應不足才處理",
          "benefit": "短期規劃較簡單。",
          "cost": "前期工作較少，但系統應變餘地可能變小。",
          "uncertainty": "極端情況發生的時間與程度難以預測。"
        }
      ]
    },
    "sourceIndices": [
      0,
      1
    ]
  }
});
window.IndustryAngles = window.IndustryAngles || {};
Object.assign(window.IndustryAngles, {
  "electricity": {
    "market": {
      "title": "市場需求",
      "description": "家庭、商業和公共服務對穩定電力有不同需求。",
      "question": "燃料來源改變會怎樣影響供應？",
      "sourceIndices": [
        2
      ]
    },
    "competition": {
      "title": "競爭與分工",
      "description": "發電、輸電、配電和零售可由不同企業負責。",
      "question": "本地用戶和小型發電者如何參與？",
      "sourceIndices": [
        3
      ]
    },
    "technology": {
      "title": "技術與創新",
      "description": "電站、電網、儲能和監測工具會持續演進。",
      "question": "聯合循環如何利用燃料的能量？",
      "sourceIndices": [
        1
      ]
    },
    "policy": {
      "title": "政策與監管",
      "description": "安全、電價及接網規則影響企業和用戶。",
      "question": "政策怎樣支持分布式發電？",
      "sourceIndices": [
        3
      ]
    },
    "risk": {
      "title": "供應風險",
      "description": "燃料、設備故障及極端天氣都可能影響供電。",
      "question": "增加接收渠道後仍有哪些風險？",
      "sourceIndices": [
        2
      ]
    },
    "impact": {
      "title": "社會與環境",
      "description": "供電支持生活，同時帶來土地和排放影響。",
      "question": "新天然氣機組有哪些利弊？",
      "sourceIndices": [
        1
      ]
    },
    "metrics": {
      "title": "關鍵指標",
      "description": "容量、實際電量、可靠性及排放各有不同意思。",
      "question": "容量能否直接等同全年發電量？",
      "sourceIndices": [
        1
      ]
    }
  }
});
window.IndustryAngleDetails = window.IndustryAngleDetails || {};
Object.assign(window.IndustryAngleDetails, {
  "electricity": {
    "market": {
      "explanation": "燃料供應鏈與用電需求都會影響發電安排。香港的接收站增加天然氣供應渠道，但燃料價格和供應條件仍須分開評估。",
      "caseStudy": {
        "title": "市場與燃料供應",
        "date": "2023-07",
        "description": "香港海上液化天然氣接收站於 2023 年 7 月投入運作，為兩家電力公司的天然氣發電提供供應渠道。",
        "lesson": "一項基建會影響燃料採購與發電，並不代表電價必然下降。",
        "sourceTitle": "香港海上液化天然氣接收站資料",
        "sourceUrl": "https://www.clpgroup.com/content/dam/clp-group/channels/media/document/embedded_pdfs_en/20230921_HKOLNG%20Terminal_FactSheet_en.pdf"
      }
    },
    "competition": {
      "explanation": "各地市場開放程度不同；香港的上網電價安排讓合資格分布式發電參與，但不是證明所有用戶可自由選擇供電商。",
      "caseStudy": {
        "title": "分布式發電參與",
        "date": "2018-10-01",
        "description": "香港政府記錄中電的上網電價計劃於 2018 年 10 月 1 日實施，港燈則於 2019 年 1 月 1 日實施。",
        "lesson": "參與發電和自由選擇售電商是不同制度，須看當地條款。",
        "sourceTitle": "香港政府：2019 年可再生能源立法會答覆",
        "sourceUrl": "https://www.info.gov.hk/gia/general/201910/23/P2019102300390p.htm"
      }
    },
    "technology": {
      "explanation": "聯合循環利用燃氣輪機排熱再發電；比較技術亦需考慮燃料來源、維護與整體排放。",
      "caseStudy": {
        "title": "龍鼓灘 D2 機組",
        "date": "2024-04",
        "description": "中電龍鼓灘 D2 天然氣聯合循環機組於 2024 年 4 月投入運作。",
        "lesson": "技術提升能源利用，不代表化石燃料變成零碳。",
        "sourceTitle": "中電：2024 年可持續發展報告，淨零轉型",
        "sourceUrl": "https://sustainability.clpgroup.com/en/2024/our-sustainability-agenda/net-zero-transition"
      }
    },
    "policy": {
      "explanation": "上網電價的合資格條件與價格由當地制度決定，不能把 2019 年資料視為現行條款。",
      "caseStudy": {
        "title": "政府上網電價答覆",
        "date": "2019-10-23",
        "description": "香港政府向立法會交代兩電上網電價計劃及當時的申請情況。",
        "lesson": "用歷史政策解釋制度時，應另外核對現行規則。",
        "sourceTitle": "香港政府：2019 年可再生能源立法會答覆",
        "sourceUrl": "https://www.info.gov.hk/gia/general/201910/23/P2019102300390p.htm"
      }
    },
    "risk": {
      "explanation": "接收站可增加天然氣供應選項，但燃料價格、航運和設備維護仍會影響供應韌性。",
      "caseStudy": {
        "title": "市場與燃料供應",
        "date": "2023-07",
        "description": "香港海上液化天然氣接收站於 2023 年 7 月投入運作，為兩家電力公司的天然氣發電提供供應渠道。",
        "lesson": "多一條渠道不等於免除所有供應風險。",
        "sourceTitle": "香港海上液化天然氣接收站資料",
        "sourceUrl": "https://www.clpgroup.com/content/dam/clp-group/channels/media/document/embedded_pdfs_en/20230921_HKOLNG%20Terminal_FactSheet_en.pdf"
      }
    },
    "impact": {
      "explanation": "穩定供電和排放下降是規劃考慮因素；天然氣仍會排放二氧化碳，也需留意燃料供應鏈。",
      "caseStudy": {
        "title": "龍鼓灘 D2 機組",
        "date": "2024-04",
        "description": "中電龍鼓灘 D2 天然氣聯合循環機組於 2024 年 4 月投入運作。",
        "lesson": "不能單以機組投運推斷整個系統已達淨零。",
        "sourceTitle": "中電：2024 年可持續發展報告，淨零轉型",
        "sourceUrl": "https://sustainability.clpgroup.com/en/2024/our-sustainability-agenda/net-zero-transition"
      }
    },
    "metrics": {
      "explanation": "裝置容量是特定條件下的功率能力，實際發電量還取決於運作時間、調度和可用率。",
      "caseStudy": {
        "title": "龍鼓灘 D2 機組",
        "date": "2024-04",
        "description": "中電報告記載 D2 的裝置容量約為 600 兆瓦；2024 年 4 月 19 日至 12 月 31 日的發電排放強度為每千瓦時 340 克二氧化碳。",
        "lesson": "兆瓦是功率，不能直接當成兆瓦時的發電量；排放強度也須註明統計期間及計算範圍。",
        "sourceTitle": "中電：2024 年氣候行動融資報告，第 13 頁",
        "sourceUrl": "https://www.clpgroup.com/content/dam/clp-group/channels/investor/document/2024_CA_Finance_Report_en.pdf.coredownload.pdf"
      }
    }
  }
});

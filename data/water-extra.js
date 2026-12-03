window.IndustryPerspectives = window.IndustryPerspectives || {};
Object.assign(window.IndustryPerspectives, {
  "water": {
    "business": {
      "customers": "家庭、工商業、公共設施及需要污水服務的社區。",
      "revenue": "水費、污水相關收費或政府資金可支援服務，安排及收費因地區制度而異。",
      "costs": "水源採購、食水及污水處理、能源、化學品、管網維修及水質監測。"
    },
    "map": [
      {
        "role": "水源與集水",
        "detail": "收集雨水、取得跨境水源，或使用海水化淡；地區組合不同。"
      },
      {
        "role": "食水處理與檢測",
        "detail": "按原水特性處理、消毒並檢測食水。"
      },
      {
        "role": "輸水與用戶",
        "detail": "水務機構管理儲存、泵送和配水；部分地區另設海水沖廁網。"
      },
      {
        "role": "污水收集與處理",
        "detail": "渠務機構收集污水，處理後按規定排放或作合適再用。"
      }
    ],
    "scenario": {
      "prompt": "假設你負責水務服務規劃：面對乾旱，你會選擇甚麼方案？",
      "options": [
        {
          "label": "比較節水、漏損治理及多元水源",
          "benefit": "可分散風險，但需要投資及時間。",
          "cost": "需要額外的規劃與投資。",
          "uncertainty": "實際成效取決於設備、需求及當地條件。"
        },
        {
          "label": "單靠一個水源",
          "benefit": "短期規劃較簡單。",
          "cost": "管理可能較簡單，但單一水源受影響時風險較集中。",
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
  "water": {
    "market": {
      "title": "市場需求",
      "description": "居民與企業需要不同水量及可靠的供水和污水服務。",
      "question": "新增水源如何支援需求？",
      "sourceIndices": [
        0
      ]
    },
    "competition": {
      "title": "競爭與分工",
      "description": "公共機構、工程承辦商及設備供應商可各司其職。",
      "question": "公營供水如何與私人承辦商合作？",
      "sourceIndices": [
        0
      ]
    },
    "technology": {
      "title": "技術與創新",
      "description": "膜技術、消毒、管網檢測及數據工具各有用途。",
      "question": "逆滲透怎樣把海水變成淡水？",
      "sourceIndices": [
        0
      ]
    },
    "policy": {
      "title": "政策與監管",
      "description": "水質和排放標準由不同地區的制度決定。",
      "question": "不同地方如何管理飲用水污染物？",
      "sourceIndices": [
        3
      ]
    },
    "risk": {
      "title": "水源與供應風險",
      "description": "乾旱、水質變化、管網故障和能源供應均可能影響服務。",
      "question": "為甚麼要增加供水來源？",
      "sourceIndices": [
        0
      ]
    },
    "impact": {
      "title": "社會與環境",
      "description": "處理污水有助管理對水體的污染，但設施亦需要能源。",
      "question": "污水消毒與水體保護有何關係？",
      "sourceIndices": [
        2
      ]
    },
    "metrics": {
      "title": "關鍵指標",
      "description": "水量、水質、漏損、能源和服務可靠性要一起看。",
      "question": "設計能力與實際產量有何不同？",
      "sourceIndices": [
        0
      ]
    }
  }
});
window.IndustryAngleDetails = window.IndustryAngleDetails || {};
Object.assign(window.IndustryAngleDetails, {
  "water": {
    "market": {
      "explanation": "人口、天氣和產業活動影響需求；化淡可增加來源，但設計能力並非實際每日用水量。",
      "caseStudy": {
        "title": "將軍澳化淡供水",
        "date": "2023-12-22",
        "description": "將軍澳海水化淡廠第一階段於 2023 年 12 月 22 日開始供應食水，設計能力約每日 135,000 立方米。",
        "lesson": "分析需求時要比較實際供水、需求及系統容量。",
        "sourceTitle": "香港水務署：海水化淡",
        "sourceUrl": "https://www.wsd.gov.hk/en/core-businesses/water-resources/desalination/index.html"
      }
    },
    "competition": {
      "explanation": "政府可以按合約讓承辦商負責設計、建造和營運；具體風險分配及付費條款須看合約。",
      "caseStudy": {
        "title": "化淡工程合約",
        "date": "2019-12-30",
        "description": "水務署記錄將軍澳化淡廠第一階段於 2019 年 12 月 30 日動工，採用設計、建造及營運合約安排。",
        "lesson": "承辦商參與不等於整個供水系統已私有化。",
        "sourceTitle": "香港水務署：海水化淡",
        "sourceUrl": "https://www.wsd.gov.hk/en/core-businesses/water-resources/desalination/index.html"
      }
    },
    "technology": {
      "explanation": "逆滲透以壓力推動水通過半透膜，降低鹽分；仍需評估能耗、維護及水質。",
      "caseStudy": {
        "title": "將軍澳化淡供水",
        "date": "2023-12-22",
        "description": "將軍澳海水化淡廠第一階段於 2023 年 12 月 22 日開始供應食水，設計能力約每日 135,000 立方米。",
        "lesson": "技術能擴展水源，同時帶來能源和運作成本。",
        "sourceTitle": "香港水務署：海水化淡",
        "sourceUrl": "https://www.wsd.gov.hk/en/core-businesses/water-resources/desalination/index.html"
      }
    },
    "policy": {
      "explanation": "美國的 PFAS 飲用水標準是當地聯邦政策例子；香港標準和美國後續政策需分別核對。",
      "caseStudy": {
        "title": "美國飲用水 PFAS 標準",
        "date": "2024-04-10",
        "description": "美國環保署於 2024 年公布首個全國飲用水 PFAS 標準；2026 年提出延長部分合規期限及撤銷部分規管的修訂，兩項均屬提案。",
        "lesson": "歷史標準不能直接代表其他地區或現行期限；提案亦不等於已生效的修訂。",
        "sourceTitle": "美國環保署：PFAS 飲用水標準及 2026 年提案",
        "sourceUrl": "https://www.epa.gov/sdwa/and-polyfluoroalkyl-substances-pfas"
      }
    },
    "risk": {
      "explanation": "多元水源可協助分散對個別來源的依賴，但化淡仍依賴能源及設備，不能消除全部風險。",
      "caseStudy": {
        "title": "將軍澳化淡供水",
        "date": "2023-12-22",
        "description": "將軍澳海水化淡廠第一階段於 2023 年 12 月 22 日開始供應食水，設計能力約每日 135,000 立方米。",
        "lesson": "分散來源有助韌性，仍需監察共同依賴的能源與設備。",
        "sourceTitle": "香港水務署：海水化淡",
        "sourceUrl": "https://www.wsd.gov.hk/en/core-businesses/water-resources/desalination/index.html"
      }
    },
    "impact": {
      "explanation": "消毒可減少處理後污水中的部分微生物風險；實際效果取決於處理設計和運作。",
      "caseStudy": {
        "title": "小蠔灣消毒設施",
        "date": "2006-12",
        "description": "渠務署記錄小蠔灣污水處理廠於 2006 年 12 月裝設紫外線消毒設施。",
        "lesson": "應按水體及目標污染物選擇處理方式，而非以單一設備包辦所有問題。",
        "sourceTitle": "香港渠務署：小蠔灣污水處理廠",
        "sourceUrl": "https://www.dsd.gov.hk/EN/HTML/20519.html"
      }
    },
    "metrics": {
      "explanation": "每日設計能力描述設備上限條件下的產水能力，不能用來推算實際每天都產生同樣水量。",
      "caseStudy": {
        "title": "將軍澳化淡供水",
        "date": "2023-12-22",
        "description": "將軍澳海水化淡廠第一階段於 2023 年 12 月 22 日開始供應食水，設計能力約每日 135,000 立方米。",
        "lesson": "比較時要說明統計期間、實際產量及設計條件。",
        "sourceTitle": "香港水務署：海水化淡",
        "sourceUrl": "https://www.wsd.gov.hk/en/core-businesses/water-resources/desalination/index.html"
      }
    }
  }
});

window.IndustryPerspectives = Object.assign(window.IndustryPerspectives || {}, {
  "waste": {
    "business": {
      "customers": "居民、工商機構及政府均可能需要收集和處理服務。",
      "revenue": "營運收入可能來自服務合約、處理費或物料銷售；公共服務亦可能由公帑支持。",
      "costs": "收集運輸、人手、設備、能源、污染控制及剩餘物處置均產生成本。"
    },
    "map": [
      {
        "role": "產生者",
        "detail": "居民及企業減少廢物，按規定分類。"
      },
      {
        "role": "收集與運輸",
        "detail": "把不同物料運往分揀或處理設施。"
      },
      {
        "role": "再造及處理",
        "detail": "按物料及合約處理，再生原料需有合適用途。"
      },
      {
        "role": "政府與社區",
        "detail": "規劃、監管及提供社區教育和收集。"
      }
    ],
    "scenario": {
      "prompt": "假設要改善屋苑回收，如何安排資源？",
      "options": [
        {
          "label": "設分類點並加入教育",
          "benefit": "居民較易知道如何分類。",
          "cost": "需要空間、人手及運輸。",
          "uncertainty": "參與率和物料潔淨程度需要試行才能知道。"
        },
        {
          "label": "沿用混合收集",
          "benefit": "短期改動及設置成本較少。",
          "cost": "混雜可能令後續分揀更困難。",
          "uncertainty": "能否取得乾淨物料取決於實際棄置情況。"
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
  "waste": {
    "market": {
      "title": "市場與需求",
      "description": "廢物量、居民生活及企業活動影響服務需求；收集和處置是不同服務。",
      "question": "處理需求減少是否代表回收率必然上升？",
      "sourceIndices": [
        0
      ]
    },
    "competition": {
      "title": "競爭與分工",
      "description": "公共機構、承辦商、回收商和下游買家各自負責不同環節。",
      "question": "政府委託承辦商營運是否等於所有責任已轉交？",
      "sourceIndices": [
        5
      ]
    },
    "technology": {
      "title": "技術與創新",
      "description": "分揀、厭氧消化和熱處理適用於不同廢物，設施各有條件。",
      "question": "為甚麼廚餘需按設施要求分類？",
      "sourceIndices": [
        2
      ]
    },
    "policy": {
      "title": "政策與規管",
      "description": "不同地方可使用生產者責任、回收設施及其他方式管理廢物。",
      "question": "香港玻璃飲料容器制度對哪些供應者有要求？",
      "sourceIndices": [
        3
      ]
    },
    "risk": {
      "title": "風險與週期",
      "description": "廢物處理涉及設施安全、運輸、物料價格及服務中斷風險。",
      "question": "設施暫停後，廢物可怎樣安排？",
      "sourceIndices": [
        4
      ]
    },
    "impact": {
      "title": "社會與環境",
      "description": "減廢和妥善處理可減少部分環境負擔，也需考慮運輸、排放及鄰近社區。",
      "question": "廚餘轉能是否完全沒有環境成本？",
      "sourceIndices": [
        6
      ]
    },
    "metrics": {
      "title": "財務與運作指標",
      "description": "回收率、處理量、成本和收入要按期間及口徑分開比較。",
      "question": "收集量可否直接視為最終再造量或利潤？",
      "sourceIndices": [
        1
      ]
    }
  }
});
window.IndustryAngleDetails = Object.assign(window.IndustryAngleDetails || {}, {
  "waste": {
    "market": {
      "explanation": "需求要區分產生、收集、再造和棄置；不同數字可能因分類方法或人口變化而變動。",
      "caseStudy": {
        "title": "2024 年香港都市固體廢物棄置量",
        "date": "2025-12-22",
        "description": "環保署公布，2024 年都市固體廢物堆填棄置量約每日 10,510 公噸，較 2023 年每日平均減少 3.4%。",
        "lesson": "棄置量下降不等於產生量或最終再造量必然以相同比率變化。",
        "sourceTitle": "環保署：2024 年香港固體廢物統計",
        "sourceUrl": "https://www.info.gov.hk/gia/general/202512/22/P2025122200312.htm"
      }
    },
    "competition": {
      "explanation": "回收服務可能靠合約、物料銷售或公共資金支撐；合約內容和監管角色須分別核對。",
      "caseStudy": {
        "title": "WEEE·PARK 的合約安排",
        "date": "2018-03-19",
        "description": "政府公布，透過公開招標委託 ALBA 設計、建造及營運廢電器電子產品處理及回收設施。",
        "lesson": "比較分工時應看合約範圍，不能假設政府完全不參與。",
        "sourceTitle": "政府：WEEE·PARK 開幕及合約安排",
        "sourceUrl": "https://www.info.gov.hk/gia/general/201803/19/P2018031900355.htm"
      }
    },
    "technology": {
      "explanation": "技術選擇取決於物料成分、污染、輸入量及產品去向；運作亦需要能源和維護。",
      "caseStudy": {
        "title": "O·PARK1 的廚餘處理",
        "date": "2018-07",
        "description": "環保署資料顯示 O·PARK1 於 2018 年 7 月全面投入運作，設計處理能力為每日 200 公噸源頭分類廚餘。",
        "lesson": "設計能力是設施規劃數值，實際處理量需要另行查證。",
        "sourceTitle": "環保署：O·PARK1 有機資源回收中心",
        "sourceUrl": "https://www.epd.gov.hk/epd/english/environmentinhk/waste/manage_facility/opark1.html"
      }
    },
    "policy": {
      "explanation": "政策有適用產品、責任和例外。法例已通過、正式實施與日後修訂也需分開理解。",
      "caseStudy": {
        "title": "香港玻璃飲料容器計劃",
        "date": "2023-05-01",
        "description": "玻璃飲料容器生產者責任計劃自 2023 年 5 月 1 日全面實施；受規管供應者須登記、申報及按規定繳付循環再造徵費。",
        "lesson": "這是香港特定產品的制度，不能推定所有產品或地區有相同要求。",
        "sourceTitle": "政府：玻璃飲料容器生產者責任計劃",
        "sourceUrl": "https://www.info.gov.hk/gia/general/202406/26/P2024062600332.htm"
      }
    },
    "risk": {
      "explanation": "備援設施和應變計劃可以減輕中斷影響，但不能使事故或成本完全消失。",
      "caseStudy": {
        "title": "I·PARK1 火警後的應變",
        "date": "2026-11-18",
        "description": "政府表示，火警後原送往 I·PARK1 的都市固體廢物被轉往新界西堆填區擴展部分，首兩個模組自 2026 年 10 月 30 日逐步恢復試運。",
        "lesson": "應同時考慮備援容量、安全檢查和實際恢復階段。",
        "sourceTitle": "政府：I·PARK1 火警及試運進度",
        "sourceUrl": "https://www.info.gov.hk/gia/general/202611/18/P2026111800248p.htm"
      }
    },
    "impact": {
      "explanation": "評估影響需要看整條路徑，包括收集、能源使用、處理產物及可避免的廢物。",
      "caseStudy": {
        "title": "O·PARK1 廚餘資源化",
        "date": "2024",
        "description": "環保署報告指出，O·PARK1 在 2024 年處理約 59,684 公噸廚餘，產生約 1,260 萬度電及 3,110 公噸堆肥。",
        "lesson": "產出電力和堆肥並不等於整個過程沒有能源消耗或殘餘物。",
        "sourceTitle": "環保署：環境表現報告中有機資源回收設施",
        "sourceUrl": "https://www.epd.gov.hk/epd/misc/epr25/en/pdf2025en.pdf"
      }
    },
    "metrics": {
      "explanation": "處理成本受運輸距離、人手、污染及設備影響；收入亦可能包括合約費用和物料銷售。",
      "caseStudy": {
        "title": "社區回收網絡的收集數據",
        "date": "2024",
        "description": "政府記錄 GREEN@COMMUNITY 在 2024 年收集約 41,800 公噸可回收物，數字不包括廚餘。",
        "lesson": "該數字是網絡收集量，不能直接當作全港總回收量、最終再造量或利潤。",
        "sourceTitle": "政府：社區回收網絡 2024 年統計",
        "sourceUrl": "https://www.info.gov.hk/gia/general/202507/25/P2025072500711p.htm"
      }
    }
  }
});

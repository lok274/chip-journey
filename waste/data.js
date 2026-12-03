window.SECTOR_DATA = {
  "flowMode": "topics",
  "id": "waste",
  "name": "廢物管理與回收",
  "heroLine1": "垃圾丟掉之後",
  "heroLine2": "還有甚麼可能？",
  "heroDescription": "從源頭減廢、分類和收集，到再造、處理及剩餘物處置，理解廢物服務的分工和取捨。",
  "concepts": [
    {
      "name": "源頭減廢",
      "description": "在物品成為廢物之前減少不必要的消耗。",
      "tag": "減少"
    },
    {
      "name": "回收再造",
      "description": "收集及處理合適物料，讓它重新用作原料或產品。",
      "tag": "循環"
    },
    {
      "name": "剩餘處置",
      "description": "按當地要求處理不能避免或合適再造的廢物及殘餘物。",
      "tag": "管理"
    }
  ],
  "flow": [
    "源頭減廢",
    "分類與收集",
    "運輸與分揀",
    "循環再造",
    "有機廢物處理",
    "剩餘廢物處置"
  ],
  "steps": [
    {
      "title": "源頭減廢",
      "subtitle": "先減少產生",
      "summary": "購買前先考慮需要、耐用及可重用，避免產生不必要的廢物。",
      "action": "查看運作",
      "detail": [
        "減少一次性包裝，可能比處理用完的包裝更早介入。",
        "不同地區的設施及規定可能不同，須按實際條件處理。"
      ],
      "industry": "企業可重新設計產品和包裝；市民可按實際需要購買。",
      "quiz": {
        "question": "哪個做法屬於源頭減廢？",
        "options": [
          "把廢物全部運往堆填區",
          "減少不必要的包裝",
          "把未分類垃圾混合"
        ],
        "answer": 1,
        "explanation": "減少包裝是在廢物產生前採取行動。"
      },
      "visual": {
        "kind": "material",
        "before": "源頭減廢",
        "after": "先減少產生",
        "beforeSvg": "<rect x=\"20\" y=\"65\" width=\"160\" height=\"80\" rx=\"14\" fill=\"#7895a4\"/><text x=\"100\" y=\"111\" text-anchor=\"middle\" fill=\"white\" font-size=\"14\">開始前</text><path d=\"M190 105h35m-10-10 10 10-10 10\" stroke=\"#7895a4\" stroke-width=\"4\" fill=\"none\"/><rect x=\"235\" y=\"65\" width=\"145\" height=\"80\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"307\" y=\"111\" text-anchor=\"middle\" fill=\"#315e75\" font-size=\"13\">源頭減廢</text>",
        "afterSvg": "<rect x=\"20\" y=\"65\" width=\"160\" height=\"80\" rx=\"14\" fill=\"#238a70\"/><text x=\"100\" y=\"111\" text-anchor=\"middle\" fill=\"white\" font-size=\"14\">處理後</text><path d=\"M190 105h35m-10-10 10 10-10 10\" stroke=\"#238a70\" stroke-width=\"4\" fill=\"none\"/><rect x=\"235\" y=\"65\" width=\"145\" height=\"80\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"307\" y=\"111\" text-anchor=\"middle\" fill=\"#315e75\" font-size=\"13\">先減少產生</text>"
      }
    },
    {
      "title": "分類與收集",
      "subtitle": "保持乾淨",
      "summary": "按當地收集要求分類，將合適物料送到指定收集點。",
      "action": "查看運作",
      "detail": [
        "沾污和混雜可能增加分類難度；可接受物品要看收集點規則。",
        "不同地區的設施及規定可能不同，須按實際條件處理。"
      ],
      "industry": "物業管理、社區站和收集商協助安排收集路線。",
      "quiz": {
        "question": "為何回收前需要分類及保持乾淨？",
        "options": [
          "所有物料都可一起加工",
          "可以減少混雜，符合收集要求",
          "只為了改變物料顏色"
        ],
        "answer": 1,
        "explanation": "分類及減少污染有助後續處理，但各收集點要求不同。"
      },
      "visual": {
        "kind": "material",
        "before": "分類與收集",
        "after": "保持乾淨",
        "beforeSvg": "<rect x=\"20\" y=\"65\" width=\"160\" height=\"80\" rx=\"14\" fill=\"#7895a4\"/><text x=\"100\" y=\"111\" text-anchor=\"middle\" fill=\"white\" font-size=\"14\">開始前</text><path d=\"M190 105h35m-10-10 10 10-10 10\" stroke=\"#7895a4\" stroke-width=\"4\" fill=\"none\"/><rect x=\"235\" y=\"65\" width=\"145\" height=\"80\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"307\" y=\"111\" text-anchor=\"middle\" fill=\"#315e75\" font-size=\"13\">分類與收集</text>",
        "afterSvg": "<rect x=\"20\" y=\"65\" width=\"160\" height=\"80\" rx=\"14\" fill=\"#238a70\"/><text x=\"100\" y=\"111\" text-anchor=\"middle\" fill=\"white\" font-size=\"14\">處理後</text><path d=\"M190 105h35m-10-10 10 10-10 10\" stroke=\"#238a70\" stroke-width=\"4\" fill=\"none\"/><rect x=\"235\" y=\"65\" width=\"145\" height=\"80\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"307\" y=\"111\" text-anchor=\"middle\" fill=\"#315e75\" font-size=\"13\">保持乾淨</text>"
      }
    },
    {
      "title": "運輸與分揀",
      "subtitle": "連接收集和處理",
      "summary": "收集後需要運輸、稱重及按物料性質進一步分揀。",
      "action": "查看運作",
      "detail": [
        "收集量不等於最終成功再造成產品的數量，處理過程可能有殘餘物。",
        "不同地區的設施及規定可能不同，須按實際條件處理。"
      ],
      "industry": "車隊及分揀設施須管理運輸成本、工人安全及污染。",
      "quiz": {
        "question": "收集量和最終再造量有甚麼不同？",
        "options": [
          "收集量可能包含不能再造的雜物",
          "兩者必然相同",
          "收集量就是產品銷售額"
        ],
        "answer": 0,
        "explanation": "被收集的物料仍須分揀及處理，可能有損耗或殘餘。"
      },
      "visual": {
        "kind": "material",
        "before": "運輸與分揀",
        "after": "連接收集和處理",
        "beforeSvg": "<rect x=\"20\" y=\"65\" width=\"160\" height=\"80\" rx=\"14\" fill=\"#7895a4\"/><text x=\"100\" y=\"111\" text-anchor=\"middle\" fill=\"white\" font-size=\"14\">開始前</text><path d=\"M190 105h35m-10-10 10 10-10 10\" stroke=\"#7895a4\" stroke-width=\"4\" fill=\"none\"/><rect x=\"235\" y=\"65\" width=\"145\" height=\"80\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"307\" y=\"111\" text-anchor=\"middle\" fill=\"#315e75\" font-size=\"13\">運輸與分揀</text>",
        "afterSvg": "<rect x=\"20\" y=\"65\" width=\"160\" height=\"80\" rx=\"14\" fill=\"#238a70\"/><text x=\"100\" y=\"111\" text-anchor=\"middle\" fill=\"white\" font-size=\"14\">處理後</text><path d=\"M190 105h35m-10-10 10 10-10 10\" stroke=\"#238a70\" stroke-width=\"4\" fill=\"none\"/><rect x=\"235\" y=\"65\" width=\"145\" height=\"80\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"307\" y=\"111\" text-anchor=\"middle\" fill=\"#315e75\" font-size=\"13\">連接收集和處理</text>"
      }
    },
    {
      "title": "循環再造",
      "subtitle": "物料重新利用",
      "summary": "紙、金屬或塑膠可按材料和污染程度，送往適合的再造流程。",
      "action": "查看運作",
      "detail": [
        "並非所有看似相同的產品都能在同一設施處理，亦需要下游買家。",
        "不同地區的設施及規定可能不同，須按實際條件處理。"
      ],
      "industry": "再造商需要合適的設備、穩定原料和產品需求。",
      "quiz": {
        "question": "甚麼因素影響物料能否再造？",
        "options": [
          "物料種類、潔淨程度和處理設施",
          "只有包裝顏色",
          "只要放入回收箱便必定成功"
        ],
        "answer": 0,
        "explanation": "材料、污染、設備及下游需求都會影響實際回收。"
      },
      "visual": {
        "kind": "material",
        "before": "循環再造",
        "after": "物料重新利用",
        "beforeSvg": "<rect x=\"20\" y=\"65\" width=\"160\" height=\"80\" rx=\"14\" fill=\"#7895a4\"/><text x=\"100\" y=\"111\" text-anchor=\"middle\" fill=\"white\" font-size=\"14\">開始前</text><path d=\"M190 105h35m-10-10 10 10-10 10\" stroke=\"#7895a4\" stroke-width=\"4\" fill=\"none\"/><rect x=\"235\" y=\"65\" width=\"145\" height=\"80\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"307\" y=\"111\" text-anchor=\"middle\" fill=\"#315e75\" font-size=\"13\">循環再造</text>",
        "afterSvg": "<rect x=\"20\" y=\"65\" width=\"160\" height=\"80\" rx=\"14\" fill=\"#238a70\"/><text x=\"100\" y=\"111\" text-anchor=\"middle\" fill=\"white\" font-size=\"14\">處理後</text><path d=\"M190 105h35m-10-10 10 10-10 10\" stroke=\"#238a70\" stroke-width=\"4\" fill=\"none\"/><rect x=\"235\" y=\"65\" width=\"145\" height=\"80\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"307\" y=\"111\" text-anchor=\"middle\" fill=\"#315e75\" font-size=\"13\">物料重新利用</text>"
      }
    },
    {
      "title": "有機廢物處理",
      "subtitle": "處理廚餘",
      "summary": "分類後的合適廚餘可在設施中分解，產生沼氣及其他產物。",
      "action": "查看運作",
      "detail": [
        "厭氧消化是微生物在缺氧條件下分解有機物的過程；設備仍有殘餘物需處理。",
        "不同地區的設施及規定可能不同，須按實際條件處理。"
      ],
      "industry": "廚餘收集商及處理設施須配合來源分類和運輸。",
      "quiz": {
        "question": "厭氧消化的基本條件是甚麼？",
        "options": [
          "完全不涉及微生物",
          "在缺氧環境分解有機物",
          "直接把所有材料變成電"
        ],
        "answer": 1,
        "explanation": "厭氧消化使用微生物分解合適的有機物，並非任何垃圾都能直接變電。"
      },
      "visual": {
        "kind": "material",
        "before": "有機廢物處理",
        "after": "處理廚餘",
        "beforeSvg": "<rect x=\"20\" y=\"65\" width=\"160\" height=\"80\" rx=\"14\" fill=\"#7895a4\"/><text x=\"100\" y=\"111\" text-anchor=\"middle\" fill=\"white\" font-size=\"14\">開始前</text><path d=\"M190 105h35m-10-10 10 10-10 10\" stroke=\"#7895a4\" stroke-width=\"4\" fill=\"none\"/><rect x=\"235\" y=\"65\" width=\"145\" height=\"80\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"307\" y=\"111\" text-anchor=\"middle\" fill=\"#315e75\" font-size=\"13\">有機廢物處理</text>",
        "afterSvg": "<rect x=\"20\" y=\"65\" width=\"160\" height=\"80\" rx=\"14\" fill=\"#238a70\"/><text x=\"100\" y=\"111\" text-anchor=\"middle\" fill=\"white\" font-size=\"14\">處理後</text><path d=\"M190 105h35m-10-10 10 10-10 10\" stroke=\"#238a70\" stroke-width=\"4\" fill=\"none\"/><rect x=\"235\" y=\"65\" width=\"145\" height=\"80\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"307\" y=\"111\" text-anchor=\"middle\" fill=\"#315e75\" font-size=\"13\">處理廚餘</text>"
      }
    },
    {
      "title": "剩餘廢物處置",
      "subtitle": "管理未回收部分",
      "summary": "不能避免或合適回收的廢物，須按當地制度送往處理及處置設施。",
      "action": "查看運作",
      "detail": [
        "焚化可減少體積並回收部分能源，但仍需控制排放並處理殘餘物。",
        "不同地區的設施及規定可能不同，須按實際條件處理。"
      ],
      "industry": "政府、承辦商和監測人員須管理設施、排放與應變。",
      "quiz": {
        "question": "轉廢為能設施是否消除所有剩餘物？",
        "options": [
          "不會，仍須管理排放和殘餘物",
          "會，沒有任何後續處理",
          "只要發電就不需要監測"
        ],
        "answer": 0,
        "explanation": "熱處理會產生排放及殘餘物，需要按規定控制和處理。"
      },
      "visual": {
        "kind": "material",
        "before": "剩餘廢物處置",
        "after": "管理未回收部分",
        "beforeSvg": "<rect x=\"20\" y=\"65\" width=\"160\" height=\"80\" rx=\"14\" fill=\"#7895a4\"/><text x=\"100\" y=\"111\" text-anchor=\"middle\" fill=\"white\" font-size=\"14\">開始前</text><path d=\"M190 105h35m-10-10 10 10-10 10\" stroke=\"#7895a4\" stroke-width=\"4\" fill=\"none\"/><rect x=\"235\" y=\"65\" width=\"145\" height=\"80\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"307\" y=\"111\" text-anchor=\"middle\" fill=\"#315e75\" font-size=\"13\">剩餘廢物處置</text>",
        "afterSvg": "<rect x=\"20\" y=\"65\" width=\"160\" height=\"80\" rx=\"14\" fill=\"#238a70\"/><text x=\"100\" y=\"111\" text-anchor=\"middle\" fill=\"white\" font-size=\"14\">處理後</text><path d=\"M190 105h35m-10-10 10 10-10 10\" stroke=\"#238a70\" stroke-width=\"4\" fill=\"none\"/><rect x=\"235\" y=\"65\" width=\"145\" height=\"80\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"307\" y=\"111\" text-anchor=\"middle\" fill=\"#315e75\" font-size=\"13\">管理未回收部分</text>"
      }
    }
  ],
  "industries": [
    {
      "title": "源頭減廢",
      "description": "企業可重新設計產品和包裝；市民可按實際需要購買。",
      "careers": [
        {
          "name": "包裝設計師",
          "categories": [
            "研發設計"
          ]
        }
      ],
      "steps": [
        0
      ]
    },
    {
      "title": "分類與收集",
      "description": "物業管理、社區站和收集商協助安排收集路線。",
      "careers": [
        {
          "name": "收集及分揀人員",
          "categories": [
            "工程製造"
          ]
        }
      ],
      "steps": [
        1
      ]
    },
    {
      "title": "運輸與分揀",
      "description": "車隊及分揀設施須管理運輸成本、工人安全及污染。",
      "careers": [
        {
          "name": "物流數據分析師",
          "categories": [
            "軟件與數據"
          ]
        }
      ],
      "steps": [
        2
      ]
    },
    {
      "title": "循環再造",
      "description": "再造商需要合適的設備、穩定原料和產品需求。",
      "careers": [
        {
          "name": "再造工程師",
          "categories": [
            "研發設計"
          ]
        }
      ],
      "steps": [
        3
      ]
    },
    {
      "title": "有機廢物處理",
      "description": "廚餘收集商及處理設施須配合來源分類和運輸。",
      "careers": [
        {
          "name": "設施營運技術員",
          "categories": [
            "工程製造"
          ]
        }
      ],
      "steps": [
        4
      ]
    },
    {
      "title": "剩餘廢物處置",
      "description": "政府、承辦商和監測人員須管理設施、排放與應變。",
      "careers": [
        {
          "name": "環境監測分析師",
          "categories": [
            "軟件與數據"
          ]
        }
      ],
      "steps": [
        5
      ]
    }
  ],
  "glossary": [
    {
      "term": "源頭減廢",
      "definition": "在物品成為廢物前減少不必要消耗。"
    },
    {
      "term": "分類",
      "definition": "按材料、污染程度及當地規則分開收集。"
    },
    {
      "term": "厭氧消化",
      "definition": "微生物在缺氧條件下分解合適有機物的過程。"
    },
    {
      "term": "轉廢為能",
      "definition": "透過處理廢物回收部分可用能源，仍須處理排放和殘餘。"
    },
    {
      "term": "生產者責任",
      "definition": "以特定制度要求產品供應者承擔部分產品使用後的管理責任。"
    }
  ],
  "finalQuiz": [
    {
      "question": "哪個做法屬於源頭減廢？",
      "options": [
        "把廢物全部運往堆填區",
        "減少不必要的包裝",
        "把未分類垃圾混合"
      ],
      "answer": 1,
      "explanation": "減少包裝是在廢物產生前採取行動。"
    },
    {
      "question": "為何回收前需要分類及保持乾淨？",
      "options": [
        "所有物料都可一起加工",
        "可以減少混雜，符合收集要求",
        "只為了改變物料顏色"
      ],
      "answer": 1,
      "explanation": "分類及減少污染有助後續處理，但各收集點要求不同。"
    },
    {
      "question": "收集量和最終再造量有甚麼不同？",
      "options": [
        "收集量可能包含不能再造的雜物",
        "兩者必然相同",
        "收集量就是產品銷售額"
      ],
      "answer": 0,
      "explanation": "被收集的物料仍須分揀及處理，可能有損耗或殘餘。"
    },
    {
      "question": "甚麼因素影響物料能否再造？",
      "options": [
        "物料種類、潔淨程度和處理設施",
        "只有包裝顏色",
        "只要放入回收箱便必定成功"
      ],
      "answer": 0,
      "explanation": "材料、污染、設備及下游需求都會影響實際回收。"
    },
    {
      "question": "厭氧消化的基本條件是甚麼？",
      "options": [
        "完全不涉及微生物",
        "在缺氧環境分解有機物",
        "直接把所有材料變成電"
      ],
      "answer": 1,
      "explanation": "厭氧消化使用微生物分解合適的有機物，並非任何垃圾都能直接變電。"
    },
    {
      "question": "轉廢為能設施是否消除所有剩餘物？",
      "options": [
        "不會，仍須管理排放和殘餘物",
        "會，沒有任何後續處理",
        "只要發電就不需要監測"
      ],
      "answer": 0,
      "explanation": "熱處理會產生排放及殘餘物，需要按規定控制和處理。"
    }
  ],
  "sources": [
    {
      "title": "環保署：2024 年香港固體廢物統計",
      "url": "https://www.info.gov.hk/gia/general/202512/22/P2025122200312.htm"
    },
    {
      "title": "政府：社區回收網絡 2024 年統計",
      "url": "https://www.info.gov.hk/gia/general/202507/25/P2025072500711p.htm"
    },
    {
      "title": "環保署：O·PARK1 有機資源回收中心",
      "url": "https://www.epd.gov.hk/epd/english/environmentinhk/waste/manage_facility/opark1.html"
    },
    {
      "title": "政府：玻璃飲料容器生產者責任計劃",
      "url": "https://www.info.gov.hk/gia/general/202406/26/P2024062600332.htm"
    },
    {
      "title": "政府：I·PARK1 火警及試運進度",
      "url": "https://www.info.gov.hk/gia/general/202611/18/P2026111800248p.htm"
    },
    {
      "title": "政府：WEEE·PARK 開幕及合約安排",
      "url": "https://www.info.gov.hk/gia/general/201803/19/P2018031900355.htm"
    },
    {
      "title": "環保署：環境表現報告中有機資源回收設施",
      "url": "https://www.epd.gov.hk/epd/misc/epr25/en/pdf2025en.pdf"
    },
    {
      "title": "政府：2026 年都市固體廢物回收答覆",
      "url": "https://www.info.gov.hk/gia/general/202612/02/P2026120200414.htm"
    },
    {
      "title": "政府：暫緩都市固體廢物收費",
      "url": "https://www.info.gov.hk/gia/general/202406/05/P2024060500236.htm"
    }
  ],
  "next": {
    "name": "環境科技",
    "href": "../environment/",
    "description": "了解污染控制及資源循環的其他技術。"
  }
};

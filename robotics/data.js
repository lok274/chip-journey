window.SECTOR_DATA = {
  "id": "robotics",
  "name": "機械人與自動化",
  "heroLine1": "機械人，",
  "heroLine2": "怎樣感知並完成工作？",
  "heroDescription": "以工廠搬運為例，探索感測、控制、動作及安全。",
  "concepts": [
    {
      "name": "感測器",
      "description": "量度或偵測環境變化的元件。",
      "tag": "感知"
    },
    {
      "name": "控制器",
      "description": "按程式及輸入決定輸出的系統。",
      "tag": "決策"
    },
    {
      "name": "執行器",
      "description": "將控制信號轉化為動作的部件，例如電機。",
      "tag": "動作"
    }
  ],
  "flowMode": "topics",
  "flow": [
    "規劃任務",
    "感測環境",
    "控制與判斷",
    "執行動作",
    "檢查與調整",
    "安全與維護"
  ],
  "steps": [
    {
      "title": "規劃任務",
      "subtitle": "定義要完成的工作",
      "summary": "先確定要搬運甚麼、路線、速度以及人員可能接觸的區域。",
      "action": "觀察規劃任務",
      "detail": [
        "不同任務對精度、工作空間及安全措施的要求不同。",
        "先確定要搬運甚麼、路線、速度以及人員可能接觸的區域。"
      ],
      "industry": "自動化工程師與現場人員一起評估任務。",
      "quiz": {
        "question": "規劃機械人工作時應考慮甚麼？",
        "options": [
          "任務和人員安全",
          "只考慮外觀",
          "忽略工作環境"
        ],
        "answer": 0,
        "explanation": "不同任務對精度、工作空間及安全措施的要求不同。"
      },
      "visual": {
        "kind": "material",
        "before": "搬運需要",
        "after": "任務規劃",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">搬運需要</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">任務規劃</text><path d=\"M170 194h60M185 192v-16l15-12 13 9 9-6\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"5\"/><circle cx=\"200\" cy=\"164\" r=\"5\" fill=\"#4ba78e\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">搬運需要</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">任務規劃</text><path d=\"M170 194h60M185 192v-16l15-12 13 9 9-6\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"5\"/><circle cx=\"200\" cy=\"164\" r=\"5\" fill=\"#4ba78e\"/>"
      }
    },
    {
      "title": "感測環境",
      "subtitle": "取得環境資訊",
      "summary": "感測器可以量度距離或偵測物件位置；選擇需配合環境及用途。",
      "action": "觀察感測環境",
      "detail": [
        "感測器可能受遮擋或其他條件影響；不應假設測量總是準確。",
        "感測器可以量度距離或偵測物件位置；選擇需配合環境及用途。"
      ],
      "industry": "感測工程師及視覺系統工程師選擇感測方案。",
      "quiz": {
        "question": "感測器的作用是甚麼？",
        "options": [
          "偵測或量度環境",
          "必然代替所有安全措施",
          "只用來裝飾"
        ],
        "answer": 0,
        "explanation": "感測器可能受遮擋或其他條件影響；不應假設測量總是準確。"
      },
      "visual": {
        "kind": "material",
        "before": "物件位置",
        "after": "感測訊號",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">物件位置</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">感測訊號</text><path d=\"M170 194h60M185 192v-16l15-12 13 9 9-6\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"5\"/><circle cx=\"200\" cy=\"164\" r=\"5\" fill=\"#4ba78e\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">物件位置</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">感測訊號</text><path d=\"M170 194h60M185 192v-16l15-12 13 9 9-6\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"5\"/><circle cx=\"200\" cy=\"164\" r=\"5\" fill=\"#4ba78e\"/>"
      }
    },
    {
      "title": "控制與判斷",
      "subtitle": "按程序處理輸入",
      "summary": "控制器根據程式、輸入及限制，決定下一個動作。",
      "action": "觀察控制與判斷",
      "detail": [
        "控制可使用固定規則或其他方法；機械人並不一定使用 AI。",
        "控制器根據程式、輸入及限制，決定下一個動作。"
      ],
      "industry": "控制工程師和軟件工程師設計控制邏輯。",
      "quiz": {
        "question": "機械人是否一定使用人工智能？",
        "options": [
          "不一定，也可使用固定控制規則",
          "一定，沒有例外",
          "只靠外殼決定動作"
        ],
        "answer": 0,
        "explanation": "控制可使用固定規則或其他方法；機械人並不一定使用 AI。"
      },
      "visual": {
        "kind": "material",
        "before": "感測訊號",
        "after": "控制指令",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">感測訊號</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">控制指令</text><path d=\"M170 194h60M185 192v-16l15-12 13 9 9-6\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"5\"/><circle cx=\"200\" cy=\"164\" r=\"5\" fill=\"#4ba78e\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">感測訊號</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">控制指令</text><path d=\"M170 194h60M185 192v-16l15-12 13 9 9-6\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"5\"/><circle cx=\"200\" cy=\"164\" r=\"5\" fill=\"#4ba78e\"/>"
      }
    },
    {
      "title": "執行動作",
      "subtitle": "讓夾具移動物件",
      "summary": "電機等執行器將控制信號轉成動作；末端夾具按物件特性選擇。",
      "action": "觀察執行動作",
      "detail": [
        "速度、負載和夾取方式都影響動作；夾具種類視用途而定。",
        "電機等執行器將控制信號轉成動作；末端夾具按物件特性選擇。"
      ],
      "industry": "機械設計和設備工程師設計與調校動作。",
      "quiz": {
        "question": "執行器一般做甚麼？",
        "options": [
          "把控制信號轉成動作",
          "只儲存學習資料",
          "代替所有感測器"
        ],
        "answer": 0,
        "explanation": "速度、負載和夾取方式都影響動作；夾具種類視用途而定。"
      },
      "visual": {
        "kind": "material",
        "before": "控制指令",
        "after": "夾具動作",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">控制指令</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">夾具動作</text><path d=\"M170 194h60M185 192v-16l15-12 13 9 9-6\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"5\"/><circle cx=\"200\" cy=\"164\" r=\"5\" fill=\"#4ba78e\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">控制指令</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">夾具動作</text><path d=\"M170 194h60M185 192v-16l15-12 13 9 9-6\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"5\"/><circle cx=\"200\" cy=\"164\" r=\"5\" fill=\"#4ba78e\"/>"
      }
    },
    {
      "title": "檢查與調整",
      "subtitle": "比較結果與目標",
      "summary": "系統可用感測結果檢查物件是否到位，按設計修正或通知人員。",
      "action": "觀察檢查與調整",
      "detail": [
        "反饋可幫助調整，但不能消除所有誤差，仍須檢查失效情況。",
        "系統可用感測結果檢查物件是否到位，按設計修正或通知人員。"
      ],
      "industry": "自動化及品質工程師測試設備的表現。",
      "quiz": {
        "question": "反饋在控制中可以做甚麼？",
        "options": [
          "用結果協助調整",
          "令所有故障不可能發生",
          "令機械人不需要電力"
        ],
        "answer": 0,
        "explanation": "反饋可幫助調整，但不能消除所有誤差，仍須檢查失效情況。"
      },
      "visual": {
        "kind": "material",
        "before": "目標位置",
        "after": "位置反饋",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">目標位置</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">位置反饋</text><path d=\"M170 194h60M185 192v-16l15-12 13 9 9-6\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"5\"/><circle cx=\"200\" cy=\"164\" r=\"5\" fill=\"#4ba78e\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">目標位置</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">位置反饋</text><path d=\"M170 194h60M185 192v-16l15-12 13 9 9-6\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"5\"/><circle cx=\"200\" cy=\"164\" r=\"5\" fill=\"#4ba78e\"/>"
      }
    },
    {
      "title": "安全與維護",
      "subtitle": "讓設備持續可靠運作",
      "summary": "應按實際風險評估使用防護、停機措施和維護，並培訓操作人員。",
      "action": "觀察安全與維護",
      "detail": [
        "是否需要安全圍欄或其他措施取決於系統風險；協作機械人也需要風險評估。",
        "應按實際風險評估使用防護、停機措施和維護，並培訓操作人員。"
      ],
      "industry": "安全、維修和操作人員持續檢查系統。",
      "quiz": {
        "question": "協作機械人是否仍需要風險評估？",
        "options": [
          "需要，視工作場景評估",
          "不需要任何安全措施",
          "只需要看外殼顏色"
        ],
        "answer": 0,
        "explanation": "是否需要安全圍欄或其他措施取決於系統風險；協作機械人也需要風險評估。"
      },
      "visual": {
        "kind": "material",
        "before": "工作風險",
        "after": "安全措施",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">工作風險</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">安全措施</text><path d=\"M170 194h60M185 192v-16l15-12 13 9 9-6\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"5\"/><circle cx=\"200\" cy=\"164\" r=\"5\" fill=\"#4ba78e\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">工作風險</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">安全措施</text><path d=\"M170 194h60M185 192v-16l15-12 13 9 9-6\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"5\"/><circle cx=\"200\" cy=\"164\" r=\"5\" fill=\"#4ba78e\"/>"
      }
    }
  ],
  "industries": [
    {
      "title": "規劃任務",
      "description": "自動化工程師與現場人員一起評估任務。",
      "careers": [
        {
          "name": "自動化工程師",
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
      "title": "感測環境",
      "description": "感測工程師及視覺系統工程師選擇感測方案。",
      "careers": [
        {
          "name": "感測工程師",
          "categories": [
            "研發設計"
          ]
        }
      ],
      "steps": [
        1
      ]
    },
    {
      "title": "控制與判斷",
      "description": "控制工程師和軟件工程師設計控制邏輯。",
      "careers": [
        {
          "name": "控制工程師",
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
      "title": "執行動作",
      "description": "機械設計和設備工程師設計與調校動作。",
      "careers": [
        {
          "name": "機械工程師",
          "categories": [
            "工程製造"
          ]
        }
      ],
      "steps": [
        3
      ]
    },
    {
      "title": "檢查與調整",
      "description": "自動化及品質工程師測試設備的表現。",
      "careers": [
        {
          "name": "品質工程師",
          "categories": [
            "軟件與數據"
          ]
        }
      ],
      "steps": [
        4
      ]
    },
    {
      "title": "安全與維護",
      "description": "安全、維修和操作人員持續檢查系統。",
      "careers": [
        {
          "name": "設備安全專員",
          "categories": [
            "工程製造"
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
      "term": "感測器",
      "definition": "量度或偵測環境變化的元件。"
    },
    {
      "term": "控制器",
      "definition": "按程式及輸入決定輸出的系統。"
    },
    {
      "term": "執行器",
      "definition": "將控制信號轉化為動作的部件，例如電機。"
    },
    {
      "term": "規劃任務",
      "definition": "先確定要搬運甚麼、路線、速度以及人員可能接觸的區域。"
    },
    {
      "term": "感測環境",
      "definition": "感測器可以量度距離或偵測物件位置；選擇需配合環境及用途。"
    },
    {
      "term": "控制與判斷",
      "definition": "控制器根據程式、輸入及限制，決定下一個動作。"
    },
    {
      "term": "執行動作",
      "definition": "電機等執行器將控制信號轉成動作；末端夾具按物件特性選擇。"
    },
    {
      "term": "檢查與調整",
      "definition": "系統可用感測結果檢查物件是否到位，按設計修正或通知人員。"
    },
    {
      "term": "安全與維護",
      "definition": "應按實際風險評估使用防護、停機措施和維護，並培訓操作人員。"
    }
  ],
  "finalQuiz": [
    {
      "question": "機械人搬運紙箱時，為何要先考慮工作區內的人？",
      "options": [
        "讓機械人必須使用 AI",
        "減少人員與設備互動的風險",
        "令紙箱重量固定"
      ],
      "answer": 1,
      "explanation": "任務規劃要考慮人員位置、工作環境和可能的危險。"
    },
    {
      "question": "距離感測器被遮擋時，系統應如何看待讀數？",
      "options": [
        "可能受影響，需要考慮偵測或處理失效",
        "必定仍然準確",
        "自動變成另一種感測器"
      ],
      "answer": 0,
      "explanation": "遮擋等條件可能影響量度，系統需要按風險處理不可靠訊號。"
    },
    {
      "question": "工廠用固定程式控制重複動作，這個系統是否一定使用 AI？",
      "options": [
        "一定，所有自動設備都是 AI",
        "只有接上網絡才算 AI",
        "不一定，固定控制規則也可完成任務"
      ],
      "answer": 2,
      "explanation": "自動控制可以使用固定規則，並不必然採用人工智能。"
    },
    {
      "question": "控制器發出指令後，哪個部件可把它轉成夾具動作？",
      "options": [
        "標籤紙",
        "執行器，例如電機",
        "紀錄產品名稱的文件"
      ],
      "answer": 1,
      "explanation": "電機等執行器將控制信號轉成物理動作，實際機構因用途而異。"
    },
    {
      "question": "感測器發現箱子偏離目標，反饋控制可以做甚麼？",
      "options": [
        "保證永不再出現誤差",
        "令系統不需要維護",
        "按設計調整動作或通知人員"
      ],
      "answer": 2,
      "explanation": "反饋可協助修正，但仍需考慮測量誤差和失效。"
    },
    {
      "question": "協作機械人要與人員在同一空間工作，是否可以跳過風險評估？",
      "options": [
        "不可以，仍需按任務和環境評估",
        "可以，只要速度慢",
        "可以，協作機械人沒有任何風險"
      ],
      "answer": 0,
      "explanation": "即使是協作機械人，夾具、負載和工作環境也可能造成風險。"
    }
  ],
  "sources": [
    {
      "title": "美國標準與技術研究院：機械人及製造自動化",
      "url": "https://www.nist.gov/mep/robotics-and-manufacturing-automation"
    },
    {
      "title": "美國標準與技術研究院：先進製造",
      "url": "https://www.nist.gov/mep/advanced-manufacturing-technology-and-industry-40-services"
    }
  ],
  "next": {
    "name": "感測與儀器",
    "href": "../sensors/",
    "description": "繼續探索另一個行業的原理與職業。"
  }
};

window.SECTOR_DATA = {
  "id": "sensors",
  "name": "感測與儀器",
  "heroLine1": "看不見的變化，",
  "heroLine2": "如何變成可讀的數據？",
  "heroDescription": "從感測器、訊號到校準和判讀，探索量度與精密儀器。",
  "concepts": [
    {
      "name": "感測器",
      "description": "將某種變化轉換成可用訊號的元件。",
      "tag": "偵測"
    },
    {
      "name": "校準",
      "description": "把儀器的量度結果與參考標準比較，以了解其表現。",
      "tag": "比較"
    },
    {
      "name": "量度不確定度",
      "description": "描述量度結果仍存在多少不確定性的資訊。",
      "tag": "結果範圍"
    }
  ],
  "flowMode": "topics",
  "flow": [
    "定義量度對象",
    "感測變化",
    "處理訊號",
    "校準儀器",
    "理解不確定度",
    "應用及維護"
  ],
  "steps": [
    {
      "title": "定義量度對象",
      "subtitle": "決定要觀察甚麼",
      "summary": "先確定要量度的量，例如溫度、壓力或光，以及量度範圍與用途。",
      "action": "觀察定義量度對象",
      "detail": [
        "同一儀器未必適合所有範圍和環境；單位也需明確。",
        "先確定要量度的量，例如溫度、壓力或光，以及量度範圍與用途。"
      ],
      "industry": "儀器工程師與使用者確定需求。",
      "quiz": {
        "question": "選擇量度方法前應先確定甚麼？",
        "options": [
          "量度對象及需要的範圍",
          "只看儀器顏色",
          "假設所有量度單位相同"
        ],
        "answer": 0,
        "explanation": "同一儀器未必適合所有範圍和環境；單位也需明確。"
      },
      "visual": {
        "kind": "material",
        "before": "觀察需要",
        "after": "量度目標",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">觀察需要</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">量度目標</text><circle cx=\"178\" cy=\"184\" r=\"8\" fill=\"#77baa9\"/><path d=\"M191 174q14 10 0 20m11-25q20 15 0 30\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"3\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">觀察需要</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">量度目標</text><circle cx=\"178\" cy=\"184\" r=\"8\" fill=\"#77baa9\"/><path d=\"M191 174q14 10 0 20m11-25q20 15 0 30\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"3\"/>"
      }
    },
    {
      "title": "感測變化",
      "subtitle": "將變化轉換成訊號",
      "summary": "感測器對某些物理或化學變化作出反應，輸出可供系統處理的訊號。",
      "action": "觀察感測變化",
      "detail": [
        "不同感測器適用於不同量度；感測器不一定直接顯示最終數值。",
        "感測器對某些物理或化學變化作出反應，輸出可供系統處理的訊號。"
      ],
      "industry": "感測工程師設計和選擇感測元件。",
      "quiz": {
        "question": "感測器的功能是甚麼？",
        "options": [
          "把特定變化轉成可用訊號",
          "令所有變化停止",
          "代替所有分析工作"
        ],
        "answer": 0,
        "explanation": "不同感測器適用於不同量度；感測器不一定直接顯示最終數值。"
      },
      "visual": {
        "kind": "material",
        "before": "環境變化",
        "after": "感測訊號",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">環境變化</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">感測訊號</text><circle cx=\"178\" cy=\"184\" r=\"8\" fill=\"#77baa9\"/><path d=\"M191 174q14 10 0 20m11-25q20 15 0 30\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"3\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">環境變化</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">感測訊號</text><circle cx=\"178\" cy=\"184\" r=\"8\" fill=\"#77baa9\"/><path d=\"M191 174q14 10 0 20m11-25q20 15 0 30\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"3\"/>"
      }
    },
    {
      "title": "處理訊號",
      "subtitle": "把訊號變成可讀數據",
      "summary": "電路和軟件可處理訊號，並按設計顯示或記錄量度結果。",
      "action": "觀察處理訊號",
      "detail": [
        "訊號處理可能包括轉換或過濾；處理方式會影響結果。",
        "電路和軟件可處理訊號，並按設計顯示或記錄量度結果。"
      ],
      "industry": "電子和軟件工程師開發量度系統。",
      "quiz": {
        "question": "訊號處理可能有甚麼作用？",
        "options": [
          "協助轉換及顯示量度資訊",
          "保證儀器永遠準確",
          "刪除所有感測器"
        ],
        "answer": 0,
        "explanation": "訊號處理可能包括轉換或過濾；處理方式會影響結果。"
      },
      "visual": {
        "kind": "material",
        "before": "感測訊號",
        "after": "顯示數據",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">感測訊號</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">顯示數據</text><circle cx=\"178\" cy=\"184\" r=\"8\" fill=\"#77baa9\"/><path d=\"M191 174q14 10 0 20m11-25q20 15 0 30\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"3\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">感測訊號</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">顯示數據</text><circle cx=\"178\" cy=\"184\" r=\"8\" fill=\"#77baa9\"/><path d=\"M191 174q14 10 0 20m11-25q20 15 0 30\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"3\"/>"
      }
    },
    {
      "title": "校準儀器",
      "subtitle": "與參考標準比較",
      "summary": "校準把儀器量度結果與適當參考比較，幫助了解讀數及其不確定度。",
      "action": "觀察校準儀器",
      "detail": [
        "校準不一定代表調整儀器，也不能保證在所有條件下完全沒有誤差。",
        "校準把儀器量度結果與適當參考比較，幫助了解讀數及其不確定度。"
      ],
      "industry": "校準技術員及量度專家按程序檢查。",
      "quiz": {
        "question": "校準是否一定代表調整儀器？",
        "options": [
          "不一定，校準首先涉及與參考比較",
          "一定會自動修好所有故障",
          "只需更改儀器名稱"
        ],
        "answer": 0,
        "explanation": "校準不一定代表調整儀器，也不能保證在所有條件下完全沒有誤差。"
      },
      "visual": {
        "kind": "material",
        "before": "儀器讀數",
        "after": "參考比較",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">儀器讀數</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">參考比較</text><circle cx=\"178\" cy=\"184\" r=\"8\" fill=\"#77baa9\"/><path d=\"M191 174q14 10 0 20m11-25q20 15 0 30\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"3\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">儀器讀數</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">參考比較</text><circle cx=\"178\" cy=\"184\" r=\"8\" fill=\"#77baa9\"/><path d=\"M191 174q14 10 0 20m11-25q20 15 0 30\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"3\"/>"
      }
    },
    {
      "title": "理解不確定度",
      "subtitle": "看懂數字的限制",
      "summary": "量度結果有不確定度，可能受到儀器、環境和量度方法等因素影響。",
      "action": "觀察理解不確定度",
      "detail": [
        "數值位數多不代表量度必定準確；需結合單位和不確定度理解。",
        "量度結果有不確定度，可能受到儀器、環境和量度方法等因素影響。"
      ],
      "industry": "量度科學家和品質團隊評估數據。",
      "quiz": {
        "question": "顯示更多小數位一定更準確嗎？",
        "options": [
          "不一定，要考慮量度不確定度",
          "一定準確",
          "只要有數字就沒有誤差"
        ],
        "answer": 0,
        "explanation": "數值位數多不代表量度必定準確；需結合單位和不確定度理解。"
      },
      "visual": {
        "kind": "material",
        "before": "量度結果",
        "after": "不確定度",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">量度結果</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">不確定度</text><circle cx=\"178\" cy=\"184\" r=\"8\" fill=\"#77baa9\"/><path d=\"M191 174q14 10 0 20m11-25q20 15 0 30\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"3\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">量度結果</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">不確定度</text><circle cx=\"178\" cy=\"184\" r=\"8\" fill=\"#77baa9\"/><path d=\"M191 174q14 10 0 20m11-25q20 15 0 30\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"3\"/>"
      }
    },
    {
      "title": "應用及維護",
      "subtitle": "用數據支援判斷",
      "summary": "感測器和儀器可用於製造、環境及醫療等領域；需要按用途檢查和維護。",
      "action": "觀察應用及維護",
      "detail": [
        "不同應用有不同要求；數據需要結合量度條件解讀。",
        "感測器和儀器可用於製造、環境及醫療等領域；需要按用途檢查和維護。"
      ],
      "industry": "應用工程師、維修人員和數據分析師共同工作。",
      "quiz": {
        "question": "使用量度數據時應考慮甚麼？",
        "options": [
          "量度條件與用途",
          "只看數字是否好看",
          "假設所有儀器完全相同"
        ],
        "answer": 0,
        "explanation": "不同應用有不同要求；數據需要結合量度條件解讀。"
      },
      "visual": {
        "kind": "material",
        "before": "量度數據",
        "after": "實際應用",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">量度數據</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">實際應用</text><circle cx=\"178\" cy=\"184\" r=\"8\" fill=\"#77baa9\"/><path d=\"M191 174q14 10 0 20m11-25q20 15 0 30\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"3\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">量度數據</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">實際應用</text><circle cx=\"178\" cy=\"184\" r=\"8\" fill=\"#77baa9\"/><path d=\"M191 174q14 10 0 20m11-25q20 15 0 30\" fill=\"none\" stroke=\"#4f87aa\" stroke-width=\"3\"/>"
      }
    }
  ],
  "industries": [
    {
      "title": "定義量度對象",
      "description": "儀器工程師與使用者確定需求。",
      "careers": [
        {
          "name": "儀器工程師",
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
      "title": "感測變化",
      "description": "感測工程師設計和選擇感測元件。",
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
      "title": "處理訊號",
      "description": "電子和軟件工程師開發量度系統。",
      "careers": [
        {
          "name": "電子工程師",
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
      "title": "校準儀器",
      "description": "校準技術員及量度專家按程序檢查。",
      "careers": [
        {
          "name": "校準技術員",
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
      "title": "理解不確定度",
      "description": "量度科學家和品質團隊評估數據。",
      "careers": [
        {
          "name": "量度科學家",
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
      "title": "應用及維護",
      "description": "應用工程師、維修人員和數據分析師共同工作。",
      "careers": [
        {
          "name": "儀器維修工程師",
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
      "definition": "將某種變化轉換成可用訊號的元件。"
    },
    {
      "term": "校準",
      "definition": "把儀器的量度結果與參考標準比較，以了解其表現。"
    },
    {
      "term": "量度不確定度",
      "definition": "描述量度結果仍存在多少不確定性的資訊。"
    },
    {
      "term": "定義量度對象",
      "definition": "先確定要量度的量，例如溫度、壓力或光，以及量度範圍與用途。"
    },
    {
      "term": "感測變化",
      "definition": "感測器對某些物理或化學變化作出反應，輸出可供系統處理的訊號。"
    },
    {
      "term": "處理訊號",
      "definition": "電路和軟件可處理訊號，並按設計顯示或記錄量度結果。"
    },
    {
      "term": "校準儀器",
      "definition": "校準把儀器量度結果與適當參考比較，幫助了解讀數及其不確定度。"
    },
    {
      "term": "理解不確定度",
      "definition": "量度結果有不確定度，可能受到儀器、環境和量度方法等因素影響。"
    },
    {
      "term": "應用及維護",
      "definition": "感測器和儀器可用於製造、環境及醫療等領域；需要按用途檢查和維護。"
    }
  ],
  "finalQuiz": [
    {
      "question": "以下哪項最能描述「定義量度對象」？",
      "options": [
        "只看儀器顏色",
        "先確定要量度的量，例如溫度、壓力或光，以及量度範圍與用途。",
        "假設所有量度單位相同"
      ],
      "answer": 1,
      "explanation": "同一儀器未必適合所有範圍和環境；單位也需明確。"
    },
    {
      "question": "以下哪項最能描述「感測變化」？",
      "options": [
        "令所有變化停止",
        "感測器對某些物理或化學變化作出反應，輸出可供系統處理的訊號。",
        "代替所有分析工作"
      ],
      "answer": 1,
      "explanation": "不同感測器適用於不同量度；感測器不一定直接顯示最終數值。"
    },
    {
      "question": "以下哪項最能描述「處理訊號」？",
      "options": [
        "保證儀器永遠準確",
        "電路和軟件可處理訊號，並按設計顯示或記錄量度結果。",
        "刪除所有感測器"
      ],
      "answer": 1,
      "explanation": "訊號處理可能包括轉換或過濾；處理方式會影響結果。"
    },
    {
      "question": "以下哪項最能描述「校準儀器」？",
      "options": [
        "一定會自動修好所有故障",
        "校準把儀器量度結果與適當參考比較，幫助了解讀數及其不確定度。",
        "只需更改儀器名稱"
      ],
      "answer": 1,
      "explanation": "校準不一定代表調整儀器，也不能保證在所有條件下完全沒有誤差。"
    },
    {
      "question": "以下哪項最能描述「理解不確定度」？",
      "options": [
        "一定準確",
        "量度結果有不確定度，可能受到儀器、環境和量度方法等因素影響。",
        "只要有數字就沒有誤差"
      ],
      "answer": 1,
      "explanation": "數值位數多不代表量度必定準確；需結合單位和不確定度理解。"
    },
    {
      "question": "以下哪項最能描述「應用及維護」？",
      "options": [
        "只看數字是否好看",
        "感測器和儀器可用於製造、環境及醫療等領域；需要按用途檢查和維護。",
        "假設所有儀器完全相同"
      ],
      "answer": 1,
      "explanation": "不同應用有不同要求；數據需要結合量度條件解讀。"
    }
  ],
  "sources": [
    {
      "title": "美國標準與技術研究院：校準概念",
      "url": "https://www.nist.gov/publications/careful-consideration-calibration-concept-0"
    },
    {
      "title": "美國標準與技術研究院：量度不確定度",
      "url": "https://www.nist.gov/itl/sed/topic-areas/measurement-uncertainty"
    }
  ],
  "next": {
    "name": "機械人與自動化",
    "href": "../robotics/",
    "description": "繼續探索另一個行業的原理與職業。"
  }
};

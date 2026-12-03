window.SECTOR_DATA = {
  "id": "logistics",
  "name": "運輸與物流",
  "heroLine1": "一件貨物，",
  "heroLine2": "如何走到目的地？",
  "heroDescription": "跟隨一件貨物的例子，探索訂單、倉庫、運輸、清關及交付的協作。",
  "concepts": [
    {
      "name": "供應鏈",
      "description": "由供應原料到產品到達用戶的參與者和活動。",
      "tag": "整體網絡"
    },
    {
      "name": "貨運代理",
      "description": "協助安排運輸及相關文件的服務商。",
      "tag": "協調服務"
    },
    {
      "name": "庫存",
      "description": "企業在某時點持有、等待使用或出售的貨品。",
      "tag": "儲存與供應"
    }
  ],
  "flowMode": "topics",
  "flow": [
    "規劃需求",
    "包裝與標識",
    "入倉與存貨",
    "選擇運輸",
    "文件與清關",
    "配送與追蹤"
  ],
  "steps": [
    {
      "title": "規劃需求",
      "subtitle": "探索規劃需求",
      "summary": "發貨方先確認貨物數量、交期、目的地及特殊要求。",
      "action": "檢視規劃需求",
      "detail": [
        "易腐或高價貨物可能需要不同包裝和運輸條件；預測有誤可令缺貨或積壓。",
        "發貨方先確認貨物數量、交期、目的地及特殊要求。",
        "這是簡化例子；實際安排會按地區、規定及情況而不同。"
      ],
      "industry": "供應鏈規劃員等專業人員與其他參與者協作，處理「規劃需求」的相關工作。",
      "quiz": {
        "question": "安排貨運前應先確認甚麼？",
        "options": [
          "數量、目的地和交貨要求",
          "先訂運輸，再確定目的地",
          "只估算運費，不核實貨物要求"
        ],
        "answer": 0,
        "explanation": "易腐或高價貨物可能需要不同包裝和運輸條件；預測有誤可令缺貨或積壓。"
      },
      "visual": {
        "kind": "custom",
        "before": "交貨需求",
        "after": "路線安排",
        "beforeSvg": "<g fill=\"#eef6fb\" stroke=\"#4b91b5\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(85 58)\"><circle cx=\"30\" cy=\"20\" r=\"10\"/><path d=\"M10 62c1-20 10-29 20-29s19 9 20 29\"/></g><text x=\"117\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">交貨需求</text><path d=\"M165 90h55m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#b9c9d6\" stroke-width=\"4\"/><g fill=\"#f3f6fa\" stroke=\"#b9c9d6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(245 58)\"><circle cx=\"32\" cy=\"34\" r=\"25\"/><path d=\"M27 28c0-9 14-9 14 0 0 5-9 6-9 12M32 49v1\"/></g><text x=\"277\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">等待操作</text>",
        "afterSvg": "<g fill=\"#eef6fb\" stroke=\"#4b91b5\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(85 58)\"><circle cx=\"30\" cy=\"20\" r=\"10\"/><path d=\"M10 62c1-20 10-29 20-29s19 9 20 29\"/></g><text x=\"117\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">交貨需求</text><path d=\"M165 90h55m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4b91b5\" stroke-width=\"4\"/><g fill=\"#e1f4ec\" stroke=\"#4b91b5\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(245 58)\"><circle cx=\"12\" cy=\"17\" r=\"6\"/><circle cx=\"52\" cy=\"50\" r=\"6\"/><path d=\"M18 17h16c15 0 14 19 2 19H25c-10 0-10 14 1 14h20\"/></g><text x=\"277\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">路線安排</text>"
      }
    },
    {
      "title": "包裝與標識",
      "subtitle": "探索包裝與標識",
      "summary": "按貨物性質選擇包裝、記錄資料及標示目的地。",
      "action": "檢視包裝與標識",
      "detail": [
        "包裝應考慮運輸途中可能遇到的碰撞和溫度；危險品另須遵守適用規定。",
        "按貨物性質選擇包裝、記錄資料及標示目的地。",
        "這是簡化例子；實際安排會按地區、規定及情況而不同。"
      ],
      "industry": "包裝工程師等專業人員與其他參與者協作，處理「包裝與標識」的相關工作。",
      "quiz": {
        "question": "包裝設計應考慮甚麼？",
        "options": [
          "只根據包裝外觀選擇",
          "貨物性質和運輸條件",
          "只計算包裝費而不考慮搬運風險"
        ],
        "answer": 1,
        "explanation": "包裝應考慮運輸途中可能遇到的碰撞和溫度；危險品另須遵守適用規定。"
      },
      "visual": {
        "kind": "custom",
        "before": "貨品",
        "after": "包裝標識",
        "beforeSvg": "<g fill=\"#eef6fb\" stroke=\"#4b91b5\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(85 58)\"><path d=\"M6 19l26-12 26 12v35L32 65 6 54zM6 19l26 12 26-12M32 31v34\"/></g><text x=\"117\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">貨品</text><path d=\"M165 90h55m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#b9c9d6\" stroke-width=\"4\"/><g fill=\"#f3f6fa\" stroke=\"#b9c9d6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(245 58)\"><circle cx=\"32\" cy=\"34\" r=\"25\"/><path d=\"M27 28c0-9 14-9 14 0 0 5-9 6-9 12M32 49v1\"/></g><text x=\"277\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">等待操作</text>",
        "afterSvg": "<g fill=\"#eef6fb\" stroke=\"#4b91b5\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(85 58)\"><path d=\"M6 19l26-12 26 12v35L32 65 6 54zM6 19l26 12 26-12M32 31v34\"/></g><text x=\"117\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">貨品</text><path d=\"M165 90h55m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4b91b5\" stroke-width=\"4\"/><g fill=\"#e1f4ec\" stroke=\"#4b91b5\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(245 58)\"><path d=\"M6 12h32l20 21-25 25L6 31z\"/><circle cx=\"20\" cy=\"22\" r=\"3\"/></g><text x=\"277\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">包裝標識</text>"
      }
    },
    {
      "title": "入倉與存貨",
      "subtitle": "探索入倉與存貨",
      "summary": "倉庫接收貨品、核對數量及更新庫存記錄。",
      "action": "檢視入倉與存貨",
      "detail": [
        "條碼和倉庫系統有助記錄位置，但仍需核對資料；倉庫成本包括空間、人手和設備。",
        "倉庫接收貨品、核對數量及更新庫存記錄。",
        "這是簡化例子；實際安排會按地區、規定及情況而不同。"
      ],
      "industry": "倉務主管等專業人員與其他參與者協作，處理「入倉與存貨」的相關工作。",
      "quiz": {
        "question": "入倉核對的目的是甚麼？",
        "options": [
          "只用於決定未來商品售價",
          "用來確保運輸途中完全不會延誤",
          "確認收貨數量及記錄位置"
        ],
        "answer": 2,
        "explanation": "條碼和倉庫系統有助記錄位置，但仍需核對資料；倉庫成本包括空間、人手和設備。"
      },
      "visual": {
        "kind": "custom",
        "before": "貨物到倉",
        "after": "存放入倉",
        "beforeSvg": "<g fill=\"#eef6fb\" stroke=\"#4b91b5\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(85 58)\"><path d=\"M5 17h33v32H5zM38 28h11l10 12v9H38z\"/><circle cx=\"17\" cy=\"53\" r=\"6\"/><circle cx=\"49\" cy=\"53\" r=\"6\"/></g><text x=\"117\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">貨物到倉</text><path d=\"M165 90h55m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#b9c9d6\" stroke-width=\"4\"/><g fill=\"#f3f6fa\" stroke=\"#b9c9d6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(245 58)\"><circle cx=\"32\" cy=\"34\" r=\"25\"/><path d=\"M27 28c0-9 14-9 14 0 0 5-9 6-9 12M32 49v1\"/></g><text x=\"277\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">等待操作</text>",
        "afterSvg": "<g fill=\"#eef6fb\" stroke=\"#4b91b5\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(85 58)\"><path d=\"M5 17h33v32H5zM38 28h11l10 12v9H38z\"/><circle cx=\"17\" cy=\"53\" r=\"6\"/><circle cx=\"49\" cy=\"53\" r=\"6\"/></g><text x=\"117\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">貨物到倉</text><path d=\"M165 90h55m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4b91b5\" stroke-width=\"4\"/><g fill=\"#e1f4ec\" stroke=\"#4b91b5\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(245 58)\"><path d=\"M5 62V22L32 8l27 14v40zM15 62V33h34v29M15 44h34M15 53h34\"/></g><text x=\"277\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">存放入倉</text>"
      }
    },
    {
      "title": "選擇運輸",
      "subtitle": "探索選擇運輸",
      "summary": "按時間、成本及貨物特性安排海、空、鐵路或公路。",
      "action": "檢視選擇運輸",
      "detail": [
        "不同運輸方式的速度、容量及費用不同；一趟旅程可結合多種方式。",
        "按時間、成本及貨物特性安排海、空、鐵路或公路。",
        "這是簡化例子；實際安排會按地區、規定及情況而不同。"
      ],
      "industry": "運輸規劃員等專業人員與其他參與者協作，處理「選擇運輸」的相關工作。",
      "quiz": {
        "question": "選擇運輸方式要平衡甚麼？",
        "options": [
          "時間、成本與貨物需要",
          "只看運費，不理交期",
          "只選最快方式，不考慮成本"
        ],
        "answer": 0,
        "explanation": "不同運輸方式的速度、容量及費用不同；一趟旅程可結合多種方式。"
      },
      "visual": {
        "kind": "custom",
        "before": "目的地",
        "after": "運輸安排",
        "beforeSvg": "<g fill=\"#eef6fb\" stroke=\"#4b91b5\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(85 58)\"><circle cx=\"12\" cy=\"17\" r=\"6\"/><circle cx=\"52\" cy=\"50\" r=\"6\"/><path d=\"M18 17h16c15 0 14 19 2 19H25c-10 0-10 14 1 14h20\"/></g><text x=\"117\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">目的地</text><path d=\"M165 90h55m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#b9c9d6\" stroke-width=\"4\"/><g fill=\"#f3f6fa\" stroke=\"#b9c9d6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(245 58)\"><circle cx=\"32\" cy=\"34\" r=\"25\"/><path d=\"M27 28c0-9 14-9 14 0 0 5-9 6-9 12M32 49v1\"/></g><text x=\"277\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">等待操作</text>",
        "afterSvg": "<g fill=\"#eef6fb\" stroke=\"#4b91b5\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(85 58)\"><circle cx=\"12\" cy=\"17\" r=\"6\"/><circle cx=\"52\" cy=\"50\" r=\"6\"/><path d=\"M18 17h16c15 0 14 19 2 19H25c-10 0-10 14 1 14h20\"/></g><text x=\"117\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">目的地</text><path d=\"M165 90h55m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4b91b5\" stroke-width=\"4\"/><g fill=\"#e1f4ec\" stroke=\"#4b91b5\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(245 58)\"><path d=\"M5 17h33v32H5zM38 28h11l10 12v9H38z\"/><circle cx=\"17\" cy=\"53\" r=\"6\"/><circle cx=\"49\" cy=\"53\" r=\"6\"/></g><text x=\"277\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">運輸安排</text>"
      }
    },
    {
      "title": "文件與清關",
      "subtitle": "探索文件與清關",
      "summary": "跨境貨物需要準備適用文件並遵守出入口規定。",
      "action": "檢視文件與清關",
      "detail": [
        "申報、稅費、許可證及檢查取決於貨物和地區；資料不完整可能造成延誤。",
        "跨境貨物需要準備適用文件並遵守出入口規定。",
        "這是簡化例子；實際安排會按地區、規定及情況而不同。"
      ],
      "industry": "報關人員等專業人員與其他參與者協作，處理「文件與清關」的相關工作。",
      "quiz": {
        "question": "跨境運輸時文件為甚麼重要？",
        "options": [
          "因為文件可取代所有邊境檢查",
          "協助按地區要求申報及核對",
          "因為有文件便可免除所有稅費"
        ],
        "answer": 1,
        "explanation": "申報、稅費、許可證及檢查取決於貨物和地區；資料不完整可能造成延誤。"
      },
      "visual": {
        "kind": "custom",
        "before": "申報文件",
        "after": "清關檢查",
        "beforeSvg": "<g fill=\"#eef6fb\" stroke=\"#4b91b5\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(85 58)\"><rect x=\"9\" y=\"3\" width=\"43\" height=\"59\" rx=\"3\"/><path d=\"M17 18h27M17 29h27M17 40h19M29 53l6 5 11-10\"/></g><text x=\"117\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">申報文件</text><path d=\"M165 90h55m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#b9c9d6\" stroke-width=\"4\"/><g fill=\"#f3f6fa\" stroke=\"#b9c9d6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(245 58)\"><circle cx=\"32\" cy=\"34\" r=\"25\"/><path d=\"M27 28c0-9 14-9 14 0 0 5-9 6-9 12M32 49v1\"/></g><text x=\"277\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">等待操作</text>",
        "afterSvg": "<g fill=\"#eef6fb\" stroke=\"#4b91b5\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(85 58)\"><rect x=\"9\" y=\"3\" width=\"43\" height=\"59\" rx=\"3\"/><path d=\"M17 18h27M17 29h27M17 40h19M29 53l6 5 11-10\"/></g><text x=\"117\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">申報文件</text><path d=\"M165 90h55m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4b91b5\" stroke-width=\"4\"/><g fill=\"#e1f4ec\" stroke=\"#4b91b5\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(245 58)\"><rect x=\"8\" y=\"5\" width=\"48\" height=\"58\" rx=\"3\"/><path d=\"M15 18h31M15 27h31\"/><circle cx=\"37\" cy=\"44\" r=\"11\"/><path d=\"M31 44l4 4 7-8\"/></g><text x=\"277\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">清關檢查</text>"
      }
    },
    {
      "title": "配送與追蹤",
      "subtitle": "探索配送與追蹤",
      "summary": "最後一段配送把貨物送至收件人，並處理送達記錄。",
      "action": "檢視配送與追蹤",
      "detail": [
        "最後一公里可能受地址、交通及收件時間影響；退貨也要安排回收和檢查。",
        "最後一段配送把貨物送至收件人，並處理送達記錄。",
        "這是簡化例子；實際安排會按地區、規定及情況而不同。"
      ],
      "industry": "配送調度員等專業人員與其他參與者協作，處理「配送與追蹤」的相關工作。",
      "quiz": {
        "question": "最後一公里通常指甚麼？",
        "options": [
          "由供應商運送到主要倉庫的一段",
          "產品從原料到工廠的生產階段",
          "配送網絡到收件人的最後一段"
        ],
        "answer": 2,
        "explanation": "最後一公里可能受地址、交通及收件時間影響；退貨也要安排回收和檢查。"
      },
      "visual": {
        "kind": "custom",
        "before": "配送車輛",
        "after": "送往收件人",
        "beforeSvg": "<g fill=\"#eef6fb\" stroke=\"#4b91b5\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(85 58)\"><path d=\"M5 17h33v32H5zM38 28h11l10 12v9H38z\"/><circle cx=\"17\" cy=\"53\" r=\"6\"/><circle cx=\"49\" cy=\"53\" r=\"6\"/></g><text x=\"117\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">配送車輛</text><path d=\"M165 90h55m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#b9c9d6\" stroke-width=\"4\"/><g fill=\"#f3f6fa\" stroke=\"#b9c9d6\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(245 58)\"><circle cx=\"32\" cy=\"34\" r=\"25\"/><path d=\"M27 28c0-9 14-9 14 0 0 5-9 6-9 12M32 49v1\"/></g><text x=\"277\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">等待操作</text>",
        "afterSvg": "<g fill=\"#eef6fb\" stroke=\"#4b91b5\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(85 58)\"><path d=\"M5 17h33v32H5zM38 28h11l10 12v9H38z\"/><circle cx=\"17\" cy=\"53\" r=\"6\"/><circle cx=\"49\" cy=\"53\" r=\"6\"/></g><text x=\"117\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">配送車輛</text><path d=\"M165 90h55m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4b91b5\" stroke-width=\"4\"/><g fill=\"#e1f4ec\" stroke=\"#4b91b5\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" transform=\"translate(245 58)\"><path d=\"M5 29L32 7l27 22M12 26v34h40V26M25 60V43h14v17\"/></g><text x=\"277\" y=\"145\" text-anchor=\"middle\" font-size=\"16\" fill=\"#354d65\">送往收件人</text>"
      }
    }
  ],
  "industries": [
    {
      "title": "規劃需求",
      "description": "發貨方先確認貨物數量、交期、目的地及特殊要求。",
      "careers": [
        {
          "name": "供應鏈規劃員",
          "categories": [
            "規劃與設計"
          ]
        }
      ],
      "steps": [
        0
      ]
    },
    {
      "title": "包裝與標識",
      "description": "按貨物性質選擇包裝、記錄資料及標示目的地。",
      "careers": [
        {
          "name": "包裝工程師",
          "categories": [
            "營運與服務"
          ]
        }
      ],
      "steps": [
        1
      ]
    },
    {
      "title": "入倉與存貨",
      "description": "倉庫接收貨品、核對數量及更新庫存記錄。",
      "careers": [
        {
          "name": "倉務主管",
          "categories": [
            "數據與管理"
          ]
        }
      ],
      "steps": [
        2
      ]
    },
    {
      "title": "選擇運輸",
      "description": "按時間、成本及貨物特性安排海、空、鐵路或公路。",
      "careers": [
        {
          "name": "運輸規劃員",
          "categories": [
            "規劃與設計"
          ]
        }
      ],
      "steps": [
        3
      ]
    },
    {
      "title": "文件與清關",
      "description": "跨境貨物需要準備適用文件並遵守出入口規定。",
      "careers": [
        {
          "name": "報關人員",
          "categories": [
            "營運與服務"
          ]
        }
      ],
      "steps": [
        4
      ]
    },
    {
      "title": "配送與追蹤",
      "description": "最後一段配送把貨物送至收件人，並處理送達記錄。",
      "careers": [
        {
          "name": "配送調度員",
          "categories": [
            "數據與管理"
          ]
        }
      ],
      "steps": [
        5
      ]
    }
  ],
  "categories": [
    "全部",
    "規劃與設計",
    "營運與服務",
    "數據與管理"
  ],
  "glossary": [
    {
      "term": "庫存",
      "definition": "存放待使用或出售的貨品。"
    },
    {
      "term": "貨櫃",
      "definition": "方便以不同交通工具搬運貨物的標準化容器。"
    },
    {
      "term": "貨運代理",
      "definition": "協助安排貨物運輸及相關服務的企業。"
    },
    {
      "term": "清關",
      "definition": "按出入口規定提交資料和接受所需檢查的過程。"
    },
    {
      "term": "最後一公里",
      "definition": "貨物配送至收件人的最後一段。"
    },
    {
      "term": "冷鏈",
      "definition": "以受控溫度儲存和運輸特定貨品的安排。"
    }
  ],
  "finalQuiz": [
    {
      "question": "要運送需要冷藏的藥物，首先應確認甚麼？",
      "options": [
        "溫度及交貨條件",
        "運輸公司品牌顏色",
        "收件人的休閒喜好"
      ],
      "answer": 0,
      "explanation": "易腐或高價貨物可能需要不同包裝和運輸條件；預測有誤可令缺貨或積壓。"
    },
    {
      "question": "玻璃商品長途運送前，包裝應考慮甚麼？",
      "options": [
        "只考慮外盒尺寸，不考慮保護",
        "碰撞風險及保護需要",
        "只看單件包裝費，不看貨品風險"
      ],
      "answer": 1,
      "explanation": "包裝應考慮運輸途中可能遇到的碰撞和溫度；危險品另須遵守適用規定。"
    },
    {
      "question": "倉庫帳面有貨但貨架找不到，應先做甚麼？",
      "options": [
        "先關閉倉庫並取消全部訂單",
        "盲目補貨而不核對紀錄",
        "核對庫存記錄和存放位置"
      ],
      "answer": 2,
      "explanation": "條碼和倉庫系統有助記錄位置，但仍需核對資料；倉庫成本包括空間、人手和設備。"
    },
    {
      "question": "緊急零件必須盡快送達，應如何選擇運輸？",
      "options": [
        "比較交期、成本及可用路線",
        "只看最低運費而忽略交期",
        "只看最快速度而忽略成本"
      ],
      "answer": 0,
      "explanation": "不同運輸方式的速度、容量及費用不同；一趟旅程可結合多種方式。"
    },
    {
      "question": "一批貨物跨境前資料不完整，可能怎樣？",
      "options": [
        "自動獲得所有檢查豁免",
        "清關延誤，應補齊適用資料",
        "運輸公司不再需要申報"
      ],
      "answer": 1,
      "explanation": "申報、稅費、許可證及檢查取決於貨物和地區；資料不完整可能造成延誤。"
    },
    {
      "question": "收件人不在家導致派送失敗，屬哪個環節？",
      "options": [
        "供應商向倉庫交貨",
        "製造商採購原料",
        "最後一公里配送"
      ],
      "answer": 2,
      "explanation": "最後一公里可能受地址、交通及收件時間影響；退貨也要安排回收和檢查。"
    }
  ],
  "sources": [
    {
      "title": "美國國家歷史博物館：貨櫃運輸",
      "url": "https://americanhistory.si.edu/explore/exhibitions/america-on-the-move/online/transforming-waterfront"
    },
    {
      "title": "DHL：巴黎機場可持續航空燃料協議",
      "url": "https://group.dhl.com/content/dam/deutschepostdhl/en/media-relations/press-releases/2026/pr-dhl-total-energies-saf-agreement-20261109.pdf"
    },
    {
      "title": "FedEx：廣州國際貨站啟用",
      "url": "https://newsroom.fedex.com/newsroom/asia-english/fedex-launches-guangzhou-baiyun-airport-international-cargo-terminal-4-to-accelerate-gba-trade-and-global-connectivity"
    },
    {
      "title": "Maersk：2026 年 11 月市場資訊",
      "url": "https://www.maersk.com/news/articles/2026/11/09/india-middle-east-and-africa-market-update-november"
    },
    {
      "title": "香港運輸及物流局",
      "url": "https://www.tlb.gov.hk/tc/aboutus/welcome/index.html"
    },
    {
      "title": "香港運輸及物流局：現代物流發展行動綱領",
      "url": "https://www.tlb.gov.hk/sc/legislative/transport/special/land/TLB-2-c1%20%28SC%29_new.pdf"
    }
  ],
  "next": {
    "name": "零售與電商",
    "href": "../retail/",
    "description": "繼續探索相關行業如何運作。"
  }
};

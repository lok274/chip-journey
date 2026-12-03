window.SECTOR_DATA = {
  "id": "electronics",
  "name": "電子產品",
  "heroLine1": "電子產品，",
  "heroLine2": "如何由想法變成工具？",
  "heroDescription": "以簡化電子產品為例，探索設計、電路、組裝與測試。",
  "concepts": [
    {
      "name": "電路",
      "description": "讓電流按設計流過元件的連接方式。",
      "tag": "電的路徑"
    },
    {
      "name": "電路板",
      "description": "支撐元件並提供導電連接的板。",
      "tag": "PCB"
    },
    {
      "name": "韌體",
      "description": "在裝置內執行、控制其功能的軟件。",
      "tag": "裝置程式"
    }
  ],
  "flowMode": "topics",
  "flow": [
    "規劃功能",
    "設計電路",
    "製作電路板",
    "安裝與焊接",
    "加入控制程式",
    "測試及維護"
  ],
  "steps": [
    {
      "title": "規劃功能",
      "subtitle": "確認使用需要與限制",
      "summary": "團隊先描述產品要做甚麼，考慮使用環境、安全、成本和維修。",
      "action": "觀察規劃功能",
      "detail": [
        "設計需求可透過模型和使用者測試修訂；不是每件產品都有相同功能。",
        "團隊先描述產品要做甚麼，考慮使用環境、安全、成本和維修。"
      ],
      "industry": "產品設計師和工程師確定需求。",
      "quiz": {
        "question": "規劃產品時應考慮甚麼？",
        "options": [
          "功能及使用環境",
          "只考慮顏色",
          "忽略安全"
        ],
        "answer": 0,
        "explanation": "設計需求可透過模型和使用者測試修訂；不是每件產品都有相同功能。"
      },
      "visual": {
        "kind": "material",
        "before": "需求",
        "after": "設計條件",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">需求</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">設計條件</text><path d=\"M175 183h50m-25-14v28m-18-23v18m36-18v18\" stroke=\"#4f87aa\" stroke-width=\"3\"/><rect x=\"187\" y=\"173\" width=\"26\" height=\"20\" rx=\"3\" fill=\"#a9cde4\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">需求</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">設計條件</text><path d=\"M175 183h50m-25-14v28m-18-23v18m36-18v18\" stroke=\"#4f87aa\" stroke-width=\"3\"/><rect x=\"187\" y=\"173\" width=\"26\" height=\"20\" rx=\"3\" fill=\"#a9cde4\"/>"
      }
    },
    {
      "title": "設計電路",
      "subtitle": "讓元件互相配合",
      "summary": "工程師按功能挑選晶片、電阻和其他元件，並設計它們的連接。",
      "action": "觀察設計電路",
      "detail": [
        "不同電路的元件與連接方式不同；晶片只是其中一種元件。",
        "工程師按功能挑選晶片、電阻和其他元件，並設計它們的連接。"
      ],
      "industry": "電子工程師設計和模擬電路。",
      "quiz": {
        "question": "晶片在電子產品中屬於甚麼？",
        "options": [
          "電路中的一種元件",
          "完整的所有電路",
          "外殼的另一個名稱"
        ],
        "answer": 0,
        "explanation": "不同電路的元件與連接方式不同；晶片只是其中一種元件。"
      },
      "visual": {
        "kind": "material",
        "before": "需求",
        "after": "電路設計",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">需求</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">電路設計</text><path d=\"M175 183h50m-25-14v28m-18-23v18m36-18v18\" stroke=\"#4f87aa\" stroke-width=\"3\"/><rect x=\"187\" y=\"173\" width=\"26\" height=\"20\" rx=\"3\" fill=\"#a9cde4\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">需求</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">電路設計</text><path d=\"M175 183h50m-25-14v28m-18-23v18m36-18v18\" stroke=\"#4f87aa\" stroke-width=\"3\"/><rect x=\"187\" y=\"173\" width=\"26\" height=\"20\" rx=\"3\" fill=\"#a9cde4\"/>"
      }
    },
    {
      "title": "製作電路板",
      "subtitle": "製成連接元件的底板",
      "summary": "印刷電路板提供支撐和導電路徑，讓不同元件能按設計連接。",
      "action": "觀察製作電路板",
      "detail": [
        "電路板上有多層絕緣材料與導體；層數和製法因產品而異。",
        "印刷電路板提供支撐和導電路徑，讓不同元件能按設計連接。"
      ],
      "industry": "電路板設計師和製造商準備板材。",
      "quiz": {
        "question": "電路板的用途是甚麼？",
        "options": [
          "支撐元件並提供導電連接",
          "為所有產品提供網絡",
          "單獨代替全部元件"
        ],
        "answer": 0,
        "explanation": "電路板上有多層絕緣材料與導體；層數和製法因產品而異。"
      },
      "visual": {
        "kind": "material",
        "before": "線路設計",
        "after": "電路板",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">線路設計</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">電路板</text><path d=\"M175 183h50m-25-14v28m-18-23v18m36-18v18\" stroke=\"#4f87aa\" stroke-width=\"3\"/><rect x=\"187\" y=\"173\" width=\"26\" height=\"20\" rx=\"3\" fill=\"#a9cde4\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">線路設計</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">電路板</text><path d=\"M175 183h50m-25-14v28m-18-23v18m36-18v18\" stroke=\"#4f87aa\" stroke-width=\"3\"/><rect x=\"187\" y=\"173\" width=\"26\" height=\"20\" rx=\"3\" fill=\"#a9cde4\"/>"
      }
    },
    {
      "title": "安裝與焊接",
      "subtitle": "將元件安裝在電路板",
      "summary": "設備可按設計放置元件，經焊接形成連接；有些元件亦可能用其他方式安裝。",
      "action": "觀察安裝與焊接",
      "detail": [
        "表面貼裝和穿孔安裝是不同方式；焊點品質會影響可靠性。",
        "設備可按設計放置元件，經焊接形成連接；有些元件亦可能用其他方式安裝。"
      ],
      "industry": "生產工程師、設備人員和品質團隊合作。",
      "quiz": {
        "question": "焊接的目的之一是甚麼？",
        "options": [
          "形成元件與電路板的連接",
          "刪除產品所有電路",
          "保證產品永遠不會故障"
        ],
        "answer": 0,
        "explanation": "表面貼裝和穿孔安裝是不同方式；焊點品質會影響可靠性。"
      },
      "visual": {
        "kind": "material",
        "before": "元件與板",
        "after": "已安裝元件",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">元件與板</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">已安裝元件</text><path d=\"M175 183h50m-25-14v28m-18-23v18m36-18v18\" stroke=\"#4f87aa\" stroke-width=\"3\"/><rect x=\"187\" y=\"173\" width=\"26\" height=\"20\" rx=\"3\" fill=\"#a9cde4\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">元件與板</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">已安裝元件</text><path d=\"M175 183h50m-25-14v28m-18-23v18m36-18v18\" stroke=\"#4f87aa\" stroke-width=\"3\"/><rect x=\"187\" y=\"173\" width=\"26\" height=\"20\" rx=\"3\" fill=\"#a9cde4\"/>"
      }
    },
    {
      "title": "加入控制程式",
      "subtitle": "讓硬件執行預定功能",
      "summary": "韌體可以讀取輸入並控制輸出；不同裝置使用的程序及更新方法不同。",
      "action": "觀察加入控制程式",
      "detail": [
        "硬件和軟件需配合測試；並非所有電子產品都需要韌體。",
        "韌體可以讀取輸入並控制輸出；不同裝置使用的程序及更新方法不同。"
      ],
      "industry": "嵌入式軟件工程師開發及測試程式。",
      "quiz": {
        "question": "韌體可以協助甚麼？",
        "options": [
          "控制裝置功能",
          "令電流不再需要電路",
          "讓所有硬件自動變成相同產品"
        ],
        "answer": 0,
        "explanation": "硬件和軟件需配合測試；並非所有電子產品都需要韌體。"
      },
      "visual": {
        "kind": "material",
        "before": "硬件",
        "after": "控制程式",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">硬件</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">控制程式</text><path d=\"M175 183h50m-25-14v28m-18-23v18m36-18v18\" stroke=\"#4f87aa\" stroke-width=\"3\"/><rect x=\"187\" y=\"173\" width=\"26\" height=\"20\" rx=\"3\" fill=\"#a9cde4\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">硬件</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">控制程式</text><path d=\"M175 183h50m-25-14v28m-18-23v18m36-18v18\" stroke=\"#4f87aa\" stroke-width=\"3\"/><rect x=\"187\" y=\"173\" width=\"26\" height=\"20\" rx=\"3\" fill=\"#a9cde4\"/>"
      }
    },
    {
      "title": "測試及維護",
      "subtitle": "檢查功能和可靠性",
      "summary": "產品會按需要進行功能、安全或耐用性測試；使用後亦需維修及負責任處理。",
      "action": "觀察測試及維護",
      "detail": [
        "測試有助發現問題，但不能保證產品永不故障；電池及電子廢物應按當地安排處理。",
        "產品會按需要進行功能、安全或耐用性測試；使用後亦需維修及負責任處理。"
      ],
      "industry": "測試、維修與回收團隊參與產品生命週期。",
      "quiz": {
        "question": "測試能做到甚麼？",
        "options": [
          "協助找出可能的問題",
          "保證永遠不會故障",
          "完全取代產品設計"
        ],
        "answer": 0,
        "explanation": "測試有助發現問題，但不能保證產品永不故障；電池及電子廢物應按當地安排處理。"
      },
      "visual": {
        "kind": "material",
        "before": "待測產品",
        "after": "測試結果",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">待測產品</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">測試結果</text><path d=\"M175 183h50m-25-14v28m-18-23v18m36-18v18\" stroke=\"#4f87aa\" stroke-width=\"3\"/><rect x=\"187\" y=\"173\" width=\"26\" height=\"20\" rx=\"3\" fill=\"#a9cde4\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">待測產品</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">測試結果</text><path d=\"M175 183h50m-25-14v28m-18-23v18m36-18v18\" stroke=\"#4f87aa\" stroke-width=\"3\"/><rect x=\"187\" y=\"173\" width=\"26\" height=\"20\" rx=\"3\" fill=\"#a9cde4\"/>"
      }
    }
  ],
  "industries": [
    {
      "title": "規劃功能",
      "description": "產品設計師和工程師確定需求。",
      "careers": [
        {
          "name": "產品設計師",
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
      "title": "設計電路",
      "description": "電子工程師設計和模擬電路。",
      "careers": [
        {
          "name": "電子工程師",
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
      "title": "製作電路板",
      "description": "電路板設計師和製造商準備板材。",
      "careers": [
        {
          "name": "電路板工程師",
          "categories": [
            "工程製造"
          ]
        }
      ],
      "steps": [
        2
      ]
    },
    {
      "title": "安裝與焊接",
      "description": "生產工程師、設備人員和品質團隊合作。",
      "careers": [
        {
          "name": "製造工程師",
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
      "title": "加入控制程式",
      "description": "嵌入式軟件工程師開發及測試程式。",
      "careers": [
        {
          "name": "嵌入式工程師",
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
      "title": "測試及維護",
      "description": "測試、維修與回收團隊參與產品生命週期。",
      "careers": [
        {
          "name": "測試工程師",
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
      "term": "電路",
      "definition": "讓電流按設計流過元件的連接方式。"
    },
    {
      "term": "電路板",
      "definition": "支撐元件並提供導電連接的板。"
    },
    {
      "term": "韌體",
      "definition": "在裝置內執行、控制其功能的軟件。"
    },
    {
      "term": "規劃功能",
      "definition": "團隊先描述產品要做甚麼，考慮使用環境、安全、成本和維修。"
    },
    {
      "term": "設計電路",
      "definition": "工程師按功能挑選晶片、電阻和其他元件，並設計它們的連接。"
    },
    {
      "term": "製作電路板",
      "definition": "印刷電路板提供支撐和導電路徑，讓不同元件能按設計連接。"
    },
    {
      "term": "安裝與焊接",
      "definition": "設備可按設計放置元件，經焊接形成連接；有些元件亦可能用其他方式安裝。"
    },
    {
      "term": "加入控制程式",
      "definition": "韌體可以讀取輸入並控制輸出；不同裝置使用的程序及更新方法不同。"
    },
    {
      "term": "測試及維護",
      "definition": "產品會按需要進行功能、安全或耐用性測試；使用後亦需維修及負責任處理。"
    }
  ],
  "finalQuiz": [
    {
      "question": "以下哪項最能描述「規劃功能」？",
      "options": [
        "只考慮顏色",
        "團隊先描述產品要做甚麼，考慮使用環境、安全、成本和維修。",
        "忽略安全"
      ],
      "answer": 1,
      "explanation": "設計需求可透過模型和使用者測試修訂；不是每件產品都有相同功能。"
    },
    {
      "question": "以下哪項最能描述「設計電路」？",
      "options": [
        "完整的所有電路",
        "工程師按功能挑選晶片、電阻和其他元件，並設計它們的連接。",
        "外殼的另一個名稱"
      ],
      "answer": 1,
      "explanation": "不同電路的元件與連接方式不同；晶片只是其中一種元件。"
    },
    {
      "question": "以下哪項最能描述「製作電路板」？",
      "options": [
        "為所有產品提供網絡",
        "印刷電路板提供支撐和導電路徑，讓不同元件能按設計連接。",
        "單獨代替全部元件"
      ],
      "answer": 1,
      "explanation": "電路板上有多層絕緣材料與導體；層數和製法因產品而異。"
    },
    {
      "question": "以下哪項最能描述「安裝與焊接」？",
      "options": [
        "刪除產品所有電路",
        "設備可按設計放置元件，經焊接形成連接；有些元件亦可能用其他方式安裝。",
        "保證產品永遠不會故障"
      ],
      "answer": 1,
      "explanation": "表面貼裝和穿孔安裝是不同方式；焊點品質會影響可靠性。"
    },
    {
      "question": "以下哪項最能描述「加入控制程式」？",
      "options": [
        "令電流不再需要電路",
        "韌體可以讀取輸入並控制輸出；不同裝置使用的程序及更新方法不同。",
        "讓所有硬件自動變成相同產品"
      ],
      "answer": 1,
      "explanation": "硬件和軟件需配合測試；並非所有電子產品都需要韌體。"
    },
    {
      "question": "以下哪項最能描述「測試及維護」？",
      "options": [
        "保證永遠不會故障",
        "產品會按需要進行功能、安全或耐用性測試；使用後亦需維修及負責任處理。",
        "完全取代產品設計"
      ],
      "answer": 1,
      "explanation": "測試有助發現問題，但不能保證產品永不故障；電池及電子廢物應按當地安排處理。"
    }
  ],
  "sources": [
    {
      "title": "美國環境保護署：電子產品捐贈與回收",
      "url": "https://www.epa.gov/recycle/electronics-donation-and-recycling"
    },
    {
      "title": "美國標準與技術研究院：先進製造技術",
      "url": "https://www.nist.gov/mep/advanced-manufacturing-technology-and-industry-40-services"
    }
  ],
  "next": {
    "name": "機械人與自動化",
    "href": "../robotics/",
    "description": "繼續探索另一個行業的原理與職業。"
  }
};

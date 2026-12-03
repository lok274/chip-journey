window.SECTOR_DATA = {
  "flowMode": "topics",
  "id": "electricity",
  "name": "電力供應",
  "heroLine1": "電力從哪裏來？",
  "heroLine2": "又如何送到你身邊？",
  "heroDescription": "從電源、電網到供需平衡，認識支撐日常生活的電力系統。不同地方的市場與監管安排並不相同。",
  "concepts": [
    {
      "name": "發電",
      "description": "把燃料、自然資源等能量轉成電能。",
      "tag": "電源"
    },
    {
      "name": "輸配電",
      "description": "以不同電壓的電網運送電力，並在適當地點轉換電壓。",
      "tag": "電網"
    },
    {
      "name": "供需平衡",
      "description": "持續協調電源和負載，維持系統運作。",
      "tag": "調度"
    }
  ],
  "flow": [
    "電源與發電",
    "變壓與輸電",
    "配電與用戶",
    "即時調度",
    "安全與維護",
    "用電與計量"
  ],
  "steps": [
    {
      "title": "電源與發電",
      "subtitle": "能源轉換",
      "summary": "發電廠可利用天然氣、煤、核能或可再生資源等產生電力。",
      "action": "查看運作",
      "detail": [
        "不同電源的燃料來源、排放及可調節能力不同；選擇時需要考慮整個系統。",
        "天然氣仍屬化石燃料，使用時會產生二氧化碳，不能視作零排放。"
      ],
      "industry": "為發電提供燃料或自然資源；天然氣供應亦涉及接收和運輸。",
      "quiz": {
        "question": "哪句對天然氣發電較準確？",
        "options": [
          "天然氣屬化石燃料，發電仍有碳排放",
          "天然氣發電完全沒有碳排放",
          "所有發電廠必須使用同一種燃料"
        ],
        "answer": 0,
        "explanation": "天然氣燃燒仍會產生二氧化碳，應比較實際排放與供應條件。"
      },
      "visual": {
        "kind": "material",
        "before": "燃料或自然資源",
        "after": "電站產生電力",
        "beforeSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#9ab3c5\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">準備中</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#9ab3c5\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#315e75\" font-family=\"sans-serif\" font-size=\"12\">燃料或自然資源</text>",
        "afterSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#45b98e\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">已完成</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#45b98e\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#315e75\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"12\">電站產生電力</text>"
      }
    },
    {
      "title": "變壓與輸電",
      "subtitle": "長距離運送",
      "summary": "發電後，交流電可經變壓器升壓，再由輸電網運往其他地點。",
      "action": "查看運作",
      "detail": [
        "較高電壓可在同樣功率下減少電流，從而減低線路損耗。",
        "變壓器改變交流電壓，不會憑空創造能源。"
      ],
      "industry": "營運電站，把其他形式能源轉成電力。",
      "quiz": {
        "question": "升壓輸電的目的之一是甚麼？",
        "options": [
          "降低同等功率下的電流和線損",
          "令電力憑空增加",
          "把所有交流電直接變成燃料"
        ],
        "answer": 0,
        "explanation": "輸送同等功率時，較高電壓一般意味較低電流，並有助減少電阻損耗。"
      },
      "visual": {
        "kind": "material",
        "before": "發電電壓",
        "after": "升壓後送往輸電網",
        "beforeSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#9ab3c5\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">準備中</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#9ab3c5\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#315e75\" font-family=\"sans-serif\" font-size=\"12\">發電電壓</text>",
        "afterSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#45b98e\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">已完成</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#45b98e\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#315e75\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"12\">升壓後送往輸電網</text>"
      }
    },
    {
      "title": "配電與用戶",
      "subtitle": "最後一段電網",
      "summary": "電力經變電站降壓，進入配電網並按用戶需要提供合適電壓。",
      "action": "查看運作",
      "detail": [
        "高壓輸電與配電的功能不同；變電站、電纜和保護設備都需要維護。",
        "住宅、商業和工業用戶的電壓與需求可能不同。"
      ],
      "industry": "管理電網、變電站、保護系統及維修。",
      "quiz": {
        "question": "配電網主要做甚麼？",
        "options": [
          "把電力由電網送往不同用戶",
          "替所有用戶發電",
          "專門運送天然氣"
        ],
        "answer": 0,
        "explanation": "配電網把電力由較大電網分送到用戶；實際電壓和接駁取決於設計。"
      },
      "visual": {
        "kind": "material",
        "before": "較高電壓",
        "after": "降壓並送往用戶",
        "beforeSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#9ab3c5\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">準備中</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#9ab3c5\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#315e75\" font-family=\"sans-serif\" font-size=\"12\">較高電壓</text>",
        "afterSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#45b98e\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">已完成</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#45b98e\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#315e75\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"12\">降壓並送往用戶</text>"
      }
    },
    {
      "title": "即時調度",
      "subtitle": "供電與用電互相配合",
      "summary": "電網營運者需要監察用電及電源，協調發電、儲能與需求。",
      "action": "查看運作",
      "detail": [
        "用電量和部分電源輸出隨時間變化；調度和備用容量可協助應對波動。",
        "不同系統所用的工具不同，儲能也有容量與放電時間限制。"
      ],
      "industry": "調度人員配合供需，家庭、企業和公共服務使用電力。",
      "quiz": {
        "question": "電網調度為何重要？",
        "options": [
          "因供應與需求會隨時間變動",
          "因用電永遠固定不變",
          "因電線能無限儲電"
        ],
        "answer": 0,
        "explanation": "電源與負載會變動，營運者需要持續監察並協調可用資源。"
      },
      "visual": {
        "kind": "material",
        "before": "需求變化",
        "after": "協調供電與需求",
        "beforeSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#9ab3c5\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">準備中</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#9ab3c5\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#315e75\" font-family=\"sans-serif\" font-size=\"12\">需求變化</text>",
        "afterSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#45b98e\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">已完成</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#45b98e\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#315e75\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"12\">協調供電與需求</text>"
      }
    },
    {
      "title": "安全與維護",
      "subtitle": "保持系統可靠",
      "summary": "設備檢查、保護裝置和故障應變，有助降低停電風險。",
      "action": "查看運作",
      "detail": [
        "保護系統可在故障時隔離部分設備，但仍需按規程檢查和修復。",
        "可靠供電依賴設備、人員、維護及供應鏈等多方面配合。"
      ],
      "industry": "為發電提供燃料或自然資源；天然氣供應亦涉及接收和運輸。",
      "quiz": {
        "question": "故障隔離的目的之一是甚麼？",
        "options": [
          "限制故障影響並保護設備",
          "保證任何情況絕不會停電",
          "取消所有設備檢查"
        ],
        "answer": 0,
        "explanation": "適當隔離能限制故障範圍，但無法消除所有停電風險。"
      },
      "visual": {
        "kind": "material",
        "before": "設備出現故障",
        "after": "隔離並安排維修",
        "beforeSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#9ab3c5\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">準備中</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#9ab3c5\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#315e75\" font-family=\"sans-serif\" font-size=\"12\">設備出現故障</text>",
        "afterSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#45b98e\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">已完成</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#45b98e\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#315e75\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"12\">隔離並安排維修</text>"
      }
    },
    {
      "title": "用電與計量",
      "subtitle": "從數據理解需求",
      "summary": "電表記錄用電量；用戶可觀察用電模式並考慮節能。",
      "action": "查看運作",
      "detail": [
        "功率表示某一時刻使用能源的快慢，電量則與功率及使用時間有關。",
        "帳單與收費規則因地區和合約而異，不能把單一制度套用到所有地方。"
      ],
      "industry": "營運電站，把其他形式能源轉成電力。",
      "quiz": {
        "question": "千瓦時通常量度甚麼？",
        "options": [
          "一段時間內使用的電能",
          "瞬間電壓",
          "電線的長度"
        ],
        "answer": 0,
        "explanation": "千瓦時是電能單位；千瓦則常用來表示功率。"
      },
      "visual": {
        "kind": "material",
        "before": "用戶使用電力",
        "after": "量度一段時間用電",
        "beforeSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#9ab3c5\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">準備中</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#9ab3c5\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#315e75\" font-family=\"sans-serif\" font-size=\"12\">用戶使用電力</text>",
        "afterSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#45b98e\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">已完成</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#45b98e\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#315e75\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"12\">量度一段時間用電</text>"
      }
    }
  ],
  "industries": [
    {
      "title": "電源與發電",
      "description": "發電廠可利用天然氣、煤、核能或可再生資源等產生電力。",
      "careers": [
        {
          "name": "系統設計工程師",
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
      "title": "變壓與輸電",
      "description": "發電後，交流電可經變壓器升壓，再由輸電網運往其他地點。",
      "careers": [
        {
          "name": "現場工程人員",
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
      "title": "配電與用戶",
      "description": "電力經變電站降壓，進入配電網並按用戶需要提供合適電壓。",
      "careers": [
        {
          "name": "數據分析師",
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
      "title": "即時調度",
      "description": "電網營運者需要監察用電及電源，協調發電、儲能與需求。",
      "careers": [
        {
          "name": "系統設計工程師",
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
      "title": "安全與維護",
      "description": "設備檢查、保護裝置和故障應變，有助降低停電風險。",
      "careers": [
        {
          "name": "現場工程人員",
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
      "title": "用電與計量",
      "description": "電表記錄用電量；用戶可觀察用電模式並考慮節能。",
      "careers": [
        {
          "name": "數據分析師",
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
      "term": "發電",
      "definition": "把燃料、自然資源等能量轉成電能。"
    },
    {
      "term": "輸配電",
      "definition": "以不同電壓的電網運送電力，並在適當地點轉換電壓。"
    },
    {
      "term": "供需平衡",
      "definition": "持續協調電源和負載，維持系統運作。"
    },
    {
      "term": "電源與發電",
      "definition": "發電廠可利用天然氣、煤、核能或可再生資源等產生電力。"
    },
    {
      "term": "變壓與輸電",
      "definition": "發電後，交流電可經變壓器升壓，再由輸電網運往其他地點。"
    },
    {
      "term": "配電與用戶",
      "definition": "電力經變電站降壓，進入配電網並按用戶需要提供合適電壓。"
    },
    {
      "term": "即時調度",
      "definition": "電網營運者需要監察用電及電源，協調發電、儲能與需求。"
    },
    {
      "term": "安全與維護",
      "definition": "設備檢查、保護裝置和故障應變，有助降低停電風險。"
    },
    {
      "term": "用電與計量",
      "definition": "電表記錄用電量；用戶可觀察用電模式並考慮節能。"
    }
  ],
  "finalQuiz": [
    {
      "question": "電網中變壓器主要有甚麼用途？",
      "options": [
        "按需要改變交流電壓",
        "憑空產生電能",
        "把電線變成燃料"
      ],
      "answer": 0,
      "explanation": "變壓器按系統需要調整電壓，不能創造能源。"
    },
    {
      "question": "天然氣發電如何影響氣候？",
      "options": [
        "仍會產生碳排放",
        "絕對零排放",
        "只排放氧氣"
      ],
      "answer": 0,
      "explanation": "天然氣燃燒會產生二氧化碳，亦需考慮供應鏈排放。"
    },
    {
      "question": "哪項有助供需平衡？",
      "options": [
        "配合多種電源、儲能或需求調節",
        "假設需求永不變動",
        "停止監測電網"
      ],
      "answer": 0,
      "explanation": "調度可結合多種工具，適用組合需按本地條件決定。"
    },
    {
      "question": "配電網的工作是甚麼？",
      "options": [
        "將電力分送用戶",
        "只生產天然氣",
        "保證任何故障不影響供電"
      ],
      "answer": 0,
      "explanation": "配電是輸送的最後一段，不等於發電。"
    },
    {
      "question": "電量常用甚麼單位？",
      "options": [
        "千瓦時",
        "公里",
        "升"
      ],
      "answer": 0,
      "explanation": "千瓦時是電能單位，功率和用電時間共同影響電量。"
    },
    {
      "question": "比較電力系統時應留意甚麼？",
      "options": [
        "來源、可靠性、成本和排放",
        "只看電線顏色",
        "假設每個地方法規相同"
      ],
      "answer": 0,
      "explanation": "電力系統的設計、資源與制度各有不同，需要一起比較。"
    }
  ],
  "sources": [
    {
      "title": "美國能源資訊署：電力如何送到用戶",
      "url": "https://www.eia.gov/energyexplained/electricity/delivery-to-consumers.php"
    },
    {
      "title": "中電：2024 年可持續發展報告，淨零轉型",
      "url": "https://sustainability.clpgroup.com/en/2024/our-sustainability-agenda/net-zero-transition"
    },
    {
      "title": "香港海上液化天然氣接收站資料",
      "url": "https://www.clpgroup.com/content/dam/clp-group/channels/media/document/embedded_pdfs_en/20230921_HKOLNG%20Terminal_FactSheet_en.pdf"
    },
    {
      "title": "香港政府：2019 年可再生能源立法會答覆",
      "url": "https://www.info.gov.hk/gia/general/201910/23/P2019102300390p.htm"
    }
  ],
  "next": {
    "name": "可再生能源",
    "href": "../renewable/",
    "description": "進一步探索陽光、風和水如何發電。"
  }
};

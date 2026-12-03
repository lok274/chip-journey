window.SECTOR_DATA = {
  "id": "networks",
  "name": "通訊網絡",
  "heroLine1": "一則訊息，",
  "heroLine2": "如何到達另一端？",
  "heroDescription": "從裝置、無線連接和網絡路由到資料傳送，探索通訊服務及相關職業。",
  "categories": [
    "全部",
    "研發與設計",
    "科技與數據"
  ],
  "concepts": [
    {
      "name": "網絡",
      "description": "讓裝置交換資料的連接系統。",
      "tag": "連接裝置"
    },
    {
      "name": "封包",
      "description": "網絡傳輸時使用的資料單位；資料可分成多個封包。",
      "tag": "傳送資料"
    },
    {
      "name": "路由",
      "description": "按網絡資訊選擇資料前往目的地的路徑。",
      "tag": "選擇路徑"
    }
  ],
  "flow": [
    "建立連線",
    "資料分成封包",
    "網絡間路由",
    "傳送訊號",
    "接收與重組",
    "監察和維護"
  ],
  "steps": [
    {
      "title": "建立連線",
      "subtitle": "網絡接入點",
      "summary": "電話或電腦透過 Wi-Fi、流動網絡或有線方式接入網絡。",
      "action": "查看網絡接入點示意",
      "detail": [
        "Wi-Fi 使用無線電連接附近的無線接入點。",
        "流動網絡通常經基地台接入，覆蓋及速度受多種因素影響。"
      ],
      "industry": "網絡安裝員與無線通訊工程師共同參與這一領域的工作。",
      "quiz": {
        "question": "電話可以透過甚麼接入網絡？",
        "options": [
          "Wi-Fi 或流動網絡",
          "只能用紙張",
          "一定要接到衛星"
        ],
        "answer": 0,
        "explanation": "Wi-Fi 使用無線電連接附近的無線接入點。 流動網絡通常經基地台接入，覆蓋及速度受多種因素影響。"
      },
      "visual": {
        "kind": "networks-1",
        "before": "用戶裝置",
        "after": "網絡接入點",
        "beforeSvg": "<rect x=\"100\" y=\"65\" width=\"200\" height=\"95\" rx=\"14\" fill=\"#e1edf7\" stroke=\"#5b83b6\" stroke-width=\"4\"/><text x=\"200\" y=\"119\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"18\">用戶裝置</text>",
        "afterSvg": "<rect x=\"35\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#e1edf7\" stroke=\"#5b83b6\" stroke-width=\"4\"/><text x=\"100\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">用戶裝置</text><path d=\"M168 112h60m-12-10 12 10-12 10\" fill=\"none\" stroke=\"#5b83b6\" stroke-width=\"5\"/><rect x=\"235\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#d7f0e7\" stroke=\"#5b83b6\" stroke-width=\"4\"/><text x=\"300\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">網絡接入點</text>"
      }
    },
    {
      "title": "資料分成封包",
      "subtitle": "資料封包",
      "summary": "傳送訊息時，系統可把資料分成較小的封包。",
      "action": "查看資料封包示意",
      "detail": [
        "封包帶有傳送所需的資訊；具體內容視乎協定。",
        "接收端會按相關協定處理資料，網絡條件可能令傳送延遲或失敗。"
      ],
      "industry": "網絡協定工程師與軟件工程師共同參與這一領域的工作。",
      "quiz": {
        "question": "將資料分成封包有甚麼意思？",
        "options": [
          "把資料分成較小單位傳送",
          "把手機切開",
          "保證網絡永不延遲"
        ],
        "answer": 0,
        "explanation": "封包帶有傳送所需的資訊；具體內容視乎協定。 接收端會按相關協定處理資料，網絡條件可能令傳送延遲或失敗。"
      },
      "visual": {
        "kind": "networks-2",
        "before": "原始訊息",
        "after": "資料封包",
        "beforeSvg": "<rect x=\"100\" y=\"65\" width=\"200\" height=\"95\" rx=\"14\" fill=\"#e1edf7\" stroke=\"#4d9d91\" stroke-width=\"4\"/><text x=\"200\" y=\"119\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"18\">原始訊息</text>",
        "afterSvg": "<rect x=\"35\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#e1edf7\" stroke=\"#4d9d91\" stroke-width=\"4\"/><text x=\"100\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">原始訊息</text><path d=\"M168 112h60m-12-10 12 10-12 10\" fill=\"none\" stroke=\"#4d9d91\" stroke-width=\"5\"/><rect x=\"235\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#d7f0e7\" stroke=\"#4d9d91\" stroke-width=\"4\"/><text x=\"300\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">資料封包</text>"
      }
    },
    {
      "title": "網絡間路由",
      "subtitle": "選擇轉送路徑",
      "summary": "路由器根據目的地及網絡資訊轉送封包。",
      "action": "查看選擇轉送路徑示意",
      "detail": [
        "不同封包的實際路徑可以不同。",
        "路由選擇受網絡狀況和設定影響，並非永遠最短距離。"
      ],
      "industry": "網絡工程師與電訊營運員共同參與這一領域的工作。",
      "quiz": {
        "question": "路由器的主要作用是甚麼？",
        "options": [
          "轉送資料至適當網絡路徑",
          "把訊息印在紙上",
          "使所有線路永不故障"
        ],
        "answer": 0,
        "explanation": "不同封包的實際路徑可以不同。 路由選擇受網絡狀況和設定影響，並非永遠最短距離。"
      },
      "visual": {
        "kind": "networks-3",
        "before": "目的地資訊",
        "after": "選擇轉送路徑",
        "beforeSvg": "<rect x=\"100\" y=\"65\" width=\"200\" height=\"95\" rx=\"14\" fill=\"#e1edf7\" stroke=\"#b18b57\" stroke-width=\"4\"/><text x=\"200\" y=\"119\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"18\">目的地資訊</text>",
        "afterSvg": "<rect x=\"35\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#e1edf7\" stroke=\"#b18b57\" stroke-width=\"4\"/><text x=\"100\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">目的地資訊</text><path d=\"M168 112h60m-12-10 12 10-12 10\" fill=\"none\" stroke=\"#b18b57\" stroke-width=\"5\"/><rect x=\"235\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#d7f0e7\" stroke=\"#b18b57\" stroke-width=\"4\"/><text x=\"300\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">選擇轉送路徑</text>"
      }
    },
    {
      "title": "傳送訊號",
      "subtitle": "傳輸媒介",
      "summary": "資料可經光纖、電纜或無線電訊號傳送。",
      "action": "查看傳輸媒介示意",
      "detail": [
        "光纖以光訊號傳遞資料；無線網絡以電磁波傳送。",
        "不同媒介的容量、距離和干擾情況不同。"
      ],
      "industry": "光纖工程師與無線電工程師共同參與這一領域的工作。",
      "quiz": {
        "question": "光纖通常以甚麼傳送訊號？",
        "options": [
          "光",
          "水流",
          "食物"
        ],
        "answer": 0,
        "explanation": "光纖以光訊號傳遞資料；無線網絡以電磁波傳送。 不同媒介的容量、距離和干擾情況不同。"
      },
      "visual": {
        "kind": "networks-4",
        "before": "資料訊號",
        "after": "傳輸媒介",
        "beforeSvg": "<rect x=\"100\" y=\"65\" width=\"200\" height=\"95\" rx=\"14\" fill=\"#e1edf7\" stroke=\"#826db1\" stroke-width=\"4\"/><text x=\"200\" y=\"119\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"18\">資料訊號</text>",
        "afterSvg": "<rect x=\"35\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#e1edf7\" stroke=\"#826db1\" stroke-width=\"4\"/><text x=\"100\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">資料訊號</text><path d=\"M168 112h60m-12-10 12 10-12 10\" fill=\"none\" stroke=\"#826db1\" stroke-width=\"5\"/><rect x=\"235\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#d7f0e7\" stroke=\"#826db1\" stroke-width=\"4\"/><text x=\"300\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">傳輸媒介</text>"
      }
    },
    {
      "title": "接收與重組",
      "subtitle": "顯示訊息",
      "summary": "目的地裝置依照使用的協定處理資料，呈現訊息。",
      "action": "查看顯示訊息示意",
      "detail": [
        "某些傳輸協定會檢查及處理遺失或次序問題。",
        "內容能否正確顯示，也取決於應用程式和資料格式。"
      ],
      "industry": "應用程式工程師與網絡測試員共同參與這一領域的工作。",
      "quiz": {
        "question": "接收端需要甚麼才能正確處理資料？",
        "options": [
          "按適用協定處理資料",
          "不理會資料格式",
          "保證所有網絡都無延遲"
        ],
        "answer": 0,
        "explanation": "某些傳輸協定會檢查及處理遺失或次序問題。 內容能否正確顯示，也取決於應用程式和資料格式。"
      },
      "visual": {
        "kind": "networks-5",
        "before": "接收封包",
        "after": "顯示訊息",
        "beforeSvg": "<rect x=\"100\" y=\"65\" width=\"200\" height=\"95\" rx=\"14\" fill=\"#e1edf7\" stroke=\"#b76e79\" stroke-width=\"4\"/><text x=\"200\" y=\"119\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"18\">接收封包</text>",
        "afterSvg": "<rect x=\"35\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#e1edf7\" stroke=\"#b76e79\" stroke-width=\"4\"/><text x=\"100\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">接收封包</text><path d=\"M168 112h60m-12-10 12 10-12 10\" fill=\"none\" stroke=\"#b76e79\" stroke-width=\"5\"/><rect x=\"235\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#d7f0e7\" stroke=\"#b76e79\" stroke-width=\"4\"/><text x=\"300\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">顯示訊息</text>"
      }
    },
    {
      "title": "監察和維護",
      "subtitle": "檢查與維修",
      "summary": "營運團隊監察連線、處理故障並改善容量和可靠性。",
      "action": "查看檢查與維修示意",
      "detail": [
        "網絡可能因設備故障、擠塞或外部因素受影響。",
        "測試、維修及安全管理有助服務穩定，但不能保證永不中斷。"
      ],
      "industry": "網絡營運工程師與維修技術員共同參與這一領域的工作。",
      "quiz": {
        "question": "網絡服務出現故障時，團隊可以做甚麼？",
        "options": [
          "診斷及修復問題",
          "假設所有網絡都不會出錯",
          "立即公開所有用戶資料"
        ],
        "answer": 0,
        "explanation": "網絡可能因設備故障、擠塞或外部因素受影響。 測試、維修及安全管理有助服務穩定，但不能保證永不中斷。"
      },
      "visual": {
        "kind": "networks-6",
        "before": "網絡狀態",
        "after": "檢查與維修",
        "beforeSvg": "<rect x=\"100\" y=\"65\" width=\"200\" height=\"95\" rx=\"14\" fill=\"#e1edf7\" stroke=\"#628eaa\" stroke-width=\"4\"/><text x=\"200\" y=\"119\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"18\">網絡狀態</text>",
        "afterSvg": "<rect x=\"35\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#e1edf7\" stroke=\"#628eaa\" stroke-width=\"4\"/><text x=\"100\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">網絡狀態</text><path d=\"M168 112h60m-12-10 12 10-12 10\" fill=\"none\" stroke=\"#628eaa\" stroke-width=\"5\"/><rect x=\"235\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#d7f0e7\" stroke=\"#628eaa\" stroke-width=\"4\"/><text x=\"300\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">檢查與維修</text>"
      }
    }
  ],
  "industries": [
    {
      "title": "建立連線",
      "description": "電話或電腦透過 Wi-Fi、流動網絡或有線方式接入網絡。",
      "careers": [
        {
          "name": "網絡安裝員",
          "categories": [
            "研發與設計"
          ]
        },
        {
          "name": "無線通訊工程師",
          "categories": [
            "研發與設計"
          ]
        }
      ],
      "steps": [
        0
      ]
    },
    {
      "title": "資料分成封包",
      "description": "傳送訊息時，系統可把資料分成較小的封包。",
      "careers": [
        {
          "name": "網絡協定工程師",
          "categories": [
            "科技與數據"
          ]
        },
        {
          "name": "軟件工程師",
          "categories": [
            "科技與數據"
          ]
        }
      ],
      "steps": [
        1
      ]
    },
    {
      "title": "網絡間路由",
      "description": "路由器根據目的地及網絡資訊轉送封包。",
      "careers": [
        {
          "name": "網絡工程師",
          "categories": [
            "研發與設計"
          ]
        },
        {
          "name": "電訊營運員",
          "categories": [
            "研發與設計"
          ]
        }
      ],
      "steps": [
        2
      ]
    },
    {
      "title": "傳送訊號",
      "description": "資料可經光纖、電纜或無線電訊號傳送。",
      "careers": [
        {
          "name": "光纖工程師",
          "categories": [
            "科技與數據"
          ]
        },
        {
          "name": "無線電工程師",
          "categories": [
            "科技與數據"
          ]
        }
      ],
      "steps": [
        3
      ]
    },
    {
      "title": "接收與重組",
      "description": "目的地裝置依照使用的協定處理資料，呈現訊息。",
      "careers": [
        {
          "name": "應用程式工程師",
          "categories": [
            "研發與設計"
          ]
        },
        {
          "name": "網絡測試員",
          "categories": [
            "研發與設計"
          ]
        }
      ],
      "steps": [
        4
      ]
    },
    {
      "title": "監察和維護",
      "description": "營運團隊監察連線、處理故障並改善容量和可靠性。",
      "careers": [
        {
          "name": "網絡營運工程師",
          "categories": [
            "科技與數據"
          ]
        },
        {
          "name": "維修技術員",
          "categories": [
            "科技與數據"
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
      "term": "建立連線",
      "definition": "電話或電腦透過 Wi-Fi、流動網絡或有線方式接入網絡。"
    },
    {
      "term": "資料分成封包",
      "definition": "傳送訊息時，系統可把資料分成較小的封包。"
    },
    {
      "term": "網絡間路由",
      "definition": "路由器根據目的地及網絡資訊轉送封包。"
    },
    {
      "term": "傳送訊號",
      "definition": "資料可經光纖、電纜或無線電訊號傳送。"
    },
    {
      "term": "接收與重組",
      "definition": "目的地裝置依照使用的協定處理資料，呈現訊息。"
    },
    {
      "term": "監察和維護",
      "definition": "營運團隊監察連線、處理故障並改善容量和可靠性。"
    },
    {
      "term": "網絡",
      "definition": "讓裝置交換資料的連接系統。"
    },
    {
      "term": "封包",
      "definition": "網絡傳輸時使用的資料單位；資料可分成多個封包。"
    },
    {
      "term": "路由",
      "definition": "按網絡資訊選擇資料前往目的地的路徑。"
    }
  ],
  "finalQuiz": [
    {
      "question": "電話透過 Wi-Fi 連線時，通常先連接甚麼？",
      "options": [
        "附近的無線接入點",
        "食物儲存櫃",
        "只能連接衛星"
      ],
      "answer": 0,
      "explanation": "Wi-Fi 使用無線電連接附近的無線接入點。 流動網絡通常經基地台接入，覆蓋及速度受多種因素影響。"
    },
    {
      "question": "網絡封包是甚麼？",
      "options": [
        "用紙包好的手機",
        "網絡傳送資料時使用的單位",
        "保證沒有延遲的方法"
      ],
      "answer": 1,
      "explanation": "封包帶有傳送所需的資訊；具體內容視乎協定。 接收端會按相關協定處理資料，網絡條件可能令傳送延遲或失敗。"
    },
    {
      "question": "路由器會根據甚麼協助轉送封包？",
      "options": [
        "目的地及網絡資訊",
        "螢幕外殼顏色",
        "使用者的鞋碼"
      ],
      "answer": 0,
      "explanation": "不同封包的實際路徑可以不同。 路由選擇受網絡狀況和設定影響，並非永遠最短距離。"
    },
    {
      "question": "哪種媒介使用光訊號傳遞資料？",
      "options": [
        "純水管",
        "光纖",
        "紙張"
      ],
      "answer": 1,
      "explanation": "光纖以光訊號傳遞資料；無線網絡以電磁波傳送。 不同媒介的容量、距離和干擾情況不同。"
    },
    {
      "question": "目的地裝置如何處理收到的資料？",
      "options": [
        "根據適用的協定和格式",
        "完全忽略資料格式",
        "必定不需要應用程式"
      ],
      "answer": 0,
      "explanation": "某些傳輸協定會檢查及處理遺失或次序問題。 內容能否正確顯示，也取決於應用程式和資料格式。"
    },
    {
      "question": "網絡服務為甚麼需要維護？",
      "options": [
        "所有網絡永遠不會出錯",
        "設備、擠塞或其他因素可能影響服務",
        "維護可保證永不中斷"
      ],
      "answer": 1,
      "explanation": "網絡可能因設備故障、擠塞或外部因素受影響。 測試、維修及安全管理有助服務穩定，但不能保證永不中斷。"
    }
  ],
  "sources": [
    {
      "title": "互聯網協會：互聯網如何運作",
      "url": "https://www.internetsociety.org/internet/how-it-works/"
    },
    {
      "title": "Cloudflare：甚麼是封包？",
      "url": "https://www.cloudflare.com/learning/network-layer/what-is-a-packet/"
    },
    {
      "title": "國際電信聯盟：流動通訊介紹",
      "url": "https://www.itu.int/ITU-D/tech/MobileCommunications/IMT_NewComer/IMT_NewComer.html"
    }
  ],
  "next": {
    "name": "金融科技",
    "href": "../fintech/",
    "description": "看看網絡及軟件如何支援金融服務。"
  }
};

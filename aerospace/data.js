window.SECTOR_DATA = {
  "id": "aerospace",
  "name": "航空與衛星",
  "heroLine1": "飛機與衛星，",
  "heroLine2": "怎樣飛行和傳送資訊？",
  "heroDescription": "比較飛機在空氣中飛行與衛星繞地運作，了解各自的工程系統。",
  "concepts": [
    {
      "name": "升力",
      "description": "飛行器與空氣相對運動時產生的空氣動力之一。",
      "tag": "航空"
    },
    {
      "name": "軌道",
      "description": "物體在重力等作用下沿着的運動路徑。",
      "tag": "航天"
    },
    {
      "name": "有效載荷",
      "description": "為任務而攜帶的設備，例如觀測儀器。",
      "tag": "任務設備"
    }
  ],
  "flowMode": "topics",
  "flow": [
    "飛機與空氣",
    "推進與控制",
    "設計衛星任務",
    "發射及進入軌道",
    "地面通訊",
    "測試與運營"
  ],
  "steps": [
    {
      "title": "飛機與空氣",
      "subtitle": "理解飛行中的力",
      "summary": "飛機在空氣中運動，會受到升力、重量、推力和阻力等作用。",
      "action": "觀察飛機與空氣",
      "detail": [
        "四種力的大小和方向影響飛行狀態；機翼通常產生大部分升力。",
        "飛機在空氣中運動，會受到升力、重量、推力和阻力等作用。"
      ],
      "industry": "航空工程師分析機翼、機身和飛行表現。",
      "quiz": {
        "question": "機翼通常主要產生甚麼力？",
        "options": [
          "升力",
          "地球引力",
          "衛星軌道"
        ],
        "answer": 0,
        "explanation": "四種力的大小和方向影響飛行狀態；機翼通常產生大部分升力。"
      },
      "visual": {
        "kind": "material",
        "before": "空氣與機翼",
        "after": "升力示意",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">空氣與機翼</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">升力示意</text><rect x=\"188\" y=\"172\" width=\"24\" height=\"22\" fill=\"#88afc9\"/><path d=\"M155 175h30v17h-30zm60 0h30v17h-30zM200 172v-11\" fill=\"#c4e3f2\" stroke=\"#4f87aa\" stroke-width=\"3\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">空氣與機翼</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">升力示意</text><rect x=\"188\" y=\"172\" width=\"24\" height=\"22\" fill=\"#88afc9\"/><path d=\"M155 175h30v17h-30zm60 0h30v17h-30zM200 172v-11\" fill=\"#c4e3f2\" stroke=\"#4f87aa\" stroke-width=\"3\"/>"
      }
    },
    {
      "title": "推進與控制",
      "subtitle": "調整飛行狀態",
      "summary": "動力飛機可用推進系統產生推力，控制面則協助調整飛行姿態。",
      "action": "觀察推進與控制",
      "detail": [
        "不同飛機設計不同；滑翔機可以沒有發動機，仍可在空中滑翔。",
        "動力飛機可用推進系統產生推力，控制面則協助調整飛行姿態。"
      ],
      "industry": "推進工程師和飛行控制工程師設計及測試系統。",
      "quiz": {
        "question": "滑翔機是否必須有發動機才能滑翔？",
        "options": [
          "不一定",
          "一定必須",
          "只需衛星定位即可產生推力"
        ],
        "answer": 0,
        "explanation": "不同飛機設計不同；滑翔機可以沒有發動機，仍可在空中滑翔。"
      },
      "visual": {
        "kind": "material",
        "before": "飛行控制",
        "after": "姿態調整",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">飛行控制</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">姿態調整</text><rect x=\"188\" y=\"172\" width=\"24\" height=\"22\" fill=\"#88afc9\"/><path d=\"M155 175h30v17h-30zm60 0h30v17h-30zM200 172v-11\" fill=\"#c4e3f2\" stroke=\"#4f87aa\" stroke-width=\"3\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">飛行控制</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">姿態調整</text><rect x=\"188\" y=\"172\" width=\"24\" height=\"22\" fill=\"#88afc9\"/><path d=\"M155 175h30v17h-30zm60 0h30v17h-30zM200 172v-11\" fill=\"#c4e3f2\" stroke=\"#4f87aa\" stroke-width=\"3\"/>"
      }
    },
    {
      "title": "設計衛星任務",
      "subtitle": "選擇太空任務設備",
      "summary": "衛星按任務配置有效載荷，例如相機或通訊設備，以及電力和控制系統。",
      "action": "觀察設計衛星任務",
      "detail": [
        "並非所有衛星都用來拍照；配置和軌道按任務設計。",
        "衛星按任務配置有效載荷，例如相機或通訊設備，以及電力和控制系統。"
      ],
      "industry": "航天系統工程師、儀器團隊和任務規劃人員合作。",
      "quiz": {
        "question": "衛星有效載荷是甚麼？",
        "options": [
          "為任務攜帶的設備",
          "衛星必定承載的乘客",
          "所有地面道路"
        ],
        "answer": 0,
        "explanation": "並非所有衛星都用來拍照；配置和軌道按任務設計。"
      },
      "visual": {
        "kind": "material",
        "before": "任務目標",
        "after": "衛星設備",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">任務目標</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">衛星設備</text><rect x=\"188\" y=\"172\" width=\"24\" height=\"22\" fill=\"#88afc9\"/><path d=\"M155 175h30v17h-30zm60 0h30v17h-30zM200 172v-11\" fill=\"#c4e3f2\" stroke=\"#4f87aa\" stroke-width=\"3\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">任務目標</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">衛星設備</text><rect x=\"188\" y=\"172\" width=\"24\" height=\"22\" fill=\"#88afc9\"/><path d=\"M155 175h30v17h-30zm60 0h30v17h-30zM200 172v-11\" fill=\"#c4e3f2\" stroke=\"#4f87aa\" stroke-width=\"3\"/>"
      }
    },
    {
      "title": "發射及進入軌道",
      "subtitle": "把航天器送到所需路徑",
      "summary": "火箭提供發射所需的推進，衛星在重力作用下沿所選軌道運動。",
      "action": "觀察發射及進入軌道",
      "detail": [
        "進入軌道需要合適速度與方向；軌道會受重力及其他因素影響。",
        "火箭提供發射所需的推進，衛星在重力作用下沿所選軌道運動。"
      ],
      "industry": "發射與軌道工程師規劃並監察任務。",
      "quiz": {
        "question": "衛星在軌道上是否仍受地球重力影響？",
        "options": [
          "是，重力是軌道運動的重要因素",
          "否，軌道上完全沒有重力",
          "只在有雲時受到重力"
        ],
        "answer": 0,
        "explanation": "進入軌道需要合適速度與方向；軌道會受重力及其他因素影響。"
      },
      "visual": {
        "kind": "material",
        "before": "發射準備",
        "after": "軌道運行",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">發射準備</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">軌道運行</text><rect x=\"188\" y=\"172\" width=\"24\" height=\"22\" fill=\"#88afc9\"/><path d=\"M155 175h30v17h-30zm60 0h30v17h-30zM200 172v-11\" fill=\"#c4e3f2\" stroke=\"#4f87aa\" stroke-width=\"3\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">發射準備</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">軌道運行</text><rect x=\"188\" y=\"172\" width=\"24\" height=\"22\" fill=\"#88afc9\"/><path d=\"M155 175h30v17h-30zm60 0h30v17h-30zM200 172v-11\" fill=\"#c4e3f2\" stroke=\"#4f87aa\" stroke-width=\"3\"/>"
      }
    },
    {
      "title": "地面通訊",
      "subtitle": "交換指令與資料",
      "summary": "衛星可透過無線通訊與地面站交換指令和資料，連接受位置及系統設計影響。",
      "action": "觀察地面通訊",
      "detail": [
        "部分衛星需要位於地面站可通訊的範圍內；不是任何時刻都可直接連接。",
        "衛星可透過無線通訊與地面站交換指令和資料，連接受位置及系統設計影響。"
      ],
      "industry": "地面站操作員和通訊工程師負責通訊。",
      "quiz": {
        "question": "衛星和地面站可以交換甚麼？",
        "options": [
          "指令及任務資料",
          "只有飛機燃料",
          "只能傳送紙本文件"
        ],
        "answer": 0,
        "explanation": "部分衛星需要位於地面站可通訊的範圍內；不是任何時刻都可直接連接。"
      },
      "visual": {
        "kind": "material",
        "before": "衛星資料",
        "after": "地面站接收",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">衛星資料</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">地面站接收</text><rect x=\"188\" y=\"172\" width=\"24\" height=\"22\" fill=\"#88afc9\"/><path d=\"M155 175h30v17h-30zm60 0h30v17h-30zM200 172v-11\" fill=\"#c4e3f2\" stroke=\"#4f87aa\" stroke-width=\"3\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">衛星資料</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">地面站接收</text><rect x=\"188\" y=\"172\" width=\"24\" height=\"22\" fill=\"#88afc9\"/><path d=\"M155 175h30v17h-30zm60 0h30v17h-30zM200 172v-11\" fill=\"#c4e3f2\" stroke=\"#4f87aa\" stroke-width=\"3\"/>"
      }
    },
    {
      "title": "測試與運營",
      "subtitle": "檢查系統並管理任務",
      "summary": "飛機及航天器需按適用要求測試和維護；衛星亦需規劃任務結束後的處置。",
      "action": "觀察測試與運營",
      "detail": [
        "不同系統的測試及監管要求有別；太空碎片管理是航天任務的重要考量。",
        "飛機及航天器需按適用要求測試和維護；衛星亦需規劃任務結束後的處置。"
      ],
      "industry": "測試、維護、營運及任務團隊合作。",
      "quiz": {
        "question": "衛星任務結束時需要考慮甚麼？",
        "options": [
          "任務結束後的處置及太空碎片",
          "假設所有衛星會立刻消失",
          "停止所有地面通訊規則"
        ],
        "answer": 0,
        "explanation": "不同系統的測試及監管要求有別；太空碎片管理是航天任務的重要考量。"
      },
      "visual": {
        "kind": "material",
        "before": "任務運行",
        "after": "結束規劃",
        "beforeSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#edf1f4\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M170 108h60\" fill=\"none\" stroke=\"#aabccb\" stroke-width=\"3\" stroke-dasharray=\"6 7\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">任務運行</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">結束規劃</text><rect x=\"188\" y=\"172\" width=\"24\" height=\"22\" fill=\"#88afc9\"/><path d=\"M155 175h30v17h-30zm60 0h30v17h-30zM200 172v-11\" fill=\"#c4e3f2\" stroke=\"#4f87aa\" stroke-width=\"3\"/>",
        "afterSvg": "<rect x=\"38\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#dceafa\" stroke=\"#668cb5\" stroke-width=\"3\"/><rect x=\"238\" y=\"72\" width=\"120\" height=\"72\" rx=\"10\" fill=\"#d0eee6\" stroke=\"#668cb5\" stroke-width=\"3\"/><path d=\"M158 108h80m-10-9 10 9-10 9\" fill=\"none\" stroke=\"#4ba78e\" stroke-width=\"5\"/><text x=\"98\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">任務運行</text><text x=\"298\" y=\"114\" text-anchor=\"middle\" font-size=\"14\" fill=\"#365d78\">結束規劃</text><rect x=\"188\" y=\"172\" width=\"24\" height=\"22\" fill=\"#88afc9\"/><path d=\"M155 175h30v17h-30zm60 0h30v17h-30zM200 172v-11\" fill=\"#c4e3f2\" stroke=\"#4f87aa\" stroke-width=\"3\"/>"
      }
    }
  ],
  "industries": [
    {
      "title": "飛機與空氣",
      "description": "航空工程師分析機翼、機身和飛行表現。",
      "careers": [
        {
          "name": "航空工程師",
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
      "title": "推進與控制",
      "description": "推進工程師和飛行控制工程師設計及測試系統。",
      "careers": [
        {
          "name": "飛行控制工程師",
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
      "title": "設計衛星任務",
      "description": "航天系統工程師、儀器團隊和任務規劃人員合作。",
      "careers": [
        {
          "name": "航天系統工程師",
          "categories": [
            "研發設計"
          ]
        }
      ],
      "steps": [
        2
      ]
    },
    {
      "title": "發射及進入軌道",
      "description": "發射與軌道工程師規劃並監察任務。",
      "careers": [
        {
          "name": "軌道工程師",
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
      "title": "地面通訊",
      "description": "地面站操作員和通訊工程師負責通訊。",
      "careers": [
        {
          "name": "通訊工程師",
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
      "title": "測試與運營",
      "description": "測試、維護、營運及任務團隊合作。",
      "careers": [
        {
          "name": "任務操作員",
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
      "term": "升力",
      "definition": "飛行器與空氣相對運動時產生的空氣動力之一。"
    },
    {
      "term": "軌道",
      "definition": "物體在重力等作用下沿着的運動路徑。"
    },
    {
      "term": "有效載荷",
      "definition": "為任務而攜帶的設備，例如觀測儀器。"
    },
    {
      "term": "飛機與空氣",
      "definition": "飛機在空氣中運動，會受到升力、重量、推力和阻力等作用。"
    },
    {
      "term": "推進與控制",
      "definition": "動力飛機可用推進系統產生推力，控制面則協助調整飛行姿態。"
    },
    {
      "term": "設計衛星任務",
      "definition": "衛星按任務配置有效載荷，例如相機或通訊設備，以及電力和控制系統。"
    },
    {
      "term": "發射及進入軌道",
      "definition": "火箭提供發射所需的推進，衛星在重力作用下沿所選軌道運動。"
    },
    {
      "term": "地面通訊",
      "definition": "衛星可透過無線通訊與地面站交換指令和資料，連接受位置及系統設計影響。"
    },
    {
      "term": "測試與運營",
      "definition": "飛機及航天器需按適用要求測試和維護；衛星亦需規劃任務結束後的處置。"
    }
  ],
  "finalQuiz": [
    {
      "question": "以下哪項最能描述「飛機與空氣」？",
      "options": [
        "地球引力",
        "飛機在空氣中運動，會受到升力、重量、推力和阻力等作用。",
        "衛星軌道"
      ],
      "answer": 1,
      "explanation": "四種力的大小和方向影響飛行狀態；機翼通常產生大部分升力。"
    },
    {
      "question": "以下哪項最能描述「推進與控制」？",
      "options": [
        "一定必須",
        "動力飛機可用推進系統產生推力，控制面則協助調整飛行姿態。",
        "只需衛星定位即可產生推力"
      ],
      "answer": 1,
      "explanation": "不同飛機設計不同；滑翔機可以沒有發動機，仍可在空中滑翔。"
    },
    {
      "question": "以下哪項最能描述「設計衛星任務」？",
      "options": [
        "衛星必定承載的乘客",
        "衛星按任務配置有效載荷，例如相機或通訊設備，以及電力和控制系統。",
        "所有地面道路"
      ],
      "answer": 1,
      "explanation": "並非所有衛星都用來拍照；配置和軌道按任務設計。"
    },
    {
      "question": "以下哪項最能描述「發射及進入軌道」？",
      "options": [
        "否，軌道上完全沒有重力",
        "火箭提供發射所需的推進，衛星在重力作用下沿所選軌道運動。",
        "只在有雲時受到重力"
      ],
      "answer": 1,
      "explanation": "進入軌道需要合適速度與方向；軌道會受重力及其他因素影響。"
    },
    {
      "question": "以下哪項最能描述「地面通訊」？",
      "options": [
        "只有飛機燃料",
        "衛星可透過無線通訊與地面站交換指令和資料，連接受位置及系統設計影響。",
        "只能傳送紙本文件"
      ],
      "answer": 1,
      "explanation": "部分衛星需要位於地面站可通訊的範圍內；不是任何時刻都可直接連接。"
    },
    {
      "question": "以下哪項最能描述「測試與運營」？",
      "options": [
        "假設所有衛星會立刻消失",
        "飛機及航天器需按適用要求測試和維護；衛星亦需規劃任務結束後的處置。",
        "停止所有地面通訊規則"
      ],
      "answer": 1,
      "explanation": "不同系統的測試及監管要求有別；太空碎片管理是航天任務的重要考量。"
    }
  ],
  "sources": [
    {
      "title": "NASA：飛行中的四種力",
      "url": "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/four-forces-on-an-airplane/"
    },
    {
      "title": "NASA：衛星介紹",
      "url": "https://spaceplace.nasa.gov/satellite/en/"
    },
    {
      "title": "NASA：太空通訊",
      "url": "https://www.nasa.gov/directorates/space-operations/space-communications-and-navigation-scan-program/scan-outreach/fun-facts/"
    }
  ],
  "next": {
    "name": "電子產品",
    "href": "../electronics/",
    "description": "繼續探索另一個行業的原理與職業。"
  }
};

window.SECTOR_DATA = {
  "id": "cybersecurity",
  "name": "網絡安全",
  "heroLine1": "網絡世界，",
  "heroLine2": "如何減少安全風險？",
  "heroDescription": "從辨識資產、保護帳戶到發現、應對及復原，了解網絡安全如何運作。",
  "categories": [
    "全部",
    "研發與設計",
    "科技與數據"
  ],
  "concepts": [
    {
      "name": "資產",
      "description": "需要保護的資料、裝置、系統或服務。",
      "tag": "保護對象"
    },
    {
      "name": "漏洞",
      "description": "可能被利用的系統或程序弱點。",
      "tag": "需要管理"
    },
    {
      "name": "風險",
      "description": "事件造成損害的可能性與影響。",
      "tag": "持續評估"
    }
  ],
  "flow": [
    "治理與責任",
    "辨識資產與風險",
    "保護帳戶與資料",
    "偵測異常",
    "應對事故",
    "復原與改善"
  ],
  "steps": [
    {
      "title": "治理與責任",
      "subtitle": "責任與政策",
      "summary": "訂立安全目標、責任及應對政策，並定期檢討。",
      "action": "查看責任與政策示意",
      "detail": [
        "管理層、技術人員與使用者都可能負有不同責任。",
        "NIST 框架將治理視為持續的風險管理工作。"
      ],
      "industry": "資訊保安經理與風險專員共同參與這一領域的工作。",
      "quiz": {
        "question": "誰需要參與安全風險管理？",
        "options": [
          "不同角色需按責任協作",
          "只有某一名程式員",
          "只在發生事故後才需要任何人"
        ],
        "answer": 0,
        "explanation": "管理層、技術人員與使用者都可能負有不同責任。 NIST 框架將治理視為持續的風險管理工作。"
      },
      "visual": {
        "kind": "cybersecurity-1",
        "before": "安全目標",
        "after": "責任與政策",
        "beforeSvg": "<rect x=\"100\" y=\"65\" width=\"200\" height=\"95\" rx=\"14\" fill=\"#e1edf7\" stroke=\"#5b83b6\" stroke-width=\"4\"/><text x=\"200\" y=\"119\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"18\">安全目標</text>",
        "afterSvg": "<rect x=\"35\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#e1edf7\" stroke=\"#5b83b6\" stroke-width=\"4\"/><text x=\"100\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">安全目標</text><path d=\"M168 112h60m-12-10 12 10-12 10\" fill=\"none\" stroke=\"#5b83b6\" stroke-width=\"5\"/><rect x=\"235\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#d7f0e7\" stroke=\"#5b83b6\" stroke-width=\"4\"/><text x=\"300\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">責任與政策</text>"
      }
    },
    {
      "title": "辨識資產與風險",
      "subtitle": "資產清單",
      "summary": "盤點重要資料及系統，了解可能的威脅和弱點。",
      "action": "查看資產清單示意",
      "detail": [
        "資產包括實體設備、雲端服務和資料。",
        "風險評估需考慮影響和可能性，並定期更新。"
      ],
      "industry": "資產管理員與安全分析員共同參與這一領域的工作。",
      "quiz": {
        "question": "資產盤點有甚麼作用？",
        "options": [
          "了解需要保護的資料與系統",
          "保證沒有任何漏洞",
          "把所有資料公開"
        ],
        "answer": 0,
        "explanation": "資產包括實體設備、雲端服務和資料。 風險評估需考慮影響和可能性，並定期更新。"
      },
      "visual": {
        "kind": "cybersecurity-2",
        "before": "設備與資料",
        "after": "資產清單",
        "beforeSvg": "<rect x=\"100\" y=\"65\" width=\"200\" height=\"95\" rx=\"14\" fill=\"#e1edf7\" stroke=\"#4d9d91\" stroke-width=\"4\"/><text x=\"200\" y=\"119\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"18\">設備與資料</text>",
        "afterSvg": "<rect x=\"35\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#e1edf7\" stroke=\"#4d9d91\" stroke-width=\"4\"/><text x=\"100\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">設備與資料</text><path d=\"M168 112h60m-12-10 12 10-12 10\" fill=\"none\" stroke=\"#4d9d91\" stroke-width=\"5\"/><rect x=\"235\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#d7f0e7\" stroke=\"#4d9d91\" stroke-width=\"4\"/><text x=\"300\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">資產清單</text>"
      }
    },
    {
      "title": "保護帳戶與資料",
      "subtitle": "權限及認證",
      "summary": "按需要使用多重認證、權限控制、更新和備份。",
      "action": "查看權限及認證示意",
      "detail": [
        "多重認證結合不同類型的驗證因素，能減少部分帳戶風險。",
        "加密和定期修補有助保護系統，但單一措施不能消除全部風險。"
      ],
      "industry": "身份管理工程師與系統管理員共同參與這一領域的工作。",
      "quiz": {
        "question": "以下哪項有助降低帳戶被盜風險？",
        "options": [
          "使用多重認證",
          "把密碼交給所有同事",
          "永久停用系統更新"
        ],
        "answer": 0,
        "explanation": "多重認證結合不同類型的驗證因素，能減少部分帳戶風險。 加密和定期修補有助保護系統，但單一措施不能消除全部風險。"
      },
      "visual": {
        "kind": "cybersecurity-3",
        "before": "帳戶",
        "after": "權限及認證",
        "beforeSvg": "<rect x=\"100\" y=\"65\" width=\"200\" height=\"95\" rx=\"14\" fill=\"#e1edf7\" stroke=\"#b18b57\" stroke-width=\"4\"/><text x=\"200\" y=\"119\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"18\">帳戶</text>",
        "afterSvg": "<rect x=\"35\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#e1edf7\" stroke=\"#b18b57\" stroke-width=\"4\"/><text x=\"100\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">帳戶</text><path d=\"M168 112h60m-12-10 12 10-12 10\" fill=\"none\" stroke=\"#b18b57\" stroke-width=\"5\"/><rect x=\"235\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#d7f0e7\" stroke=\"#b18b57\" stroke-width=\"4\"/><text x=\"300\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">權限及認證</text>"
      }
    },
    {
      "title": "偵測異常",
      "subtitle": "異常警示",
      "summary": "監察合適的系統記錄與警示，調查可疑活動。",
      "action": "查看異常警示示意",
      "detail": [
        "警示不一定等於真正事故，需要判斷。",
        "記錄也可能包含敏感資料，須按權限和政策處理。"
      ],
      "industry": "安全營運中心分析員與偵測工程師共同參與這一領域的工作。",
      "quiz": {
        "question": "收到安全警示後應怎樣？",
        "options": [
          "調查並判斷是否有問題",
          "假設所有警示都是攻擊",
          "把記錄發布到公眾網站"
        ],
        "answer": 0,
        "explanation": "警示不一定等於真正事故，需要判斷。 記錄也可能包含敏感資料，須按權限和政策處理。"
      },
      "visual": {
        "kind": "cybersecurity-4",
        "before": "系統活動",
        "after": "異常警示",
        "beforeSvg": "<rect x=\"100\" y=\"65\" width=\"200\" height=\"95\" rx=\"14\" fill=\"#e1edf7\" stroke=\"#826db1\" stroke-width=\"4\"/><text x=\"200\" y=\"119\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"18\">系統活動</text>",
        "afterSvg": "<rect x=\"35\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#e1edf7\" stroke=\"#826db1\" stroke-width=\"4\"/><text x=\"100\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">系統活動</text><path d=\"M168 112h60m-12-10 12 10-12 10\" fill=\"none\" stroke=\"#826db1\" stroke-width=\"5\"/><rect x=\"235\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#d7f0e7\" stroke=\"#826db1\" stroke-width=\"4\"/><text x=\"300\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">異常警示</text>"
      }
    },
    {
      "title": "應對事故",
      "subtitle": "應對措施",
      "summary": "發現事故時按計劃評估影響、限制損害並通知相關人員。",
      "action": "查看應對措施示意",
      "detail": [
        "實際應對可能包括隔離受影響系統，但要考慮營運影響。",
        "應保存適當證據並按適用要求處理通知。"
      ],
      "industry": "事故應變人員與數碼鑑證員共同參與這一領域的工作。",
      "quiz": {
        "question": "事故應對的目的是甚麼？",
        "options": [
          "限制影響並協調處理",
          "掩蓋事故",
          "刪除所有調查記錄"
        ],
        "answer": 0,
        "explanation": "實際應對可能包括隔離受影響系統，但要考慮營運影響。 應保存適當證據並按適用要求處理通知。"
      },
      "visual": {
        "kind": "cybersecurity-5",
        "before": "可疑事件",
        "after": "應對措施",
        "beforeSvg": "<rect x=\"100\" y=\"65\" width=\"200\" height=\"95\" rx=\"14\" fill=\"#e1edf7\" stroke=\"#b76e79\" stroke-width=\"4\"/><text x=\"200\" y=\"119\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"18\">可疑事件</text>",
        "afterSvg": "<rect x=\"35\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#e1edf7\" stroke=\"#b76e79\" stroke-width=\"4\"/><text x=\"100\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">可疑事件</text><path d=\"M168 112h60m-12-10 12 10-12 10\" fill=\"none\" stroke=\"#b76e79\" stroke-width=\"5\"/><rect x=\"235\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#d7f0e7\" stroke=\"#b76e79\" stroke-width=\"4\"/><text x=\"300\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">應對措施</text>"
      }
    },
    {
      "title": "復原與改善",
      "subtitle": "測試後復原",
      "summary": "依照復原計劃恢復服務、驗證備份並吸取教訓。",
      "action": "查看測試後復原示意",
      "detail": [
        "備份應定期測試；有備份不代表一定能成功復原。",
        "檢討可更新防護與應變計劃，降低未來風險。"
      ],
      "industry": "災難復原工程師與業務持續規劃員共同參與這一領域的工作。",
      "quiz": {
        "question": "為何要定期測試備份復原？",
        "options": [
          "確認資料和復原程序可用",
          "測試可保證不會再受攻擊",
          "備份可免除所有其他防護"
        ],
        "answer": 0,
        "explanation": "備份應定期測試；有備份不代表一定能成功復原。 檢討可更新防護與應變計劃，降低未來風險。"
      },
      "visual": {
        "kind": "cybersecurity-6",
        "before": "受影響服務",
        "after": "測試後復原",
        "beforeSvg": "<rect x=\"100\" y=\"65\" width=\"200\" height=\"95\" rx=\"14\" fill=\"#e1edf7\" stroke=\"#628eaa\" stroke-width=\"4\"/><text x=\"200\" y=\"119\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"18\">受影響服務</text>",
        "afterSvg": "<rect x=\"35\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#e1edf7\" stroke=\"#628eaa\" stroke-width=\"4\"/><text x=\"100\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">受影響服務</text><path d=\"M168 112h60m-12-10 12 10-12 10\" fill=\"none\" stroke=\"#628eaa\" stroke-width=\"5\"/><rect x=\"235\" y=\"77\" width=\"130\" height=\"70\" rx=\"12\" fill=\"#d7f0e7\" stroke=\"#628eaa\" stroke-width=\"4\"/><text x=\"300\" y=\"118\" text-anchor=\"middle\" fill=\"#304d66\" font-size=\"15\">測試後復原</text>"
      }
    }
  ],
  "industries": [
    {
      "title": "治理與責任",
      "description": "訂立安全目標、責任及應對政策，並定期檢討。",
      "careers": [
        {
          "name": "資訊保安經理",
          "categories": [
            "研發與設計"
          ]
        },
        {
          "name": "風險專員",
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
      "title": "辨識資產與風險",
      "description": "盤點重要資料及系統，了解可能的威脅和弱點。",
      "careers": [
        {
          "name": "資產管理員",
          "categories": [
            "科技與數據"
          ]
        },
        {
          "name": "安全分析員",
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
      "title": "保護帳戶與資料",
      "description": "按需要使用多重認證、權限控制、更新和備份。",
      "careers": [
        {
          "name": "身份管理工程師",
          "categories": [
            "研發與設計"
          ]
        },
        {
          "name": "系統管理員",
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
      "title": "偵測異常",
      "description": "監察合適的系統記錄與警示，調查可疑活動。",
      "careers": [
        {
          "name": "安全營運中心分析員",
          "categories": [
            "科技與數據"
          ]
        },
        {
          "name": "偵測工程師",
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
      "title": "應對事故",
      "description": "發現事故時按計劃評估影響、限制損害並通知相關人員。",
      "careers": [
        {
          "name": "事故應變人員",
          "categories": [
            "研發與設計"
          ]
        },
        {
          "name": "數碼鑑證員",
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
      "title": "復原與改善",
      "description": "依照復原計劃恢復服務、驗證備份並吸取教訓。",
      "careers": [
        {
          "name": "災難復原工程師",
          "categories": [
            "科技與數據"
          ]
        },
        {
          "name": "業務持續規劃員",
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
      "term": "治理與責任",
      "definition": "訂立安全目標、責任及應對政策，並定期檢討。"
    },
    {
      "term": "辨識資產與風險",
      "definition": "盤點重要資料及系統，了解可能的威脅和弱點。"
    },
    {
      "term": "保護帳戶與資料",
      "definition": "按需要使用多重認證、權限控制、更新和備份。"
    },
    {
      "term": "偵測異常",
      "definition": "監察合適的系統記錄與警示，調查可疑活動。"
    },
    {
      "term": "應對事故",
      "definition": "發現事故時按計劃評估影響、限制損害並通知相關人員。"
    },
    {
      "term": "復原與改善",
      "definition": "依照復原計劃恢復服務、驗證備份並吸取教訓。"
    },
    {
      "term": "資產",
      "definition": "需要保護的資料、裝置、系統或服務。"
    },
    {
      "term": "漏洞",
      "definition": "可能被利用的系統或程序弱點。"
    },
    {
      "term": "風險",
      "definition": "事件造成損害的可能性與影響。"
    }
  ],
  "finalQuiz": [
    {
      "question": "根據網絡安全風險管理的概念，哪些工作需要持續進行？",
      "options": [
        "治理、識別、保護和偵測",
        "只有事故發生後才開始",
        "只在安裝電腦當天進行"
      ],
      "answer": 0,
      "explanation": "管理層、技術人員與使用者都可能負有不同責任。 NIST 框架將治理視為持續的風險管理工作。"
    },
    {
      "question": "哪一項可被視為需要保護的資產？",
      "options": [
        "只有實體鎖匙",
        "客戶資料和雲端服務",
        "只有建築物的顏色"
      ],
      "answer": 1,
      "explanation": "資產包括實體設備、雲端服務和資料。 風險評估需考慮影響和可能性，並定期更新。"
    },
    {
      "question": "多重認證對帳戶安全有甚麼幫助？",
      "options": [
        "減少部分帳戶被盜風險",
        "保證絕不會有詐騙",
        "令密碼可以公開"
      ],
      "answer": 0,
      "explanation": "多重認證結合不同類型的驗證因素，能減少部分帳戶風險。 加密和定期修補有助保護系統，但單一措施不能消除全部風險。"
    },
    {
      "question": "安全警示出現時應如何處理？",
      "options": [
        "假設每次警示都是攻擊",
        "調查並判斷實際情況",
        "把所有記錄公開"
      ],
      "answer": 1,
      "explanation": "警示不一定等於真正事故，需要判斷。 記錄也可能包含敏感資料，須按權限和政策處理。"
    },
    {
      "question": "事故應變計劃可以協助甚麼？",
      "options": [
        "協調處理及限制損害",
        "保證事故永遠不會發生",
        "不需要保留任何證據"
      ],
      "answer": 0,
      "explanation": "實際應對可能包括隔離受影響系統，但要考慮營運影響。 應保存適當證據並按適用要求處理通知。"
    },
    {
      "question": "定期測試備份的目的為何？",
      "options": [
        "保證其他防護都不再需要",
        "檢查資料和復原程序是否可用",
        "自動刪除所有舊資料"
      ],
      "answer": 1,
      "explanation": "備份應定期測試；有備份不代表一定能成功復原。 檢討可更新防護與應變計劃，降低未來風險。"
    }
  ],
  "sources": [
    {
      "title": "NIST：網絡安全框架 2.0",
      "url": "https://www.nist.gov/publications/nist-cybersecurity-framework-csf-20"
    },
    {
      "title": "NIST：網絡安全框架常見問題",
      "url": "https://www.nist.gov/cyberframework/faqs"
    },
    {
      "title": "香港電腦保安事故協調中心",
      "url": "https://www.hkcert.org/"
    }
  ],
  "next": {
    "name": "通訊網絡",
    "href": "../networks/",
    "description": "了解資料如何透過網絡傳送。"
  },
  "flowMode": "topics"
};

window.INDUSTRY_DEEP_DIVE = {
  "id": "software",
  "title": "軟件與 AI",
  "intro": "從一個具體問題出發，理解程式、資料和模型如何成為可維護的服務。",
  "sections": [
    {
      "title": "由問題到程式",
      "objective": "說明需求、資料和驗收如何影響軟件設計",
      "paragraphs": [
        "開發前先界定使用者、輸入、輸出和限制。例如學校預約系統要處理同一房間的時間衝突，單純畫好預約畫面仍不能保證兩人不會同時成功預約。",
        "團隊以小例子測試正常、重複和錯誤輸入，並決定誰能查看或修改資料。需求改變時須重新檢查舊功能，避免修好一處卻破壞其他地方。"
      ],
      "sourceIndices": [
        3,
        4
      ]
    },
    {
      "title": "資料、模型與評估",
      "objective": "分辨規則程式與從數據訓練的模型",
      "paragraphs": [
        "一般規則程式依工程師寫出的條件運作；機器學習則從訓練資料調整模型參數，再用未參與訓練的資料評估表現。評估集若與真實使用者差異太大，結果未必可靠。",
        "生成式 AI 會按模型產生內容，並非自動保證事實正確。應測試不同類型輸入，核對引用、錯誤率和資料保護；涉及高影響決定時仍需要適當的人手審核。"
      ],
      "sourceIndices": [
        0,
        2
      ]
    },
    {
      "title": "部署與維護",
      "objective": "解釋版本、監察和故障處理",
      "paragraphs": [
        "程式通常先經測試環境驗證，再發布到正式系統。記錄版本和保留可回復的版本，有助發現問題後停止擴散；雲端或網絡依賴故障時仍需考慮服務是否可用。",
        "監察不只是數訪問量，也包括錯誤、延遲和使用者反饋。日誌應避免不必要地記錄個人資料，修正問題後再用測試確認原有功能沒有受影響。"
      ],
      "sourceIndices": [
        3,
        5
      ]
    },
    {
      "title": "分工與成本",
      "objective": "比較不同角色與資源取捨",
      "paragraphs": [
        "產品、設計、工程、數據和安全人員共同決定做甚麼及如何驗證；軟件服務可能以訂閱或授權收費，但維護、運算和客服仍持續產生成本。",
        "一個模型準確率高並不代表一定最合適。若回應時間、訓練資料權利或能源成本不符合使用需要，簡單規則或較小模型可能更好；應先定義比較標準。"
      ],
      "sourceIndices": [
        0,
        3,
        5
      ]
    }
  ],
  "diagram": {
    "title": "軟件服務如何形成",
    "kind": "roles",
    "nodes": [
      "使用者需求",
      "設計與開發",
      "測試與部署",
      "維護與回饋"
    ],
    "caption": "四組工作互相回饋；資料和私隱要求貫穿整個過程。"
  },
  "realCase": {
    "title": "NIST AI 風險管理框架",
    "date": "2023-01-26",
    "description": "美國 NIST 發布 AI 風險管理框架 1.0，供設計、開發及使用 AI 的機構自願參考，協助辨識和管理風險；它不是保證模型正確的認證。",
    "sourceIndex": 0
  },
  "scenario": {
    "title": "學校選擇文件分類工具",
    "prompt": "模擬情境：學校希望減少文書工作，但文件可能包含敏感資料。",
    "options": [
      {
        "label": "使用外部 AI，自動處理全部文件",
        "impact": "可能節省人工，但須先核對資料處理協議、權限、錯誤及私隱風險，不能直接假設安全。"
      },
      {
        "label": "先以不含敏感資料的樣本試驗，再由人核對",
        "impact": "啟動較慢，但能先測試準確度及流程；是否擴大使用仍取決於制度和安全評估。"
      }
    ]
  },
  "quiz": [
    {
      "question": "訓練及測試資料使用同一批內容的主要問題是甚麼？",
      "options": [
        "數字一定較低",
        "可能高估對未見資料的表現",
        "模型必定無法運作"
      ],
      "answer": 1,
      "explanation": "測試集與訓練內容重複會令測試不能代表模型面對新資料的能力。"
    },
    {
      "question": "生成式 AI 提供來源後，應如何處理？",
      "options": [
        "只看答案語氣是否自信",
        "不檢查引用即可公開",
        "查核來源是否存在及支持內容"
      ],
      "answer": 2,
      "explanation": "模型可能編造或錯誤引用資料；需閱讀來源並確認它確實支持結論。"
    },
    {
      "question": "預約系統如何處理兩人同時申請同一時段？",
      "options": [
        "在資料寫入時檢查並處理衝突",
        "只讓畫面顯示漂亮日曆",
        "告訴使用者不要同時操作"
      ],
      "answer": 0,
      "explanation": "同時操作可能發生，應在可靠的資料處理層保護預約規則並測試。"
    },
    {
      "question": "模型選擇應比較甚麼？",
      "options": [
        "只看參數數量",
        "效果、成本、時延與風險",
        "只選最新推出的模型"
      ],
      "answer": 1,
      "explanation": "模型要符合實際任務及預算，還須評估安全、資料與服務延遲。"
    },
    {
      "question": "部署新版本後發現嚴重錯誤，哪項安排最有幫助？",
      "options": [
        "刪除所有過往資料",
        "停止記錄錯誤",
        "有回復方案並監察影響"
      ],
      "answer": 2,
      "explanation": "版本記錄及可回復方案有助控制故障，監察可判斷影響範圍。"
    }
  ],
  "sources": [
    {
      "title": "NIST：AI 風險管理框架",
      "url": "https://www.nist.gov/news-events/news/2023/01/nist-risk-management-framework-aims-improve-trustworthiness-artificial",
      "accessed": "2026-12-03"
    },
    {
      "title": "CERN：萬維網 35 年",
      "url": "https://home.web.cern.ch/world-wide-web-35/",
      "accessed": "2026-12-03"
    },
    {
      "title": "NIST：AI 風險管理框架資源",
      "url": "https://www.nist.gov/itl/ai-risk-management-framework",
      "accessed": "2026-12-03"
    },
    {
      "title": "NIST：軟件品質保證程序",
      "url": "https://www.nist.gov/system/files/documents/2019/06/18/glp-15-procedure-for-software-qa-20190517.pdf",
      "accessed": "2026-12-03"
    },
    {
      "title": "NIST：軟件需求驗證工具",
      "url": "https://www.nist.gov/itl/csd/secure-systems-and-applications/requirements-verification-tools",
      "accessed": "2026-12-03"
    },
    {
      "title": "Google SRE：版本發布及回復",
      "url": "https://sre.google/workbook/canarying-releases/",
      "accessed": "2026-12-03"
    }
  ]
};

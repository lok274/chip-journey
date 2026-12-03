window.INDUSTRY_DEEP_DIVE = {
  "id": "medical-devices",
  "title": "醫療器材",
  "intro": "了解醫療器材如何根據使用目的、風險、設計和長期維護作出不同決策。",
  "sections": [
    {
      "title": "用途決定設計要求",
      "objective": "解釋為何器材設計由使用情境開始。",
      "paragraphs": [
        "醫療器材的用途可以是監測、診斷、治療或支援生活；不同使用者、病人及環境會影響功能要求。家中量度儀器與醫院重症設備的設計考慮不一定相同。",
        "設計團隊需釐清要量甚麼、使用者如何操作、讀數如何顯示及失效時可能造成的後果。清楚說明使用目的，有助選擇適合的測試和使用範圍。"
      ],
      "sourceIndices": [
        0,
        1
      ]
    },
    {
      "title": "風險、測試與上市",
      "objective": "理解不同風險可能對應不同證據要求。",
      "paragraphs": [
        "器材可能因設計、使用錯誤或維修不足而造成風險。測試不只檢查器材能否啟動，也要評估量度表現、材料或軟件等與用途有關的要求。",
        "不同地區採用不同分類和程序；例如美國有按風險分類及不同上市前程序。某個產品在一地合規，不代表自動符合其他地方的規定。"
      ],
      "sourceIndices": [
        0,
        1
      ]
    },
    {
      "title": "易用性和全生命週期",
      "objective": "分析採購價以外的成本和安全需要。",
      "paragraphs": [
        "介面若字體太小、步驟容易混淆或警報不易辨認，可能影響實際使用。邀請合適的醫護或其他目標使用者參與測試，有助在設計早期發現問題。",
        "採購後還需培訓、清潔、校準、軟件更新、耗材及故障維修。連網設備亦要管理存取與安全更新；總成本不是只有購買價格。"
      ],
      "sourceIndices": [
        3,
        4
      ]
    },
    {
      "title": "產業鏈及制度",
      "objective": "分辨生產商、供應商、監管機構和醫療機構的職責。",
      "paragraphs": [
        "設計與製造團隊提供器材和文件，供應商協助交付及維修，醫療機構評估使用需求並培訓人員；監管部門按當地制度處理相關要求。各方責任須按實際合約和制度釐清。",
        "香港於 2004 年推出醫療器械行政管理制度第一階段；制度及要求可能演變，使用前應查閱衛生署當時最新資料，不能把香港做法直接視為其他地區制度。"
      ],
      "sourceIndices": [
        1,
        2
      ]
    }
  ],
  "diagram": {
    "title": "器材的整個使用週期",
    "kind": "flow",
    "nodes": [
      "定義用途",
      "設計與測試",
      "交付與培訓",
      "維修和監察"
    ],
    "caption": "示意常見工作；設計、測試和使用回饋可能反覆進行。"
  },
  "realCase": {
    "title": "香港器材行政管理制度第一階段",
    "date": "2004-11-26",
    "description": "香港衛生署記錄，醫療器械行政管理制度第一階段於 2004 年 11 月 26 日推出，當時接受第四級醫療器械的表列申請；此為歷史安排，現行要求須查閱最新資料。",
    "sourceIndex": 2
  },
  "scenario": {
    "title": "採購連網量度設備",
    "prompt": "假設醫院兩款設備功能相近，第一款購置較便宜，第二款提供較長維修及軟件更新。如何評估？",
    "options": [
      {
        "label": "比較購置及整個使用期的支援成本",
        "impact": "評估較需時間，但可了解耗材、停機及更新服務的差別。"
      },
      {
        "label": "先在限定範圍試用並評估操作",
        "impact": "可收集使用者經驗，但試用規模及時間有限，仍需核對合約與適用要求。"
      }
    ]
  },
  "quiz": [
    {
      "question": "兩種設備量度範圍相近，但一種給家中長者使用、另一種供醫院操作，設計比較應先看甚麼？",
      "options": [
        "分別確認使用者、環境、功能及失效後果",
        "兩者量程相同就可假設所有介面要求相同",
        "只比較購置價，不檢查使用場景"
      ],
      "answer": 0,
      "explanation": "使用目的和目標使用者影響介面、風險及測試要求。"
    },
    {
      "question": "同一器材在某地完成程序後計劃進入另一市場，哪項判斷較合理？",
      "options": [
        "既然功能沒有改變，所有地區要求必定一致",
        "依另一地區制度核對分類及所需程序",
        "只要名稱相同便自動取得當地批准"
      ],
      "answer": 1,
      "explanation": "監管分類及上市程序因地區、產品和時間而異，不能直接推斷。"
    },
    {
      "question": "測試發現部分目標使用者誤把警報靜音，團隊應怎樣改進？",
      "options": [
        "只增加操作說明頁數，不驗證是否改善",
        "只用測試人員代替所有實際使用者",
        "調查使用情境及錯誤原因，調整介面後再測試"
      ],
      "answer": 2,
      "explanation": "人因測試可揭示介面與情境造成的錯誤，改進後仍需驗證。"
    },
    {
      "question": "比較兩套連網設備報價相近，但一套更新及維修費較高，應如何評估？",
      "options": [
        "同時比較維修、軟件安全、耗材及培訓成本",
        "只按購入價選擇，日後成本不算",
        "只看網速，不看存取權限及更新"
      ],
      "answer": 0,
      "explanation": "器材整個使用期間需要維護及安全管理，總成本不止購入價。"
    },
    {
      "question": "查到香港 2004 年器材制度資料，今天設計產品時應怎樣使用？",
      "options": [
        "把 2004 年的流程視為所有地區現行規定",
        "視作歷史背景，另核對現行用途、分類與要求",
        "只按歷史資料的公告日期安排當前上市"
      ],
      "answer": 1,
      "explanation": "制度會隨時間演變，歷史資料有助理解背景，但現行要求須另行核對。"
    }
  ],
  "sources": [
    {
      "title": "美國 FDA：醫療器材規管歷史",
      "url": "https://www.fda.gov/medical-devices/overview-device-regulation/history-medical-device-regulation-oversight-united-states",
      "accessed": "2026-12-03"
    },
    {
      "title": "美國 FDA：器材規管制度發展",
      "url": "https://www.fda.gov/about-fda/histories-product-regulation/medical-device-radiological-health-regulations-come-age",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港衛生署：醫療器械行政管理制度第一階段",
      "url": "https://www.mdd.gov.hk/en/whats-new/mdacs-activities/index-id-157.html",
      "accessed": "2026-12-03"
    },
    {
      "title": "美國 FDA：醫療器材的人因工程考量",
      "url": "https://www.fda.gov/medical-devices/human-factors-and-medical-devices/human-factors-considerations",
      "accessed": "2026-12-03"
    },
    {
      "title": "美國 FDA：醫療器材網絡安全資源",
      "url": "https://www.fda.gov/medical-devices/medical-device-cybersecurity/cybersecurity-resources-medical-device-manufacturers-guidance-resources-and-faqs",
      "accessed": "2026-12-03"
    }
  ]
};

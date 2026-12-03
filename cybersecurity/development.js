window.INDUSTRY_DEVELOPMENT = {
  "id": "cybersecurity",
  "name": "網絡安全",
  "milestones": [
    {
      "period": "2001",
      "title": "香港事故協調中心成立",
      "description": "HKCERT 於 2001 年成立，為本地用戶及企業提供事故協調與資訊；它於 2024 年改用「香港網絡安全事故協調中心」中文名稱。",
      "source": 0
    },
    {
      "period": "2014",
      "title": "網絡安全框架首版",
      "description": "美國 NIST 首次發布網絡安全框架，幫助組織辨識和管理風險。",
      "source": 1
    },
    {
      "period": "2018",
      "title": "框架更新至 1.1",
      "description": "框架因應技術和風險的變化而更新，提醒使用者定期檢討措施。",
      "source": 1
    },
    {
      "period": "2024",
      "title": "框架更新至 2.0",
      "description": "新版增加管治重點，並面向不同規模和類型的組織。",
      "source": 1
    }
  ],
  "ecosystem": {
    "description": "網絡安全是持續管理風險，不能保證零事故。服務商可按訂閱、顧問或管理服務收費；機構內部也有安全團隊。",
    "participants": [
      {
        "name": "系統擁有人",
        "role": "辨識重要資料、業務需求和可接受風險。"
      },
      {
        "name": "軟件與設備供應商",
        "role": "設計安全功能，發布修補並提供支援。"
      },
      {
        "name": "安全及應變團隊",
        "role": "監察可疑情況、調查事故、協助復原。"
      },
      {
        "name": "協調中心及用戶",
        "role": "分享威脅資訊；用戶也需辨認風險並回報可疑情況。"
      }
    ]
  },
  "geography": {
    "global": "不同機構使用風險管理框架，根據自身系統調整保護、偵測及應變措施。〔來源 2〕",
    "hongkong": "香港網絡安全事故協調中心提供事故協調、警報和安全教育；它不是所有機構的唯一安全負責人。〔來源 1〕"
  },
  "challenges": [
    {
      "title": "方便與保護",
      "description": "額外驗證可降低部分帳戶風險，但也可能增加操作步驟；應考慮無障礙和備用登入方式。"
    },
    {
      "title": "風險不斷改變",
      "description": "供應商、軟件與人員都可能帶來風險，需要更新、備份和演練，而不是一次安裝就完成。"
    }
  ],
  "scenarios": [
    {
      "title": "學校使用網上帳戶",
      "choiceA": "只靠同一個密碼登入",
      "impactA": "使用較方便，但密碼外洩可影響多個帳戶。",
      "choiceB": "採用獨立密碼及多重驗證",
      "impactB": "增加登入步驟和管理工作，可降低部分密碼被盜後的風險。"
    },
    {
      "title": "檔案疑似被勒索軟件鎖定",
      "choiceA": "立即照付款要求處理",
      "impactA": "未必能取回資料，亦可能造成額外損失。",
      "choiceB": "隔離受影響系統並按事故計劃求助",
      "impactB": "需要時間評估和復原，但可協助限制擴散；具體處理須由負責人決定。"
    }
  ],
  "careers": [
    {
      "role": "安全分析員",
      "subjects": "資訊科技、數學、電腦科學",
      "skills": "日誌分析、網絡基礎、溝通",
      "pathway": "可先學網絡與操作系統，在獲授權的練習環境中學習。"
    },
    {
      "role": "事故應變人員",
      "subjects": "電腦科學、資訊保安",
      "skills": "問題排查、紀錄與協作",
      "pathway": "由合法的模擬環境及應變演練開始，逐步積累經驗。"
    },
    {
      "role": "風險及合規專員",
      "subjects": "資訊科技、商業、法律相關課程",
      "skills": "風險評估、寫作與溝通",
      "pathway": "了解資訊風險及組織政策；專業資格要求按職位而定。"
    }
  ],
  "quiz": [
    {
      "question": "某機構有備份後，是否可以停止所有防護？",
      "options": [
        "可以，備份能防止所有入侵",
        "不可以，仍要防護、偵測並測試還原",
        "可以，只需定期更換桌布"
      ],
      "answer": 1,
      "explanation": "備份主要協助復原，不能取代防護和監察；還需要測試備份能否還原。"
    },
    {
      "question": "為何要更新安全措施？",
      "options": [
        "風險、技術和組織環境會變化",
        "一次設定後風險必定消失",
        "更新只為改變畫面"
      ],
      "answer": 0,
      "explanation": "安全措施要因應變化和實際情況持續檢討。"
    },
    {
      "question": "學生想練習安全測試，哪個做法合適？",
      "options": [
        "測試任何公開網站",
        "使用他人的帳戶試密碼",
        "在得到明確授權的練習環境進行"
      ],
      "answer": 2,
      "explanation": "只應在有權限和授權的環境進行測試。"
    }
  ],
  "sources": [
    {
      "title": "香港網絡安全事故協調中心：2024 年易名公告",
      "url": "https://www.hkcert.org/tc/press-centre/hkcert-rebrands-for-a-new-paradigm-of-cyber-security-with-ai-driven-cyber-threat-alerts-strengthens-international-collaboration-for-cyber-attacks",
      "accessed": "2026-12-03"
    },
    {
      "title": "NIST：網絡安全框架的演進",
      "url": "https://www.nist.gov/cyberframework/nists-journey-csf-20",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港網絡安全事故協調中心：安全資訊",
      "url": "https://www.hkcert.org/",
      "accessed": "2026-12-03"
    }
  ]
};

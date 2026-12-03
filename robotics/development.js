window.INDUSTRY_DEVELOPMENT = {
  "id": "robotics",
  "name": "機械人與自動化",
  "milestones": [
    {
      "period": "1959",
      "title": "早期工業機械人",
      "description": "國際機械人聯合會記錄，George Devol 與 Joseph Engelberger 發展早期工業機械人，以預先記錄的指令控制動作。",
      "source": 0
    },
    {
      "period": "1961",
      "title": "工廠使用 Unimate",
      "description": "Unimate 在美國通用汽車工廠處理熱鑄件，顯示機械人可以用於重複及危險工序。",
      "source": 0
    },
    {
      "period": "1969",
      "title": "點焊及日本生產",
      "description": "工業機械人被用於汽車點焊；同年日本也生產 Kawasaki-Unimate，機械人應用及供應開始拓展。",
      "source": 0
    },
    {
      "period": "1971",
      "title": "產線與行業組織",
      "description": "機械人焊接產線和日本相關行業組織的成立，反映設備供應與應用生態逐步形成。",
      "source": 0
    },
    {
      "period": "2026",
      "title": "香港應用平台例子",
      "description": "香港生產力促進局介紹具身智能應用平台，展示研究、測試和不同使用場景之間的合作；實際應用仍須逐案驗證。",
      "source": 2
    }
  ],
  "ecosystem": {
    "description": "機械人不只是一隻機械臂：感測、控制、軟件、整合、場地安全及維護均要配合。供應商可能出售設備、系統整合、保養或訓練服務。",
    "participants": [
      {
        "name": "零件與感測器供應商",
        "role": "提供馬達、減速器、攝影機及感測器。"
      },
      {
        "name": "控制與軟件團隊",
        "role": "設計控制、程式、視覺及操作介面。"
      },
      {
        "name": "系統整合商",
        "role": "按工作場地把機械人、安全裝置及產線連接。"
      },
      {
        "name": "使用機構及維修團隊",
        "role": "提出任務需要，並負責訓練、維護與風險管理。"
      }
    ]
  },
  "geography": {
    "global": "1961 年美國工廠使用 Unimate，1969 年日本也生產相關機械人，顯示設備和應用跨地區發展。今日可見於製造、物流或研究，但能否使用仍取決於任務、安全及成本。〔來源 1、2〕",
    "hongkong": "香港生產力促進局的智能自動化聯合研究實驗室與企業合作，針對本地應用需要開展研究；2026 年的應用平台亦介紹多個合作場景。〔來源 2、3〕"
  },
  "challenges": [
    {
      "title": "安全與可靠性",
      "description": "機械人接近人工作時，需評估速度、力、感測和緊急停止；任何裝置都不能單靠「智能」保證安全。"
    },
    {
      "title": "成本與適應性",
      "description": "高重複任務可能較適合自動化，但設定、維護及變更產品所需費用也要計算。"
    }
  ],
  "scenarios": [
    {
      "title": "小批量產品需要自動化嗎？",
      "choiceA": "使用固定專用設備",
      "impactA": "重複相同任務時可能有效，但換產品可能需重新配置。",
      "choiceB": "採用較靈活的系統",
      "impactB": "較易調整任務，但軟件、測試或投資成本可能較高。"
    },
    {
      "title": "人和機械人同場工作如何安排？",
      "choiceA": "設置分隔及安全互鎖",
      "impactA": "可減少接觸風險，但需要空間並按實際風險設計。",
      "choiceB": "讓人靠近而不評估風險",
      "impactB": "可能節省部分空間，但存在碰撞等風險，不能視為安全方案。"
    }
  ],
  "careers": [
    {
      "role": "機械人工程師",
      "subjects": "數學、物理、機械或電機工程",
      "skills": "機構、控制、安全測試",
      "pathway": "可從理工課程及簡單機械人項目入門，再按專長進修。"
    },
    {
      "role": "自動化系統工程師",
      "subjects": "工程、資訊科技",
      "skills": "設備連接、控制程式、故障排查",
      "pathway": "可由自動化、電機課程或技術員經驗逐步發展。"
    },
    {
      "role": "機械人軟件工程師",
      "subjects": "數學、電腦科學",
      "skills": "編程、感測資料處理與測試",
      "pathway": "先建立編程與數學基礎，透過模擬或實物項目練習。"
    }
  ],
  "quiz": [
    {
      "question": "工廠見到機械人示範後打算立即購買，應先比較甚麼？",
      "options": [
        "實際任務、整合成本、場地和人員安全",
        "只比較示範影片中的動作速度",
        "假設示範成功代表任何產線都適合"
      ],
      "answer": 0,
      "explanation": "示範環境和真實工作可能不同，需要按任務與場地評估。"
    },
    {
      "question": "小批量多款產品選固定設備還是可調系統，哪個取捨合理？",
      "options": [
        "固定設備一定無法生產任何產品",
        "可調系統可能更靈活，但設定及驗證成本可能較高",
        "可調系統不需重新設定及測試"
      ],
      "answer": 1,
      "explanation": "應按產品變化、投資及設定成本比較兩種安排。"
    },
    {
      "question": "機械人與人同場工作，為何除了攝影機還要做安全評估？",
      "options": [
        "有攝影機就保證不會碰撞",
        "只需要確保設備顏色醒目",
        "速度、力、工作距離及緊急停止等均可能影響風險"
      ],
      "answer": 2,
      "explanation": "感測器只是部分措施，須按場地及操作情況評估整體風險。"
    }
  ],
  "sources": [
    {
      "title": "國際機械人聯合會：機械人歷史",
      "url": "https://ifr.org/robot-history",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港生產力促進局：智能自動化聯合研究實驗室",
      "url": "https://www.hkpc.org/en/support-resource/support-centres/hk-joint-research-lab-for-applications-of-intelligent-automation-technology",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港生產力促進局：2026 年具身智能應用平台",
      "url": "https://www.hkpc.org/en/about-us/media-centre/press-releases/2026/flair-launch-hk-first-embodied-ai-international-applications-hub?template=hkpc_text",
      "accessed": "2026-12-03"
    }
  ]
};

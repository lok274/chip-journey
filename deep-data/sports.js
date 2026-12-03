window.INDUSTRY_DEEP_DIVE = {
  "id": "sports",
  "title": "體育與健身",
  "intro": "從需求、場館、人員、賽事及數據，分析體育服務的運作與取捨。",
  "sections": [
    {
      "title": "需求與參與障礙",
      "objective": "理解健康需要與服務需求的差別",
      "paragraphs": [
        "需要更多運動的人不一定會購買健身會員；費用、地點、時間及偏好都會影響選擇。",
        "參與率要說明對象、地區與期間；身體活動亦包括步行及其他日常活動。"
      ],
      "sourceIndices": [
        0
      ]
    },
    {
      "title": "場館與活動管理",
      "objective": "比較建設與長期營運",
      "paragraphs": [
        "場館容量不代表每場活動的實際出席人數；活動安排亦需考慮安全、維修及交通。",
        "啟德體育園提供不同規模設施，體育及其他活動可共享空間，但不同時段可能有競爭。"
      ],
      "sourceIndices": [
        1,
        5
      ]
    },
    {
      "title": "賽事權利及收入",
      "objective": "區分收入、成本和利潤",
      "paragraphs": [
        "大型賽事可能來自門票、贊助及轉播的收入；每個收入來源均受合約及市場情況影響。",
        "收入須應付場地、人員和製作等成本；企業收入、場館人次與觀眾人數屬不同指標。"
      ],
      "sourceIndices": [
        6,
        7
      ]
    },
    {
      "title": "規則、數據與社會影響",
      "objective": "辨認規則適用範圍和科技限制",
      "paragraphs": [
        "反禁藥規範適用於相關體育組織，不應等同所有司法管轄區的法律。",
        "運動數據可以輔助安排，仍需保護私隱並檢查誤差；場地及活動亦需評估社區和環境影響。"
      ],
      "sourceIndices": [
        2,
        3,
        4
      ]
    }
  ],
  "diagram": {
    "title": "體育活動的角色",
    "kind": "roles",
    "nodes": [
      "參與者",
      "教練與場地",
      "賽事與媒體",
      "用品供應商"
    ],
    "caption": "這是簡化關係圖，不代表所有機構必然直接合作。"
  },
  "realCase": {
    "title": "啟德體育園的體育活動",
    "date": "2026-05-27",
    "description": "香港政府表示，自 2025 年開幕至 2026 年 4 月底，啟德主場館的 19 個體育活動日累計超過 58.3 萬入場人次。統計不包含活動搭建及拆卸日，人次亦不等於獨立觀眾。",
    "sourceIndex": 5
  },
  "scenario": {
    "title": "安排社區場地",
    "prompt": "假設場館時段有限，如何兼顧社區與大型賽事？",
    "options": [
      {
        "label": "優先安排大型賽事",
        "impact": "可能吸引觀眾及收入，但社區可用時段可能減少。"
      },
      {
        "label": "保留部分時段供社區使用",
        "impact": "可增加參與機會，但大型活動排期彈性可能降低。"
      }
    ]
  },
  "quiz": [
    {
      "question": "某地多人缺乏運動，如何估算健身課程的付費需求？",
      "options": [
        "先調查預算、上課時段和願意付費的程度",
        "直接把活動不足人數當成付費人數",
        "只參考職業運動員的收入"
      ],
      "answer": 0,
      "explanation": "健康需要並不等於付費需求，還要了解價格、時間和其他參與障礙。"
    },
    {
      "question": "比較兩個場館的使用程度，最需要先核實甚麼？",
      "options": [
        "建築外牆顏色是否相同",
        "統計期間、可用時段和使用率計算方法",
        "只看兩個場館的設計座位數"
      ],
      "answer": 1,
      "explanation": "場館的容量、開放時段及統計口徑可能不同，必須先對齊才能比較。"
    },
    {
      "question": "賽事門票收入增加，但主辦方不一定更賺錢，原因是甚麼？",
      "options": [
        "賽事收入永遠不能支付成本",
        "場租、人手或製作等成本也可能增加",
        "門票收入就是淨利潤"
      ],
      "answer": 1,
      "explanation": "判斷利潤需要合併其他收入、成本及合約安排，不能只看門票收入。"
    },
    {
      "question": "有運動組織採用世界反禁藥規範時，如何判斷個案適用規則？",
      "options": [
        "假設所有國家及所有運動使用完全相同法律",
        "查看所屬組織、賽事規則及相關地區法律",
        "只看健身器材的使用說明"
      ],
      "answer": 1,
      "explanation": "組織規範與政府法律有不同適用範圍，個案要查核具體規則。"
    },
    {
      "question": "巴黎 2024 有 95% 競賽場地是既有或臨時場地，可以得出甚麼結論？",
      "options": [
        "整個賽事沒有碳排放",
        "所有場地都是永久新建設施",
        "新建永久場地比例較低，但仍需評估交通等其他影響"
      ],
      "answer": 2,
      "explanation": "場地類型只是環境評估的一部分，運輸和能源等活動仍有影響。"
    }
  ],
  "sources": [
    {
      "title": "世界衞生組織：2022 年成人體能活動不足估計",
      "url": "https://www.who.int/publications/i/item/9789240096905",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港政府：啟德體育園開幕",
      "url": "https://www.info.gov.hk/gia/general/202503/01/P2025030100504.htm",
      "accessed": "2026-12-03"
    },
    {
      "title": "國際奧委會：數碼化與巴黎奧運 AI 工具",
      "url": "https://www.olympics.com/ioc/olympic-agenda-reforms/digitalisation",
      "accessed": "2026-12-03"
    },
    {
      "title": "世界反運動禁藥組織：2021 年報",
      "url": "https://www.wada-ama.org/sites/default/files/2023-02/wada_ar_2021_en_wv18_16feb2023.pdf",
      "accessed": "2026-12-03"
    },
    {
      "title": "國際奧委會：巴黎 2024 最終報告",
      "url": "https://stillmed.olympics.com/media/Documents/Olympic-Games/Paris-2024/2024-12-IOC-final-report-on-Paris-2024.pdf",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港政府：啟德體育園的體育活動",
      "url": "https://www.info.gov.hk/gia/general/202605/27/P2026052700240.htm",
      "accessed": "2026-12-03"
    },
    {
      "title": "NIKE：2026 財政年度報告",
      "url": "https://investors.nike.com/sec-filings/all-sec-filings/content/0000320187-26-000088/nke-20260531.htm",
      "accessed": "2026-12-03"
    },
    {
      "title": "國際奧委會：巴黎 2024 市場推廣報告",
      "url": "https://stillmed.olympics.com/media/Documents/Olympic-Movement/Partners/IOC-Marketing-Report-Paris-2024.pdf",
      "accessed": "2026-12-03"
    }
  ]
};

window.INDUSTRY_DEEP_DIVE = {
  "id": "tourism",
  "title": "旅遊與酒店",
  "intro": "一次旅行由交通、住宿、資訊和當地服務共同構成；了解各方如何協作，以及旅遊的成本與影響。",
  "sections": [
    {
      "title": "旅程由多個服務組成",
      "objective": "辨認旅客、交通及住宿之間的關係。",
      "paragraphs": [
        "旅客可能透過航空公司、旅行社或網上平台安排交通與住宿。酒店、景點、餐飲及當地交通分別提供服務；旅客遇到問題時，實際負責方取決於訂購安排。",
        "機票、住宿及活動未必同時受同一取消條款約束。比較方案時要看總費用、時間、附加費及變更條件，而不是只比較最初顯示的價格。"
      ],
      "sourceIndices": [
        0,
        1
      ]
    },
    {
      "title": "酒店營運與入住體驗",
      "objective": "說明房務、前台及維修如何合作。",
      "paragraphs": [
        "前台處理訂房和入住資訊，房務準備及清潔客房，維修人員處理設施，營運團隊安排人手及物資。能否提前入住取決於當日客房狀況及政策。",
        "酒店需要平衡客房使用、服務品質和人手成本。房價可能隨日期、需求和條款變化；入住率高也不代表酒店一定盈利，因為仍要支付工資、維修及其他費用。"
      ],
      "sourceIndices": [
        0,
        4
      ]
    },
    {
      "title": "平台、品牌與收入",
      "objective": "分辨酒店品牌、酒店營運者及預訂平台。",
      "paragraphs": [
        "酒店品牌可提供預訂系統、會員計劃及品牌標準，但一間酒店的擁有者和營運者未必與品牌是同一公司。網上平台協助旅客比較，並與住宿供應商建立商業安排。",
        "平台與酒店之間可能有佣金、推廣費或其他合約條款，具體安排各異。旅客需要核實是向誰預訂、何時付款，以及遇到更改時應聯絡哪一方。"
      ],
      "sourceIndices": [
        0,
        1
      ]
    },
    {
      "title": "目的地與職業",
      "objective": "比較旅客體驗與社區承受能力。",
      "paragraphs": [
        "旅遊可為住宿、交通、餐飲和小商戶帶來收入，但人流集中也可能增加交通、環境及居民生活壓力。目的地管理需要考慮時間、地點與不同人的需要。",
        "香港旅遊發展局的職責包括推廣香港及促進旅遊業合作；具體活動與政策隨時期改變。職業包括房務、前台、活動策劃、收入管理和旅遊服務，均涉及溝通和協調。"
      ],
      "sourceIndices": [
        2,
        3,
        5
      ]
    }
  ],
  "diagram": {
    "title": "旅客與服務提供者",
    "kind": "roles",
    "nodes": [
      "旅客",
      "預訂渠道",
      "交通與酒店",
      "當地服務"
    ],
    "caption": "旅客可直接或透過中介預訂，實際合約及責任因安排而異。"
  },
  "realCase": {
    "title": "香港蘭桂坊酒店開幕",
    "date": "2026-11-24",
    "description": "Hilton 公布 The Lan Kwai Fong, Tapestry Collection by Hilton 在香港開幕，展示國際酒店品牌與目的地住宿服務的關聯。公告是公司資訊，不代表所有酒店採用同一營運模式。",
    "sourceIndex": 0
  },
  "scenario": {
    "title": "模擬：比較兩個預訂",
    "prompt": "兩間酒店同價；一間可退款，另一間不可退款但附早餐。旅客可能改期。",
    "options": [
      {
        "label": "評估改期風險、早餐價值和取消條款",
        "impact": "需要花時間比較，但可按旅程變動可能性及總成本選擇。"
      },
      {
        "label": "只看房價並忽略條款",
        "impact": "選擇較快，但改期時可能產生額外損失，早餐價值也未必適合每人。"
      }
    ]
  },
  "quiz": [
    {
      "question": "比較兩個酒店報價時，甚麼可能影響實際成本？",
      "options": [
        "只有房間照片",
        "稅費、取消條款及附加服務",
        "酒店名稱的字數"
      ],
      "answer": 1,
      "explanation": "價格之外，附加費和退改條款會影響實際支付及風險。"
    },
    {
      "question": "有國際品牌的酒店是否必定由該品牌公司擁有？",
      "options": [
        "必定是",
        "必定不是",
        "不一定，擁有、管理及品牌可由不同機構負責"
      ],
      "answer": 2,
      "explanation": "品牌、資產擁有權及營運可能分開，需按個別酒店安排判斷。"
    },
    {
      "question": "旅客抵達時客房仍在清潔，哪兩組人員需要協調？",
      "options": [
        "前台與房務",
        "只靠航空公司",
        "只靠旅客自己改房號"
      ],
      "answer": 0,
      "explanation": "房務掌握客房準備情況，前台需要據此向旅客提供資訊。"
    },
    {
      "question": "一個景點十分擠迫，目的地管理應考慮誰？",
      "options": [
        "只考慮旅客人數",
        "同時考慮旅客、居民與環境",
        "只考慮酒店裝修"
      ],
      "answer": 1,
      "explanation": "人流會影響交通、環境及居民，旅遊管理需要平衡不同需要。"
    },
    {
      "question": "酒店入住率高是否一定盈利？",
      "options": [
        "一定盈利，沒有其他費用",
        "一定虧損",
        "不一定，還要看房價、成本及收入結構"
      ],
      "answer": 2,
      "explanation": "收入取決於房價及銷售，盈利仍需扣除人手、租金、維修等成本。"
    }
  ],
  "sources": [
    {
      "title": "Hilton：香港蘭桂坊酒店開幕",
      "url": "https://stories.hilton.com/releases/the-lan-kwai-fong-tapestry-collection-by-hilton-opens-in-hong-kong",
      "accessed": "2026-12-03"
    },
    {
      "title": "Booking.com：與印度航空合作",
      "url": "https://news.booking.com/air-india-and-bookingcom-partner-to-offer-integrated-booking-experiences-and-exclusive-rewards-to-travellers/",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港旅遊發展局：機構資料",
      "url": "https://www.discoverhongkong.com/eng/hktb/about/corporateinfo.html",
      "accessed": "2026-12-03"
    },
    {
      "title": "聯合國旅遊組織：目的地人流管理",
      "url": "https://tourism-villages.unwto.org/en/news/nurturing-innovation-insights-from-the-sharing-of-good-practices-series-in-rupit/",
      "accessed": "2026-12-03"
    },
    {
      "title": "國際勞工組織：酒店接待員工作職責",
      "url": "https://webapps.ilo.org/ilostat-files/ISCO/newdocs-08-2021/ISCO-08/ISCO-08%20EN%20Vol%201.pdf",
      "accessed": "2026-12-03"
    },
    {
      "title": "聯合國旅遊組織：澳洲西南地區旅遊影響觀察",
      "url": "https://insto.unwto.org/wp-content/uploads/2023/10/2022-2023-Annual-Progress-Report-of-the-Australia-South-West-Sustainable-Tourism-Observatory.pdf",
      "accessed": "2026-12-03"
    }
  ]
};

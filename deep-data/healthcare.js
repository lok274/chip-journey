window.INDUSTRY_DEEP_DIVE = {
  "id": "healthcare",
  "title": "醫療服務",
  "intro": "從基層照護到醫院與社區跟進，了解醫療服務如何協作，以及資源和病人需要之間的取捨。",
  "sections": [
    {
      "title": "基層醫療與連續照護",
      "objective": "解釋基層醫療與專科服務的關係。",
      "paragraphs": [
        "基層醫療是接近社區、可持續接觸的照護，包括健康促進、預防、初步評估及長期病跟進。需要較深入檢查或治療時，醫護可按病情及制度安排轉介。",
        "轉介不等於醫院包辦一切：出院後可能仍要家庭醫生、護理、藥劑和康復服務配合。不同地區的服務可及性和等候時間各異。"
      ],
      "sourceIndices": [
        1,
        2
      ]
    },
    {
      "title": "評估、選擇與共同決定",
      "objective": "說明診療決策為甚麼要考慮個別情況。",
      "paragraphs": [
        "醫護會結合病史、症狀及檢查判斷可能原因；每項檢查都有適用情況，並非做得越多越好。檢查結果也可能有不確定性，需要專業解讀。",
        "討論選項時，醫護應解釋可能好處、風險與不確定性，並了解病人的意願和生活處境。個人治療不能由這份教材決定，實際安排由合資格人員按情況評估。"
      ],
      "sourceIndices": [
        1,
        4
      ]
    },
    {
      "title": "醫療系統如何分工",
      "objective": "辨認醫院、社區及供應鏈的合作。",
      "paragraphs": [
        "醫療需要臨床人員、藥物及器材供應、資訊系統、設施工程和行政支援。醫院可提供急症和專科服務；社區服務有助病人在日常生活中獲得跟進。",
        "公共、私人及非牟利機構的資金和服務安排可能不同。增加設備未必立即增加服務：還要有合資格人手、訓練、維修及足夠空間，才能安全運作。"
      ],
      "sourceIndices": [
        0,
        2,
        5
      ]
    },
    {
      "title": "資料、資源與職業",
      "objective": "比較醫療資料共享的好處與風險。",
      "paragraphs": [
        "病歷能幫助不同團隊了解用藥和既往檢查，減少資訊斷層；但資料不完整或過時也可能造成錯誤，因此記錄及交接要核對。",
        "病歷含敏感資料，應按適用規則和工作需要限制存取。除醫生、護士和治療師，還需要醫務資訊、品質管理及設施工程等人才；技術支援不能代替臨床判斷。"
      ],
      "sourceIndices": [
        1,
        3
      ]
    }
  ],
  "diagram": {
    "title": "一次照護可能涉及的合作",
    "kind": "roles",
    "nodes": [
      "病人",
      "基層醫療",
      "醫院專科",
      "社區支援"
    ],
    "caption": "各方可按需要互相轉介與溝通；不是每個人都要經過全部服務。"
  },
  "realCase": {
    "title": "香港應急醫院設施改善",
    "date": "2026-10-15",
    "description": "香港醫院管理局宣布中央援建應急醫院由 2026 年 10 月 20 日起進行設施改善，工程期間暫停服務，原計劃於 2027 年首季完成。這說明醫療服務也依賴設施保養；公告是當時的計劃，不保證其後進度。",
    "sourceIndex": 0
  },
  "scenario": {
    "title": "模擬：慢性病覆診安排",
    "prompt": "一位病人行動不便，需要定期跟進。團隊要怎樣安排？",
    "options": [
      {
        "label": "每次都安排遠距離到醫院",
        "impact": "醫院可集中專科資源，但交通負擔可能令覆診困難；是否需要醫院檢查仍須看病情。"
      },
      {
        "label": "評估能否由社區及專科協作",
        "impact": "可減少部分交通負擔，但需要交接資訊和合資格人員評估，並非所有檢查都能在社區完成。"
      }
    ]
  },
  "quiz": [
    {
      "question": "病人需要專科意見後，基層醫療是否再無角色？",
      "options": [
        "是，所有後續工作必須由專科處理",
        "不一定，仍可能協助持續照護和轉介後跟進",
        "只要有病歷便無需照護"
      ],
      "answer": 1,
      "explanation": "照護可由基層、專科和社區按需要協作；實際安排取決於病情與制度。"
    },
    {
      "question": "某檢查費用高而且可能有風險，應怎樣決定？",
      "options": [
        "專業人員根據病情、好處及風險評估",
        "所有人都應做同一檢查",
        "只要費用高便必定更準確"
      ],
      "answer": 0,
      "explanation": "檢查是否必要取決於個別病情、可能收益及風險；價格不是唯一判斷。"
    },
    {
      "question": "兩個部門共享病歷時，甚麼做法較合適？",
      "options": [
        "讓所有人永久無限制存取",
        "完全不檢查資料是否正確",
        "按工作需要授權並核對資料"
      ],
      "answer": 2,
      "explanation": "共享可改善交接，但必須保護私隱，並注意資料完整及準確。"
    },
    {
      "question": "醫院買了新設備，為何不能假定服務立即增加？",
      "options": [
        "設備不需要其他配套",
        "仍需合資格人手、訓練、維修及空間",
        "醫療服務只取決於裝修"
      ],
      "answer": 1,
      "explanation": "設備需要人員及設施支援，才能轉化成安全可靠的服務。"
    },
    {
      "question": "解釋治療方案時，甚麼有助共同決定？",
      "options": [
        "說明選項、風險及不確定性並聆聽意願",
        "只要求病人選最便宜方案",
        "保證每個人結果都一樣"
      ],
      "answer": 0,
      "explanation": "病情、價值和生活處境各異；理解選項及其限制有助參與決定。"
    }
  ],
  "sources": [
    {
      "title": "香港醫管局：應急醫院改善工程公告",
      "url": "https://www.ha.org.hk/HAConnect/en/WhatIsNew/Details/1738?fontsize=medium",
      "accessed": "2026-12-03"
    },
    {
      "title": "世界衛生組織：理解基層醫療",
      "url": "https://www.who.int/europe/news-room/questions-and-answers/item/questions-and-answers-understanding-primary-health-care",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港醫院管理局：機構簡介",
      "url": "https://www.ha.org.hk/haho/ho/cc/v3/abtus_intro-txt-en_8.htm",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港醫健通：資料保安與私隱",
      "url": "https://www.ehealth.gov.hk/en/whats-ehealth/security-and-privacy.html",
      "accessed": "2026-12-03"
    },
    {
      "title": "世界衛生組織：病人參與安全照護",
      "url": "https://www.who.int/campaigns/world-patient-safety-day/2023/practical-advice-for-stakeholders",
      "accessed": "2026-12-03"
    },
    {
      "title": "世界衛生組織：醫療設備存貨和維修管理",
      "url": "https://www.who.int/publications-detail-redirect/9789241501392",
      "accessed": "2026-12-03"
    }
  ]
};

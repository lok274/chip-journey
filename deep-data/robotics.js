window.INDUSTRY_DEEP_DIVE = {
  "id": "robotics",
  "title": "機械人與自動化",
  "intro": "理解機械人如何感知、判斷及行動，並分析導入實際工作時的條件。",
  "sections": [
    {
      "title": "感知與控制",
      "objective": "解釋感測、控制和執行之間的關係",
      "paragraphs": [
        "機械人以感測器取得位置、影像或力等資訊，控制系統根據目標決定動作，馬達等執行器再驅動機構。感測誤差或延遲會影響動作結果。",
        "開環控制不直接用輸出修正動作；閉環控制會根據回饋調整，但也要處理量測誤差及系統限制。不同機械人不一定使用同樣感測器或 AI 模型。"
      ],
      "sourceIndices": [
        3
      ]
    },
    {
      "title": "環境與安全",
      "objective": "分析真實環境為何增加難度",
      "paragraphs": [
        "固定工廠路徑可事先設計；在有人走動、物件位置變化或反光的環境，感測和動作需要面對更多不確定性。訓練或模擬成功並不保證現場一定可靠。",
        "導入前應評估碰撞、夾傷及人機協作等風險，並按用途和所在地採用適當安全措施。測試須涵蓋異常、停止、維護及現場人員操作。"
      ],
      "sourceIndices": [
        3,
        4
      ]
    },
    {
      "title": "導入與成本",
      "objective": "比較初期投資和長期維護",
      "paragraphs": [
        "機械人項目除機器價格外，還包括夾具、整合、改造、培訓、維修和停機成本。產量或節省時間只是收益的一部分，仍需考慮品質及作業變動。",
        "高重複且環境穩定的工作較容易規劃自動化；少量多款的任務可能需要更靈活的設計。企業應以小規模測試比較預期與實際效果。"
      ],
      "sourceIndices": [
        4
      ]
    },
    {
      "title": "分工與職業",
      "objective": "認識跨專業合作",
      "paragraphs": [
        "機械工程師處理結構和動力，電子與控制工程師處理感測及驅動，軟件團隊負責控制和整合；現場操作者提供工作流程與安全需求。",
        "良好導入不只看機械人能否完成一次動作，還包括人員培訓、異常處理、維護資源及改變工作內容的影響。"
      ],
      "sourceIndices": [
        0,
        4
      ]
    }
  ],
  "diagram": {
    "title": "機械人工作循環",
    "kind": "flow",
    "nodes": [
      "環境與目標",
      "感測",
      "控制判斷",
      "動作與回饋"
    ],
    "caption": "回饋會再次影響判斷，並非一次完成後便不用檢查。"
  },
  "realCase": {
    "title": "香港具身智能應用訓練場",
    "date": "2026-10-15",
    "description": "香港生產力促進局轄下 FLAIR 宣布成立具身智能國際應用訓練場，提供技術訓練及場景驗證；成立平台不代表所有技術已在所有場景成熟運作。",
    "sourceIndex": 0
  },
  "scenario": {
    "title": "倉庫搬運的選擇",
    "prompt": "模擬情境：倉庫通道狹窄，貨物種類及擺放常有變化。",
    "options": [
      {
        "label": "先以限定區域試行並評估安全及異常",
        "impact": "前期需要測試與培訓，但有助了解環境適配及與員工協作的問題。"
      },
      {
        "label": "立即讓機械人在整個倉庫無限制運作",
        "impact": "可能較快擴大範圍，但尚未了解碰撞、停機和環境變化風險。"
      }
    ]
  },
  "quiz": [
    {
      "question": "閉環控制的特點是甚麼？",
      "options": [
        "根據輸出或環境回饋調整動作",
        "絕不使用感測器",
        "任何誤差都自動消失"
      ],
      "answer": 0,
      "explanation": "閉環利用回饋修正，但感測精度、延遲和控制設計仍影響效果。"
    },
    {
      "question": "機械人在模擬中成功，是否一定在現場成功？",
      "options": [
        "一定，所有現場與模擬相同",
        "不一定，現場可能有不同物件、干擾和人員",
        "一定，只要外形相同"
      ],
      "answer": 1,
      "explanation": "真實環境可能與訓練資料和模擬不同，需在可控條件下驗證。"
    },
    {
      "question": "評估自動化投資時除設備價錢還要考慮甚麼？",
      "options": [
        "只看宣傳影片",
        "不需考慮停機",
        "整合、培訓、維修和安全成本"
      ],
      "answer": 2,
      "explanation": "設備只是總成本的一部分，導入和維持運作也需要資源。"
    },
    {
      "question": "環境經常改變時，為甚麼可能更難自動化？",
      "options": [
        "感測和控制需應付位置與條件變化",
        "因機械人沒有任何零件",
        "因改變只會令價格下降"
      ],
      "answer": 0,
      "explanation": "環境不確定性會影響定位、抓取與安全，需針對場景測試。"
    },
    {
      "question": "導入機械人前安全工作應何時開始？",
      "options": [
        "發生事故後才考慮",
        "設計和試行時已需評估並建立應變措施",
        "只由顧客單方面決定"
      ],
      "answer": 1,
      "explanation": "及早識別危險、設計控制與培訓，有助降低部署風險。"
    }
  ],
  "sources": [
    {
      "title": "香港生產力局：具身智能應用訓練場",
      "url": "https://www.hkpc.org/en/about-us/media-centre/press-releases/2026/flair-launch-hk-first-embodied-ai-international-applications-hub?template=hkpc_text",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港生產力局：智能自動化研究",
      "url": "https://www.hkpc.org/en/support-resource/support-centres/hk-joint-research-lab-for-applications-of-intelligent-automation-technology",
      "accessed": "2026-12-03"
    },
    {
      "title": "國際機械人聯合會：機械人歷史",
      "url": "https://ifr.org/robot-history",
      "accessed": "2026-12-03"
    },
    {
      "title": "NIST：機械人感測效能",
      "url": "https://www.nist.gov/programs-projects/perception-performance-robotic-systems",
      "accessed": "2026-12-03"
    },
    {
      "title": "NIST：機械人與製造自動化",
      "url": "https://www.nist.gov/mep/robotics-and-manufacturing-automation",
      "accessed": "2026-12-03"
    }
  ]
};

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
      "question": "機械臂按固定指令移動，物件位置略變後抓取失敗。哪個改善方向可考慮？",
      "options": [
        "加入位置回饋並按量測結果調整，同時測試誤差",
        "假設物件永遠回到原位，不再測試",
        "只提升馬達功率而不量度位置"
      ],
      "answer": 0,
      "explanation": "閉環可使用回饋調整，但感測誤差與控制限制仍須驗證。"
    },
    {
      "question": "機械人在模擬中能抓取物件，現場物件會反光及變位。應如何部署？",
      "options": [
        "直接視模擬結果為現場性能保證",
        "在受控現場條件下測試差異和安全措施",
        "只確認機械人外形與模擬相同"
      ],
      "answer": 1,
      "explanation": "現場可能有反光、位置和人員差異，模擬成功不保證現場可靠。"
    },
    {
      "question": "企業比較自動化方案時，除了機器售價還要計甚麼？",
      "options": [
        "只計宣傳影片的製作費",
        "假設導入後沒有維護成本",
        "夾具、整合、培訓、維修、停機及安全費用"
      ],
      "answer": 2,
      "explanation": "設備只是總成本一部分，整合及持續運作均需要資源。"
    },
    {
      "question": "倉庫通道的人流及貨物位置經常改變，為甚麼較難自動化？",
      "options": [
        "感測、定位和控制需應付環境變化及人員安全",
        "因變動必然代表沒有任何機械設備可用",
        "因貨物位置變動只影響購買價格"
      ],
      "answer": 0,
      "explanation": "環境不確定性會影響定位、動作與安全，須按場景驗證。"
    },
    {
      "question": "機械人上線後要進行維修，團隊何時規劃停止及異常處理？",
      "options": [
        "待第一次事故後才開始規劃",
        "在設計和試行前已評估，並持續更新程序",
        "只在產品宣傳完成後評估"
      ],
      "answer": 1,
      "explanation": "及早評估並培訓有助減少維修及操作風險，仍需按實際情況檢討。"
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

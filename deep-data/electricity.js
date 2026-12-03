window.INDUSTRY_DEEP_DIVE = {
  "id": "electricity",
  "title": "深入認識電力供應",
  "intro": "從電源、電網到供需平衡，認識支撐日常生活的電力系統。不同地方的市場與監管安排並不相同。",
  "sections": [
    {
      "title": "一、從功率到電量",
      "objective": "分辨瞬間功率與一段時間的電能",
      "paragraphs": [
        "功率描述能量使用或輸出的快慢，常用千瓦或兆瓦。電量描述一段時間內的能源，常用千瓦時或兆瓦時。",
        "例如 1 千瓦設備連續運作 2 小時，使用約 2 千瓦時；實際情況仍須考慮設備的運作功率是否改變。"
      ],
      "sourceIndices": [
        0
      ]
    },
    {
      "title": "二、電網如何把電送到用戶",
      "objective": "理解發電、輸電與配電的分工",
      "paragraphs": [
        "發電設施把其他形式的能源轉為電能；變壓器再按電網設計改變交流電壓，輸電網把電力送往不同區域。",
        "配電網經變電及保護設施把電力分送用戶。具體電壓層級和企業分工因地區而異，並非每一站都是發電廠。"
      ],
      "sourceIndices": [
        0
      ]
    },
    {
      "title": "三、供需平衡與可靠性",
      "objective": "理解即時調度與系統限制",
      "paragraphs": [
        "供電與需求會隨時間改變，發電、需求調節、儲能和電網互聯可在不同情況下協助調節。",
        "規劃者需考慮高峰需求、設備檢修和燃料供應，也要看儲能能持續供電多久；單一設備不足以保證永不斷電。"
      ],
      "sourceIndices": [
        0
      ]
    },
    {
      "title": "四、評估轉型的取捨",
      "objective": "同時考慮成本、排放與燃料供應",
      "paragraphs": [
        "天然氣聯合循環發電可利用燃氣輪機排出的熱再產生電力；天然氣仍是化石燃料，燃燒時仍有碳排放。",
        "比較電源時，除設備容量和燃料價格，也應考慮實際發電量、系統可靠性、上下游排放以及各地監管要求。"
      ],
      "sourceIndices": [
        1
      ]
    }
  ],
  "diagram": {
    "kind": "roles",
    "title": "產業分工",
    "nodes": [
      "能源與燃料供應",
      "發電企業",
      "輸電及配電營運者",
      "調度及用戶"
    ],
    "caption": "各環節互相配合；實際分工及路徑依地區而異。"
  },
  "realCase": {
    "title": "龍鼓灘 D2 天然氣機組",
    "date": "2024-04",
    "description": "中電報告指龍鼓灘 D2 聯合循環天然氣發電機組於 2024 年 4 月投入運作。這是已發生的機組投運，不代表天然氣發電零排放。",
    "sourceIndex": 1
  },
  "scenario": {
    "title": "炎熱天氣用電上升",
    "prompt": "假設你負責電力供應規劃，如何應對供應風險？這是教學情境，並非真實項目決策。",
    "options": [
      {
        "label": "提早協調可用電源及需求",
        "impact": "有助處理高峰，但需預測和協調成本。"
      },
      {
        "label": "忽略預測，等供應不足才處理",
        "impact": "前期工作較少，但系統應變餘地可能變小。"
      }
    ]
  },
  "quiz": [
    {
      "question": "兩千瓦設備運作三小時，電量約為多少？",
      "options": [
        "六千瓦時",
        "六千瓦",
        "三千伏"
      ],
      "answer": 0,
      "explanation": "電量等於功率乘以使用時間；兩千瓦乘三小時為六千瓦時。"
    },
    {
      "question": "輸電前升壓的一個原因是甚麼？",
      "options": [
        "減少同等功率下的線路電流及損耗",
        "創造額外電能",
        "使電力無需電網"
      ],
      "answer": 0,
      "explanation": "升壓有助降低同等功率下的電流，因而減少電阻損耗。"
    },
    {
      "question": "聯合循環發電的特點是甚麼？",
      "options": [
        "利用燃氣輪機排出的熱再發電",
        "把天然氣變成可再生能源",
        "不產生任何排放"
      ],
      "answer": 0,
      "explanation": "聯合循環利用排熱提高能源利用，但天然氣仍是化石燃料。"
    },
    {
      "question": "儲能能否無限時間供電？",
      "options": [
        "不能，須看容量和放電功率",
        "可以，不受容量影響",
        "儲能不需要充電"
      ],
      "answer": 0,
      "explanation": "儲能受容量、功率及運作狀態限制，需配合整個系統。"
    },
    {
      "question": "不同地方的電力市場可直接視為一樣嗎？",
      "options": [
        "不能，應看當地制度和分工",
        "可以，所有地區均一樣",
        "只須看公司名稱"
      ],
      "answer": 0,
      "explanation": "市場與監管的設計因地方而異，應按本地制度分析。"
    }
  ],
  "sources": [
    {
      "title": "美國能源資訊署：電力如何送到用戶",
      "url": "https://www.eia.gov/energyexplained/electricity/delivery-to-consumers.php",
      "accessed": "2026-12-03"
    },
    {
      "title": "中電：2024 年可持續發展報告，淨零轉型",
      "url": "https://sustainability.clpgroup.com/en/2024/our-sustainability-agenda/net-zero-transition",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港海上液化天然氣接收站資料",
      "url": "https://www.clpgroup.com/content/dam/clp-group/channels/media/document/embedded_pdfs_en/20230921_HKOLNG%20Terminal_FactSheet_en.pdf",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港政府：2019 年可再生能源立法會答覆",
      "url": "https://www.info.gov.hk/gia/general/201910/23/P2019102300390p.htm",
      "accessed": "2026-12-03"
    }
  ]
};

window.INDUSTRY_DEEP_DIVE = {
  "id": "networks",
  "title": "通訊網絡",
  "intro": "從封包傳遞到網絡經營，理解資料如何跨網絡到達目的地。",
  "sections": [
    {
      "title": "封包與協定",
      "objective": "說明封包、地址及共同規則",
      "paragraphs": [
        "網絡把資料分成封包，按地址在多個設備及網絡之間傳遞。協定是一組約定，讓不同廠商設備知道如何表示、傳送和處理資訊。",
        "互聯網不等於萬維網：互聯網連接網絡，網頁是其上的一類服務。資料可能沿不同路徑傳送，網絡設備及接收端須處理延遲、遺失或重複。"
      ],
      "sourceIndices": [
        3
      ]
    },
    {
      "title": "連線與效能",
      "objective": "分辨頻寬、延遲與可靠性",
      "paragraphs": [
        "頻寬可理解為單位時間可傳送資料的能力，延遲是資料往返或單程所需時間；兩者不同，高頻寬不一定令互動遊戲的延遲低。",
        "Wi-Fi、光纖和流動網絡各有覆蓋、部署和干擾限制。使用者體驗還受訊號、網絡擁塞、伺服器和終端設備影響，不可只看廣告速度。"
      ],
      "sourceIndices": [
        4,
        3
      ]
    },
    {
      "title": "網絡角色與互連",
      "objective": "理解營運商、設備與服務商",
      "paragraphs": [
        "電訊營運商建設和維護網絡，設備商供應天線、交換器或路由器，內容及雲端服務商提供應用；互連協議讓不同網絡交換流量。",
        "光纖、基站、電力、維修及頻譜安排都帶來成本。網絡需在容量、覆蓋和故障韌性之間取捨；兩條備援線路若共用電纜等設施，可能因同一故障同時中斷。不同地區的牌照及政策亦不相同。"
      ],
      "sourceIndices": [
        2,
        3
      ]
    },
    {
      "title": "安全與職業",
      "objective": "認識通訊保護及工程工作",
      "paragraphs": [
        "加密可保護傳輸中的部分資料，但仍需核實對方身份及保護端點。網絡工程師設計連接和排除故障，安全及營運團隊監察服務並處理事件。",
        "例如一個網站慢，先區分本地 Wi-Fi、營運商路徑還是網站伺服器的問題，再量度延遲和遺失。單次測速不能說明所有時間和所有服務的表現。"
      ],
      "sourceIndices": [
        5,
        3
      ]
    }
  ],
  "diagram": {
    "title": "跨網絡傳遞",
    "kind": "flow",
    "nodes": [
      "裝置",
      "本地網絡",
      "互聯網路徑",
      "目標服務"
    ],
    "caption": "資料經多個網絡傳遞；實際路徑及設備可能不同。"
  },
  "realCase": {
    "title": "ARPANET 轉用 TCP/IP",
    "date": "1983-01-01",
    "description": "互聯網協會記錄，ARPANET 在 1983 年 1 月 1 日轉用 TCP/IP；共同協定使連接的電腦能以一致方式交換資料。",
    "sourceIndex": 0
  },
  "scenario": {
    "title": "校園網絡改善",
    "prompt": "模擬情境：一間學校的視像課經常卡頓，校方正考慮改善。",
    "options": [
      {
        "label": "先量度不同地點與時段的延遲、訊號和使用量",
        "impact": "需要調查時間，但可先找出瓶頸，避免把預算用在錯誤環節。"
      },
      {
        "label": "只購買標稱速度最高的套餐",
        "impact": "可能改善外網容量，但若問題在室內訊號或伺服器，效果可能有限。"
      }
    ]
  },
  "quiz": [
    {
      "question": "視像通話畫面清晰但對話延遲，應先怎樣檢查？",
      "options": [
        "提高畫面解析度便可改善回應時間",
        "分開量度路徑延遲與頻寬，不能只看下載速度",
        "把頻寬和延遲視為同一指標"
      ],
      "answer": 1,
      "explanation": "頻寬和延遲量度不同特性，路徑、設備及擁塞可影響互動。"
    },
    {
      "question": "網絡測速正常但一個網站載入慢，怎樣縮小問題範圍？",
      "options": [
        "立即判定手機型號是唯一原因",
        "只比較網絡月費",
        "比較其他網站、本地網絡及目標服務"
      ],
      "answer": 2,
      "explanation": "比較多個環節有助辨認裝置、路徑或目標服務的問題。"
    },
    {
      "question": "兩廠商設備均支援同一協定，但無法交換資料，應如何判斷？",
      "options": [
        "仍需檢查版本、地址及設定",
        "共同協定保證所有設定必定相容",
        "先判定兩部設備均已損壞"
      ],
      "answer": 0,
      "explanation": "協定提供共同規則，版本及設定不符仍可能造成失敗。"
    },
    {
      "question": "兩條備援線路共用地下電纜，甚麼風險仍存在？",
      "options": [
        "兩條線一定沒有共同風險",
        "共同物理路徑損壞時兩條線可能同時中斷",
        "只需比較兩條線的顏色"
      ],
      "answer": 1,
      "explanation": "表面不同的線路若共用設施，單一事故仍可能影響兩者。"
    },
    {
      "question": "網站已加密，但員工登入冒充網站，這說明甚麼？",
      "options": [
        "加密必然代表對方是正確機構",
        "加密會自動撤銷錯誤付款",
        "加密之外仍須核實對方及保護端點"
      ],
      "answer": 2,
      "explanation": "加密保護傳輸，但使用者仍可能連到錯誤對象或使用受感染裝置。"
    }
  ],
  "sources": [
    {
      "title": "Internet Society：ARPANET 轉用 TCP/IP",
      "url": "https://www.internetsociety.org/news/press-releases/2013/new-years-day-marks-30th-anniversary-of-major-milestone-for-global-internet/",
      "accessed": "2026-12-03"
    },
    {
      "title": "Internet Society：互聯網歷史",
      "url": "https://www.internetsociety.org/internet/history-internet/brief-history-internet-related-networks/",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港通訊事務管理局：通訊歷程",
      "url": "https://www.ofca.gov.hk/en/news_info/milestones/index.html",
      "accessed": "2026-12-03"
    },
    {
      "title": "Cloudflare：互聯網如何運作",
      "url": "https://www.cloudflare.com/en-ca/learning/network-layer/how-does-the-internet-work/",
      "accessed": "2026-12-03"
    },
    {
      "title": "Cloudflare：網絡延遲",
      "url": "https://www.cloudflare.com/en-ca/learning/performance/glossary/what-is-latency/",
      "accessed": "2026-12-03"
    },
    {
      "title": "NIST：網絡安全基礎",
      "url": "https://www.nist.gov/itl/smallbusinesscyber/cybersecurity-basics",
      "accessed": "2026-12-03"
    }
  ]
};

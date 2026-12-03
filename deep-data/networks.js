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
        "光纖、基站、電力、維修及頻譜安排都帶來成本。網絡需在容量、覆蓋和故障韌性之間取捨；不同地區的牌照及政策亦不相同。"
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
      "question": "高頻寬是否一定代表低延遲？",
      "options": [
        "不一定，兩者量度不同特性",
        "一定，因頻寬與距離相同",
        "一定，因所有路徑相同"
      ],
      "answer": 0,
      "explanation": "頻寬是傳輸能力，延遲是時間；路徑、擁塞和設備均可能影響延遲。"
    },
    {
      "question": "互聯網與萬維網有甚麼分別？",
      "options": [
        "兩者完全相同",
        "互聯網連接網絡，網頁是其上一類服務",
        "網頁只可在沒有網絡時使用"
      ],
      "answer": 1,
      "explanation": "萬維網使用網絡傳送網頁，但互聯網亦可支援其他服務。"
    },
    {
      "question": "多個設備使用共同通訊協定的好處是甚麼？",
      "options": [
        "保證所有廠商的設備沒有故障",
        "令所有網絡速度相同",
        "不同設備可按共同規則交換資訊"
      ],
      "answer": 2,
      "explanation": "協定為資訊格式和處理方法提供共同規則，仍需要相容設定。"
    },
    {
      "question": "網站載入緩慢時，較合理的調查是甚麼？",
      "options": [
        "只責怪使用者手機",
        "分別檢查本地訊號、路徑及目標服務",
        "只比較月費"
      ],
      "answer": 1,
      "explanation": "延遲可能來自不同環節，需量度和比較才能定位。"
    },
    {
      "question": "加密傳輸是否使所有網絡風險消失？",
      "options": [
        "是，任何人都不需驗證身分",
        "是，端點一定安全",
        "不是，仍需核實對方及保護端點"
      ],
      "answer": 2,
      "explanation": "加密是其中一項保護，錯誤對象、受感染裝置及設定仍有風險。"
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

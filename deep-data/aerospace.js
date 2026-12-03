window.INDUSTRY_DEEP_DIVE = {
  "id": "aerospace",
  "title": "航空與衛星",
  "intro": "理解飛行、任務設計及安全如何連接航空與航天產業。",
  "sections": [
    {
      "title": "飛行與運動",
      "objective": "區分航空器及太空任務",
      "paragraphs": [
        "飛機在大氣中飛行，機翼與空氣流動產生升力；設計仍須同時考慮重力、推力和阻力。氣流、重量及速度改變時，飛行狀態也會改變。",
        "衛星在太空中沿軌道運動，仍受重力影響；不是離開地面後便沒有重力。軌道高度、任務、燃料及通訊範圍共同影響設計。"
      ],
      "sourceIndices": [
        4,
        1
      ]
    },
    {
      "title": "任務與系統",
      "objective": "理解可靠系統的組成",
      "paragraphs": [
        "航空器及衛星由結構、電力、控制、通訊和任務設備等系統組成；每個部分需要介面協調。任務需求決定載荷、重量、功耗及測試方法。",
        "單一零件合格並不代表整體一定可運行。團隊需要檢查整合後的振動、溫度、軟件及通訊表現，並安排在地面驗證及操作程序。"
      ],
      "sourceIndices": [
        3,
        0
      ]
    },
    {
      "title": "營運與安全",
      "objective": "分析維修及任務風險",
      "paragraphs": [
        "航空公司、製造商、維修及機場等機構各有分工；飛機需按適用規定及實際情況檢查維護。太空任務亦須考慮火箭、地面站和任務中斷的風險。",
        "工程取捨包括安全、重量、燃料、可靠性與成本。冗餘設計可能增加可靠性，也會增加重量或複雜度，是否適合需按任務分析。"
      ],
      "sourceIndices": [
        5,
        3
      ]
    },
    {
      "title": "職業與跨行業",
      "objective": "認識研發和操作角色",
      "paragraphs": [
        "航空工程師、維修人員、飛行及地面操作團隊需協調；衛星系統還涉及資料分析、通訊和任務規劃。不同職位的資格及牌照取決於地區。",
        "衛星資料可用於通訊、天氣或觀測，但資料覆蓋、解析度和使用條款各有差異。使用結果時要了解其時間與不確定性。"
      ],
      "sourceIndices": [
        2,
        3
      ]
    }
  ],
  "diagram": {
    "title": "太空任務系統",
    "kind": "roles",
    "nodes": [
      "任務設計",
      "運載與航天器",
      "地面控制",
      "資料使用者"
    ],
    "caption": "各環節互相依賴；不同任務的設備及合作方式不同。"
  },
  "realCase": {
    "title": "阿波羅 11 號任務",
    "date": "1969-07-20",
    "description": "NASA 記錄阿波羅 11 號於 1969 年 7 月登月；任務涉及登月艙、指令及服務艙與地面控制協作，顯示系統整合的重要性。",
    "sourceIndex": 0
  },
  "scenario": {
    "title": "衛星設計決定",
    "prompt": "模擬情境：團隊設計一顆資源有限的小型觀測衛星。",
    "options": [
      {
        "label": "加入所有想要的儀器而不計重量與電力",
        "impact": "功能可能增加，但可能超過運載、電力或通訊限制。"
      },
      {
        "label": "按任務目標排序儀器並檢查重量及功耗",
        "impact": "可能放棄部分功能，但有助確保整體系統能完成主要任務。"
      }
    ]
  },
  "quiz": [
    {
      "question": "衛星在軌道上是否完全不受重力影響？",
      "options": [
        "不是，軌道運動仍受重力影響",
        "是，太空所有地方沒有重力",
        "只在地球表面有重力"
      ],
      "answer": 0,
      "explanation": "衛星軌道涉及重力與運動，並非完全不受重力影響。"
    },
    {
      "question": "為何需要系統整合測試？",
      "options": [
        "因單一零件正常就一定能互相配合",
        "檢查組件之間的介面與整體表現",
        "只為改善外觀"
      ],
      "answer": 1,
      "explanation": "組件需協調電力、通訊、軟件和結構；互相干擾可能造成問題。"
    },
    {
      "question": "為何冗餘設計不一定越多越好？",
      "options": [
        "因冗餘一定令安全變差",
        "因安全完全不用分析",
        "可能增加重量和複雜度，須按任務取捨"
      ],
      "answer": 2,
      "explanation": "備用設計有助處理故障，但其成本及其他影響亦需評估。"
    },
    {
      "question": "飛機維修應根據甚麼？",
      "options": [
        "按適用規定、維修計劃及實際狀況",
        "只看乘客數量",
        "只在完全停止運作後處理"
      ],
      "answer": 0,
      "explanation": "航空安全依賴有計劃的檢查、記錄和符合適用要求的維修。"
    },
    {
      "question": "太空任務增加載荷前應檢查甚麼？",
      "options": [
        "只看儀器顏色",
        "重量、功耗、任務需求及通訊限制",
        "不用考慮運載能力"
      ],
      "answer": 1,
      "explanation": "航天器資源有限，新增設備可能影響其他系統及發射安排。"
    }
  ],
  "sources": [
    {
      "title": "NASA：阿波羅 11 號任務概覽",
      "url": "https://www.nasa.gov/missions/apollo/apollo-11-mission-overview/",
      "accessed": "2026-12-03"
    },
    {
      "title": "NASA：太空時代的開始",
      "url": "https://www.nasa.gov/history/dawn-of-the-space-age/",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港理工大學：探月相機指向系統",
      "url": "https://www.polyu.edu.hk/rio/research-highlight/impact-stories/im0020/?sc_lang=en",
      "accessed": "2026-12-03"
    },
    {
      "title": "NASA：航天器系統與子系統",
      "url": "https://science.nasa.gov/learn/basics-of-space-flight/chapter11-1/",
      "accessed": "2026-12-03"
    },
    {
      "title": "NASA：飛機四種作用力",
      "url": "https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/four-forces-on-an-airplane/",
      "accessed": "2026-12-03"
    },
    {
      "title": "美國聯邦航空局：航空維修手冊",
      "url": "https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/FAA-H-8083-31B_Aviation_Maintenance_Technician_Handbook.pdf",
      "accessed": "2026-12-03"
    }
  ]
};

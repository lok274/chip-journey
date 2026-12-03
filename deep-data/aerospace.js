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
      "question": "衛星能持續繞地球運行，是否代表它不受重力？",
      "options": [
        "不是，軌道運動仍涉及重力與運動",
        "是，只要離開大氣便沒有重力",
        "只有落回地面時才受重力"
      ],
      "answer": 0,
      "explanation": "衛星在軌道仍受重力影響，不能把軌道運動誤解為沒有重力。"
    },
    {
      "question": "通訊設備和電力設備單獨測試均合格，為何仍要整合測試？",
      "options": [
        "單件合格已保證互相不干擾",
        "要檢查電力、訊號及介面的整體配合",
        "整合測試只用來檢查外觀"
      ],
      "answer": 1,
      "explanation": "系統間可能互相干擾或接口不符，個別測試不能代替整體驗證。"
    },
    {
      "question": "衛星加入備用設備可降低某些故障影響，但決策時還要看甚麼？",
      "options": [
        "只看備用零件的顏色",
        "假設備用設備越多一定越安全",
        "額外重量、功耗、成本及複雜度"
      ],
      "answer": 2,
      "explanation": "冗餘可能改善可靠性，但也增加資源需求，須按任務分析。"
    },
    {
      "question": "航班排期緊張時，維修團隊如何處理檢查？",
      "options": [
        "按適用規定和維修計劃安排並記錄",
        "只根據航班客量決定是否檢查",
        "等設備完全失效才考慮維修"
      ],
      "answer": 0,
      "explanation": "維修須符合適用規定及計劃，不能只用時間壓力取代安全判斷。"
    },
    {
      "question": "衛星新增一個觀測儀器前，為何要比較整體資源？",
      "options": [
        "儀器增加後其他系統必定不受影響",
        "儀器重量和用電可能影響載荷、通訊及其他設備",
        "只須確認儀器顏色與衛星一致"
      ],
      "answer": 1,
      "explanation": "航天器的重量、電力及通訊有限，新增載荷需要系統整合評估。"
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

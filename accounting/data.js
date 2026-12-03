window.SECTOR_DATA = {
  "id": "accounting",
  "name": "會計與審計",
  "heroLine1": "一份財務報告，",
  "heroLine2": "如何建立信任？",
  "heroDescription": "從記錄交易到編製報告、獨立審計及決策，探索會計與審計的不同角色。",
  "concepts": [
    {
      "name": "會計",
      "description": "按適用準則識別、記錄及呈報經濟活動。",
      "tag": "記錄與報告"
    },
    {
      "name": "審計",
      "description": "獨立審計師按準則取得證據，對財務報表發表意見。",
      "tag": "獨立核證"
    },
    {
      "name": "內部控制",
      "description": "組織為減少風險、保護資產及提高資料可靠性而設的程序。",
      "tag": "管理"
    }
  ],
  "flow": [
    "識別經濟交易",
    "分類與記錄",
    "核對與內部控制",
    "編製財務報表",
    "獨立審計與證據",
    "使用報告與改善"
  ],
  "flowMode": "topics",
  "categories": [
    "全部",
    "會計與報告",
    "審計與風險",
    "科技與管理"
  ],
  "steps": [
    {
      "title": "識別經濟交易",
      "subtitle": "活動與憑證",
      "summary": "企業先確認交易的性質、金額、日期及相關憑證。",
      "action": "識別交易",
      "detail": [
        "發票、收據及合約可為記錄提供依據，但應核對其內容。",
        "並非所有現金流都直接等於收入或費用。",
        "記錄方式須配合適用準則及交易實質。"
      ],
      "industry": "會計文員與財務會計師等角色按工作範圍協作；實際分工依機構與情況而異。",
      "quiz": {
        "question": "記錄交易前應先核對甚麼？",
        "options": [
          "交易內容及相關憑證",
          "只核對是否已付款",
          "只核對供應商名稱"
        ],
        "answer": 0,
        "explanation": "憑證可協助核對交易性質、金額及日期，也為日後追查和審核保留依據。"
      },
      "visual": {
        "before": "活動：準備了解",
        "after": "憑證：已探索",
        "beforeSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#4c88a8\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">活動</text><path d=\"M170 112h58\" fill=\"none\" stroke=\"#a5b7c6\" stroke-width=\"3\" stroke-dasharray=\"6 6\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#f8fafc\" stroke=\"#a5b7c6\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">？</text>",
        "afterSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#4c88a8\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">活動</text><path d=\"M169 112h60m-10-8 10 8-10 8\" fill=\"none\" stroke=\"#62a38b\" stroke-width=\"4\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e2f3ed\" stroke=\"#62a38b\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">憑證</text>"
      }
    },
    {
      "title": "分類與記錄",
      "subtitle": "憑證與帳戶",
      "summary": "按適用會計政策將交易記入相關帳戶，並保留可追查資料。",
      "action": "記錄交易",
      "detail": [
        "會計分類可涉及資產、負債、收入及費用等不同項目。",
        "會計估計及確認時點不一定等於收付款日期。",
        "不同行業和交易可能需要不同處理，不能只靠例子決定。"
      ],
      "industry": "簿記員與財務會計師等角色按工作範圍協作；實際分工依機構與情況而異。",
      "quiz": {
        "question": "收款日與收入確認日一定相同嗎？",
        "options": [
          "所有交易一律以收款日為收入日",
          "不一定，要按交易和準則判斷",
          "所有銷售一律在簽約時確認"
        ],
        "answer": 1,
        "explanation": "收入確認依交易實質及適用準則而定，收到現金的時間可以不同。"
      },
      "visual": {
        "before": "憑證：準備了解",
        "after": "帳戶：已探索",
        "beforeSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#4c88a8\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">憑證</text><path d=\"M170 112h58\" fill=\"none\" stroke=\"#a5b7c6\" stroke-width=\"3\" stroke-dasharray=\"6 6\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#f8fafc\" stroke=\"#a5b7c6\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">？</text>",
        "afterSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#4c88a8\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">憑證</text><path d=\"M169 112h60m-10-8 10 8-10 8\" fill=\"none\" stroke=\"#62a38b\" stroke-width=\"4\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e2f3ed\" stroke=\"#62a38b\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">帳戶</text>"
      }
    },
    {
      "title": "核對與內部控制",
      "subtitle": "帳目與核對",
      "summary": "團隊核對帳目、調查差異並限制適當職務權限。",
      "action": "檢查差異",
      "detail": [
        "對帳可幫助發現遺漏或差異，但不是保證沒有錯誤。",
        "職務分工及審批可降低風險，亦需持續檢視是否有效。",
        "內部審計與外部獨立審計的目的及責任並不相同。"
      ],
      "industry": "內部審計員與財務控制員等角色按工作範圍協作；實際分工依機構與情況而異。",
      "quiz": {
        "question": "對帳的用途是甚麼？",
        "options": [
          "保證已發現所有錯誤和舞弊",
          "取代所有內部控制措施",
          "發現並調查紀錄差異"
        ],
        "answer": 2,
        "explanation": "對帳有助識別時間差、遺漏或錯誤，但仍需調查原因，不能保證找出所有問題。"
      },
      "visual": {
        "before": "帳目：準備了解",
        "after": "核對：已探索",
        "beforeSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#4c88a8\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">帳目</text><path d=\"M170 112h58\" fill=\"none\" stroke=\"#a5b7c6\" stroke-width=\"3\" stroke-dasharray=\"6 6\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#f8fafc\" stroke=\"#a5b7c6\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">？</text>",
        "afterSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#4c88a8\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">帳目</text><path d=\"M169 112h60m-10-8 10 8-10 8\" fill=\"none\" stroke=\"#62a38b\" stroke-width=\"4\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e2f3ed\" stroke=\"#62a38b\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">核對</text>"
      }
    },
    {
      "title": "編製財務報表",
      "subtitle": "紀錄與報表",
      "summary": "管理層按適用框架彙整資料、作必要估計及披露。",
      "action": "編製報告",
      "detail": [
        "財務報表通常包含資產、負債、表現及現金流等資訊。",
        "報表編製責任屬管理層；實際內容取決於適用框架。",
        "披露有助讀者理解重要政策、估計和不確定性。"
      ],
      "industry": "財務報告經理與管理會計師等角色按工作範圍協作；實際分工依機構與情況而異。",
      "quiz": {
        "question": "誰通常負責編製財務報表？",
        "options": [
          "組織管理層",
          "獨立審計師而非管理層",
          "銀行或其他外部資金提供者"
        ],
        "answer": 0,
        "explanation": "管理層負責按適用框架編製報表；獨立審計師則按準則取得證據並發表意見。"
      },
      "visual": {
        "before": "紀錄：準備了解",
        "after": "報表：已探索",
        "beforeSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#4c88a8\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">紀錄</text><path d=\"M170 112h58\" fill=\"none\" stroke=\"#a5b7c6\" stroke-width=\"3\" stroke-dasharray=\"6 6\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#f8fafc\" stroke=\"#a5b7c6\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">？</text>",
        "afterSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#4c88a8\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">紀錄</text><path d=\"M169 112h60m-10-8 10 8-10 8\" fill=\"none\" stroke=\"#62a38b\" stroke-width=\"4\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e2f3ed\" stroke=\"#62a38b\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">報表</text>"
      }
    },
    {
      "title": "獨立審計與證據",
      "subtitle": "報表與證據",
      "summary": "審計師按準則評估風險、取得證據並對報表發表意見。",
      "action": "檢查證據",
      "detail": [
        "審計師需保持獨立及專業懷疑，工作範圍依適用準則。",
        "審計提供合理而非絕對保證，不代表保證企業不會倒閉。",
        "證據可包括詢問、文件檢查、外部確認及其他程序。"
      ],
      "industry": "外部審計師與審計數據分析員等角色按工作範圍協作；實際分工依機構與情況而異。",
      "quiz": {
        "question": "財務報表審計通常提供甚麼程度的保證？",
        "options": [
          "絕對保證所有錯誤都已發現",
          "合理保證，而非絕對保證",
          "保證企業未來可持續盈利"
        ],
        "answer": 1,
        "explanation": "審計受證據及抽樣等限制，提供合理而非絕對保證，也不能保證發現所有舞弊。"
      },
      "visual": {
        "before": "報表：準備了解",
        "after": "證據：已探索",
        "beforeSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#4c88a8\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">報表</text><path d=\"M170 112h58\" fill=\"none\" stroke=\"#a5b7c6\" stroke-width=\"3\" stroke-dasharray=\"6 6\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#f8fafc\" stroke=\"#a5b7c6\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">？</text>",
        "afterSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#4c88a8\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">報表</text><path d=\"M169 112h60m-10-8 10 8-10 8\" fill=\"none\" stroke=\"#62a38b\" stroke-width=\"4\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e2f3ed\" stroke=\"#62a38b\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">證據</text>"
      }
    },
    {
      "title": "使用報告與改善",
      "subtitle": "報告與決策",
      "summary": "投資者、管理層及其他使用者閱讀報告，並結合其他資訊作判斷。",
      "action": "比較資訊",
      "detail": [
        "報表是決策的其中一種資訊，不是對未來的保證。",
        "比較數字時應留意期間、準則、背景及附註。",
        "資料工具可支援分析，但不能取代專業判斷和適當保密。"
      ],
      "industry": "財務分析員與風險管理員等角色按工作範圍協作；實際分工依機構與情況而異。",
      "quiz": {
        "question": "比較財務報告時應注意甚麼？",
        "options": [
          "只看某一年的盈利",
          "假設所有公司使用相同準則",
          "期間、會計政策及附註"
        ],
        "answer": 2,
        "explanation": "報告期間、政策差異和附註都可能影響數字是否可以直接比較。"
      },
      "visual": {
        "before": "報告：準備了解",
        "after": "決策：已探索",
        "beforeSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#4c88a8\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">報告</text><path d=\"M170 112h58\" fill=\"none\" stroke=\"#a5b7c6\" stroke-width=\"3\" stroke-dasharray=\"6 6\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#f8fafc\" stroke=\"#a5b7c6\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">？</text>",
        "afterSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#4c88a8\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">報告</text><path d=\"M169 112h60m-10-8 10 8-10 8\" fill=\"none\" stroke=\"#62a38b\" stroke-width=\"4\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e2f3ed\" stroke=\"#62a38b\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">決策</text>"
      }
    }
  ],
  "industries": [
    {
      "title": "識別經濟交易",
      "description": "企業先確認交易的性質、金額、日期及相關憑證。",
      "careers": [
        {
          "name": "會計文員",
          "categories": [
            "會計與報告"
          ]
        },
        {
          "name": "財務會計師",
          "categories": [
            "會計與報告"
          ]
        }
      ],
      "steps": [
        0
      ]
    },
    {
      "title": "分類與記錄",
      "description": "按適用會計政策將交易記入相關帳戶，並保留可追查資料。",
      "careers": [
        {
          "name": "簿記員",
          "categories": [
            "會計與報告"
          ]
        },
        {
          "name": "財務會計師",
          "categories": [
            "會計與報告"
          ]
        }
      ],
      "steps": [
        1
      ]
    },
    {
      "title": "核對與內部控制",
      "description": "團隊核對帳目、調查差異並限制適當職務權限。",
      "careers": [
        {
          "name": "內部審計員",
          "categories": [
            "審計與風險"
          ]
        },
        {
          "name": "財務控制員",
          "categories": [
            "科技與管理"
          ]
        }
      ],
      "steps": [
        2
      ]
    },
    {
      "title": "編製財務報表",
      "description": "管理層按適用框架彙整資料、作必要估計及披露。",
      "careers": [
        {
          "name": "財務報告經理",
          "categories": [
            "會計與報告"
          ]
        },
        {
          "name": "管理會計師",
          "categories": [
            "會計與報告"
          ]
        }
      ],
      "steps": [
        3
      ]
    },
    {
      "title": "獨立審計與證據",
      "description": "審計師按準則評估風險、取得證據並對報表發表意見。",
      "careers": [
        {
          "name": "外部審計師",
          "categories": [
            "審計與風險"
          ]
        },
        {
          "name": "審計數據分析員",
          "categories": [
            "科技與管理"
          ]
        }
      ],
      "steps": [
        4
      ]
    },
    {
      "title": "使用報告與改善",
      "description": "投資者、管理層及其他使用者閱讀報告，並結合其他資訊作判斷。",
      "careers": [
        {
          "name": "財務分析員",
          "categories": [
            "科技與管理"
          ]
        },
        {
          "name": "風險管理員",
          "categories": [
            "審計與風險"
          ]
        }
      ],
      "steps": [
        5
      ]
    }
  ],
  "glossary": [
    {
      "term": "會計",
      "definition": "按適用準則識別、記錄及呈報經濟活動。"
    },
    {
      "term": "審計",
      "definition": "獨立審計師按準則取得證據，對財務報表發表意見。"
    },
    {
      "term": "內部控制",
      "definition": "組織為減少風險、保護資產及提高資料可靠性而設的程序。"
    },
    {
      "term": "識別經濟交易",
      "definition": "企業先確認交易的性質、金額、日期及相關憑證。"
    },
    {
      "term": "分類與記錄",
      "definition": "按適用會計政策將交易記入相關帳戶，並保留可追查資料。"
    },
    {
      "term": "核對與內部控制",
      "definition": "團隊核對帳目、調查差異並限制適當職務權限。"
    },
    {
      "term": "編製財務報表",
      "definition": "管理層按適用框架彙整資料、作必要估計及披露。"
    },
    {
      "term": "獨立審計與證據",
      "definition": "審計師按準則評估風險、取得證據並對報表發表意見。"
    },
    {
      "term": "使用報告與改善",
      "definition": "投資者、管理層及其他使用者閱讀報告，並結合其他資訊作判斷。"
    }
  ],
  "finalQuiz": [
    {
      "question": "企業收到發票後，記錄前應做甚麼？",
      "options": [
        "核對交易內容、金額及相關憑證",
        "只核對供應商名稱，不核對交易金額",
        "所有發票都直接作收入"
      ],
      "answer": 0,
      "explanation": "核對原始憑證有助確認交易是否真實及分類是否正確，也方便日後追查。"
    },
    {
      "question": "何時確認收入是否必然等於收到現金當天？",
      "options": [
        "一定相同，毋須考慮條款",
        "不一定，需按交易實質及適用準則判斷",
        "所有企業都要在收款前一年確認"
      ],
      "answer": 1,
      "explanation": "收入確認取決於交易實質及適用準則，收款時間可以早於或遲於確認收入的時間。"
    },
    {
      "question": "銀行對帳發現差異，較適合的下一步是甚麼？",
      "options": [
        "假設銀行資料一定錯誤",
        "刪除差異讓帳目平衡",
        "追查原始交易並調查差異原因"
      ],
      "answer": 2,
      "explanation": "帳目差異可能來自記錄時間、遺漏或錯誤；追查原因才能判斷是否需要更正。"
    },
    {
      "question": "財務報表的編製責任通常屬於誰？",
      "options": [
        "管理層按適用框架編製報表",
        "外部審計師取代管理層的編製責任",
        "投資者按自己的方法編製"
      ],
      "answer": 0,
      "explanation": "管理層負責準備報表和作出相關估計；獨立審計師的角色是按準則審計並發表意見。"
    },
    {
      "question": "無保留審計意見是否保證企業永遠盈利？",
      "options": [
        "是，因審計確認所有未來收入",
        "不是，審計意見不保證未來表現",
        "是，因審計提供絕對保證"
      ],
      "answer": 1,
      "explanation": "審計意見針對財務報表，通常提供合理而非絕對保證，也不能保證企業未來盈利。"
    },
    {
      "question": "比較兩間公司的財務報表時應注意甚麼？",
      "options": [
        "只看營業額而忽略期間",
        "假設不同準則下的數字可以直接比較",
        "報告期間、會計政策與附註"
      ],
      "answer": 2,
      "explanation": "不同期間或會計政策會影響數字的可比性；附註可提供估計及其他重要背景。"
    }
  ],
  "sources": [
    {
      "title": "IFRS 基金會：國際準則與 2005 年採用",
      "url": "https://www.ifrs.org/content/dam/ifrs/about-us/our-history/2005-iosco.pdf"
    },
    {
      "title": "香港會計師公會：成立歷程",
      "url": "https://aplus.hkicpa.org.hk/jan-23-opportunity-amid-change/"
    },
    {
      "title": "IFRS 基金會：IFRS 1",
      "url": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-1-first-time-adoption-of-ifrs/"
    },
    {
      "title": "KPMG：審計平台及 AI",
      "url": "https://kpmg.com/xx/en/media/press-releases/2025/04/kpmg-advances-ai-integration-in-kpmg-clara-smart-audit-platform.html"
    }
  ],
  "next": {
    "name": "金融業",
    "href": "../finance/",
    "description": "繼續探索金融業如何與其他行業連繫。"
  }
};

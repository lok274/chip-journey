window.INDUSTRY_DEEP_DIVE = {
  "id": "accounting",
  "title": "會計與審計",
  "intro": "從一張交易憑證到財務報表和審計意見，理解資訊如何形成，以及甚麼是數字不能告訴我們的。",
  "sections": [
    {
      "title": "交易和應計概念",
      "objective": "分辨收付款與收入費用確認的時間。",
      "paragraphs": [
        "企業先根據合約、發票等憑證記錄交易，並按適用準則分類。收取現金與確認收入未必同日：例如先收服務費，但服務是在之後提供，應按交易條件判斷。",
        "報表數字依賴估計及政策；比較時要看期間、使用的準則和附註。不同地區或機構的報告要求可能不同，不能只憑一個數字斷言財務狀況。"
      ],
      "sourceIndices": [
        1
      ]
    },
    {
      "title": "三張報表各自說甚麼",
      "objective": "解釋資產、盈利及現金流的不同。",
      "paragraphs": [
        "資產負債表描述某一時點的資產、負債及權益；損益表呈現某段期間的收入和費用；現金流量表說明該段期間的現金流入流出。",
        "盈利不等於帳戶現金增加。例如已交付商品、尚未收到貨款，收入與現金流便可能出現在不同時間。是否確認收入及何時確認，仍要按實際交易和適用準則判斷。"
      ],
      "sourceIndices": [
        1,
        3,
        4
      ]
    },
    {
      "title": "審計的範圍和限制",
      "objective": "分辨管理層與獨立審計師的責任。",
      "paragraphs": [
        "管理層負責編製財務報表及相關內部控制；獨立審計師按適用準則計劃及執行審計，取得證據並對報表發表意見。審計師的獨立性及質量管理十分重要。",
        "財務報表審計一般提供合理保證，不是逐筆保證沒有任何錯誤，也不保證企業日後盈利。抽樣、估計、舞弊隱藏及證據限制均會影響工作。"
      ],
      "sourceIndices": [
        0,
        5,
        6
      ]
    },
    {
      "title": "成本、科技與職業",
      "objective": "比較自動化對會計及審計工作的作用。",
      "paragraphs": [
        "核對資料、稅務、管理會計和審計的目的不同；一項工作是否需要獨立，取決於其性質和適用規則。專業服務通常按工作範圍及合約收費。",
        "軟件可協助整理大量交易及識別異常，但異常不等於舞弊，仍要追查憑證及背景。會計師、審計師、系統工程師及資料分析員需要合作並保護客戶資料。"
      ],
      "sourceIndices": [
        0,
        2
      ]
    }
  ],
  "diagram": {
    "title": "財務資訊的形成",
    "kind": "flow",
    "nodes": [
      "交易憑證",
      "記錄與分類",
      "管理層報表",
      "獨立審計"
    ],
    "caption": "審計針對報表發表意見；並非代替管理層編製報表。"
  },
  "realCase": {
    "title": "香港審計質量管理",
    "date": "2026-06-17",
    "description": "KPMG 發布其香港 2025 年審計質量報告，並介紹加強質量管理框架的計劃。這是機構對自身措施的公告，不等同對每份報表的獨立保證。",
    "sourceIndex": 0
  },
  "scenario": {
    "title": "模擬：現金與收入",
    "prompt": "一間工作室在 12 月收取明年服務的預付款，管理層想立即當作已完成服務的收入。",
    "options": [
      {
        "label": "先核對合約與適用準則，再判斷確認時間",
        "impact": "需要分析服務義務，但可避免只以收現金日期決定報表處理。"
      },
      {
        "label": "直接在收款日全數列為收入",
        "impact": "處理較快，但若服務尚未履行，可能與適用準則不符。"
      }
    ]
  },
  "quiz": [
    {
      "question": "企業有盈利但現金減少，是否一定代表報表錯誤？",
      "options": [
        "一定錯誤，盈利等於現金",
        "不一定，要看收付款時間及其他現金流",
        "一定表示沒有銷售"
      ],
      "answer": 1,
      "explanation": "收入及費用的確認時間可能與現金收付不同，現金流也受投資或借貸影響。"
    },
    {
      "question": "誰通常負責編製財務報表？",
      "options": [
        "管理層",
        "獨立審計師代替管理層",
        "所有供應商共同負責"
      ],
      "answer": 0,
      "explanation": "管理層負責編製報表；審計師以獨立角色審計並發表意見。"
    },
    {
      "question": "合理保證是否代表保證找出所有舞弊？",
      "options": [
        "是，審計必定檢查每一筆",
        "是，並保證明年盈利",
        "不是，審計仍有抽樣及證據限制"
      ],
      "answer": 2,
      "explanation": "合理保證屬高水平而非絕對保證，舞弊隱藏與抽樣等因素會造成限制。"
    },
    {
      "question": "系統標記一筆異常交易，應如何處理？",
      "options": [
        "立即斷定是舞弊",
        "核對憑證和背景再判斷",
        "忽略所有異常"
      ],
      "answer": 1,
      "explanation": "異常只是需要檢查的訊號，不能單憑標記得出舞弊結論。"
    },
    {
      "question": "比較兩間企業的報表，甚麼資料有助理解差異？",
      "options": [
        "報告期間、會計政策及附註",
        "只看公司名稱",
        "只比較一個數字，不看期間"
      ],
      "answer": 0,
      "explanation": "期間和政策差異可影響可比性，附註能補充估計及背景。"
    }
  ],
  "sources": [
    {
      "title": "KPMG：香港審計質量管理報告",
      "url": "https://kpmg.com/cn/en/media/press-releases/2026/06/kpmg-strengthens-system-of-quality-management-framework-to-drive-continuous-audit-quality-improvement-in-hk.html",
      "accessed": "2026-12-03"
    },
    {
      "title": "IFRS 基金會：客戶合約收入",
      "url": "https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/",
      "accessed": "2026-12-03"
    },
    {
      "title": "EY：鑑證與工程新角色",
      "url": "https://www.ey.com/en_us/newsroom/2026/11/ey-us-introduces-assurance-forward-deployed-engineers",
      "accessed": "2026-12-03"
    },
    {
      "title": "IFRS 基金會：財務報表呈列",
      "url": "https://www.ifrs.org/issued-standards/list-of-standards/ias-1-presentation-of-financial-statements/",
      "accessed": "2026-12-03"
    },
    {
      "title": "IFRS 基金會：財務報表中利潤與現金流的不同",
      "url": "https://www.ifrs.org/content/dam/ifrs/meetings/2016/july/asaf/primary-financial-statements-improving-statement-of-cash-flow/ap4a-discussion-paper-frc.pdf",
      "accessed": "2026-12-03"
    },
    {
      "title": "國際會計師聯合會：高質量審計",
      "url": "https://www.ifac.org/what-we-do/speak-out-global-voice/points-view/achieving-high-quality-audits",
      "accessed": "2026-12-03"
    },
    {
      "title": "國際會計師聯合會：管理層及審計師責任",
      "url": "https://www.ifac.org/knowledge-gateway/discussion/global-messaging-help-inform-pao-conversations-key-stakeholders-related-covid-19",
      "accessed": "2026-12-03"
    }
  ]
};

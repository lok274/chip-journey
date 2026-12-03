window.INDUSTRY_DEEP_DIVE = {
  "id": "retail",
  "title": "零售與電商",
  "intro": "從選品、定價到收款和退貨，了解商店及網上平台如何令商品到達顧客。",
  "sections": [
    {
      "title": "顧客需求與商品選擇",
      "objective": "解釋選品和供應條件如何影響零售。",
      "paragraphs": [
        "零售商先了解顧客需要及預算，再選擇商品、供應商與銷售方式。除了採購價格，商品品質、可供數量、交貨時間和售後安排也會影響顧客體驗。",
        "商品售價減去採購成本並非最終利潤：還有租金、工資、物流、付款、損耗及推廣費用。即使銷售額增加，也要看成本與退貨是否同步增加。"
      ],
      "sourceIndices": [
        0,
        2
      ]
    },
    {
      "title": "庫存與履約",
      "objective": "分析缺貨與積壓之間的取捨。",
      "paragraphs": [
        "備貨太少可能錯過銷售；太多則佔用資金與空間，並可能過期或需要減價。零售商使用銷售紀錄與供應時間估計需求，但預測始終可能出錯。",
        "顧客下單後還要核對庫存、付款、揀貨、包裝與配送或安排自取。線上顯示有貨並不保證每個門店有貨，庫存及訂單資料需要同步和核對。"
      ],
      "sourceIndices": [
        0,
        3
      ]
    },
    {
      "title": "線上平台與消費者",
      "objective": "比較網店、平台賣家與購物條款。",
      "paragraphs": [
        "有些商店自行銷售，也有平台提供第三方賣家上架。平台、賣家與物流公司可能各自負責不同環節，實際責任取決於合約、地區及適用法律。",
        "比較網購時要核對商品描述、總價格、交期及退貨條款。美國聯邦貿易委員會提供的網購建議以其適用地區為背景，不能直接當作香港消費者法律。"
      ],
      "sourceIndices": [
        1
      ]
    },
    {
      "title": "數據、科技和職業",
      "objective": "說明推薦工具的用途與限制。",
      "paragraphs": [
        "商家可用銷售資料協助選品、補貨或提供商品建議；資料可能不完整，過往熱門商品也不保證日後同樣受歡迎。推薦工具亦需要核對商品資訊，避免誤導。",
        "採購員、店務、倉務、客服、數據分析及平台工程師需要協作。資料使用應考慮顧客私隱；評估技術成效時，除了點擊量，還要看完成訂單及問題處理。"
      ],
      "sourceIndices": [
        0,
        2
      ]
    }
  ],
  "diagram": {
    "title": "一張訂單可能涉及的合作",
    "kind": "flow",
    "nodes": [
      "選品與庫存",
      "顧客下單",
      "揀貨及配送",
      "售後與退貨"
    ],
    "caption": "可由同一公司或不同夥伴完成；實際流程因購物方式而異。"
  },
  "realCase": {
    "title": "Target 的節日購物科技",
    "date": "2026-11-27",
    "description": "美國零售商 Target 介紹在節日購物中使用 AI 及科技工具，協助顧客搜尋及選購。這是企業對工具的介紹，並不證明每位顧客都因此作出更好的選擇。",
    "sourceIndex": 0
  },
  "scenario": {
    "title": "模擬：熱賣商品補貨",
    "prompt": "一款商品上月熱賣，供應商交貨需時，但今年需求仍不確定。",
    "options": [
      {
        "label": "參考銷售、交期與資金，分批補貨",
        "impact": "可降低一次性積壓，但若需求急升仍可能缺貨，需持續觀察。"
      },
      {
        "label": "一次訂購大量商品，只按上月數字決定",
        "impact": "可能減少短期缺貨，但需求下降時容易積壓及佔用資金。"
      }
    ]
  },
  "quiz": [
    {
      "question": "商品銷售額上升，是否一定代表盈利上升？",
      "options": [
        "一定，銷售額就是淨利",
        "不一定，仍要看採購、物流及其他成本",
        "一定，因為網店沒有成本"
      ],
      "answer": 1,
      "explanation": "盈利需要扣除各種成本，收入增長可能被增加的費用或退貨抵銷。"
    },
    {
      "question": "過量庫存主要可能造成甚麼問題？",
      "options": [
        "佔用資金及空間，並可能需要減價",
        "保證每件商品都會售出",
        "自動降低所有物流成本"
      ],
      "answer": 0,
      "explanation": "商品未售出仍需佔用資金與空間，部分商品亦會過季或過期。"
    },
    {
      "question": "網購平台上的第三方賣家與平台必定是同一公司嗎？",
      "options": [
        "必定是",
        "只看商品圖片便能決定",
        "不一定，需核對賣家及交易條款"
      ],
      "answer": 2,
      "explanation": "平台可以讓不同賣家銷售；交易、配送及售後責任依安排而不同。"
    },
    {
      "question": "顧客已付款後，履約還包括甚麼？",
      "options": [
        "只需增加廣告",
        "按訂單安排揀貨、配送或自取",
        "不必再核對庫存"
      ],
      "answer": 1,
      "explanation": "付款只是訂單的一部分，商家仍需按條款交付商品並處理問題。"
    },
    {
      "question": "過去數據顯示商品熱賣，最合理的看法是甚麼？",
      "options": [
        "可作預測參考，但未來需求仍不確定",
        "必定永久熱賣",
        "可以忽略供應時間"
      ],
      "answer": 0,
      "explanation": "歷史資料有參考價值，但需求、季節和供應都可能改變。"
    }
  ],
  "sources": [
    {
      "title": "Target：節日購物科技",
      "url": "https://corporate.target.com/news-features/article/2026/11/holiday-tech",
      "accessed": "2026-12-03"
    },
    {
      "title": "美國聯邦貿易委員會：網購建議",
      "url": "https://consumer.ftc.gov/articles/online-shopping",
      "accessed": "2026-12-03"
    },
    {
      "title": "Target：第三季業績",
      "url": "https://corporate.target.com/getmedia/bdfa5ae0-ed6a-4cfc-af14-7f438ee8cd66/Target-Corporation-Reports-Third-Quarter-Earnings.pdf",
      "accessed": "2026-12-03"
    },
    {
      "title": "美國聯邦貿易委員會：遠程訂單規則的商家指引",
      "url": "https://www.ftc.gov/business-guidance/resources/business-guide-ftcs-mail-internet-or-telephone-order-merchandise-rule",
      "accessed": "2026-12-03"
    }
  ]
};

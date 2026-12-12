window.SECTOR_DATA = {
  "flowMode": "topics",
  "id": "chemicals",
  "name": "化工與石化",
  "heroLine1": "日常材料從哪裏來？",
  "heroLine2": "一起探索化工產業。",
  "heroDescription": "從原料、化學品到產品與安全，理解化工及石化的分工。不同物質和地區的規則並不一樣。",
  "concepts": [
    {
      "name": "原料",
      "description": "用來製造其他物質的起始材料，來源視乎產品。",
      "tag": "供應"
    },
    {
      "name": "化學反應",
      "description": "物質轉化成其他物質的過程。",
      "tag": "轉換"
    },
    {
      "name": "產品責任",
      "description": "評估產品生命週期中的安全與環境影響。",
      "tag": "責任"
    }
  ],
  "flow": [
    "原料從哪裏來",
    "基礎化學品",
    "反應與催化",
    "分離與檢測",
    "儲存與運輸",
    "用途與回收"
  ],
  "steps": [
    {
      "title": "原料從哪裏來",
      "subtitle": "來源與供應",
      "summary": "化工可使用天然氣、石油餾分、鹽、礦物或其他原料，來源因產品而異。",
      "action": "比對原料用途",
      "detail": [
        "化工可使用天然氣、石油餾分、鹽、礦物或其他原料，來源因產品而異。",
        "實際產品路線、設備、危害和監管各有差異；此圖只用來理解概念。"
      ],
      "industry": "原料供應商負責取得、處理和運輸原料。",
      "quiz": {
        "question": "石化原料一定來自同一種來源嗎？",
        "options": [
          "不是，來源可因產品及工廠而異",
          "是，所有化工產品只用石油",
          "是，所有化工產品只用水"
        ],
        "answer": 0,
        "explanation": "不同化工產品可使用不同原料，石油只是其中一種。"
      },
      "visual": {
        "kind": "material",
        "before": "原料來源",
        "after": "按產品選原料",
        "beforeSvg": "<rect x=\"35\" y=\"65\" width=\"130\" height=\"90\" rx=\"16\" fill=\"#9ab3c5\"/><text x=\"100\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">原料來源</text><path d=\"M180 110h35m-10-10 10 10-10 10\" stroke=\"#9ab3c5\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"65\" width=\"135\" height=\"90\" rx=\"16\" fill=\"#315e75\"/><text x=\"298\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">等待探索</text>",
        "afterSvg": "<rect x=\"35\" y=\"65\" width=\"130\" height=\"90\" rx=\"16\" fill=\"#45b98e\"/><text x=\"100\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">按產品選原料</text><path d=\"M180 110h35m-10-10 10 10-10 10\" stroke=\"#45b98e\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"65\" width=\"135\" height=\"90\" rx=\"16\" fill=\"#315e75\"/><text x=\"298\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">已展示</text>"
      }
    },
    {
      "title": "基礎化學品",
      "subtitle": "轉換與分工",
      "summary": "部分石化廠將烴類轉換成乙烯或丙烯等基礎化學品，供下游進一步使用。",
      "action": "模擬原料轉換",
      "detail": [
        "部分石化廠將烴類轉換成乙烯或丙烯等基礎化學品，供下游進一步使用。",
        "實際產品路線、設備、危害和監管各有差異；此圖只用來理解概念。"
      ],
      "industry": "基礎化學品製造商與下游加工商合作。",
      "quiz": {
        "question": "哪種說法較準確？",
        "options": [
          "乙烯只能作為最終食品使用",
          "乙烯可成為其他材料的原料",
          "所有原料都會直接變成成品"
        ],
        "answer": 1,
        "explanation": "乙烯可作為多種下游產品的原料，不能概括所有化工流程。"
      },
      "visual": {
        "kind": "material",
        "before": "烴類原料",
        "after": "產出乙烯或丙烯等下游原料",
        "beforeSvg": "<rect x=\"35\" y=\"65\" width=\"130\" height=\"90\" rx=\"16\" fill=\"#9ab3c5\"/><text x=\"100\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">烴類原料</text><path d=\"M180 110h35m-10-10 10 10-10 10\" stroke=\"#9ab3c5\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"65\" width=\"135\" height=\"90\" rx=\"16\" fill=\"#315e75\"/><text x=\"298\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">等待探索</text>",
        "afterSvg": "<rect x=\"35\" y=\"65\" width=\"130\" height=\"90\" rx=\"16\" fill=\"#45b98e\"/><text x=\"100\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">乙烯或丙烯</text><path d=\"M180 110h35m-10-10 10 10-10 10\" stroke=\"#45b98e\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"65\" width=\"135\" height=\"90\" rx=\"16\" fill=\"#315e75\"/><text x=\"298\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">已展示</text>"
      }
    },
    {
      "title": "反應與催化",
      "subtitle": "改變分子",
      "summary": "化學反應可將原料轉為不同物質；催化劑能影響反應路徑，但本身仍有使用和更換限制。",
      "action": "查看示意",
      "detail": [
        "化學反應可將原料轉為不同物質；催化劑能影響反應路徑，但本身仍有使用和更換限制。",
        "實際產品路線、設備、危害和監管各有差異；此圖只用來理解概念。"
      ],
      "industry": "研發與製程工程師研究反應和設備。",
      "quiz": {
        "question": "催化劑的作用是甚麼？",
        "options": [
          "讓材料憑空出現",
          "保證所有反應都完全安全",
          "改變反應路徑或速率"
        ],
        "answer": 2,
        "explanation": "催化劑可以影響反應，實際效果取決於物質和條件。"
      },
      "visual": {
        "kind": "material",
        "before": "原料",
        "after": "反應後的物質",
        "beforeSvg": "<rect x=\"35\" y=\"65\" width=\"130\" height=\"90\" rx=\"16\" fill=\"#9ab3c5\"/><text x=\"100\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">原料</text><path d=\"M180 110h35m-10-10 10 10-10 10\" stroke=\"#9ab3c5\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"65\" width=\"135\" height=\"90\" rx=\"16\" fill=\"#315e75\"/><text x=\"298\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">等待探索</text>",
        "afterSvg": "<rect x=\"35\" y=\"65\" width=\"130\" height=\"90\" rx=\"16\" fill=\"#45b98e\"/><text x=\"100\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">反應後的物質</text><path d=\"M180 110h35m-10-10 10 10-10 10\" stroke=\"#45b98e\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"65\" width=\"135\" height=\"90\" rx=\"16\" fill=\"#315e75\"/><text x=\"298\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">已展示</text>"
      }
    },
    {
      "title": "分離與檢測",
      "subtitle": "確認品質",
      "summary": "反應後可能包含多種物質，需要按產品要求分離、檢測及追蹤批次。",
      "action": "查看示意",
      "detail": [
        "反應後可能包含多種物質，需要按產品要求分離、檢測及追蹤批次。",
        "實際產品路線、設備、危害和監管各有差異；此圖只用來理解概念。"
      ],
      "industry": "品質和分析人員檢測成分與規格。",
      "quiz": {
        "question": "為甚麼需要品質檢測？",
        "options": [
          "確認產品是否符合規格",
          "令每種物質都完全無害",
          "保證所有廢物消失"
        ],
        "answer": 0,
        "explanation": "檢測有助確認規格，但不代表產品無風險。"
      },
      "visual": {
        "kind": "material",
        "before": "混合物",
        "after": "分離與品質檢測",
        "beforeSvg": "<rect x=\"35\" y=\"65\" width=\"130\" height=\"90\" rx=\"16\" fill=\"#9ab3c5\"/><text x=\"100\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">混合物</text><path d=\"M180 110h35m-10-10 10 10-10 10\" stroke=\"#9ab3c5\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"65\" width=\"135\" height=\"90\" rx=\"16\" fill=\"#315e75\"/><text x=\"298\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">等待探索</text>",
        "afterSvg": "<rect x=\"35\" y=\"65\" width=\"130\" height=\"90\" rx=\"16\" fill=\"#45b98e\"/><text x=\"100\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">分離與品質檢測</text><path d=\"M180 110h35m-10-10 10 10-10 10\" stroke=\"#45b98e\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"65\" width=\"135\" height=\"90\" rx=\"16\" fill=\"#315e75\"/><text x=\"298\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">已展示</text>"
      }
    },
    {
      "title": "儲存與運輸",
      "subtitle": "管理風險",
      "summary": "不同物質有不同危害與儲運要求，需依安全資料、設備設計和當地規則處理。",
      "action": "查看示意",
      "detail": [
        "不同物質有不同危害與儲運要求，需依安全資料、設備設計和當地規則處理。",
        "實際產品路線、設備、危害和監管各有差異；此圖只用來理解概念。"
      ],
      "industry": "安全、物流與應急人員按角色管理風險。",
      "quiz": {
        "question": "安全標示和資料有甚麼用途？",
        "options": [
          "取代所有員工培訓",
          "協助識別危害與處理要求",
          "證明任何混合都安全"
        ],
        "answer": 1,
        "explanation": "危害資料只是安全管理的一部分，仍需培訓和適當設備。"
      },
      "visual": {
        "kind": "material",
        "before": "物料與資料",
        "after": "依規定儲運",
        "beforeSvg": "<rect x=\"35\" y=\"65\" width=\"130\" height=\"90\" rx=\"16\" fill=\"#9ab3c5\"/><text x=\"100\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">物料與資料</text><path d=\"M180 110h35m-10-10 10 10-10 10\" stroke=\"#9ab3c5\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"65\" width=\"135\" height=\"90\" rx=\"16\" fill=\"#315e75\"/><text x=\"298\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">等待探索</text>",
        "afterSvg": "<rect x=\"35\" y=\"65\" width=\"130\" height=\"90\" rx=\"16\" fill=\"#45b98e\"/><text x=\"100\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">依規定儲運</text><path d=\"M180 110h35m-10-10 10 10-10 10\" stroke=\"#45b98e\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"65\" width=\"135\" height=\"90\" rx=\"16\" fill=\"#315e75\"/><text x=\"298\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">已展示</text>"
      }
    },
    {
      "title": "用途與回收",
      "subtitle": "產品的生命週期",
      "summary": "化學品可用於肥料、塗料、清潔用品或塑膠；用途和廢棄處理須按產品及地區區分。",
      "action": "查看示意",
      "detail": [
        "化學品可用於肥料、塗料、清潔用品或塑膠；用途和廢棄處理須按產品及地區區分。",
        "實際產品路線、設備、危害和監管各有差異；此圖只用來理解概念。"
      ],
      "industry": "加工企業、用戶、回收及廢物服務共同影響生命週期。",
      "quiz": {
        "question": "化學回收設施的計劃產能等於甚麼？",
        "options": [
          "實際回收量一定相同",
          "所有塑膠都可以無限回收",
          "設計能力，實際處理量仍需另行核對"
        ],
        "answer": 2,
        "explanation": "設計產能和實際處理量不同，亦須評估能耗和收集條件。"
      },
      "visual": {
        "kind": "material",
        "before": "產品使用",
        "after": "分類及合適處理",
        "beforeSvg": "<rect x=\"35\" y=\"65\" width=\"130\" height=\"90\" rx=\"16\" fill=\"#9ab3c5\"/><text x=\"100\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">產品使用</text><path d=\"M180 110h35m-10-10 10 10-10 10\" stroke=\"#9ab3c5\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"65\" width=\"135\" height=\"90\" rx=\"16\" fill=\"#315e75\"/><text x=\"298\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">等待探索</text>",
        "afterSvg": "<rect x=\"35\" y=\"65\" width=\"130\" height=\"90\" rx=\"16\" fill=\"#45b98e\"/><text x=\"100\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">分類及合適處理</text><path d=\"M180 110h35m-10-10 10 10-10 10\" stroke=\"#45b98e\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"65\" width=\"135\" height=\"90\" rx=\"16\" fill=\"#315e75\"/><text x=\"298\" y=\"116\" text-anchor=\"middle\" fill=\"white\" font-size=\"13\">已展示</text>"
      }
    }
  ],
  "industries": [
    {
      "title": "原料從哪裏來",
      "description": "化工可使用天然氣、石油餾分、鹽、礦物或其他原料，來源因產品而異。",
      "careers": [
        {
          "name": "原料採購及供應",
          "categories": [
            "工程製造"
          ]
        }
      ],
      "steps": [
        0
      ]
    },
    {
      "title": "基礎化學品",
      "description": "部分石化廠將烴類轉換成乙烯或丙烯等基礎化學品，供下游進一步使用。",
      "careers": [
        {
          "name": "石化製程工程師",
          "categories": [
            "工程製造"
          ]
        }
      ],
      "steps": [
        1
      ]
    },
    {
      "title": "反應與催化",
      "description": "化學反應可將原料轉為不同物質；催化劑能影響反應路徑，但本身仍有使用和更換限制。",
      "careers": [
        {
          "name": "化學研發員",
          "categories": [
            "研發設計"
          ]
        }
      ],
      "steps": [
        2
      ]
    },
    {
      "title": "分離與檢測",
      "description": "反應後可能包含多種物質，需要按產品要求分離、檢測及追蹤批次。",
      "careers": [
        {
          "name": "分析化學師",
          "categories": [
            "研發設計"
          ]
        }
      ],
      "steps": [
        3
      ]
    },
    {
      "title": "儲存與運輸",
      "description": "不同物質有不同危害與儲運要求，需依安全資料、設備設計和當地規則處理。",
      "careers": [
        {
          "name": "安全與物流專員",
          "categories": [
            "工程製造"
          ]
        }
      ],
      "steps": [
        4
      ]
    },
    {
      "title": "用途與回收",
      "description": "化學品可用於肥料、塗料、清潔用品或塑膠；用途和廢棄處理須按產品及地區區分。",
      "careers": [
        {
          "name": "材料及回收專員",
          "categories": [
            "軟件與數據"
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
      "term": "石化",
      "definition": "以石油或天然氣相關原料製造化學品的產業活動。"
    },
    {
      "term": "乙烯",
      "definition": "可作為聚乙烯等產品原料的基礎化學品。"
    },
    {
      "term": "催化劑",
      "definition": "改變反應路徑或速率的物質，實際使用仍有條件及限制。"
    },
    {
      "term": "設計產能",
      "definition": "設備按設計可達到的產出能力，不等於實際產量。"
    },
    {
      "term": "生命週期",
      "definition": "從原料、製造、使用到廢棄或回收的各個階段。"
    }
  ],
  "finalQuiz": [
    {
      "question": "石化原料一定來自同一種來源嗎？",
      "options": [
        "不是，來源可因產品及工廠而異",
        "是，所有化工產品只用石油",
        "是，所有化工產品只用水"
      ],
      "answer": 0,
      "explanation": "不同化工產品可使用不同原料，石油只是其中一種。"
    },
    {
      "question": "哪種說法較準確？",
      "options": [
        "乙烯只能作為最終食品使用",
        "乙烯可成為其他材料的原料",
        "所有原料都會直接變成成品"
      ],
      "answer": 1,
      "explanation": "乙烯可作為多種下游產品的原料，不能概括所有化工流程。"
    },
    {
      "question": "催化劑的作用是甚麼？",
      "options": [
        "讓材料憑空出現",
        "保證所有反應都完全安全",
        "改變反應路徑或速率"
      ],
      "answer": 2,
      "explanation": "催化劑可以影響反應，實際效果取決於物質和條件。"
    },
    {
      "question": "為甚麼需要品質檢測？",
      "options": [
        "確認產品是否符合規格",
        "令每種物質都完全無害",
        "保證所有廢物消失"
      ],
      "answer": 0,
      "explanation": "檢測有助確認規格，但不代表產品無風險。"
    },
    {
      "question": "安全標示和資料有甚麼用途？",
      "options": [
        "取代所有員工培訓",
        "協助識別危害與處理要求",
        "證明任何混合都安全"
      ],
      "answer": 1,
      "explanation": "危害資料只是安全管理的一部分，仍需培訓和適當設備。"
    },
    {
      "question": "化學回收設施的計劃產能等於甚麼？",
      "options": [
        "實際回收量一定相同",
        "所有塑膠都可以無限回收",
        "設計能力，實際處理量仍需另行核對"
      ],
      "answer": 2,
      "explanation": "設計產能和實際處理量不同，亦須評估能耗和收集條件。"
    }
  ],
  "sources": [
    {
      "title": "國際能源署：氨技術路線圖",
      "url": "https://www.iea.org/reports/ammonia-technology-roadmap/executive-summary"
    },
    {
      "title": "巴斯夫：湛江蒸汽裂解裝置啟用",
      "url": "https://www.basf.com/global/en/media/news-releases/2026/01/p-26-007"
    },
    {
      "title": "LyondellBasell：2025 年報行政總裁信",
      "url": "https://www.lyondellbasell.com/en/media-insights/2025-annual-report-ceo-letter/"
    },
    {
      "title": "聯合國臭氧秘書處：蒙特利爾議定書",
      "url": "https://ozone.unep.org/treaties/montreal-protocol"
    }
  ],
  "next": {
    "name": "新材料",
    "href": "../materials/",
    "description": "了解材料的性質及應用。"
  }
};

window.SECTOR_DATA = {
  "id": "legal",
  "name": "法律服務",
  "heroLine1": "遇到法律問題，",
  "heroLine2": "誰會參與處理？",
  "heroDescription": "由了解事實、研究法律到協商或爭議解決，認識法律服務的角色、責任及界限。",
  "concepts": [
    {
      "name": "法律制度",
      "description": "規則、司法機構和程序共同構成制度，會因司法管轄區而異。",
      "tag": "制度"
    },
    {
      "name": "法律意見",
      "description": "專業人員按事實及適用法律提供分析，並不保證某個結果。",
      "tag": "分析"
    },
    {
      "name": "保密與利益衝突",
      "description": "處理客戶資料及代表不同人士時，需要遵守相關專業規則。",
      "tag": "責任"
    }
  ],
  "flow": [
    "了解情況與委託",
    "整理事實與證據",
    "研究適用法律",
    "制定意見與文件",
    "協商或爭議解決",
    "執行及持續合規"
  ],
  "flowMode": "topics",
  "categories": [
    "全部",
    "法律實務",
    "司法與支援",
    "科技與管理"
  ],
  "steps": [
    {
      "title": "了解情況與委託",
      "subtitle": "問題與委託",
      "summary": "法律專業人員先了解問題、當事人及需要處理的範圍。",
      "action": "整理情況",
      "detail": [
        "同一事件可能涉及不同法律問題；初步資料不一定完整。",
        "接受委託前須按適用規則檢查利益衝突及專業能力。",
        "費用、服務範圍及溝通方式應清楚商討。"
      ],
      "industry": "律師與法律助理等角色按工作範圍協作；實際分工依機構與情況而異。",
      "quiz": {
        "question": "接受委託前為何要檢查利益衝突？",
        "options": [
          "避免職責互相衝突影響客戶利益",
          "用來決定案件勝訴機會",
          "讓客戶無須提供任何資料"
        ],
        "answer": 0,
        "explanation": "代表不同人士時，責任可能出現衝突並影響獨立判斷；應按適用專業規則處理。"
      },
      "visual": {
        "before": "當事人提出待處理的問題",
        "after": "整理問題與可委託範圍",
        "beforeSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#8772aa\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">問題</text><path d=\"M170 112h58\" fill=\"none\" stroke=\"#a5b7c6\" stroke-width=\"3\" stroke-dasharray=\"6 6\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#f8fafc\" stroke=\"#a5b7c6\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">？</text>",
        "afterSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#8772aa\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">問題</text><path d=\"M169 112h60m-10-8 10 8-10 8\" fill=\"none\" stroke=\"#ad8860\" stroke-width=\"4\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e2f3ed\" stroke=\"#ad8860\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">委託</text>"
      }
    },
    {
      "title": "整理事實與證據",
      "subtitle": "資料與事實",
      "summary": "收集有關文件、時間及陳述，分清已知與待核實事項。",
      "action": "整理證據",
      "detail": [
        "事實有時存在爭議，文件和記憶亦可能不完整。",
        "收集及使用資料須遵守適用的私隱、保密及程序規則。",
        "整理證據不代表任何一方已被認定正確。"
      ],
      "industry": "法律助理與訴訟律師等角色按工作範圍協作；實際分工依機構與情況而異。",
      "quiz": {
        "question": "對尚未核實的資料應怎樣處理？",
        "options": [
          "直接採用對自己有利的版本",
          "標明仍待核實並進一步查證",
          "視所有資料為同等確定的事實"
        ],
        "answer": 1,
        "explanation": "未核實的資料可能有遺漏或錯誤，標明狀態並查證可避免把推測當成事實。"
      },
      "visual": {
        "before": "文件和陳述仍未整理",
        "after": "分清已知事實和待核實資料",
        "beforeSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#8772aa\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">資料</text><path d=\"M170 112h58\" fill=\"none\" stroke=\"#a5b7c6\" stroke-width=\"3\" stroke-dasharray=\"6 6\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#f8fafc\" stroke=\"#a5b7c6\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">？</text>",
        "afterSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#8772aa\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">資料</text><path d=\"M169 112h60m-10-8 10 8-10 8\" fill=\"none\" stroke=\"#ad8860\" stroke-width=\"4\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e2f3ed\" stroke=\"#ad8860\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">事實</text>"
      }
    },
    {
      "title": "研究適用法律",
      "subtitle": "事實與法律",
      "summary": "按司法管轄區和事實查找條例、判例及相關規則。",
      "action": "查找法律",
      "detail": [
        "法律依司法管轄區和時間而異，不能直接套用另一地規則。",
        "條例和判例須核對來源、現行狀態及是否適用。",
        "AI 可協助整理，但生成內容和引用仍須由人檢查。"
      ],
      "industry": "法律研究員與律師等角色按工作範圍協作；實際分工依機構與情況而異。",
      "quiz": {
        "question": "查到一個判例後應怎樣做？",
        "options": [
          "只查看摘要而不查原文",
          "假設外地案例必定適用",
          "核對原文、效力及與事實的關聯"
        ],
        "answer": 2,
        "explanation": "判例可能已被推翻、只適用其他地區，或與個案事實不同；需要核實後才可判斷其相關性。"
      },
      "visual": {
        "before": "已整理的事實與地區",
        "after": "找出須核對的條例或判例",
        "beforeSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#8772aa\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">事實</text><path d=\"M170 112h58\" fill=\"none\" stroke=\"#a5b7c6\" stroke-width=\"3\" stroke-dasharray=\"6 6\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#f8fafc\" stroke=\"#a5b7c6\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">？</text>",
        "afterSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#8772aa\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">事實</text><path d=\"M169 112h60m-10-8 10 8-10 8\" fill=\"none\" stroke=\"#ad8860\" stroke-width=\"4\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e2f3ed\" stroke=\"#ad8860\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">法律</text>"
      }
    },
    {
      "title": "制定意見與文件",
      "subtitle": "分析與文件",
      "summary": "把分析、選項及可能風險向客戶解釋，並按需要草擬文件。",
      "action": "提出選項",
      "detail": [
        "法律意見通常涉及風險、限制和不確定性。",
        "合約或其他文件須配合當事人目的與適用法律。",
        "客戶可考慮法律以外的時間、成本和商業因素。"
      ],
      "industry": "商務律師與法律文件專員等角色按工作範圍協作；實際分工依機構與情況而異。",
      "quiz": {
        "question": "一份合適的法律意見應包括甚麼？",
        "options": [
          "可行選項、風險及不確定性",
          "只陳述最樂觀結果",
          "保證法律問題一定沒有風險"
        ],
        "answer": 0,
        "explanation": "法律結果取決於事實、證據及適用法律；解釋不同選項與限制有助客戶作出知情決定。"
      },
      "visual": {
        "before": "已整理的分析和風險",
        "after": "形成可比較的選項或文件草稿",
        "beforeSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#8772aa\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">分析</text><path d=\"M170 112h58\" fill=\"none\" stroke=\"#a5b7c6\" stroke-width=\"3\" stroke-dasharray=\"6 6\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#f8fafc\" stroke=\"#a5b7c6\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">？</text>",
        "afterSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#8772aa\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">分析</text><path d=\"M169 112h60m-10-8 10 8-10 8\" fill=\"none\" stroke=\"#ad8860\" stroke-width=\"4\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e2f3ed\" stroke=\"#ad8860\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">文件</text>"
      }
    },
    {
      "title": "協商或爭議解決",
      "subtitle": "爭議與方式",
      "summary": "當事人可按情況協商、調解、仲裁或經法院處理爭議。",
      "action": "比較方式",
      "detail": [
        "不同爭議解決方式的程序、成本和效力各有不同。",
        "不是每項爭議都需要上庭；是否適用取決於情況及法律。",
        "法官獨立裁決，律師代表客戶並須遵守專業責任。"
      ],
      "industry": "調解員與大律師等角色按工作範圍協作；實際分工依機構與情況而異。",
      "quiz": {
        "question": "解決爭議是否一定要上庭？",
        "options": [
          "必須直接提交法院處理",
          "不一定，可按情況考慮其他方式",
          "仲裁必定適用於所有情況"
        ],
        "answer": 1,
        "explanation": "爭議可按情況透過協商、調解、仲裁或訴訟處理；是否適用及效力須按個案確認。"
      },
      "visual": {
        "before": "雙方爭議尚未解決",
        "after": "列出可比較的爭議處理方式",
        "beforeSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#8772aa\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">爭議</text><path d=\"M170 112h58\" fill=\"none\" stroke=\"#a5b7c6\" stroke-width=\"3\" stroke-dasharray=\"6 6\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#f8fafc\" stroke=\"#a5b7c6\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">？</text>",
        "afterSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#8772aa\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">爭議</text><path d=\"M169 112h60m-10-8 10 8-10 8\" fill=\"none\" stroke=\"#ad8860\" stroke-width=\"4\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e2f3ed\" stroke=\"#ad8860\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">方式</text>"
      }
    },
    {
      "title": "執行及持續合規",
      "subtitle": "結果與跟進",
      "summary": "完成文件或結果後，按需要跟進義務及保留紀錄。",
      "action": "安排跟進",
      "detail": [
        "簽署文件不代表所有後續責任已完成。",
        "組織可能要追蹤期限、內部程序及適用規例變動。",
        "法律專業的資格及執業要求會因地區和職務而不同。"
      ],
      "industry": "合規專員與企業法務等角色按工作範圍協作；實際分工依機構與情況而異。",
      "quiz": {
        "question": "完成協議後仍可能需要甚麼？",
        "options": [
          "假設簽署後無須再留意期限",
          "只通知當事人，無須記錄應履行事項",
          "跟進期限及履行責任"
        ],
        "answer": 2,
        "explanation": "協議可能包含付款、交付或其他期限，簽署後仍需跟進，才能履行約定的義務。"
      },
      "visual": {
        "before": "已有協議、決定或合規要求",
        "after": "整理要跟進的工作和期限",
        "beforeSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#8772aa\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">結果</text><path d=\"M170 112h58\" fill=\"none\" stroke=\"#a5b7c6\" stroke-width=\"3\" stroke-dasharray=\"6 6\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#f8fafc\" stroke=\"#a5b7c6\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">？</text>",
        "afterSvg": "<rect x=\"55\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e5eef7\" stroke=\"#8772aa\" stroke-width=\"3\"/><text x=\"112\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">結果</text><path d=\"M169 112h60m-10-8 10 8-10 8\" fill=\"none\" stroke=\"#ad8860\" stroke-width=\"4\"/><rect x=\"230\" y=\"78\" width=\"114\" height=\"68\" rx=\"14\" fill=\"#e2f3ed\" stroke=\"#ad8860\" stroke-width=\"3\"/><text x=\"287\" y=\"119\" text-anchor=\"middle\" font-size=\"16\" fill=\"#38566f\">跟進</text>"
      }
    }
  ],
  "industries": [
    {
      "title": "了解情況與委託",
      "description": "法律專業人員先了解問題、當事人及需要處理的範圍。",
      "careers": [
        {
          "name": "律師",
          "categories": [
            "法律實務"
          ]
        },
        {
          "name": "法律助理",
          "categories": [
            "司法與支援"
          ]
        }
      ],
      "steps": [
        0
      ]
    },
    {
      "title": "整理事實與證據",
      "description": "收集有關文件、時間及陳述，分清已知與待核實事項。",
      "careers": [
        {
          "name": "法律助理",
          "categories": [
            "司法與支援"
          ]
        },
        {
          "name": "訴訟律師",
          "categories": [
            "法律實務"
          ]
        }
      ],
      "steps": [
        1
      ]
    },
    {
      "title": "研究適用法律",
      "description": "按司法管轄區和事實查找條例、判例及相關規則。",
      "careers": [
        {
          "name": "法律研究員",
          "categories": [
            "司法與支援"
          ]
        },
        {
          "name": "律師",
          "categories": [
            "法律實務"
          ]
        }
      ],
      "steps": [
        2
      ]
    },
    {
      "title": "制定意見與文件",
      "description": "把分析、選項及可能風險向客戶解釋，並按需要草擬文件。",
      "careers": [
        {
          "name": "商務律師",
          "categories": [
            "法律實務"
          ]
        },
        {
          "name": "法律文件專員",
          "categories": [
            "司法與支援"
          ]
        }
      ],
      "steps": [
        3
      ]
    },
    {
      "title": "協商或爭議解決",
      "description": "當事人可按情況協商、調解、仲裁或經法院處理爭議。",
      "careers": [
        {
          "name": "調解員",
          "categories": [
            "司法與支援"
          ]
        },
        {
          "name": "大律師",
          "categories": [
            "法律實務"
          ]
        }
      ],
      "steps": [
        4
      ]
    },
    {
      "title": "執行及持續合規",
      "description": "完成文件或結果後，按需要跟進義務及保留紀錄。",
      "careers": [
        {
          "name": "合規專員",
          "categories": [
            "科技與管理"
          ]
        },
        {
          "name": "企業法務",
          "categories": [
            "法律實務"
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
      "term": "法律制度",
      "definition": "規則、司法機構和程序共同構成制度，會因司法管轄區而異。"
    },
    {
      "term": "法律意見",
      "definition": "專業人員按事實及適用法律提供分析，並不保證某個結果。"
    },
    {
      "term": "保密與利益衝突",
      "definition": "處理客戶資料及代表不同人士時，需要遵守相關專業規則。"
    },
    {
      "term": "了解情況與委託",
      "definition": "法律專業人員先了解問題、當事人及需要處理的範圍。"
    },
    {
      "term": "整理事實與證據",
      "definition": "收集有關文件、時間及陳述，分清已知與待核實事項。"
    },
    {
      "term": "研究適用法律",
      "definition": "按司法管轄區和事實查找條例、判例及相關規則。"
    },
    {
      "term": "制定意見與文件",
      "definition": "把分析、選項及可能風險向客戶解釋，並按需要草擬文件。"
    },
    {
      "term": "協商或爭議解決",
      "definition": "當事人可按情況協商、調解、仲裁或經法院處理爭議。"
    },
    {
      "term": "執行及持續合規",
      "definition": "完成文件或結果後，按需要跟進義務及保留紀錄。"
    }
  ],
  "finalQuiz": [
    {
      "question": "律師收到新委託時，先檢查利益衝突有甚麼作用？",
      "options": [
        "評估是否能符合對客戶的專業責任",
        "預測法庭最後會如何判決",
        "取代與客戶討論費用"
      ],
      "answer": 0,
      "explanation": "律師若同時對不同客戶負有互相衝突的責任，可能影響獨立判斷，因此須依適用專業規則檢查。"
    },
    {
      "question": "兩份文件對同一事實有不同記載，應怎樣處理？",
      "options": [
        "只保留對客戶有利的版本",
        "記錄差異並進一步查證",
        "立即假設較新的文件必定正確"
      ],
      "answer": 1,
      "explanation": "文件可能記載不完整或有錯誤；保留並調查差異，有助建立可靠的事實基礎。"
    },
    {
      "question": "研究法律時為何要確認司法管轄區？",
      "options": [
        "所有普通法地區的規則完全一樣",
        "只要有網上資料便不必查地區",
        "不同地區的法律及判例適用範圍可能不同"
      ],
      "answer": 2,
      "explanation": "法例及判例的適用範圍因地區而異；外地資料可能不能直接用於本案。"
    },
    {
      "question": "法律意見談及訴訟風險，哪種說法較負責任？",
      "options": [
        "說明可能結果及分析的限制",
        "保證案件一定勝訴",
        "只列最樂觀結果以免客戶擔心"
      ],
      "answer": 0,
      "explanation": "案件結果取決於證據、法律及其他不確定因素；負責任的意見需要說明限制，不能保證勝訴。"
    },
    {
      "question": "商業爭議是否只能交法院？",
      "options": [
        "任何爭議都必須先上訴",
        "視乎情況，也可考慮協商、調解或仲裁",
        "所有仲裁結果都與法院程序完全相同"
      ],
      "answer": 1,
      "explanation": "不同情況可考慮協商、調解、仲裁或訴訟；適用與否及法律效力取決於個案和規則。"
    },
    {
      "question": "生成式 AI 提供判例引用後應怎樣處理？",
      "options": [
        "只要格式正確便可直接引用",
        "以工具輸出代替專業判斷",
        "核對判例原文、效力及適用地區"
      ],
      "answer": 2,
      "explanation": "生成式 AI 可能產生不存在或不適用的判例；核對原文和效力有助避免錯誤引用。"
    }
  ],
  "sources": [
    {
      "title": "香港司法機構：司法獨立",
      "url": "https://www.judiciary.hk/en/about_us/wel_message.html"
    },
    {
      "title": "香港律政司：普通法",
      "url": "https://www.doj.gov.hk/en/our_legal_system/the_common_law.html"
    },
    {
      "title": "香港律師會：AI 對法律專業的影響",
      "url": "https://www.hklawsoc.org.hk/-/media/HKLS/Home/News/2024/LSHK-Position-Paper_AI_EN.pdf?rev=77bf900208614367b9cbb15fd10aaa58"
    },
    {
      "title": "香港法律援助署：法律援助",
      "url": "https://www.lad.gov.hk/eng/las/overview.html"
    },
    {
      "title": "香港律政司：香港法律制度",
      "url": "https://www.doj.gov.hk/en/archive/legal_system_in_hong_kong_5th_edition.html"
    },
    {
      "title": "香港律政司：普通法歷史",
      "url": "https://www.doj.gov.hk/en/community_engagement/speeches/pdf/sj20160809e2.pdf"
    }
  ],
  "next": {
    "name": "會計與審計",
    "href": "../accounting/",
    "description": "繼續探索會計與審計如何與其他行業連繫。"
  }
};

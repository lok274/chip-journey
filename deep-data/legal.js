window.INDUSTRY_DEEP_DIVE = {
  "id": "legal",
  "title": "法律服務",
  "intro": "法律服務怎樣把事實、法律和客戶需要連接起來？認識研究、意見、爭議處理及專業責任。",
  "sections": [
    {
      "title": "先辨認適用地區及法律",
      "objective": "解釋為甚麼不能把外地法律直接套用。",
      "paragraphs": [
        "法律問題通常先看事件涉及哪個司法管轄區、甚麼時期及哪些事實。香港的普通法原則可見於法院判決；成文法例及其他適用法律也需要一併考慮。",
        "外地判例可能提供參考，但效力及適用性不能只憑相似標題判斷。研究時需核對原文、法院層級、其後變化，以及案件事實是否相近。"
      ],
      "sourceIndices": [
        1
      ]
    },
    {
      "title": "從事實到專業意見",
      "objective": "分辨已證實事實、假設及法律結論。",
      "paragraphs": [
        "客戶提供的資料可能有遺漏或互相矛盾。律師須確認委託範圍、檢查利益衝突，並以文件和其他資料核實；對尚未核實的內容應清楚標為假設。",
        "意見應說明可能方案、成本、時間、風險和不確定性。法律分析不能保證訴訟結果；遇到資料改變，原先判斷也可能需要更新。"
      ],
      "sourceIndices": [
        3
      ]
    },
    {
      "title": "爭議解決與服務分工",
      "objective": "比較協商、調解和訴訟的取捨。",
      "paragraphs": [
        "爭議不一定直接進入法院。當事人可視乎合約與適用規則考慮協商、調解、仲裁或訴訟；程序、成本、保密程度與結果效力並不相同。",
        "律師、客戶、法院、專家和法律研究工具各有角色。香港法律援助設有不同計劃及審查條件；並非所有案件或申請人都會自動獲批。"
      ],
      "sourceIndices": [
        2,
        4
      ]
    },
    {
      "title": "工具與職業責任",
      "objective": "說明 AI 輔助研究仍需要人工核實的原因。",
      "paragraphs": [
        "法律資訊平台可搜尋判例、整理文件及協助比較資料，但生成式 AI 可能虛構引文、忽略新判決或混淆地區。法律專業人員仍須核對來源和適用性。",
        "律師、法律助理、研究員和技術人員的職責不同；使用外部工具時也要留意保密、資料權限與專業規則。實際法律意見需要按個案和當地法律處理。"
      ],
      "sourceIndices": [
        0,
        3
      ]
    }
  ],
  "diagram": {
    "title": "法律分析的資訊關係",
    "kind": "roles",
    "nodes": [
      "客戶與事實",
      "法律研究",
      "專業意見",
      "解決方案"
    ],
    "caption": "可能反覆核查與修訂；程序及結果因案件和地區而異。"
  },
  "realCase": {
    "title": "跨司法管轄區研究工具",
    "date": "2026-10-14",
    "description": "Thomson Reuters 公布 CoCounsel Legal 的跨境法律研究功能，並說明不同市場分階段推出。這顯示法律研究工具可協助處理多地資料，但不代表所有地區在公告時均可使用，亦不代替專業核實。",
    "sourceIndex": 0
  },
  "scenario": {
    "title": "模擬：合同爭議",
    "prompt": "小企業發現供應商延遲交貨，但雙方對交付日期的記載不同。",
    "options": [
      {
        "label": "先核對合約和往來紀錄，再評估協商",
        "impact": "需要時間收集資料，但有助釐清事實及選項；能否達成協議仍未確定。"
      },
      {
        "label": "立即假定對方違約並拒絕所有溝通",
        "impact": "反應快，但若事實或合約條款尚未釐清，可能增加爭議及成本。"
      }
    ]
  },
  "quiz": [
    {
      "question": "AI 提供一個外地判例，最合適的下一步是甚麼？",
      "options": [
        "核對原文、效力、地區及事實",
        "只看摘要標題",
        "只因結果相似便直接使用"
      ],
      "answer": 0,
      "explanation": "判例可能不存在、已改變或不適用於當地；必須核對原始資料及案件條件。"
    },
    {
      "question": "兩份文件對日期有不同記載，應如何處理？",
      "options": [
        "選擇較有利的一份並忽略另一份",
        "記錄差異並進一步查證",
        "把兩個日期取平均"
      ],
      "answer": 1,
      "explanation": "資料差異可能影響法律分析；在核實前應分清已證實事實與假設。"
    },
    {
      "question": "商業爭議是否只能交法院？",
      "options": [
        "任何爭議都必須仲裁",
        "一定要由 AI 決定",
        "視乎合約及規則，也可考慮協商或調解"
      ],
      "answer": 2,
      "explanation": "不同途徑各有成本、程序和效力；能否使用取決於案件及適用規則。"
    },
    {
      "question": "專業法律意見為何需要說明不確定性？",
      "options": [
        "因為結果不受證據影響",
        "結果取決於事實、法律及程序，不能保證",
        "因為所有方案都一樣"
      ],
      "answer": 1,
      "explanation": "證據、適用法律及對方行動均可能影響結果，負責任的意見應解釋限制。"
    },
    {
      "question": "法律研究平台與律師的角色有何不同？",
      "options": [
        "平台可協助查找資料，律師仍需核對及分析",
        "平台必定代表客戶出庭",
        "平台的回答自動構成法院判決"
      ],
      "answer": 0,
      "explanation": "工具可協助整理資訊，但專業人員仍要審視事實、來源和適用法律。"
    }
  ],
  "sources": [
    {
      "title": "Thomson Reuters：跨境法律研究工具",
      "url": "https://www.thomsonreuters.com/en/press-releases/2026/october/legal-work-crosses-borders-now-so-does-cocounsel-legal",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港律政司：普通法及衡平法",
      "url": "https://www.doj.gov.hk/en/our_legal_system/the_common_law.html",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港法律援助署：法律援助概覽",
      "url": "https://www.lad.gov.hk/eng/las/overview.html",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港律師會：專業操守指引",
      "url": "https://www.hklawsoc.org.hk/en/Support-Members/Professional-Support/Professional-Guide/The-hong-kong-solicitors-guide--to-professional-conduct--volume-1",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港律政司：調解服務",
      "url": "https://www.doj.gov.hk/en/legal_dispute/mediation.html",
      "accessed": "2026-12-03"
    }
  ]
};

window.IndustryPerspectives = window.IndustryPerspectives || {};
Object.assign(window.IndustryPerspectives, {
  "property": {
    "sourceIndices": [
      0,
      1,
      3,
      4
    ],
    "business": {
      "customers": "住戶、零售商和企業需要不同的居住或營業空間。",
      "revenue": "發展商可取得物業銷售收入；持有人可收租，管理者可按合約收取服務費。",
      "costs": "土地、設計、建造、借貸、日常管理及維修，具體分攤由合約決定。"
    },
    "map": [
      {
        "role": "土地及政策",
        "detail": "土地權益、規劃和建築條件影響可行方案；不同地區制度不同。"
      },
      {
        "role": "發展與建造",
        "detail": "發展商協調資金、設計專業和承建商，將方案落實。"
      },
      {
        "role": "租售及使用",
        "detail": "租戶和買家按需要比較空間、費用及條款。"
      },
      {
        "role": "管理與更新",
        "detail": "物業管理者及業主安排服務、保養和維修。"
      }
    ],
    "scenario": {
      "prompt": "一棟舊住宅樓宇需要改善升降機，但住戶預算有限。如何比較方案？",
      "options": [
        {
          "label": "分階段更新",
          "benefit": "可分配支出並安排使用。",
          "cost": "多次施工及協調可能增加費用。",
          "uncertainty": "分階段是否安全可行，須由合資格人士評估。"
        },
        {
          "label": "集中一次更新",
          "benefit": "可集中施工與交付。",
          "cost": "初期資金需求較高，期間可能影響住戶。",
          "uncertainty": "實際工期及替代安排需根據樓宇狀況確認。"
        }
      ]
    }
  }
});
window.IndustryAngles = window.IndustryAngles || {};
Object.assign(window.IndustryAngles, {
  "property": {
    "market": {
      "description": "住宅、商舖及辦公室服務不同使用者；人口、工作方式、位置和負擔能力會影響需求。",
      "question": "為何同一區住宅和商舖的需求可能不同？",
      "sourceIndices": [
        0
      ]
    },
    "competition": {
      "description": "物業可在位置、價格、設施、租期和管理質素上競爭；不同類型物業的客戶重視因素不同。",
      "question": "比較兩個商場時，為何不能只看租金？",
      "sourceIndices": [
        3
      ]
    },
    "technology": {
      "description": "樓宇管理可使用數碼工具記錄設施、工單和維修；數據仍須配合現場檢查及專業判斷。",
      "question": "維修紀錄如何幫助物業管理？",
      "sourceIndices": [
        4
      ]
    },
    "policy": {
      "description": "土地、建築及按揭受不同制度管理；香港的規定不必然適用其他地區，且會隨時間改變。",
      "question": "為何不能把舊按揭規則當作今天的上限？",
      "sourceIndices": [
        2
      ]
    },
    "risk": {
      "description": "物業涉及利率、空置、工程延誤和維修等風險；單一數字不能保證未來收入。",
      "question": "若租金減少而利息增加，現金流可能怎樣變化？",
      "sourceIndices": [
        5
      ]
    },
    "impact": {
      "description": "房屋與商業空間影響社區、交通和日常生活；建造及營運也會消耗能源和資源。",
      "question": "改善舊樓時，如何同時考慮住戶負擔及安全？",
      "sourceIndices": [
        0
      ]
    },
    "metrics": {
      "description": "出租率、租金和維修費各有不同用途；比較前要核對時間、地區、物業類型和計算方法。",
      "question": "兩個出租率使用不同分母，為何不一定可直接比較？",
      "sourceIndices": [
        3
      ]
    }
  }
});
window.IndustryAngleDetails = window.IndustryAngleDetails || {};
Object.assign(window.IndustryAngleDetails, {
  "property": {
    "market": {
      "explanation": "需求不等於能立即提供合適空間：土地、資金和基建都需要時間配合。需要亦可隨家庭規模和工作方式改變。",
      "caseStudy": {
        "title": "香港早期公共房屋",
        "date": "1954",
        "description": "房委會資料指出，石硤尾大火後政府於 1954 年興建徙置大廈。",
        "lesson": "突發事件可以改變住屋需求；觀察需求也要看供應能否回應。",
        "sourceTitle": "香港房屋委員會：公共房屋發展",
        "sourceUrl": "https://www.housingauthority.gov.hk/en/about-us/public-housing-heritage/public-housing-development/index.html"
      }
    },
    "competition": {
      "explanation": "租戶除了租金，亦會考慮人流、營業條款和配套；業主的租金收入也不是淨利潤。比較時先確認租約及物業範圍。",
      "caseStudy": {
        "title": "領展零售物業出租",
        "date": "2024-11-06",
        "description": "領展在中期業績中披露香港零售物業組合截至 2024 年 9 月底出租率為 97.8%。",
        "lesson": "出租率可反映指定組合的出租狀況，但不能單獨證明競爭原因。",
        "sourceTitle": "領展：2024／25 中期業績",
        "sourceUrl": "https://www.linkreit.com/en/media/news-releases/link-announces-solid-results-targets-diversification-to-deliver--resilience-and-growth/"
      }
    },
    "technology": {
      "explanation": "紀錄可協助追蹤設備狀況和工作進度，但資料可能過時或不完整。引入工具前，亦要考慮成本、培訓及私隱。",
      "caseStudy": {
        "title": "領展停車場數碼管理",
        "date": "2024-11-06",
        "description": "領展在中期業績披露，報告期間於其 121 個停車場場地引入使用人工智能及雲端技術的管理系統。",
        "lesson": "數碼系統可協助管理及了解使用情況；實際成效仍需核對資料。",
        "sourceTitle": "領展：2024／25 中期業績",
        "sourceUrl": "https://www.linkreit.com/en/media/news-releases/link-announces-solid-results-targets-diversification-to-deliver--resilience-and-growth/"
      }
    },
    "policy": {
      "explanation": "政策可影響融資條件和發展安排，但個別貸款仍取決於貸款機構及申請情況。看政策時要記錄日期、地區與適用範圍。",
      "caseStudy": {
        "title": "香港按揭措施調整",
        "date": "2024-10-16",
        "description": "金管局公布放寬住宅及非住宅物業按揭貸款相關逆周期宏觀審慎措施。",
        "lesson": "政策案例有特定日期；實際申請前仍要查最新規定和貸款條件。",
        "sourceTitle": "香港金融管理局：置業按揭",
        "sourceUrl": "https://www.hkma.gov.hk/eng/smart-consumers/mortgages/"
      }
    },
    "risk": {
      "explanation": "收入減少和費用增加可能同時出現；可設定多個情景，估算能否支付支出。情景不是預測，也不能保證未來結果。",
      "caseStudy": {
        "title": "發展商年度業績",
        "date": "2025-09-04",
        "description": "新鴻基地產在 2024／25 業績公告中描述經濟及市場變化，並披露住宅銷售及租賃表現。",
        "lesson": "公司業績是某段時間的紀錄，不能保證物業未來收入。",
        "sourceTitle": "新鴻基地產：2024／25 年度業績",
        "sourceUrl": "https://www.shkp.com/en-US/media/press-releases/sun-hung-kai-properties-202425-annual-results-announcement"
      }
    },
    "impact": {
      "explanation": "公共設施、可達性與維修安排都會影響使用者。評估時需要考慮現有住戶和附近社區，而不只看建築數量。",
      "caseStudy": {
        "title": "華富邨與社區",
        "date": "1971",
        "description": "房委會介紹華富邨為設有社區設施的公共屋邨例子。",
        "lesson": "居住空間與社區服務相連；社會影響不能只用樓宇數量衡量。",
        "sourceTitle": "香港房屋委員會：公共房屋發展",
        "sourceUrl": "https://www.housingauthority.gov.hk/en/about-us/public-housing-heritage/public-housing-development/index.html"
      }
    },
    "metrics": {
      "explanation": "出租率的分母可能是可出租面積或單位數，統計範圍亦可能不同。毛收入未扣除成本，不能等同淨收入或現金流。",
      "caseStudy": {
        "title": "領展出租率指標",
        "date": "2024-11-06",
        "description": "領展披露截至 2024 年 9 月底香港零售組合出租率為 97.8%。",
        "lesson": "97.8% 是指定組合在指定日期的數字，不能推斷其他物業或未來表現。",
        "sourceTitle": "領展：2024／25 中期業績",
        "sourceUrl": "https://www.linkreit.com/en/media/news-releases/link-announces-solid-results-targets-diversification-to-deliver--resilience-and-growth/"
      }
    }
  }
});

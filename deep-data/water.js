window.INDUSTRY_DEEP_DIVE = {
  "id": "water",
  "title": "深入認識水務服務",
  "intro": "認識食水供應、海水沖廁和污水處理各自的路徑，並探索水資源管理的取捨。",
  "sections": [
    {
      "title": "一、水源與水安全",
      "objective": "辨認原水、食水和非食水",
      "paragraphs": [
        "原水可來自雨水、河流、水庫或海水，不同來源的鹽度、污染物及季節變化均不同，因此需要不同的管理方式。",
        "香港水源包括本地集水、東江水及化淡水。海水沖廁是另一種非食水用途，不能與飲用水混為一談。"
      ],
      "sourceIndices": [
        1
      ]
    },
    {
      "title": "二、食水處理和配水",
      "objective": "了解處理、檢測及管網的關係",
      "paragraphs": [
        "水廠按原水水質及所在地的標準選擇處理方法，經消毒和檢測後，再透過儲存及配水設施送往用戶。",
        "海水化淡可使用逆滲透：用壓力使水通過半透膜，減少鹽分；能源需求、設備維護和濃鹽水處理均需考慮。"
      ],
      "sourceIndices": [
        0
      ]
    },
    {
      "title": "三、污水與環境",
      "objective": "理解污水處理與食水的不同",
      "paragraphs": [
        "生活和工商污水收集後進入處理廠，處理方式視污染物、接收水體、排放標準與設施設計而定。",
        "例如小蠔灣污水處理廠採用化學強化一級處理和紫外線消毒。已處理污水不是自動符合飲用標準，再用須按用途和制度決定。"
      ],
      "sourceIndices": [
        2
      ]
    },
    {
      "title": "四、供水韌性與指標",
      "objective": "比較設計能力、實際產量與風險",
      "paragraphs": [
        "設計容量是設施在指定條件下的產水能力，不能直接視為每天的實際產量；比較時亦要看用水、漏損和水質。",
        "多種水源有助分散供應風險，但每種方案均有成本、能源和環境影響；實際組合應按地方條件及需求評估。"
      ],
      "sourceIndices": [
        0
      ]
    }
  ],
  "diagram": {
    "kind": "roles",
    "title": "產業分工",
    "nodes": [
      "水源與集水",
      "食水處理與檢測",
      "輸水與用戶",
      "污水收集與處理"
    ],
    "caption": "各環節互相配合；實際分工及路徑依地區而異。"
  },
  "realCase": {
    "title": "將軍澳海水化淡廠",
    "date": "2023-12-22",
    "description": "水務署表示將軍澳海水化淡廠第一階段於 2023 年 12 月 22 日開始向公眾供應食水，設計能力約每日 135,000 立方米；擴建為預留安排，非已完成產量。",
    "sourceIndex": 0
  },
  "scenario": {
    "title": "面對乾旱",
    "prompt": "假設你負責水務服務規劃，如何應對供應風險？這是教學情境，並非真實項目決策。",
    "options": [
      {
        "label": "比較節水、漏損治理及多元水源",
        "impact": "可分散風險，但需要投資及時間。"
      },
      {
        "label": "單靠一個水源",
        "impact": "管理可能較簡單，但單一水源受影響時風險較集中。"
      }
    ]
  },
  "quiz": [
    {
      "question": "逆滲透化淡的基本方法是甚麼？",
      "options": [
        "施壓使水通過半透膜",
        "直接把海水加入食水管",
        "只靠改變水的顏色"
      ],
      "answer": 0,
      "explanation": "逆滲透以壓力推動水通過膜，減少鹽分；還需配合水質管理。"
    },
    {
      "question": "設計容量每日 135,000 立方米，是否等於每日實際產量？",
      "options": [
        "不一定，實際取決於運作",
        "一定每日達到設計上限",
        "代表水庫總容量"
      ],
      "answer": 0,
      "explanation": "設計能力與實際產水量不同，需看需求和設備運作。"
    },
    {
      "question": "小蠔灣污水處理後的水能否直接假設可飲用？",
      "options": [
        "不能，須看處理程度和食水標準",
        "必然能飲用",
        "所有污水完全不用處理"
      ],
      "answer": 0,
      "explanation": "污水處理和飲用水標準不同，合適用途需要獨立確認。"
    },
    {
      "question": "海水沖廁在香港屬甚麼？",
      "options": [
        "與食水分開的非食水用途",
        "飲用水的一種名稱",
        "所有地方必須採用的制度"
      ],
      "answer": 0,
      "explanation": "香港部分地區有獨立海水沖廁系統，其他地區制度可不同。"
    },
    {
      "question": "評估化淡方案時應比較甚麼？",
      "options": [
        "水源韌性、能源、成本與環境",
        "只看廠房顏色",
        "假設海水處理零成本"
      ],
      "answer": 0,
      "explanation": "化淡可擴展水源選項，但有能源、工程和環境等取捨。"
    }
  ],
  "sources": [
    {
      "title": "香港水務署：海水化淡",
      "url": "https://www.wsd.gov.hk/en/core-businesses/water-resources/desalination/index.html",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港水務署：水務概況",
      "url": "https://www.wsd.gov.hk/en/publications-and-statistics/pr-publications/the-facts/index.html",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港渠務署：小蠔灣污水處理廠",
      "url": "https://www.dsd.gov.hk/EN/HTML/20519.html",
      "accessed": "2026-12-03"
    },
    {
      "title": "美國環保署：2024 年飲用水 PFAS 標準",
      "url": "https://www.epa.gov/newsreleases/biden-harris-administration-finalizes-first-ever-national-drinking-water-standard?_hsmi=302020830",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港渠務署：沙田污水處理廠",
      "url": "https://www.dsd.gov.hk/EN/HTML/20512.html",
      "accessed": "2026-12-03"
    },
    {
      "title": "香港渠務署：2024 年小蠔灣工程及太陽能設施介紹",
      "url": "https://www.dsd.gov.hk/EN/What_s_New/What_s_New/news30941.html",
      "accessed": "2026-12-03"
    }
  ]
};

window.SECTOR_DATA = {
  "flowMode": "topics",
  "id": "water",
  "name": "水務服務",
  "heroLine1": "水從哪裏來？",
  "heroLine2": "用過的水去了哪裏？",
  "heroDescription": "認識食水供應、海水沖廁和污水處理各自的路徑，並探索水資源管理的取捨。",
  "concepts": [
    {
      "name": "食水供應",
      "description": "收集或取得原水，經處理及檢測後供用戶使用。",
      "tag": "供水"
    },
    {
      "name": "海水沖廁",
      "description": "部分地區以獨立海水管網供應沖廁用水。",
      "tag": "非食水"
    },
    {
      "name": "污水處理",
      "description": "收集用過的水並處理後，按當地規定排放或作合適用途。",
      "tag": "環境"
    }
  ],
  "flow": [
    "取得水源",
    "處理食水",
    "儲存與輸送",
    "海水沖廁",
    "收集和處理污水",
    "節水與監測"
  ],
  "steps": [
    {
      "title": "取得水源",
      "subtitle": "多種來源",
      "summary": "水源可以來自集水區、河流、水庫或海水化淡；實際組合因地方而異。",
      "action": "查看運作",
      "detail": [
        "香港水源包括本地集水、東江水及海水化淡等；水源管理需考慮季節和供應條件。",
        "海水及未處理原水不能直接等同合格食水。"
      ],
      "industry": "收集雨水、取得跨境水源，或使用海水化淡；地區組合不同。",
      "quiz": {
        "question": "哪句描述水源較準確？",
        "options": [
          "水源組合因地區而異",
          "每個地方只靠雨水",
          "海水一定可直接飲用"
        ],
        "answer": 0,
        "explanation": "水源需按地區選擇，原水亦需要適當處理和檢測。"
      },
      "visual": {
        "kind": "material",
        "before": "不同原水來源",
        "after": "收集並安排處理",
        "beforeSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#9ab3c5\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">準備中</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#9ab3c5\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#315e75\" font-family=\"sans-serif\" font-size=\"12\">不同原水來源</text>",
        "afterSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#45b98e\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">已完成</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#45b98e\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#315e75\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"12\">收集並安排處理</text>"
      }
    },
    {
      "title": "處理食水",
      "subtitle": "讓水符合用途",
      "summary": "水廠根據原水特性採用合適處理及消毒，並進行水質監測。",
      "action": "查看運作",
      "detail": [
        "不同水源可能需要不同步驟；水質標準和營運規定因地區而異。",
        "香港將軍澳海水化淡廠使用逆滲透，將海水製成食水來源。"
      ],
      "industry": "按原水特性處理、消毒並檢測食水。",
      "quiz": {
        "question": "食水處理為何不能一概而論？",
        "options": [
          "原水水質和處理要求可能不同",
          "所有水源成分完全一樣",
          "任何原水不經處理也可飲用"
        ],
        "answer": 0,
        "explanation": "處理設計需配合原水特性、目標水質及當地標準。"
      },
      "visual": {
        "kind": "material",
        "before": "未處理原水",
        "after": "處理、消毒與檢測",
        "beforeSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#9ab3c5\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">準備中</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#9ab3c5\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#315e75\" font-family=\"sans-serif\" font-size=\"12\">未處理原水</text>",
        "afterSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#45b98e\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">已完成</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#45b98e\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#315e75\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"12\">處理、消毒與檢測</text>"
      }
    },
    {
      "title": "儲存與輸送",
      "subtitle": "食水管網",
      "summary": "經處理的食水可經水塘、泵房和管網送往用戶。",
      "action": "查看運作",
      "detail": [
        "輸水設施需維護並監察水壓及漏水；位置與地勢會影響設計。",
        "管網中的水質亦需要管理，不能只看水廠出口。"
      ],
      "industry": "水務機構管理儲存、泵送和配水；部分地區另設海水沖廁網。",
      "quiz": {
        "question": "食水輸送包括甚麼工作？",
        "options": [
          "維護泵房、管網和水質",
          "只製造水龍頭",
          "把所有污水直接送回住戶"
        ],
        "answer": 0,
        "explanation": "輸送和儲存是食水服務一部分，需要持續維護與管理。"
      },
      "visual": {
        "kind": "material",
        "before": "處理後食水",
        "after": "經管網送到用戶",
        "beforeSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#9ab3c5\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">準備中</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#9ab3c5\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#315e75\" font-family=\"sans-serif\" font-size=\"12\">處理後食水</text>",
        "afterSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#45b98e\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">已完成</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#45b98e\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#315e75\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"12\">經管網送到用戶</text>"
      }
    },
    {
      "title": "海水沖廁",
      "subtitle": "獨立供應用途",
      "summary": "香港部分地區使用獨立的海水系統供沖廁，減少食水用量。",
      "action": "查看運作",
      "detail": [
        "海水沖廁和飲用食水屬不同用途，通常有獨立管網。",
        "可用範圍及實際設施由當地條件決定，不能當作所有地區皆採用。"
      ],
      "industry": "渠務機構收集污水，處理後按規定排放或作合適再用。",
      "quiz": {
        "question": "海水沖廁與食水應如何區分？",
        "options": [
          "用途及供應管網不同",
          "海水沖廁等於飲用食水",
          "污水管網就是食水管網"
        ],
        "answer": 0,
        "explanation": "海水沖廁屬非食水用途，與食水供應分開管理。"
      },
      "visual": {
        "kind": "material",
        "before": "海水供應",
        "after": "獨立管網供沖廁",
        "beforeSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#9ab3c5\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">準備中</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#9ab3c5\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#315e75\" font-family=\"sans-serif\" font-size=\"12\">海水供應</text>",
        "afterSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#45b98e\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">已完成</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#45b98e\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#315e75\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"12\">獨立管網供沖廁</text>"
      }
    },
    {
      "title": "收集和處理污水",
      "subtitle": "保護水體",
      "summary": "污水經渠管收集，按設施設計去除污染物，然後按要求排放或再用。",
      "action": "查看運作",
      "detail": [
        "處理方式可能包括沉澱、生物處理或消毒，不同設施採用不同組合。",
        "處理後污水是否可作某用途，取決於水質要求及制度，不能一律視為食水。"
      ],
      "industry": "收集雨水、取得跨境水源，或使用海水化淡；地區組合不同。",
      "quiz": {
        "question": "處理後污水是否必定是食水？",
        "options": [
          "不是，須看水質和用途標準",
          "必定可直接飲用",
          "一定完全沒有污染物"
        ],
        "answer": 0,
        "explanation": "處理程度和用途不同；必須看當地要求與實際水質。"
      },
      "visual": {
        "kind": "material",
        "before": "收集生活污水",
        "after": "處理後按規定排放",
        "beforeSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#9ab3c5\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">準備中</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#9ab3c5\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#315e75\" font-family=\"sans-serif\" font-size=\"12\">收集生活污水</text>",
        "afterSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#45b98e\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">已完成</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#45b98e\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#315e75\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"12\">處理後按規定排放</text>"
      }
    },
    {
      "title": "節水與監測",
      "subtitle": "管理需求和風險",
      "summary": "用戶節水、維修滲漏及監察水質，可協助管理有限水資源。",
      "action": "查看運作",
      "detail": [
        "設施需要可靠能源、維修和合資格人員；水量與水質需一起看。",
        "極端天氣及需求增加會影響規劃，應評估多種水源與應變方案。"
      ],
      "industry": "按原水特性處理、消毒並檢測食水。",
      "quiz": {
        "question": "管理水資源時應同時注意甚麼？",
        "options": [
          "水量、水質、漏損及供應風險",
          "只看水龍頭外觀",
          "假設供水永不受天氣影響"
        ],
        "answer": 0,
        "explanation": "水量與水質互相配合，漏水及天氣變化亦影響供應。"
      },
      "visual": {
        "kind": "material",
        "before": "觀察用水與管網",
        "after": "監測並減少浪費",
        "beforeSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#9ab3c5\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">準備中</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#9ab3c5\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#d4e2e8\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#315e75\" font-family=\"sans-serif\" font-size=\"12\">觀察用水與管網</text>",
        "afterSvg": "<rect x=\"30\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#45b98e\"/><text x=\"100\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"13\">已完成</text><path d=\"M180 112h38m-10-10 10 10-10 10\" stroke=\"#45b98e\" stroke-width=\"4\" fill=\"none\"/><rect x=\"230\" y=\"75\" width=\"140\" height=\"75\" rx=\"14\" fill=\"#315e75\"/><text x=\"300\" y=\"119\" text-anchor=\"middle\" fill=\"#fff\" font-family=\"sans-serif\" font-size=\"12\">監測並減少浪費</text>"
      }
    }
  ],
  "industries": [
    {
      "title": "取得水源",
      "description": "水源可以來自集水區、河流、水庫或海水化淡；實際組合因地方而異。",
      "careers": [
        {
          "name": "系統設計工程師",
          "categories": [
            "研發設計"
          ]
        }
      ],
      "steps": [
        0
      ]
    },
    {
      "title": "處理食水",
      "description": "水廠根據原水特性採用合適處理及消毒，並進行水質監測。",
      "careers": [
        {
          "name": "現場工程人員",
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
      "title": "儲存與輸送",
      "description": "經處理的食水可經水塘、泵房和管網送往用戶。",
      "careers": [
        {
          "name": "數據分析師",
          "categories": [
            "軟件與數據"
          ]
        }
      ],
      "steps": [
        2
      ]
    },
    {
      "title": "海水沖廁",
      "description": "香港部分地區使用獨立的海水系統供沖廁，減少食水用量。",
      "careers": [
        {
          "name": "系統設計工程師",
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
      "title": "收集和處理污水",
      "description": "污水經渠管收集，按設施設計去除污染物，然後按要求排放或再用。",
      "careers": [
        {
          "name": "現場工程人員",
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
      "title": "節水與監測",
      "description": "用戶節水、維修滲漏及監察水質，可協助管理有限水資源。",
      "careers": [
        {
          "name": "數據分析師",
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
      "term": "食水供應",
      "definition": "收集或取得原水，經處理及檢測後供用戶使用。"
    },
    {
      "term": "海水沖廁",
      "definition": "部分地區以獨立海水管網供應沖廁用水。"
    },
    {
      "term": "污水處理",
      "definition": "收集用過的水並處理後，按當地規定排放或作合適用途。"
    },
    {
      "term": "取得水源",
      "definition": "水源可以來自集水區、河流、水庫或海水化淡；實際組合因地方而異。"
    },
    {
      "term": "處理食水",
      "definition": "水廠根據原水特性採用合適處理及消毒，並進行水質監測。"
    },
    {
      "term": "儲存與輸送",
      "definition": "經處理的食水可經水塘、泵房和管網送往用戶。"
    },
    {
      "term": "海水沖廁",
      "definition": "香港部分地區使用獨立的海水系統供沖廁，減少食水用量。"
    },
    {
      "term": "收集和處理污水",
      "definition": "污水經渠管收集，按設施設計去除污染物，然後按要求排放或再用。"
    },
    {
      "term": "節水與監測",
      "definition": "用戶節水、維修滲漏及監察水質，可協助管理有限水資源。"
    }
  ],
  "finalQuiz": [
    {
      "question": "香港部分地區海水供應的主要用途是甚麼？",
      "options": [
        "沖廁",
        "直接飲用",
        "代替污水管"
      ],
      "answer": 0,
      "explanation": "海水沖廁使用獨立系統，並非飲用水。"
    },
    {
      "question": "海水化淡的目的之一是甚麼？",
      "options": [
        "把海水處理成可供食水使用的淡水",
        "把食水變成天然氣",
        "取消水質檢測"
      ],
      "answer": 0,
      "explanation": "化淡去除海水中的鹽分等，仍需處理及符合飲用水標準。"
    },
    {
      "question": "污水處理後可否直接當作食水？",
      "options": [
        "不可一概而論，須看水質和用途要求",
        "所有處理後污水必然可飲用",
        "所有處理後污水都不能處理"
      ],
      "answer": 0,
      "explanation": "處理程度與合適用途由水質、技術及所在地制度決定。"
    },
    {
      "question": "食水供應網需要甚麼？",
      "options": [
        "管網、泵房及水質管理",
        "只需要水源",
        "只需要污水處理廠"
      ],
      "answer": 0,
      "explanation": "從水源到用戶需要處理、輸送和監察。"
    },
    {
      "question": "漏水有甚麼影響？",
      "options": [
        "可能浪費已處理的水及增加成本",
        "一定令水質更好",
        "不會影響系統"
      ],
      "answer": 0,
      "explanation": "漏水會造成水量損失，亦可能影響管網運作。"
    },
    {
      "question": "設施每日設計容量代表甚麼？",
      "options": [
        "特定設計下的產水能力，不等於每日實際產量",
        "每天必定生產相同水量",
        "水塘的總面積"
      ],
      "answer": 0,
      "explanation": "設計容量與實際產量不同，實際運作受需求及設備狀況影響。"
    }
  ],
  "sources": [
    {
      "title": "香港水務署：海水化淡",
      "url": "https://www.wsd.gov.hk/en/core-businesses/water-resources/desalination/index.html"
    },
    {
      "title": "香港水務署：水務概況",
      "url": "https://www.wsd.gov.hk/en/publications-and-statistics/pr-publications/the-facts/index.html"
    },
    {
      "title": "香港渠務署：小蠔灣污水處理廠",
      "url": "https://www.dsd.gov.hk/EN/HTML/20519.html"
    },
    {
      "title": "美國環保署：2024 年飲用水 PFAS 標準",
      "url": "https://www.epa.gov/newsreleases/biden-harris-administration-finalizes-first-ever-national-drinking-water-standard?_hsmi=302020830"
    },
    {
      "title": "香港渠務署：沙田污水處理廠",
      "url": "https://www.dsd.gov.hk/EN/HTML/20512.html"
    },
    {
      "title": "香港渠務署：2024 年小蠔灣工程及太陽能設施介紹",
      "url": "https://www.dsd.gov.hk/EN/What_s_New/What_s_New/news30941.html"
    }
  ],
  "next": {
    "name": "環境服務",
    "href": "../environment/",
    "description": "探索污染治理與資源循環的其他服務。"
  }
};

window.INDUSTRY_DEVELOPMENT = {
  id:'insurance', name:'保險業',
  milestones:[
    {period:'2017',title:'獨立保監局接管保險公司監管',description:'香港保險業監管局於 2017 年 6 月 26 日接替政府保險業監理處監管保險公司。',source:0},
    {period:'2017',title:'推出虛擬保險公司快速通道',description:'保監局於 2017 年 9 月推出快速通道，便利符合要求的全數碼分銷保險公司申請授權。',source:1},
    {period:'2019',title:'保險中介直接發牌',description:'自 2019 年 9 月 23 日起，保監局實施保險中介直接發牌制度。',source:2},
    {period:'2024',title:'香港實施風險為本資本制度',description:'香港於 2024 年 7 月 1 日實施風險為本資本制度；統計口徑變動時，跨年比較須小心。',source:3}
  ],
  ecosystem:{description:'投保人支付保費換取合約保障；保險人需處理索償、營運、資本及再保險成本。承保結果和利潤均不確定。',participants:[{name:'個人與企業',role:'比較保單、提供資料、繳付保費並在需要時按條款索償。'},{name:'保險人',role:'設計保單、核保、收取保費、管理資本及處理索償。'},{name:'保險中介',role:'按持牌範圍協助客戶了解及安排保險；代理及經紀的角色與責任不同。'},{name:'再保險人',role:'按合約承擔保險人的部分風險。'},{name:'監管機構',role:'依法律監管授權保險人與持牌中介。'}]},
  geography:{global:'各地的保險市場、產品及監管不同；全球再保險可協助保險人分散風險，但不會消除所有損失。',hongkong:'香港保監局監管香港授權保險人及持牌保險中介。保單保障地區、銷售資格和索償條件須按合約與適用法律確認，不能推定其他地區沿用香港規則。'},
  challenges:[{title:'巨大且同時發生的損失',description:'颱風等災害可能同時觸發大量索償；保險人須評估累積風險、資本及再保險安排。'},{title:'資訊不對稱與信任',description:'承保與理賠涉及資料準確性、保單清晰度和公平處理；資料不足或錯誤會增加爭議。'},{title:'數碼安全',description:'網上服務方便投保與索償，但亦要防範假網站、資料洩漏和詐騙。'}],
  scenarios:[{title:'降低保費還是擴大保障？',choiceA:'降低保費並收窄保障',impactA:'可能降低投保成本，但投保人須承擔更多未受保障的損失。',choiceB:'擴大保障並重新定價',impactB:'可涵蓋更多風險，但保費及資本需求可能上升。'},{title:'加速理賠還是加強審核？',choiceA:'簡化低風險索償流程',impactA:'可縮短等待時間，但仍須防止資料錯誤和欺詐。',choiceB:'對高風險個案加強核實',impactB:'可改善風險控制，但增加時間和處理成本。'}],
  careers:[{role:'精算師',subjects:'數學、統計',skills:'風險建模、溝通',pathway:'修讀數學或相關學科，按所屬精算專業團體要求累積考試及實務經驗。'},{role:'核保員',subjects:'商業、數學',skills:'評估資料、判斷風險',pathway:'從保險或商業相關課程及核保助理工作入門，逐步熟悉產品。'},{role:'理賠人員',subjects:'商業、語文',skills:'分析證據、溝通',pathway:'由客戶服務或理賠支援開始，按產品學習索償流程和相關法規。'},{role:'保險科技工程師',subjects:'資訊科技、數學',skills:'程式設計、資料安全',pathway:'學習軟件及數據技能，參與保單或理賠系統開發。'}],
  quiz:[{question:'保險人的收入和成本包括甚麼？',options:['保費收入，以及索償和營運成本','只有廣告收入','只有保費，沒有任何成本'],answer:0,explanation:'保費收入須應付符合條件的索償、營運等成本，並不等於利潤。'},{question:'香港保監局監管代表甚麼？',options:['保證每宗索償成功','按法律監管授權保險人及持牌中介','所有國家使用香港規定'],answer:1,explanation:'監管並不取代保單條款和個案審核；其他地區規則可能不同。'},{question:'大型災害為何影響保險人？',options:['可能有大量索償同時發生','使所有風險消失','所有損失必定沒有投保'],answer:0,explanation:'同一災害可影響許多受保人，形成累積風險。'}],
  sources:[
    {title:'保監局：2017 年接管保險公司監管',url:'https://www.ia.org.hk/en/aboutus/role/history.html',accessed:'2026-12-03'},
    {title:'保監局：第三間虛擬保險公司授權',url:'https://www.ia.org.hk/en/infocenter/press_releases/20200415.html',accessed:'2026-12-03'},
    {title:'保監局：保險中介監管制度',url:'https://www.ia.org.hk/en/infocenter/press_releases/20190923.html',accessed:'2026-12-03'},
    {title:'保監局：風險為本資本制度',url:'https://www.ia.org.hk/en/supervision/reg_insurers_lloyd/an_overview_of_the_risk_based_capital_regime.html',accessed:'2026-12-03'},
    {title:'Swiss Re：2023 年自然災害損失估計',url:'https://www.swissre.com/press-release/New-record-of-142-natural-catastrophes-accumulates-to-USD-108-billion-insured-losses-in-2023-finds-Swiss-Re-Institute/a2512914-6d3a-492e-a190-aac37feca15b',accessed:'2026-12-03'},
    {title:'AIA：2024 年業績',url:'https://www.aia.com/en/media-centre/press-releases/2025/aia-group-press-release-20250314',accessed:'2026-12-03'}
  ]
};

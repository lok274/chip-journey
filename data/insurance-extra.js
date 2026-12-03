window.IndustryPerspectives = Object.assign(window.IndustryPerspectives || {}, {insurance:{
  business:{customers:'個人、家庭和企業按需要購買不同保障。',revenue:'保險人收取保費，並可能有投資收入；收入及結果會因產品和市場而異。',costs:'索償、營運、再保險及資本等均須考慮，保費收入不等於利潤。'},
  map:[{role:'投保人',detail:'比較條款、繳付保費，按需要提出索償。'},{role:'保險中介',detail:'按其牌照及責任協助客戶了解和安排保險。'},{role:'保險人',detail:'核保、管理資本並按合約處理索償。'},{role:'再保險人',detail:'按再保險合約承擔保險人的部分風險。'}],
  scenario:{prompt:'設計旅遊保障時，如何在保費和保障範圍之間取捨？',options:[{label:'降低保費並收窄保障',benefit:'投保成本可能降低。',cost:'投保人可能承擔更多未受保損失。',uncertainty:'索償頻率及客戶需求可能改變。'},{label:'增加保障並重新定價',benefit:'可能涵蓋更多事故。',cost:'保費和風險管理成本可能增加。',uncertainty:'實際索償及核保結果無法事先確定。'}]},sourceIndices:[2,4]
}});
window.IndustryAngles = Object.assign(window.IndustryAngles || {}, {insurance:{
  market:{description:'市場需求取決於人口、收入、疾病與財產風險，以及人們對保障的認識。',question:'如何區分市場需求、保費收入和保險人的利潤？',sourceIndices:[5]},
  competition:{description:'保險人透過保障、價格、服務、信任與分銷渠道競爭。',question:'保費較低是否一定代表保障較好？',sourceIndices:[1]},
  technology:{description:'網上投保和數碼理賠可以改變服務速度，也帶來身份核實與資訊保安挑戰。',question:'自動化如何影響理賠效率與錯誤處理？',sourceIndices:[1]},
  policy:{description:'保險監管涉及保險人資本、中介牌照及消費者保障，制度按地區不同。',question:'香港監管和保單保障之間有甚麼分別？',sourceIndices:[0,2,3]},
  risk:{description:'保險人面對事故集中發生、定價偏差、資產波動與再保險對手等風險。',question:'為甚麼同一場災害可能影響很多保單？',sourceIndices:[4]},
  impact:{description:'保險有助分擔符合條件的損失，但未投保、除外事項或不足保額會留下保障缺口。',question:'甚麼人和損失可能仍然未有保障？',sourceIndices:[4]},
  metrics:{description:'比較保險數據時，應區分保費、索償、利潤與新業務價值，並核對統計口徑。',question:'新業務價值是否等同當年實際利潤？',sourceIndices:[5]}
}});
window.IndustryAngleDetails = Object.assign(window.IndustryAngleDetails || {}, {insurance:{
  market:{explanation:'需求不等於成交：一個人可能需要保障，卻因保費、限制或申請條件未購買。單一公司的表現亦不能代表整個市場。',caseStudy:{title:'香港一般保險 2024 年統計',date:'2024',description:'保監局統計 2024 年一般保險毛保費為 977.91 億港元，涵蓋財年於 7 至 12 月結束的 88 間保險人，包括在岸及離岸業務；其他公司另列。',lesson:'統計範圍和申報口徑改變會影響比較，毛保費也不是利潤。',sourceTitle:'保監局：2024 年一般保險概覽',sourceUrl:'https://www.ia.org.hk/en/infocenter/statistics/files/GB_Market_Overview_2024_Eng_Final.pdf'}},
  competition:{explanation:'客戶比較的不只是價格，還包括合約內容、服務渠道與公司履行責任的能力；數碼渠道亦是不同營運模式之一。',caseStudy:{title:'Bowtie 獲香港保險人授權',date:'2018-12',description:'保監局紀錄顯示 Bowtie 於 2018 年獲授權，年報記載香港首間虛擬保險人在 2018 年 12 月獲授權。',lesson:'新渠道能改變接觸客戶的方式，但不能單憑渠道推斷保費最低或保障最全面。',sourceTitle:'保監局：授權保險人紀錄',sourceUrl:'https://www.ia.org.hk/en/supervision/reg_insurers_lloyd/files/2613802.pdf'}},
  technology:{explanation:'自動化可協助輸入資料和處理程序，但資料品質、私隱及例外個案仍需要人員或適當控制。',caseStudy:{title:'第三間虛擬保險人獲授權',date:'2020-04-15',description:'保監局公布第三間虛擬保險人獲授權，並說明快速通道支援使用數碼渠道提供包括索償處理在內的服務。',lesson:'數碼服務需要同時考慮客戶方便和穩健處理，獲授權並不保證每宗索償成功。',sourceTitle:'保監局：第三間虛擬保險公司獲授權',sourceUrl:'https://www.ia.org.hk/en/infocenter/press_releases/20200415.html'}},
  policy:{explanation:'牌照及資本規則監管機構如何營運；客戶是否獲賠仍需按保單和個案決定。跨境銷售及保障範圍亦不能假設相同。',caseStudy:{title:'香港保險中介直接發牌制度',date:'2019-09-23',description:'保監局在 2019 年 9 月 23 日實施保險中介直接發牌制度，接替原有自律規管安排。',lesson:'選擇中介時可查核牌照，並理解其身份及適用地區。',sourceTitle:'保監局：保險中介監管制度',sourceUrl:'https://www.ia.org.hk/en/infocenter/press_releases/20190923.html'}},
  risk:{explanation:'若風險彼此相關，例如同一風暴影響許多建築，單靠增加保單數量未必足以分散損失；資本及再保險安排也很重要。',caseStudy:{title:'洛杉磯山火造成的再保險損失估計',date:'2025-02-27',description:'Swiss Re 當時估計 2025 年洛杉磯山火令集團面對少於 7 億美元的初步索償，同時估計整個受保市場損失約 400 億美元；兩者是不同範圍。',lesson:'同一災害可造成多宗索償；初步估計可能變動，不能將市場損失當作單一公司損失。',sourceTitle:'Swiss Re：2024 年全年業績',sourceUrl:'https://www.swissre.com/en/japan/news-insights/press-release/pr-20250227-fy-2024-press-release-japan.html'}},
  impact:{explanation:'災後復原不只取決於保險；沒有投保或保障不足的家庭與企業，仍須面對合約以外的損失。',caseStudy:{title:'自然災害的保障缺口',date:'2024-03-26',description:'Swiss Re Institute 指出 2023 年自然災害的受保損失約為 1,080 億美元，並非所有經濟損失都有保險保障。',lesson:'受保損失與經濟損失是不同指標；研究保障缺口時須留意定義和估計方法。',sourceTitle:'Swiss Re Institute：2023 年自然災害',sourceUrl:'https://www.swissre.com/press-release/New-record-of-142-natural-catastrophes-accumulates-to-USD-108-billion-insured-losses-in-2023-finds-Swiss-Re-Institute/a2512914-6d3a-492e-a190-aac37feca15b'}},
  metrics:{explanation:'不同數字回答不同問題：保費是收入之一，利潤扣除了相關成本，而新業務價值依假設估算未來價值。比較時應標示期間與範圍。',caseStudy:{title:'友邦的新業務價值',date:'2025-03-14',description:'友邦公布 2024 年新業務價值 47.12 億美元，按固定匯率比上年增長 18%。',lesson:'增長率須註明匯率口徑，新業務價值也不等於當年保費收入或已實現利潤。',sourceTitle:'AIA：2024 年全年業績',sourceUrl:'https://www.aia.com/en/media-centre/press-releases/2025/aia-group-press-release-20250314'}}
}});

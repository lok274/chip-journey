window.INDUSTRY_DEEP_DIVE = {
  id:'insurance',title:'保險業',intro:'從風險池、定價、核保與理賠，到再保險和香港監管，理解保障的運作與限制。',
  sections:[
    {title:'風險池與定價',objective:'理解保費與風險分攤',paragraphs:['保險人匯集許多保單的保費，按保單條款支付符合條件的損失。並非每一位投保人都會索償，實際索償總額與時間也不能事先確定。','定價可能考慮預期索償、營運成本、再保險和其他因素。災害可能同時影響許多人，因此即使風險池很大，保險人也需要資本和風險管理。'],sourceIndices:[0,1]},
    {title:'保單與核保',objective:'分辨保障、除外事項及核保結果',paragraphs:['保單訂明保障事件、有效期、限額及除外事項。有些產品設免賠額或其他限制，即使事件看似受保，實際金額仍須按合約計算。','核保是保險人評估申請及決定是否承保的過程，結果可能包括附加條件或拒絕。投保人應如實回答申請問題，並確認保障何時生效及適用地區。'],sourceIndices:[0,2]},
    {title:'索償與再保險',objective:'理解索償核實及保險人的風險轉移',paragraphs:['事故發生後，受保人應按照保單要求通知保險人並提交所需證據。保險人會核實事件與條款；保障有除外或不符合條件時，索償可能被拒。','保險人可向再保險人安排承擔部分風險，尤其在巨大或相關損失的情況。再保險是兩個機構之間的安排，並不自動改變投保人與原保險人的合約。'],sourceIndices:[0,1]},
    {title:'監管和保障缺口',objective:'比較香港監管及未投保損失',paragraphs:['香港保監局監管授權保險人和持牌保險中介。監管不是所有產品的賠償保證；其他地區的監管、銷售及保單保障地區可能不同。','未投保或超出保單範圍的損失可造成保障缺口。比較保險損失和經濟損失時，應留意統計範圍及估計方法，不能把全部經濟損失當成索償額。'],sourceIndices:[3,1]}
  ],
  diagram:{title:'保險服務的主要角色',kind:'roles',nodes:['投保人','保險人','再保險人','監管機構'],caption:'各方的合約與法律責任不同；投保人的保障以其保單和適用法律為準。'},
  realCase:{title:'2023 年自然災害損失',date:'2024-03-26',description:'Swiss Re Institute 估計 2023 年全球自然災害造成約 1,080 億美元受保損失；這是估計值，並非所有災害經濟損失都受保。',sourceIndex:1},
  scenario:{title:'比較兩份保單',prompt:'假設兩份保單保費不同，應如何選擇？',options:[{label:'只選保費最低的一份',impact:'可能忽略除外事項、免賠額和保障限額，未必符合需要。'},{label:'比較保障、除外、限額及負擔能力',impact:'有助理解取捨，但實際投保及理賠仍須依條款和情況判斷。'}]},
  quiz:[
    {question:'保費收入是否等於利潤？',options:['不等於，還須考慮索償和成本','等於，因為不會有索償','必定全部退還'],answer:0,explanation:'保險人有索償、再保險和營運等成本，實際結果亦不確定。'},
    {question:'免賠額一般指甚麼？',options:['由受保人按條款自行承擔的部分','所有事故自動全額賠償','政府支付的保費'],answer:0,explanation:'免賠額通常由受保人承擔，具體計算應依保單。'},
    {question:'提交申請後是否一定獲得保障？',options:['是','不一定，要看核保和生效條件','購買前已自動生效'],answer:1,explanation:'保險人可按申請資料決定是否承保及附加條件。'},
    {question:'再保險主要協助誰管理風險？',options:['保險人','只有醫院','只限保險中介'],answer:0,explanation:'再保險是保險人與再保險人之間的風險安排。'},
    {question:'為何不能將自然災害所有經濟損失當作已投保損失？',options:['部分損失沒有保障或超出保單範圍','兩者一定相等','經濟損失不受統計方法影響'],answer:0,explanation:'受保損失只是特定範圍，未投保及不保事項可造成保障缺口。'}
  ],
  sources:[{title:'保監局：旅遊保險索償個案',url:'https://www.ia.org.hk/en/travel_insurance/claims_cases.html',accessed:'2026-12-03'},{title:'Swiss Re Institute：2023 年自然災害',url:'https://www.swissre.com/press-release/New-record-of-142-natural-catastrophes-accumulates-to-USD-108-billion-insured-losses-in-2023-finds-Swiss-Re-Institute/a2512914-6d3a-492e-a190-aac37feca15b',accessed:'2026-12-03'},{title:'保監局：危疾保險注意事項',url:'https://education.ia.org.hk/en/faq.html',accessed:'2026-12-03'},{title:'保監局：保險中介監管制度',url:'https://www.ia.org.hk/en/infocenter/press_releases/20190923.html',accessed:'2026-12-03'}]
};

window.SECTOR_DATA = {
  flowMode: 'topics', id: 'insurance', name: '保險業',
  categories: ['全部', '服務與營運', '風險與合規', '產品與精算', '科技與數據'],
  heroLine1: '意外發生時，', heroLine2: '風險如何分擔？',
  heroDescription: '從保費、承保及條款到索償與再保險，認識保險的運作、限制和相關職業。',
  concepts: [
    {name:'風險分攤',description:'保險人匯集符合條件的投保人所繳保費，按保單約定應付符合條件的索償。',tag:'共同分擔'},
    {name:'保險合約',description:'保障範圍、期限、限額與除外事項由保單條款決定。',tag:'細閱條款'},
    {name:'核保與理賠',description:'核保評估申請；理賠按事實、證據及保單條款審核。',tag:'評估與核實'}
  ],
  flow: ['風險與保費','保障及除外','核保','理賠','再保險','監管'],
  steps: [
    {title:'風險分攤與保費',subtitle:'將難以預測的損失分攤',summary:'投保人繳交保費，保險人匯集保費以應付合約下的索償和營運成本。',action:'查看保障示意',detail:['保費多少可能受投保範圍、風險、保障額及其他因素影響，實際以保險人報價為準。','匯集風險有助應付部分人的損失，但大規模災害可能令很多人同時索償；保費亦需支付營運等成本。'],industry:'精算師研究風險與定價，產品團隊設計保障。',quiz:{question:'保費的主要用途之一是甚麼？',options:['按合約應付符合條件的索償及營運成本','保證所有投保人收回更多款項','消除所有事故'],answer:0,explanation:'保費支持保險人的理賠及營運；事故和索償仍有不確定性。'},visual:{kind:'insurance',before:'個人面對不確定損失',after:'合約下分擔風險'}},
    {title:'保障範圍與除外事項',subtitle:'買保險先看合約',summary:'保單列明承保事件、限額、免賠額、期限和不保事項；不同產品各有不同。',action:'查看條款示意',detail:['保額是合約中的保障限額；免賠額通常是按條款由受保人自行承擔的部分，計算方式因產品而異。','除外事項或未符合條款可能令索償被拒，即使買了保險也不保證每項損失獲賠。'],industry:'產品設計、法律及合規人員撰寫和審閱保單條款。',quiz:{question:'買保險是否代表所有損失都獲賠？',options:['是','否，要按保障、除外事項及條件判斷','只看廣告即可'],answer:1,explanation:'保單的保障範圍、限額和除外事項等均影響索償結果。'},visual:{kind:'oversight',before:'檢視保單文件',after:'標示條款和限制'}},
    {title:'投保及核保',subtitle:'評估申請並決定條款',summary:'投保人提供所需資料，保險人依其準則評估是否承保及適用條件。',action:'查看核保示意',detail:['不同保險的資料要求不同，例如醫療或健康情況；應完整準確回答申請問題。','保險人可能接受、附加條件、調整保費或拒絕申請；不應假設遞交申請便已獲保障。'],industry:'核保員和精算師評估不同申請及風險。',quiz:{question:'投保申請後保險人可能怎樣做？',options:['一定無條件接受','評估後接受、附加條件或拒絕','毋須查看任何資料'],answer:1,explanation:'核保結果依資料、產品及保險人準則而定。'},visual:{kind:'oversight',before:'提交投保資料',after:'核對風險及條件'}},
    {title:'索償與理賠',subtitle:'按保單條款核實',summary:'發生事故後，受保人按要求通知保險人、提交證據；理賠人員核實後按條款決定。',action:'查看理賠示意',detail:['索償所需文件和期限因保單及事故而異，可能包括收據、醫療紀錄或事故報告。','符合條件並不代表一定全額賠償：限額、免賠額和其他條款均可能影響金額。'],industry:'理賠人員、調查人員及客戶服務團隊協助處理索償。',quiz:{question:'理賠時應考慮甚麼？',options:['事件、證據和保單條款','只看投保人的姓名','有保單便必定無限額賠償'],answer:0,explanation:'保險人需要核實事件和證據，再依合約保障及限制決定。'},visual:{kind:'insurance',before:'事故及索償申請',after:'核實保單保障'}},
    {title:'再保險與資本',subtitle:'保險人也管理自己的風險',summary:'保險人可透過再保險將部分風險轉移給再保險人，亦需管理資本。',action:'查看風險安排',detail:['再保險合約約束保險人與再保險人；一般投保人仍依原有保單向其保險人索償。','再保險不會消除全部風險；大災害、投資損失及對手未履約仍可能影響保險人。'],industry:'再保險經紀、精算及資本管理團隊處理風險分配。',quiz:{question:'再保險主要涉及哪些一方？',options:['保險人和再保險人','只涉及投保人與醫生','只涉及監管機構'],answer:0,explanation:'再保險是保險人與再保險人之間的安排，原保單權利義務仍須按條款判斷。'},visual:{kind:'insurance',before:'保險人承擔保單風險',after:'部分風險安排再保險'}},
    {title:'香港監管與消費者',subtitle:'查核持牌身份及適用地區',summary:'香港保險業監管局監管授權保險人及持牌保險中介；其他地區規則可能不同。',action:'查看監管示意',detail:['在香港，購買前可查核保險人是否獲授權、中介是否持牌，並理解保單保障地區與索償條件。','香港制度並不自動適用於所有司法管轄區；即使機構獲授權，亦不代表每項索償或投資回報有保證。'],industry:'合規人員、保險中介及監管人員各有不同責任。',quiz:{question:'香港監管是否保證每項索償成功？',options:['是','否，個案仍須依合約及事實判斷','所有國家的規則相同'],answer:1,explanation:'監管有其職責，但索償仍受保單條款及個別事實約束。'},visual:{kind:'oversight',before:'查核機構和條款',after:'理解適用監管'}}
  ],
  industries: [
    {title:'保險產品設計',description:'研究客戶需要、保障範圍和產品條款。',careers:[{name:'產品經理',categories:['產品與精算']},{name:'合規專員',categories:['風險與合規']}],steps:[0,1]},
    {title:'精算及定價',description:'利用數據估算風險、設計保費及評估準備。',careers:[{name:'精算師',categories:['產品與精算','科技與數據']}],steps:[0,4]},
    {title:'核保',description:'評估申請及可能的承保條件。',careers:[{name:'核保員',categories:['風險與合規']}],steps:[2]},
    {title:'理賠及服務',description:'核實事故資料，按保單處理索償。',careers:[{name:'理賠人員',categories:['服務與營運']}],steps:[3]},
    {title:'再保險',description:'協助保險人安排部分風險轉移。',careers:[{name:'再保險經紀',categories:['服務與營運','風險與合規']}],steps:[4]},
    {title:'保險科技與監管',description:'改善保單服務、資訊安全及合規流程。',careers:[{name:'系統工程師',categories:['科技與數據']},{name:'合規專員',categories:['風險與合規']}],steps:[5]}
  ],
  glossary:[
    {term:'保費',definition:'投保人按約定支付的保險費用。'},{term:'保單',definition:'載明保險合約保障和條件的文件。'},
    {term:'風險分攤',definition:'匯集多人的風險及資源，以應付符合合約條件的損失。'},{term:'保額',definition:'保單約定的保障金額或限額，實際計算依條款。'},
    {term:'除外事項',definition:'保單列明不予保障的情況或風險。'},{term:'免賠額',definition:'按保單約定由受保人自行承擔的部分。'},
    {term:'核保',definition:'保險人評估申請並決定是否承保及適用條件。'},{term:'索償',definition:'依保單就事故提出給付或賠償申請。'},
    {term:'理賠',definition:'保險人核實索償事實並按條款處理。'},{term:'再保險',definition:'保險人向另一保險人安排承擔部分保險風險。'},
    {term:'保險中介',definition:'按適用規則從事保險銷售及相關活動的人員或機構。'}
  ],
  finalQuiz:[
    {question:'保費可用於甚麼？',options:['按合約支付符合條件的索償及營運成本','消除意外','保證每人獲利'],answer:0,explanation:'保費支持索償和營運，並不消除事故。'},
    {question:'除外事項的意思是甚麼？',options:['任何損失均有保障','合約列明不受保障的情況','無須看合約'],answer:1,explanation:'除外事項列明不保事項，實際以保單為準。'},
    {question:'申請保險後是否一定獲得保障？',options:['是','不是，須視乎核保和保單何時生效','口頭查詢便一定生效'],answer:1,explanation:'是否承保及何時生效須看保險人的決定和合約。'},
    {question:'索償時應留意甚麼？',options:['保單條款及事故證據','只看廣告','每項損失必定全賠'],answer:0,explanation:'理賠需要事實及證據，並按保障條件和限制判斷。'},
    {question:'再保險通常是誰與誰之間的合約？',options:['保險人與再保險人','所有醫生與醫院','乘客與航空公司'],answer:0,explanation:'再保險由保險人安排，原保單仍有獨立條款。'},
    {question:'香港獲授權的保險人是否保證所有索償成功？',options:['是','否，須按事實與合約判斷','全世界的規則都相同'],answer:1,explanation:'香港監管不保證每次索償，其他司法管轄區規則亦可能不同。'}
  ],
  sources:[{title:'保監局：危疾保險投保注意事項',url:'https://education.ia.org.hk/en/faq.html'},{title:'保監局：保險中介監管制度',url:'https://www.ia.org.hk/en/infocenter/press_releases/20190923.html'},{title:'保監局：旅遊保險索償個案',url:'https://www.ia.org.hk/en/travel_insurance/claims_cases.html'}],
  next:{name:'金融業',href:'../finance/',description:'認識銀行、支付及其他金融服務。'}
};

// 每幅簡化圖都只呈現該主題，按鈕前後分別顯示角色或判斷步驟。
const insuranceScene = (left, right, linked) => `<rect x="30" y="72" width="145" height="80" rx="12" fill="#dceafa" stroke="#668cb5" stroke-width="3"/><rect x="225" y="72" width="145" height="80" rx="12" fill="#e8e0ca" stroke="#b69251" stroke-width="3"/><text x="102" y="118" text-anchor="middle" fill="#365977" font-size="16">${left}</text><text x="298" y="118" text-anchor="middle" fill="#71592f" font-size="16">${right}</text>${linked ? '<path d="M177 112h46m-10-9 10 9-10 9" fill="none" stroke="#4b9c89" stroke-width="5"/>' : ''}`;
[
  ['多位投保人','保費與保障'], ['保單','保障與除外'], ['申請資料','核保決定'],
  ['事故與證據','條款審核'], ['保險人','再保險人'], ['保險機構','香港監管']
].forEach(([left,right], i) => {
  window.SECTOR_DATA.steps[i].visual.beforeSvg = insuranceScene(left, right, false);
  window.SECTOR_DATA.steps[i].visual.afterSvg = insuranceScene(left, right, true);
});

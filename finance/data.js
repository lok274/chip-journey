// 金融業教育概覽；各種服務可以獨立運作，圖解不代表真實交易或個人建議。
window.SECTOR_DATA = {
  flowMode: 'topics',
  id: 'finance',
  name: '金融業',
  categories: ['全部', '金融服務與營運', '風險與合規', '研究與設計', '科技與數據'],
  heroLine1: '錢如何流動，',
  heroLine2: '金融機構做甚麼？',
  heroDescription: '由存款、貸款和支付，到保險、投資與監管，探索金融服務及其背後的職業。',
  concepts: [
    { name: '金融服務', description: '銀行、保險公司及其他機構提供存款、借貸、支付或風險保障等不同服務。', tag: '資金與服務' },
    { name: '風險', description: '結果可能與預期不同，例如無法還款、財產受損，或投資價格下跌。', tag: '不確定性' },
    { name: '金融監管', description: '不同監管機構按各自職責監督金融活動，並推動市場及消費者保障。', tag: '規則與保障' }
  ],
  flow: ['存款', '貸款', '支付', '保險', '投資市場', '風險與監管'],
  steps: [
    {
      title: '銀行與存款',
      subtitle: '認識儲存資金的服務',
      summary: '客戶可把資金存放在銀行帳戶，銀行按帳戶條款提供存取或其他服務。',
      action: '查看存款示意',
      detail: [
        '銀行同時管理存款、貸款和其他資金來源；圖解只是簡化示意，並非將某筆存款指定借給某位客戶。',
        '香港存款保障計劃保障符合條件的存款，保障範圍、限額和銀行會員資格均有規定，並非所有產品都受保障。',
        '股票、基金、保險和結構性存款等不屬一般受保障存款；應區分存款、投資和保險產品的條款及風險。'
      ],
      industry: '銀行職員、資金管理和風險管理團隊共同處理帳戶服務及資金安排。',
      quiz: { question: '以下哪句對香港存款保障的描述較準確？', options: ['所有金融產品都自動受到同一保障', '符合條件的存款可受保障，範圍和限額有規定', '銀行存款永遠沒有任何條件或風險'], answer: 1, explanation: '存款保障只適用於符合條件的存款，並有指定範圍和限額；投資及保險產品並非普通存款。' },
      visual: { kind: 'deposit', before: '客戶選擇存款服務', after: '資金存入帳戶示意' }
    },
    {
      title: '借貸與還款',
      subtitle: '借入資金，也要承擔還款責任',
      summary: '借款人取得貸款後，須按協議償還本金、利息及可能涉及的費用。',
      action: '查看借貸示意',
      detail: [
        '本金是借入的金額；利息是借用資金的成本之一。合約亦可能列明其他費用。',
        '貸款機構會按其準則評估申請；是否批准、條款及還款安排因產品和個別情況而異。',
        '過度借貸或逾期還款可能增加財務壓力及費用，亦可能影響信用紀錄；示意並非貸款邀約。'
      ],
      industry: '信貸審批、客戶服務及風險管理人員會參與貸款服務。',
      quiz: { question: '借貸後通常需要按協議償還甚麼？', options: ['本金及利息，並留意可能的費用', '只需記得借款人的名字', '完全不用還款'], answer: 0, explanation: '借款人須遵守協議中的本金、利息、費用及還款安排。' },
      visual: { kind: 'credit', before: '提出借款需要', after: '貸款與還款安排' }
    },
    {
      title: '支付與轉帳',
      subtitle: '讓資金在帳戶間流動',
      summary: '支付服務可按付款人的指示，透過參與的機構和支付系統安排轉帳。',
      action: '模擬支付流程',
      detail: [
        '付款人、收款人、銀行或電子錢包，以及支付系統可能參與不同環節；實際安排取決於服務。',
        '香港「轉數快」連接銀行和儲值支付工具營運商，支援轉帳等服務；不代表每種支付都用同一系統。',
        '示意不會處理真實付款。真實付款前應核對收款人資料及金額，並留意詐騙風險。'
      ],
      industry: '支付網絡、銀行、電子錢包及資訊保安團隊協助提供支付服務。',
      quiz: { question: '付款前應做甚麼？', options: ['不需要查看收款資料', '只看畫面顏色', '核對收款人資料及金額'], answer: 2, explanation: '確認收款人及金額有助減少錯誤和詐騙風險；不同服務的操作安排有所不同。' },
      visual: { kind: 'payment', before: '付款人準備指示', after: '支付機構處理指示' }
    },
    {
      title: '保險與風險保障',
      subtitle: '按保單條款分擔指定風險',
      summary: '投保人支付保費；若發生受保事故，可按保單條款提出索償。',
      action: '查看保險示意',
      detail: [
        '保險保障範圍、限額、除外責任及索償要求因保單而異。',
        '保險並非涵蓋所有損失；某個事故是否獲賠及賠償多少，要按具體條款及事實評估。',
        '保費和保險保障不是相同概念；此處只介紹一般運作，不推薦任何保單。'
      ],
      industry: '保險公司、精算師、核保及索償人員分別參與風險評估與服務。',
      quiz: { question: '保險是否一定賠償所有損失？', options: ['一定，所有保單都相同', '不一定，須按保障範圍及條款評估', '只取決於保單顏色'], answer: 1, explanation: '保障範圍、限額和不保事項等均須按保單內容及事故情況判斷。' },
      visual: { kind: 'insurance', before: '認識不同風險', after: '按保單提供指定保障' }
    },
    {
      title: '投資與資本市場',
      subtitle: '資金提供者與企業之間的連結',
      summary: '企業可透過發行股票或債券籌集資金；投資者可在適用市場買賣相關產品。',
      action: '查看市場示意',
      detail: [
        '股票和債券的性質不同；購買股票通常代表持有公司的一部分權益，債券通常涉及借貸關係。',
        '投資產品價格可能上升或下跌；部分產品不保本，投資者可能損失部分或全部投入資金。',
        '投資涉及市場、發行機構等不同風險；產品獲監管機構認可不等於保證回報或推薦。'
      ],
      industry: '證券公司、市場營運機構、分析師及合規團隊支援交易與資訊處理。',
      quiz: { question: '哪句較符合投資市場的情況？', options: ['所有投資必定保本', '價格可能波動，部分產品可能令投資者損失本金', '獲認可的產品必定獲利'], answer: 1, explanation: '投資有不同風險，部分產品不保本；認可或過往表現不保證日後回報。' },
      visual: { kind: 'markets', before: '企業與資金提供者', after: '市場連結資金與企業' }
    },
    {
      title: '風險管理與監管',
      subtitle: '認識規則和各方責任',
      summary: '金融機構需要管理風險；監管機構按各自職責監督相關金融活動。',
      action: '查看監管示意',
      detail: [
        '風險管理可包括檢視借款人還款能力、資訊安全、詐騙防範及機構的資金安排。',
        '在香港，銀行、證券和保險活動由不同機構按相關職責監督，具體權限及適用規定並不相同。',
        '監管、牌照或保障計劃不代表每項服務沒有風險，也不保證個別交易或投資獲利。'
      ],
      industry: '合規、法規、資訊保安與數據分析人員協助機構辨識及管理風險。',
      quiz: { question: '金融監管是否保證每項投資都賺錢？', options: ['是，監管機構會保證回報', '不是，金融服務和投資仍可能有風險', '只要使用手機就一定有保障'], answer: 1, explanation: '監管按不同法定職責運作，不保證個別交易或投資回報。' },
      visual: { kind: 'oversight', before: '辨識金融活動風險', after: '監察及管理風險' }
    }
  ],
  industries: [
    { title: '銀行與存款', description: '提供帳戶及存款服務，並管理機構的資金和風險。', careers: [{ name: '銀行客戶服務人員', categories: ['金融服務與營運'] }, { name: '銀行風險分析員', categories: ['風險與合規', '科技與數據'] }], steps: [0] },
    { title: '信貸與借貸', description: '評估借款申請、安排貸款條款及管理還款風險。', careers: [{ name: '信貸分析員', categories: ['風險與合規', '科技與數據'] }, { name: '貸款產品經理', categories: ['研究與設計'] }], steps: [1] },
    { title: '支付與金融科技', description: '設計、營運並保護轉帳、支付系統和電子錢包。', careers: [{ name: '支付系統工程師', categories: ['科技與數據'] }, { name: '資訊保安分析員', categories: ['科技與數據', '風險與合規'] }], steps: [2] },
    { title: '保險與精算', description: '設計保障、評估風險及處理保單與索償。', careers: [{ name: '精算師', categories: ['研究與設計', '科技與數據'] }, { name: '保險核保人員', categories: ['風險與合規'] }], steps: [3] },
    { title: '證券與資本市場', description: '支援股票、債券等產品的發行、交易及資訊分析。', careers: [{ name: '市場研究分析員', categories: ['研究與設計', '科技與數據'] }, { name: '證券交易系統工程師', categories: ['科技與數據'] }], steps: [4] },
    { title: '風險管理與監管', description: '辨識金融、營運與資訊風險，並按適用規則監察相關活動。', careers: [{ name: '合規專員', categories: ['風險與合規'] }, { name: '金融風險數據分析員', categories: ['風險與合規', '科技與數據'] }], steps: [5] }
  ],
  glossary: [
    { term: '存款', definition: '存放於銀行等合資格機構的資金；條款及適用保障須視乎帳戶及產品。' },
    { term: '存款保障', definition: '在指定條件和限額下，為合資格銀行存款提供的法定保障；不是所有金融產品均受保障。' },
    { term: '本金', definition: '借貸時借入或投資時投入的金額；其後結果會依協議及產品而異。' },
    { term: '利息', definition: '借用資金的成本，或存款按條款可能獲得的款項。' },
    { term: '支付系統', definition: '協助參與機構按規則處理付款及轉帳的安排。' },
    { term: '保費', definition: '投保人按保單約定支付的費用。' },
    { term: '索償', definition: '在發生事故後，按保單或相關條款提出賠償申請。' },
    { term: '除外責任', definition: '保單列明不提供保障的風險、事故或情況。' },
    { term: '股票', definition: '代表公司一部分權益的證券；價格可能波動。' },
    { term: '債券', definition: '通常由發行人按條款向投資者借款的證券，涉及不同風險。' },
    { term: '風險', definition: '實際結果可能與預期不同，包括損失資金的可能。' },
    { term: '金融監管', definition: '相關機構按法律及各自職責監督金融活動的制度。' }
  ],
  finalQuiz: [
    { question: '存款保障是否適用於所有金融產品？', options: ['是，所有投資及保險都一樣', '不是，適用範圍和限額有規定', '只按產品名稱的長短決定'], answer: 1, explanation: '存款保障有指定範圍和限額，股票、基金及保險並非普通受保障存款。' },
    { question: '借貸時應留意甚麼？', options: ['本金、利息、可能費用及還款安排', '只留意廣告顏色', '只要批准就永遠毋須還款'], answer: 0, explanation: '還款安排、利息和其他可能費用都會影響借貸成本。' },
    { question: '支付前應核對甚麼？', options: ['只看轉帳按鈕是否漂亮', '不用核對任何內容', '收款人資料及金額'], answer: 2, explanation: '付款前應核實收款人及金額，並留意騙案。' },
    { question: '保單是否必定涵蓋所有損失？', options: ['不一定，要看保障範圍、限額和不保事項', '必定，每份保單完全相同', '只看有沒有印紙'], answer: 0, explanation: '不同保單條款各異，保障範圍及索償條件需要個別確認。' },
    { question: '哪句對投資風險的描述較準確？', options: ['任何投資都保證賺錢', '部分產品可能不保本，價格亦可能下跌', '過往表現保證未來結果'], answer: 1, explanation: '投資可能產生損失；部分產品不保本，過往表現不保證未來表現。' },
    { question: '金融監管代表甚麼？', options: ['監管機構保證所有交易有利可圖', '個別金融產品完全沒有風險', '不同機構按各自職責監督相關活動'], answer: 2, explanation: '金融監管有不同職責和範圍，不會保證個別投資回報。' }
  ],
  sources: [
    { title: '香港金融管理局：存款及存款保障', url: 'https://www.hkma.gov.hk/chi/smart-consumers/deposits/' },
    { title: '香港金融管理局：快速支付系統「轉數快」', url: 'https://www.hkma.gov.hk/chi/smart-consumers/faster-payment-system/' },
    { title: '投資者及理財教育委員會：負責任的借貸', url: 'https://www.ifec.org.hk/web/tc/moneyessentials/debts-and-borrowing/before-you-borrow.page' },
    { title: '投資者及理財教育委員會：保險基本知識', url: 'https://www.ifec.org.hk/web/tc/financial-products/insurance/basics/insurance-basics.page' },
    { title: '投資者及理財教育委員會：投資風險', url: 'https://www.ifec.org.hk/web/tc/investment/market-intermediaries/financial-market/risk-management/investment-risk.page' },
    { title: '香港證監會：監管角色', url: 'https://www.sfc.hk/TC/About-the-SFC/Our-role' }
  ],
  next: { name: '科技與行業目錄', href: '../catalog.html', description: '返回目錄，探索科技、能源、醫療及其他產業。' }
};

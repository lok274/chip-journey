// 以治療用生物製劑的研發作簡化示例；不同產品和地區的要求可能不同。
window.SECTOR_DATA = {
  id: 'biopharma',
  name: '生物製藥',
  heroLine1: '一項研究，',
  heroLine2: '如何成為治療選擇？',
  heroDescription: '從理解疾病、研究候選藥物，到臨床試驗、品質檢查及上市後監察，探索生物製藥的旅程。',
  concepts: [
    { name: '生物製劑', description: '一類來源、成分和用途多樣的醫療產品，例如治療蛋白和某些疫苗。', tag: '產品類別' },
    { name: '臨床試驗', description: '在倫理和監管要求下，由自願參與者協助研究藥物的安全性和效果。', tag: '人體研究' },
    { name: '品質管理', description: '從研發到製造持續檢查產品和程序，協助產品符合適用要求。', tag: '製造與檢查' }
  ],
  flow: ['研究疾病', '臨床前研究', '臨床試驗', '監管審評', '製造與供應', '持續監察'],
  steps: [
    {
      title: '理解疾病與研究候選藥物',
      subtitle: '把科學問題轉成研究方向',
      summary: '研究人員先了解疾病及可能影響疾病的生物機制，再尋找值得進一步研究的候選藥物。',
      action: '選出研究方向',
      detail: [
        '候選藥物只是研究對象，不代表已證實能治療疾病，也不代表一定會獲批准。',
        '生物製劑種類很多，包括治療蛋白、部分疫苗、細胞及基因治療等；本教材以治療用生物製劑作簡化例子。',
        '不同研究方向和產品會採用不同方法，未有足夠證據的候選藥物可能停止研發。'
      ],
      industry: '生物研究員、藥物研發人員及數據分析師合作研究疾病和候選方案。',
      quiz: { question: '「候選藥物」是甚麼意思？', options: ['已證明適合所有人的藥物', '有待進一步研究的可能治療方案', '不需要測試就能上市的成品'], answer: 1, explanation: '候選藥物仍需研究；有些候選方案最終不會繼續開發。' },
      visual: { kind: 'discover', before: '觀察疾病問題', after: '提出候選研究方向' }
    },
    {
      title: '進行臨床前研究',
      subtitle: '先收集基礎安全資料',
      summary: '進入人體研究前，研究人員先以適合的方法收集候選藥物的基礎資料，評估可能的風險。',
      action: '檢視研究資料',
      detail: [
        '臨床前研究可能包括實驗室研究，以及按產品和法規要求進行的動物或其他研究。',
        '研究團隊會檢視結果，並考慮是否有足夠資料支持下一階段；結果不一定理想。',
        '人體研究開始前，通常還須符合當地監管、倫理審查和參與者保護要求。'
      ],
      industry: '臨床前研究員、毒理學專家及品質人員分析研究資料和風險。',
      quiz: { question: '臨床前研究的目的之一是甚麼？', options: ['取代所有人體研究', '直接向公眾銷售候選藥物', '了解候選藥物可能帶來的基本風險'], answer: 2, explanation: '臨床前研究有助收集基礎安全資料，但不能取代人體研究。' },
      visual: { kind: 'preclinical', before: '準備研究問題', after: '整理臨床前資料' }
    },
    {
      title: '開展臨床研究',
      subtitle: '與自願參與者一起尋找證據',
      summary: '經適當審查後，研究人員依研究計劃與自願參與者合作，評估藥物的安全性及效果。',
      action: '查看臨床研究階段',
      detail: [
        '臨床研究通常有第一、二、三期：早期側重安全及用量，較後期會收集更多效果與安全資料。',
        '實際研究設計和階段安排可因產品、疾病、證據及地區要求而不同；不是每項研究都能成功。',
        '研究需要保護參與者權益，包括適當的倫理審查及知情同意；是否參與研究是個人的決定。'
      ],
      industry: '臨床研究團隊、醫護人員、研究協調員及統計師合作設計和分析研究。',
      quiz: { question: '臨床試驗的參與者應如何參與？', options: ['在了解研究資料後自願參與', '不需要知道研究內容', '所有人都必須參與'], answer: 0, explanation: '研究需保護參與者權益，知情同意及自願參與很重要。' },
      visual: { kind: 'clinical', before: '準備研究計劃', after: '收集臨床研究證據' }
    },
    {
      title: '提交資料與監管審評',
      subtitle: '由監管機構評估證據',
      summary: '研發團隊向相關監管機構提交資料；審評人員會評估擬定用途的效益、風險和品質資料。',
      action: '檢視審評結果',
      detail: [
        '審評可能涉及臨床研究結果、產品品質、製造資料及擬定的使用說明。',
        '監管機構可能批准、要求更多資料或不批准；提交申請不代表一定獲批。',
        '規定、機構和程序會因地區及產品種類而異；這裏的流程只作一般介紹。'
      ],
      industry: '法規事務、醫學、統計及產品品質專家協助準備和審閱資料。',
      quiz: { question: '提交藥物審評申請後，結果一定是甚麼？', options: ['一定立即批准', '可能批准、要求補充資料或不批准', '再也不需要檢查品質'], answer: 1, explanation: '監管機構會依據提交證據作決定，申請本身不等於獲批。' },
      visual: { kind: 'review', before: '整理申請資料', after: '評估資料與風險' }
    },
    {
      title: '製造、品質檢查與供應',
      subtitle: '按產品要求管理品質',
      summary: '製造團隊在受控條件下生產和檢查產品，並按產品的儲存及運送要求供應。',
      action: '檢查供應準備',
      detail: [
        '製程開發和品質檢查也會在研發及臨床階段進行，不是批准後才首次開始。',
        '生物製劑種類和製法各異；品質管理須配合產品及適用的製造要求。',
        '部分產品需要特定溫度控制，但不能假設所有生物製劑都使用相同儲存條件。'
      ],
      industry: '生物製程、品質保證、品質控制、包裝及供應鏈團隊協同工作。',
      quiz: { question: '關於生物製劑的儲運，哪句較準確？', options: ['所有產品都使用相同的儲存溫度', '儲運條件須按產品要求決定', '生物製劑永遠不需要品質檢查'], answer: 1, explanation: '不同產品有不同儲存和運送要求，部分產品需要溫度控制。' },
      visual: { kind: 'manufacture', before: '準備製造與檢查', after: '完成品質檢查示意' }
    },
    {
      title: '上市後持續監察',
      subtitle: '在更廣泛使用中繼續學習',
      summary: '產品可供使用後，監管機構、醫護人員和製造商仍會收集及評估安全資料。',
      action: '檢視安全監察',
      detail: [
        '更多人或更長時間使用產品後，可能出現試驗期間未察覺的風險訊號。',
        '一宗使用後報告不一定表示產品造成該情況，需要進一步分析。',
        '獲得批准不代表零風險；監察結果可能促使更新資訊、採取其他措施或進一步研究。'
      ],
      industry: '藥物安全監測、醫護、資料分析及監管團隊會持續評估新資料。',
      quiz: { question: '藥物獲批准後，為甚麼仍需監察？', options: ['因為批准保證不會有任何風險', '因為長期或更廣泛使用可能帶來新資料', '因為臨床研究從來沒有進行'], answer: 1, explanation: '上市後資料可幫助發現及評估原先未充分了解的安全問題。' },
      visual: { kind: 'monitor', before: '收集使用後資料', after: '持續評估安全訊號' }
    }
  ],
  industries: [
    { title: '疾病與藥物研究', description: '研究疾病機制，提出並評估可能的治療方向。', careers: [{ name: '生物研究員', categories: ['研發設計'] }, { name: '藥物研發科學家', categories: ['研發設計'] }], steps: [0, 1] },
    { title: '臨床前研究', description: '按研究及法規需要收集候選藥物的基礎安全資料。', careers: [{ name: '毒理學研究員', categories: ['研發設計'] }, { name: '研究實驗室人員', categories: ['研發設計', '工程製造'] }], steps: [1] },
    { title: '臨床研究與數據', description: '設計和協調臨床研究，分析安全與效果資料，並保障參與者權益。', careers: [{ name: '臨床研究協調員', categories: ['研發設計'] }, { name: '生物統計師', categories: ['軟件與數據'] }], steps: [2] },
    { title: '監管與法規事務', description: '整理及審視產品研究、品質和製造資料，配合不同地區的監管要求。', careers: [{ name: '法規事務專員', categories: ['研發設計'] }, { name: '資料管理專員', categories: ['軟件與數據'] }], steps: [3] },
    { title: '製造與品質', description: '在受控條件下製造產品，並檢查產品和程序是否符合要求。', careers: [{ name: '生物製程工程師', categories: ['工程製造'] }, { name: '品質控制專員', categories: ['工程製造'] }], steps: [4] },
    { title: '供應與安全監察', description: '按產品要求安排供應，並持續收集及分析使用後的安全資料。', careers: [{ name: '供應鏈專員', categories: ['工程製造'] }, { name: '藥物安全數據分析師', categories: ['軟件與數據'] }], steps: [4, 5] }
  ],
  glossary: [
    { term: '生物製劑', definition: '來源、組成和用途多樣的一類醫療產品，例如治療蛋白及部分疫苗。' },
    { term: '候選藥物', definition: '可能具治療或預防用途、但仍有待研究的方案。' },
    { term: '臨床前研究', definition: '在人體研究前進行的基礎研究，用於收集與風險及作用相關的資料。' },
    { term: '臨床試驗', definition: '按研究計劃與自願參與者合作，評估治療方法的安全性、效果等問題。' },
    { term: '知情同意', definition: '參與者獲得適當研究資訊後，自願決定是否參與的過程。' },
    { term: '倫理審查', definition: '由適當的審查機制評估研究是否符合參與者保護等要求。' },
    { term: '監管審評', definition: '監管機構根據所提交資料，評估產品擬定用途的效益、風險及品質。' },
    { term: '品質控制', definition: '透過適當檢查及測試，協助確認產品符合品質要求。' },
    { term: '品質保證', definition: '透過管理制度和程序，協助生產及檢查活動符合要求。' },
    { term: '藥物安全監測', definition: '收集及評估藥物使用後的安全資料，以識別和了解可能的風險。' },
    { term: '不良事件', definition: '使用產品期間發生的不良情況；不一定由產品引起，需要進一步評估。' }
  ],
  finalQuiz: [
    { question: '候選藥物代表甚麼？', options: ['一定已獲批准', '仍待進一步研究的可能治療方案', '不需要測試的成品'], answer: 1, explanation: '候選藥物仍須收集證據，部分方案可能停止開發。' },
    { question: '臨床前研究可以包括甚麼？', options: ['按產品及法規要求進行的實驗室及其他研究', '直接向所有人推廣產品', '取代所有人體研究'], answer: 0, explanation: '臨床前研究會按需要收集基礎資料，不可代替臨床研究。' },
    { question: '臨床研究如何保障參與者？', options: ['不需要解釋研究內容', '只由電腦決定參與', '透過適當倫理審查及知情同意'], answer: 2, explanation: '研究需保護參與者權益，並讓參與者在了解資訊後自願決定。' },
    { question: '監管機構審評後，哪種結果有可能出現？', options: ['只能批准', '批准、要求更多資料或不批准', '產品自動適用於所有用途'], answer: 1, explanation: '審評結果取決於證據及適用要求。' },
    { question: '製程開發和品質檢查何時開始？', options: ['研發及臨床階段也可能進行', '一定要上市十年後', '產品批准後便完全不需要檢查'], answer: 0, explanation: '製程開發和品質管理可在整個產品生命週期中進行。' },
    { question: '上市後收到不良事件報告，代表甚麼？', options: ['已證明一定由藥物造成', '產品已絕對沒有風險', '需要結合其他資料進一步評估'], answer: 2, explanation: '使用後發生的情況未必由產品造成，須分析相關證據。' }
  ],
  sources: [
    { title: '美國食品及藥物管理局：藥物研發流程', url: 'https://www.fda.gov/patients/learn-about-drug-and-device-approvals/drug-development-process' },
    { title: '美國食品及藥物管理局：甚麼是生物製劑', url: 'https://www.fda.gov/about-fda/center-biologics-evaluation-and-research-cber/what-are-biologics-questions-and-answers' },
    { title: '美國國立衞生研究院：臨床研究基礎', url: 'https://www.nih.gov/health-information/nih-clinical-research-trials-you/basics' },
    { title: '世界衞生組織：疫苗製造與品質檢查', url: 'https://www.who.int/news-room/feature-stories/detail/manufacturing-safety-and-quality-control' }
  ],
  next: { name: '可再生能源', href: '../renewable/', description: '認識太陽能以外的多種可再生能源及供電系統。' }
};

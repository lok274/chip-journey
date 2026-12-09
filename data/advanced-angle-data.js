/*
 * 進階觀察角度的靜態資料產生器。
 *
 * 每張卡都沿用已核對的七角度案例來源，再把同一事件換成另一個分析問題。
 * 這不是把一宗事件冒充八宗新事件；介面會清楚說明案例是「換角度閱讀」。
 */
(() => {
  const angleKeys = [
    ['customerJourney', '客戶與使用者旅程'],
    ['valueChainPower', '價值鏈權力與議價'],
    ['geographyInfrastructure', '地理、基礎設施與產業聚落'],
    ['talentOrg', '人才、技能與組織能力'],
    ['standardsIp', '標準、專利與互操作性'],
    ['lifecycle', '生命週期與逆向流程'],
    ['capitalCycle', '資本週期與資金結構'],
    ['dataEthics', '數據、倫理與治理']
  ];
  const caseKeys = {
    customerJourney: 'market', valueChainPower: 'competition',
    geographyInfrastructure: 'impact', talentOrg: 'technology',
    standardsIp: 'policy', lifecycle: 'impact', capitalCycle: 'metrics',
    dataEthics: 'risk'
  };
  const names = {
    software:'軟件與 AI', cybersecurity:'網絡安全', networks:'通訊網絡', chip:'半導體與晶片',
    electronics:'電子產品', robotics:'機械人與自動化', aerospace:'航空與衛星', materials:'新材料',
    sensors:'感測與儀器', solar:'太陽能光伏', renewable:'可再生能源', environment:'環境科技',
    'agriculture-food':'農業與食品', ev:'電動車與動力電池', construction:'建築與建造', logistics:'運輸與物流',
    biopharma:'生物製藥', 'medical-devices':'醫療器材', education:'教育與培訓', healthcare:'醫療服務',
    tourism:'旅遊與酒店', retail:'零售與電商', media:'媒體與娛樂', 'food-service':'餐飲', fashion:'時裝與紡織',
    finance:'金融業', fintech:'金融科技', legal:'法律服務', accounting:'會計與審計', insurance:'保險業',
    property:'房地產業', electricity:'電力供應', water:'水務服務', chemicals:'化工與石化',
    waste:'廢物管理與回收', sports:'體育與健身', advertising:'廣告與市場推廣'
  };
  const directCases = {
    chip: {
      standardsIp: {
        title:'SEMI SECS/GEM 設備通訊標準', date:'2022-09-01',
        description:'SEMI 介紹晶圓廠設備與工廠系統如何以 SECS/GEM 等共同標準交換狀態、指令及資料，避免每款設備各用一套無法互通的方式。',
        sourceTitle:'SEMI：設備通訊標準介紹', sourceUrl:'https://www.semi.org/en/standards-watch-2022-Sept/intro-to-semi-communication-standards',
        lesson:'這個來源支持「設備互操作性」的討論；它沒有列出個別公司的專利授權費或驗證成本。'
      },
      dataEthics: {
        title:'半導體業界發布監察技術倫理指引', date:'2021-12-08',
        description:'美國半導體產業協會發布自願指引，討論晶片用於監察技術時的私隱、偏差、人權和責任問題。這是業界主張，並非法律或已證實的企業合規成果。',
        sourceTitle:'美國半導體產業協會：倫理指引公告', sourceUrl:'https://www.semiconductors.org/taking-steps-to-further-bolster-chip-industrys-commitment-to-ethics/',
        lesson:'晶片生產者未必知道最終用途；指引提出盡職調查、透明度和責任分配，但不能單憑公告推斷措施已落實。'
      }
    }
  };
  const templates = {
    customerJourney: {
      explain: name => `${name} 的價值不是在產品交付的一刻才產生；要由需求、比較、購買或取得服務、實際使用、售後支援到離開，逐段找出阻力。`,
      question: name => `在${name}中，真正使用者和付款或批准的人是否相同？哪一步最容易令使用者放棄？`,
      metrics: ['轉換率或採用率','完成服務所需時間','留存／續用率','投訴或流失率'],
      exercise: name => ({prompt:`${name} 的新方案只能改善一個接觸點，你會先改善哪一段？`, options:[
        {label:'先移除最常見的使用障礙',benefit:'可能較快提高完成率和公平可及性。',cost:'需要重新設計流程、培訓前線或改資料欄位。',uncertainty:'未必能解決需求不足或價格過高。'},
        {label:'先投資高價值客戶的個人化服務',benefit:'可能增加續用和每位客戶的收入。',cost:'小型客戶或低數碼能力使用者可能較少受益。',uncertainty:'個人化效果取決於資料是否準確及獲得同意。'}
      ]})
    },
    valueChainPower: {
      explain: name => `分析${name}不能只數參與者；要找出誰掌握稀缺原料、關鍵平台、標準、渠道或最終客戶，以及轉換供應商的代價如何改變議價能力。`,
      question: name => `${name}的哪個瓶頸最難替代？它的控制者如何把價值或風險轉移給其他環節？`,
      metrics: ['前五大供應商／客戶集中度','各環節毛利或增值比例','轉換供應商時間與認證成本','長約與現貨價格差'],
      exercise: name => ({prompt:`${name} 的關鍵供應商要求提高價格，你會先採取哪個策略？`, options:[
        {label:'驗證第二供應來源',benefit:'降低單點依賴並增加未來議價空間。',cost:'要付出測試、認證、庫存和管理成本。',uncertainty:'第二來源可能在危機時同樣缺貨。'},
        {label:'以長期合約換取穩定供應',benefit:'可能取得容量承諾和較可預算的價格。',cost:'需求下降時仍可能承擔最低採購量。',uncertainty:'合約條款、匯率和對方財務狀況仍有風險。'}
      ]})
    },
    geographyInfrastructure: {
      explain: name => `${name} 受地點條件約束：能源、水、土地、港口、網絡、法規和供應商聚落會一起決定成本及恢復速度；「設在某地」不等於所有環節都在當地。`,
      question: name => `若把${name}的設施搬到另一地，哪些基礎設施、供應商和人才需要重新建立？`,
      metrics: ['能源／水／土地單位成本','到主要客戶或港口的時間','供應商地理集中度','備援容量與復原時間'],
      exercise: name => ({prompt:`${name} 要擴產，你會在成熟聚落加建，還是到新地點分散？`, options:[
        {label:'留在成熟產業聚落',benefit:'可共用供應商、人才、維修和知識網絡。',cost:'土地、工資或政策成本可能較高，風險較集中。',uncertainty:'聚落壅塞或自然災害可能同時影響多間企業。'},
        {label:'在新地點建立第二基地',benefit:'可分散地理風險並接近新的市場或資源。',cost:'需要重新建設基礎設施、供應商和培訓能力。',uncertainty:'預估的地方優勢未必能轉化為穩定產量。'}
      ]})
    },
    talentOrg: {
      explain: name => `${name} 的能力不只來自一份職位清單；還包括學科基礎、現場經驗、專業資格、交接制度、安全文化和在異常時作決定的組織能力。`,
      question: name => `${name} 最難在短期招聘或訓練的是哪種技能？如果關鍵員工離開，知識是否留在流程和紀錄中？`,
      metrics: ['關鍵職位空缺時間','訓練至可獨立工作的時間','持證／合資格人員比例','事故、返工或交接缺陷率'],
      exercise: name => ({prompt:`${name} 出現技能短缺，你會先擴大招聘，還是先把工作流程標準化？`, options:[
        {label:'先建立標準流程與導師制度',benefit:'可把個人經驗轉成可重複的組織能力。',cost:'短期產出可能下降，資深人員要投入教學。',uncertainty:'過度標準化可能壓低現場判斷和創新。'},
        {label:'先提高薪酬招聘稀缺專才',benefit:'可能較快補上監管、設計或安全責任。',cost:'薪酬成本高，團隊仍可能依賴少數人。',uncertainty:'市場競爭激烈時未必能留住人才。'}
      ]})
    },
    standardsIp: {
      explain: name => `標準、專利、認證和資料介面會決定${name}的產品能否互通、通過驗證及更換供應商。專利保護創新，但也可能提高授權和切換成本。`,
      question: name => `${name}應採用開放介面還是封閉平台？哪一項標準或認證若改變，會令既有設備重新驗證？`,
      metrics: ['採用的標準／認證數量','專利或授權費佔成本','互操作測試通過率','供應商切換所需重新驗證時間'],
      exercise: name => ({prompt:`${name} 的新產品要在兩個互不完全相容的平台上推出，你會怎樣分配資源？`, options:[
        {label:'先做通用介面和互操作測試',benefit:'減少客戶被鎖定，擴大可接入市場。',cost:'初期設計、測試及支援成本較高。',uncertainty:'標準可能在上市前後更新。'},
        {label:'先深度整合一個主流平台',benefit:'可較快推出完整體驗並集中資源。',cost:'日後轉平台或接入其他標準會付出代價。',uncertainty:'平台方改變條款或市場地位下跌會增加風險。'}
      ]})
    },
    lifecycle: {
      explain: name => `把${name}由原料、製造、運輸、使用、維修、再用、回收至退役連成一條線，才能看見成本、排放、責任和風險是否只是被移到另一個階段或地區。`,
      question: name => `${name}的產品退役後由誰負責？設計時若要方便維修或回收，會犧牲哪些性能、外觀或成本？`,
      metrics: ['單位產品全生命週期排放／用水','可維修或再用比例','回收率與材料回收純度','保固期後故障與退役成本'],
      exercise: name => ({prompt:`${name} 要減少生命週期影響，你會先改產品設計，還是先改善回收／逆向物流？`, options:[
        {label:'先改設計以延長壽命和可維修性',benefit:'可能減少更換量及長期資源需求。',cost:'產品可能較重、較貴或需要新的認證。',uncertainty:'使用者未必願意維修或長期保留產品。'},
        {label:'先建立回收和再製渠道',benefit:'可較快處理現有產品並回收部分材料。',cost:'收集、分類和運輸本身需要能源和資金。',uncertainty:'回收量和材料純度可能不足以抵銷成本。'}
      ]})
    },
    capitalCycle: {
      explain: name => `${name} 的收入、支出和現金回收時間未必同步；研發、建設、擴產、庫存、融資期限和利率會決定企業能否捱過未盈利或需求下跌階段。`,
      question: name => `${name}的一項投資要先花多少錢，多久才有現金回流？若需求延遲、利率上升或成本超支，誰承擔壓力？`,
      metrics: ['資本開支與維護開支','現金轉換週期','投資回收期／內部回報率假設','淨負債、利息保障或融資期限'],
      exercise: name => ({prompt:`${name} 的需求預測有很大範圍，你會先建大型設施，還是分階段投資？`, options:[
        {label:'分階段、可擴充地投資',benefit:'把部分需求不確定性留到後面，減少一次性資本風險。',cost:'單位成本可能較高，錯過快速擴張時機。',uncertainty:'供應商價格和融資條件可能在下一階段變差。'},
        {label:'一次建足以取得規模效益',benefit:'若需求實現，可能降低單位成本及搶先取得容量。',cost:'閒置產能、利息和現金流壓力較大。',uncertainty:'收入時間、利率和政策變化可能令回收期拉長。'}
      ]})
    },
    dataEthics: {
      explain: name => `${name} 若使用資料或自動化決策，必須追問資料從哪裡來、誰同意、模型是否偏向某些人、誰可覆核，以及出錯後誰負責、如何申訴。`,
      question: name => `${name}的資料能否代表受影響的人？若自動決定造成傷害，使用者能否知道理由、要求人手覆核和更正？`,
      metrics: ['資料完整度與代表性差異','權限、存取及保留期限違規數','模型錯誤率／群組差異','申訴處理時間與修正率'],
      exercise: name => ({prompt:`${name} 的新模型準確率提高，但某一群組的錯誤仍較多，你會如何推出？`, options:[
        {label:'先限制用途並做分組審查',benefit:'可在較小範圍找出偏差，保留人手覆核。',cost:'上線速度和短期收益較低，需投入治理資源。',uncertainty:'偏差可能來自未量度的因素或資料缺口。'},
        {label:'先全面推出並持續監察',benefit:'可較快取得真實使用資料和效率收益。',cost:'錯誤可能擴大，受影響人士承擔即時代價。',uncertainty:'事後補救未必能恢復信任或彌補損害。'}
      ]})
    }
  };

  const path = id => id === 'chip' ? 'subjects.html' : '../subjects.html';
  const subjectLinks = (id, subjects) => (subjects || []).slice(0, 3).map(item => ({
    subject: item.subject,
    href: `${path(id)}?industry=${encodeURIComponent(id)}&level=university`
  }));
  const seedCase = (id, key, details, fallback) => {
    const direct = directCases[id]?.[key];
    if (direct) return {...direct, contextOnly:false};
    const seed = details?.[caseKeys[key]]?.caseStudy || details?.market?.caseStudy;
    if (seed && /^https:\/\//.test(seed.sourceUrl)) return {
      title: seed.title, date: seed.date, description: seed.description,
      sourceTitle: seed.sourceTitle, sourceUrl: seed.sourceUrl,
      contextOnly: true,
      lesson: `${seed.lesson || '先核對案例的時間、地區和口徑。'} 這份來源只核對事件背景，未必直接回答「${fallback}」的所有問題；請分清案例事實與延伸思考。`
    };
    return {title:'待核對的背景案例', date:'2024', description:`${names[id] || id} 的案例資料需要按原始頁面核對；本卡不把推測當成事實。`, sourceTitle:'背景參考來源', sourceUrl:'https://www.un.org/en/', contextOnly:true, lesson:'目前缺少直接相關的行業案例，請先核對原始來源的日期、地區和統計口徑。'};
  };
  const metrics = (template, name) => template.metrics.map(item => `${item}（${name}）`);
  const build = (id, name, subjects, details) => {
    const output = {};
    for (const [key, title] of angleKeys) {
      const t = templates[key];
      output[key] = {
        key, title,
        description: t.explain(name),
        question: t.question(name),
        metrics: metrics(t, name),
        subjectLinks: subjectLinks(id, subjects),
        caseStudy: seedCase(id, key, details, title),
        decisionExercise: t.exercise(name)
      };
    }
    return output;
  };

  const subjects = window.IndustrySubjects || {};
  const details = window.IndustryAngleDetails || {};
  const ids = new Set([...Object.keys(names), ...Object.keys(subjects), ...Object.keys(details)]);
  const advanced = {};
  for (const id of ids) advanced[id] = build(id, names[id] || window.INDUSTRY_DEVELOPMENT?.name || id, subjects[id]?.subjects, details[id]);
  window.IndustryAdvancedAngles = advanced;
})();

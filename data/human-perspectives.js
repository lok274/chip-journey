/*
 * 「人的角度」資料：把每個行業拆成四類人物和五步旅程。
 * 案例沿用各行業已核對的 IndustryAngleDetails 原始案例，但按人物重新解讀，
 * 並保留日期、來源、地區推斷和適用限制；不把一宗事件冒充多個結果。
 */
(() => {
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
  const focus = {
    software:'資料、學習和數碼工作', cybersecurity:'帳戶、資料和信任', networks:'連線、速度和可及性', chip:'裝置、工廠和供應穩定',
    electronics:'設備功能、維修和安全', robotics:'自動化、工作安全和技能轉變', aerospace:'交通、任務安全和公共資源', materials:'產品性能、原料和回收',
    sensors:'量度、警報和資料用途', solar:'電費、屋頂和社區能源', renewable:'供電、土地和氣候轉型', environment:'污染、健康和環境公平',
    'agriculture-food':'食物、農戶收入和生產資源', ev:'出行、充電和電池生命週期', construction:'住屋、工地安全和城市空間', logistics:'貨物、司機和交付可靠性',
    biopharma:'治療、研究參與和藥物可及性', 'medical-devices':'診斷、使用安全和照護公平', education:'學習機會、教師工作和家庭支援', healthcare:'病人照護、醫護工作和社區健康',
    tourism:'旅客體驗、居民生活和地方資源', retail:'商品選擇、零售工作和消費者保障', media:'內容、創作者和不同聲音', 'food-service':'食物安全、餐飲工作和社區需要',
    fashion:'衣物、工人條件和材料影響', finance:'儲蓄、借貸和金融保障', fintech:'付款便利、數碼能力和欺詐風險', legal:'權利、程序和法律服務可及性',
    accounting:'可信報告、財務工作和公共問責', insurance:'保障、理賠和風險分擔', property:'住屋、租戶和社區規劃', electricity:'可靠供電、能源成本和排放',
    water:'飲用水、前線維修和資源公平', chemicals:'產品、工廠安全和暴露風險', waste:'收集工作、衛生和環境負擔', sports:'運動參與、教練工作和健康公平',
    advertising:'資訊、創意工作和消費者選擇'
  };
  const personas = [
    {id:'users', title:'使用者／客戶', seed:'market'},
    {id:'workers', title:'前線工作者', seed:'technology'},
    {id:'community', title:'受影響社區', seed:'impact'},
    {id:'underserved', title:'未被服務或較弱勢群體', seed:'policy'}
  ];
  const stages = [
    ['需要與期待','這個人想解決甚麼問題，什麼結果才算有幫助？'],
    ['接觸與取得','這個人能否找到、負擔和安全地取得服務或工作機會？'],
    ['使用或工作','實際使用、工作或接受服務時，哪個步驟最容易出錯或增加負擔？'],
    ['受到的結果','好處、成本、風險和等待時間由誰承擔？'],
    ['發聲與改善','這個人能否提出申訴、得到解釋，並看到流程被改善？']
  ];
  const personaJourney = {
    users: (name, lens, stage, index) => [
      `先把${lens}的需要說成可觀察的目標，而不是只用${name}的總市場規模代替。`,
      `檢查價格、語言、設備、地點、資格和信任是否令${lens}難以接觸${name}。`,
      `觀察實際操作、等待、維修和求助流程；標示由使用者承擔的時間與學習成本。`,
      `把功能、費用、健康／安全和私隱結果分開記錄，避免把「已購買」當成「已受益」。`,
      `確認使用者可否獲得清楚解釋、退款／補救或申訴渠道，以及意見是否真的改變服務。`
    ],
    workers: (name, lens) => [
      `辨認${lens}中哪些工作由人完成，並說清楚需要的技能、權限和安全責任。`,
      `檢查招聘、培訓、輪班、持證和設備是否讓不同背景的人有合理進入機會。`,
      `觀察工作量、工具、人機協作、危害和交接；不能只用產量衡量工作質素。`,
      `同時記錄收入、穩定性、職業健康、尊嚴及自動化帶來的得失。`,
      `確認員工能否安全報告問題、拒絕不安全指示、參與改進並獲得公平處理。`
    ],
    community: (name, lens) => [
      `先界定${lens}所在的居民、家庭、學校或公共服務，並問誰未被計入平均數。`,
      `檢查設施、交通、能源、水、噪音或網絡等條件如何改變社區的取得成本。`,
      `觀察日常生活和附近工作的實際影響；把短期施工與長期運作分開。`,
      `比較工作、服務和稅收等好處與污染、擠塞、事故或房租壓力等代價。`,
      `確認居民是否有通知、資料、參與、申訴和補救機制，而不是只在決定後被告知。`
    ],
    underserved: (name, lens) => [
      `找出在${lens}中最容易被平均數掩蓋的人，例如低收入、偏遠、殘疾或語言少數群體。`,
      `檢查費用、身份、數碼設備、地理距離、無障礙和文件要求是否形成門檻。`,
      `觀察這些人實際使用或工作的替代路徑，以及他們為取得同一結果要多付出的代價。`,
      `比較制度對不同群體的風險、等待、拒絕率和可負擔性，不把「人人可申請」當成公平。`,
      `確認他們能否用熟悉的語言取得理由、由真人覆核、提出申訴並避免報復。`
    ]
  };
  const inferRegion = text => {
    const value = String(text || '');
    if (/香港|港府|保監局|醫管局|環保署|教育局|通訊辦/.test(value)) return '香港';
    if (/美國|美國政府|FDA|EPA|能源部|農業部/.test(value)) return '美國';
    if (/英國|歐盟|歐洲/.test(value)) return '英國／歐洲';
    if (/全球|跨境|國際/.test(value)) return '全球／跨地區';
    return '原始來源所述地區';
  };
  const normalizeDate = value => {
    const match = String(value || '').match(/\d{4}(?:-\d{2}(?:-\d{2})?)?/);
    return match ? match[0] : '2024';
  };
  const sourceType = source => {
    const value = `${source?.sourceTitle || source?.title || ''} ${source?.sourceUrl || source?.url || ''}`;
    if (/政府|部|局|署|FDA|EPA|WHO|聯合國|研究院|NREL|NIST|NASA|教育局|醫管局|監管/.test(value)) return '政府／監管／研究機構';
    return '公司或組織公告';
  };
  const caseFor = (id, persona, details, used, development) => {
    const order = [persona.seed, 'market', 'technology', 'impact', 'policy', 'risk', 'competition', 'metrics'];
    let seed;
    for (const key of order) {
      const candidate = details?.[key]?.caseStudy;
      if (candidate?.sourceUrl && !used.has(candidate.sourceUrl)) { seed = candidate; break; }
    }
    if (!seed && development?.milestones?.length) {
      const milestone = development.milestones.find(item => {
        const source = development.sources?.[item.source];
        return source?.url && !used.has(source.url);
      });
      const source = milestone && development.sources?.[milestone.source];
      if (milestone && source) {
        used.add(source.url);
        return {
          stakeholder: persona.id,
          title: milestone.title,
          date: normalizeDate(milestone.period),
          region: inferRegion(`${milestone.title} ${milestone.description}`),
          sourceType: sourceType(source),
          description: milestone.description,
          lesson: `這個發展里程碑可用來追問${persona.title}如何受影響；仍要分清公布的發展和已證實的人的結果。`,
          limitation: '里程碑主要記錄行業事件，不等於對所有人物的直接調查；只能支持原始來源所述範圍。',
          sourceTitle: source.title,
          sourceUrl: source.url
        };
      }
    }
    seed ||= details?.[persona.seed]?.caseStudy || details?.market?.caseStudy;
    if (!seed) return null;
    used.add(seed.sourceUrl);
    return {
      stakeholder: persona.id,
      title: seed.title,
      date: seed.date,
      region: inferRegion(`${seed.title} ${seed.description}`),
      sourceType: sourceType(seed),
      description: seed.description,
      lesson: `${seed.lesson || '先核對案例的時間、地區和統計口徑。'} 從「${persona.title}」角度閱讀時，不能把這宗案例推廣成所有人的共同經驗。`,
      limitation: '案例只支持原始來源所述的時間、地區和對象；不代表整個行業或所有群體。',
      sourceTitle: seed.sourceTitle,
      sourceUrl: seed.sourceUrl
    };
  };
  const subjectLinks = (id, subjects) => (subjects || []).slice(0, 3).map(item => ({
    subject: item.subject,
    href: `${id === 'chip' ? 'subjects.html' : '../subjects.html'}?industry=${encodeURIComponent(id)}&level=university`
  }));
  const build = (id, development, subjects, details) => {
    const name = names[id] || development?.name || id;
    const lens = focus[id] || '服務、工作和社區生活';
    const stakeholderData = personas.map(persona => ({
      id: persona.id,
      title: persona.title,
      focus: lens,
      journey: stages.map(([stage, question], index) => ({
        stage,
        question,
        experience: personaJourney[persona.id](name, lens, stage, index)[index],
        indicator: ['取得時間或完成率','覆蓋差距或負擔比例','錯誤、事故或等待時間','結果差異、成本與風險','投訴回應時間與補救率'][index]
      }))
    }));
    const used = new Set();
    const caseStudies = personas.map(persona => caseFor(id, persona, details, used, development)).filter(Boolean);
    return {
      id,
      name,
      title: '人的角度：誰受影響，誰能作決定？',
      intro: `分析${name}時，不能只看收入、技術或產量；要沿着人的旅程，分清誰得到方便、誰承擔成本、誰沒有發聲渠道。以下四類人物不是完整人口統計，而是幫助你找出容易被平均數掩蓋的經驗。`,
      stakeholders: stakeholderData,
      journeyLabels: stages.map(item => item[0]),
      caseStudies,
      metrics: ['服務／工作取得時間','不同群體的完成率或拒絕率','安全、健康或生活負擔指標','申訴回應與補救時間'].map(item => `${item}（${name}）`),
      subjectLinks: subjectLinks(id, subjects),
      decisionExercise: {
        prompt: `如果${name}只能先改善一個人的旅程，你會把資源放在哪裡？`,
        options: [
          {label:'先降低最弱勢群體的取得門檻', benefit:'可能改善公平性，並減少被制度排除的人。', cost:'需要重新設計流程、培訓和額外支援，短期效率未必最高。', uncertainty:'門檻背後可能還有未量度的收入、地理或信任問題。'},
          {label:'先改善最多人遇到的流程瓶頸', benefit:'可能較快減少總體等待和錯誤，讓更多人受益。', cost:'最弱勢群體的特殊障礙可能仍然存在。', uncertainty:'平均改善未必縮小不同群體之間的結果差距。'}
        ]
      }
    };
  };
  const subjects = window.IndustrySubjects || {};
  const details = window.IndustryAngleDetails || {};
  const development = window.INDUSTRY_DEVELOPMENT;
  const ids = new Set([...Object.keys(names), ...Object.keys(subjects), ...Object.keys(details)]);
  const output = {};
  for (const id of ids) output[id] = build(id, id === development?.id ? development : null, subjects[id]?.subjects, details[id]);
  window.IndustryHumanPerspectives = output;
})();


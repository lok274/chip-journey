Object.assign(window.SubjectProfessionalCases = window.SubjectProfessionalCases || {}, {
  'ev:professional:0': {
    topic: '估算與驗證車輛能耗',
    title: '電動小巴夠電行完整更嗎？',
    caseStudy: {
      title: '香港電動公共小巴第二輪試驗', date: '2024-08-05', place: '香港九龍塘及觀塘',
      facts: '環保署邀請營辦商參加第二輪試驗，並在九龍塘及裕民坊公共運輸交匯處繼續測試電動小巴的運作表現和快速充電設施。',
      limits: '這是招募公告。它交代測試範圍，未公布各班次用電、充電排隊或改善成效。',
      source: {label: '香港政府新聞公報 · 第二輪試驗', url: 'https://www.info.gov.hk/gia/general/202408/05/P2024080500331.htm'}
    },
    steps: [
      {label: '算出每更需用電量', text: '把行車、候客和折返場的路程列全，以同路線實測的每公里耗電估算，再加上停車期間的冷氣耗電和最低留電。'},
      {label: '安排會拉高耗電的試車', text: '分開比較繁忙與非繁忙時段，在相近載客量記錄斜路、冷氣及塞車影響。記錄起終點電量、實際公里和氣溫。'},
      {label: '把充電排隊放入試算', text: '將每班回場時間跟可用充電時段對照。若等待會吃掉班次間隔，先調整班次或再測充電拖延時的後備方案。'}
    ],
    decision: {
      prompt: '試行時晴天每更耗電 57 kWh，酷熱塞車時達 73 kWh。車輛在預留最低電量後可用 70 kWh。晚更回場有時無即時可用的充電位，你會點安排下一輪？',
      choices: [
        {label: '以 65 kWh 平均耗電直接排整更', feedback: '平均值蓋過了已觀察到的 73 kWh 班次。遇到酷熱塞車，能量或充電窗口有機會一併不足。'},
        {label: '先試縮短繁忙時段的更次並預約充電窗口', feedback: '做法同時處理熱天能耗和排隊，並能以終點留電與漏班率驗證有沒有改善。'},
        {label: '只在現有路線再試一個晴天', feedback: '可確認晴天數據能否重現，但缺少最影響供電及編更的條件。'}
      ],
      correctIndex: 1, takeaway: '下一輪記錄高耗電班次的終點留電、等候時間及漏班率，再決定可否延長每更。'
    }
  },
  'ev:professional:1': {
    topic: '比較電池老化測試',
    title: '兩批電池老化數字點樣公平比較？',
    caseStudy: {
      title: 'Geotab 電動車電池老化車隊觀察', date: '2024-09', place: '跨地區商用車隊資料',
      facts: 'Geotab 公布對約 5,000 輛電動車的車隊數據分析，這批樣本平均每年電池容量下降約 1.8%。',
      limits: '數字來自公司的觀察分析。不同車款、氣候、里程和使用方式可能同時改變結果，單車壽命也有差異。',
      source: {label: 'Geotab · 車隊電池老化分析', url: 'https://www.geotab.com/uk/press-release/2024-battery-degradation/'}
    },
    steps: [
      {label: '定義可比較的容量', text: '以同一量測方式和起始容量定義保有率。將隨時間變化及每段行車里程分開呈現，避免用車齡替代使用強度。'},
      {label: '配對相近的使用條件', text: '先在同車款、相近溫度和里程範圍內比較，再檢查充電紀錄。把欠缺起始容量的車獨立列出。'},
      {label: '查看分布和使用底線', text: '報告中位數及較差一端的保有率。採購評估要再看低容量車輛能否履行繁忙路線及保養責任。'}
    ],
    decision: {
      prompt: 'A 車隊一年平均少了 1.4% 容量，主要在涼爽地區用慢充。B 車隊少了 2.3%，多在炎熱地區頻繁快充。採購部問哪款電池較耐用，你怎樣回覆？',
      choices: [
        {label: '用相近條件配對，列出結果及剩餘差異', feedback: '可把較明顯的使用差異降到較低，再為採購列出對真正路線有用的容量分布。'},
        {label: '按兩個平均值直接選 A', feedback: '氣候和充電使用方式都不同，差距不足以單獨歸因於電池設計。'},
        {label: '將容量下降除以車隊總行車公里後排名', feedback: '里程標準化有幫助，兩批車的氣候、年齡和充電模式仍然混在一起。'}
      ],
      correctIndex: 0, takeaway: '先要求配對後的分布和量測方式，並以自己車隊的續航需求訂好最低可接受容量。'
    }
  },
  'ev:professional:2': {
    topic: '測試與校準',
    title: '節能控制模型可以在哪些路段信任？',
    caseStudy: {
      title: 'Argonne 聯網自動車節能控制驗證', date: '2021-11', place: '美國 Argonne 研究場景',
      facts: '研究團隊在測功機及測試場，以 Chevrolet Bolt 和 Blazer 對照節能控制的預測與實測，涵蓋逾 20 個場景。',
      limits: '研究記錄限定在受測車型及場景。公開簡介無法支持所有路況或其他車型亦能取得同樣結果。',
      source: {label: 'Argonne National Laboratory · 專案紀錄', url: 'https://vms.taps.anl.gov/research-highlights/connected-and-automated-vehicles/energy-efficient-connected-and-automated-vehicle-control/'}
    },
    steps: [
      {label: '先查量測基準', text: '核對車上記錄、參考儀表的單位和時間軸。時鐘偏移可令某些路段的能耗誤差看似較大。'},
      {label: '將校準與驗證資料分開', text: '用部分測試資料找出偏差及修正模型。預先留起另一批含長斜路和停停走走的測試，以免一開始就把答案調進模型。'},
      {label: '按場景判斷偏差能否接受', text: '整體平均誤差之外，逐類查看模型有否低估，並記錄哪些場景仍缺證據。'}
    ],
    decision: {
      prompt: '模型在平路能耗誤差是 2%，在長斜路卻一連三次少算約 14%。發布前只夠做一輪補測，你會點做？',
      choices: [
        {label: '以所有路段的平均誤差判定通過', feedback: '平路佔大多數時，平均數會掩蓋長斜路的系統偏差。'},
        {label: '以同三次斜路資料修正後重新計分', feedback: '有助找修正量，但同一份資料無法證明修正在相似的新斜路仍有效。'},
        {label: '先核對斜路量測，再以預留斜路重新驗證', feedback: '先分辨量測或者模型出錯，再以未參與校準的場景量度可用範圍。'}
      ],
      correctIndex: 2, takeaway: '報告分場景誤差、驗證覆蓋範圍和還未批准的使用條件。'
    }
  },
  'medical-devices:professional:0': {
    topic: '量測驗證與變更控制',
    title: '呼吸裝置更換材料後要重新驗證甚麼？',
    caseStudy: {
      title: '部分已翻修 Philips Trilogy 呼吸機被召回', date: '2022-12-07', place: '美國 FDA 通報所涵蓋裝置',
      facts: '廠商召回部分已翻修的 Trilogy 100、200 及 Garbin Plus 裝置。FDA 記錄替換泡棉可能剝離而影響氣流，也列出有碎屑殘留的問題。',
      limits: '記錄針對指定翻修器材及問題。這份通報未量化同系列所有裝置的故障率。',
      source: {label: '美國 FDA · Philips 翻修裝置召回', url: 'https://www.fda.gov/medical-devices/medical-device-recalls-and-early-alerts/philips-respironics-recalls-certain-reworked-philips-respironics-trilogy-100200-and-garbin'}
    },
    steps: [
      {label: '追蹤變更觸及的功能', text: '在變更記錄列出材料、固定方式、組裝和清潔流程，再標出可能影響的整機功能及產品批次。'},
      {label: '定義量測能回答的問題', text: '分開原材料證明與整機性能證據。以受控的測試紀錄比較變更前後，先約定能接受的範圍和量測可信度。'},
      {label: '記錄誰批准放行', text: '把原始數據、偏差和覆核人寫入變更單。要求可按序號找到受影響的器材，為後續監察留出追蹤線索。'}
    ],
    decision: {
      prompt: '模擬驗證會議上，新材料有合格證明。整機結果平均合格，但兩個試樣量測偏離核准範圍，原因未明。你會如何處理這批變更？',
      choices: [
        {label: '用供應商合格證明暫代整機驗證', feedback: '證明回答了材料是否符合指定條件，整機偏差仍然沒有解釋。'},
        {label: '按變更程序暫緩放行，提交偏差與整機證據覆核', feedback: '保留樣本、條件和序號資料，查明偏差並按預定準則重新驗證，才能支持放行決定。'},
        {label: '按整機平均值放行，交下次例行檢查', feedback: '平均值會淡化個別超限結果，而例行檢查可能已在產品流出之後。'}
      ],
      correctIndex: 1, takeaway: '放行前確認受影響功能的證據、記錄責任人以及器材追蹤範圍。'
    }
  },
  'medical-devices:professional:1': {
    topic: '器材驗證與人群代表性',
    title: '量測整體達標時，哪些使用者仍可能被漏看？',
    caseStudy: {
      title: '美國 FDA 提出改進脈搏血氧儀證據要求', date: '2025-01-06', place: '美國監管範圍',
      facts: 'FDA 發布指引草案，提出改進受試者膚色覆蓋、量測評估及產品標籤，以應對不同膚色下的表現疑慮。',
      limits: '這是公布時的草案，描述擬議的驗證與標籤做法。個別合規或臨床判斷須查閱適用的正式資料。',
      source: {label: '美國 FDA · 血氧儀指引草案公告', url: 'https://www.fda.gov/news-events/press-announcements/fda-proposes-updated-recommendations-help-improve-performance-pulse-oximeters-across-skin-tones'}
    },
    steps: [
      {label: '用現實使用者界定樣本', text: '在測試前訂明覆蓋哪些膚色、年齡層和使用場景，並選擇一致、可重複的人群分類方式。'},
      {label: '逐組報告準確度', text: '將各組量測與參考值比較，分開呈現偏差方向、大小和樣本數。人數少的組別要清楚標示估算有多不穩定。'},
      {label: '處理證據不足的用途', text: '在覆核時對照設備聲稱的用途及已測範圍，決定要補哪些人群和場景，並記錄目前可支持的聲稱。'}
    ],
    decision: {
      prompt: '整體平均量測偏差在預先訂定範圍內。但其中一組只有 8 人，量測方向一致偏高。你負責證據審查，下一步點做？',
      choices: [
        {label: '要求補充該人群數據，再覆核分組偏差', feedback: '一致方向偏差值得調查，小樣本令大小仍有不確定性。獨立補測能協助分辨兩者。'},
        {label: '以整體通過作為所有人群已驗證的證據', feedback: '人多的組別主導平均值，對代表不足的人群仍欠證據。'},
        {label: '刪去人數少的組別後重新計算', feedback: '報告看來更整齊，但無法回答器材在該組表現如何。'}
      ],
      correctIndex: 0, takeaway: '覆核報告應列出每組人數、偏差方向、可解讀範圍及補測決策。'
    }
  },
  'medical-devices:professional:2': {
    topic: '不良事件與改進',
    title: '如何由裝置投訴找出值得跟進的訊號？',
    caseStudy: {
      title: 'Philips 通氣裝置召回後的泡棉測試', date: '2021-06', place: '美國 FDA 監察',
      facts: 'Philips 自願召回部分呼吸機和正壓通氣裝置。FDA 就泡棉劣化風險持續覆核資料，並要求廠商補做測試。',
      limits: 'FDA 的調查對應特定裝置和證據階段。收到的事件報告可能重複，數量也受到通報意願影響。',
      source: {label: '美國 FDA · 召回裝置泡棉測試摘要', url: 'https://www.fda.gov/medical-devices/recalled-philips-ventilators-bipap-machines-and-cpap-machines/foam-testing-summary-recalled-philips-ventilators-bipap-machines-and-cpap-machines'}
    },
    steps: [
      {label: '整理事件的基本資料', text: '將序號、產品型號、事件日期、後果嚴重度與來源記錄下來，核對同一事件有否由多人申報。'},
      {label: '分開頻率與風險程度', text: '以同一段期間的在用裝置數討論頻率，在不知道分母時明確註明。將少量但後果嚴重的事件交獨立覆核。'},
      {label: '跟蹤改進是否有效', text: '把調查結果連回相應批次和改進措施，約定之後按哪些裝置、哪些時間段核對重複情況。'}
    ],
    decision: {
      prompt: '本月收到 30 份報告，其中 12 份似乎涉及同一批裝置，部分可能重複。資料缺少各批次在用台數，且有兩份列為嚴重事件。先做甚麼？',
      choices: [
        {label: '直接公布該批佔所有事故 40%', feedback: '30 是報告份數，重複報告及分母欠缺都會令這種百分比被誤讀。'},
        {label: '等下月收齊資料才作任何升級', feedback: '嚴重事件可能已有即時覆核價值。等待分母會拖延確認後果。'},
        {label: '核對事件並提交嚴重個案，同步補批次分母', feedback: '可在調查頻率前先處理可能的嚴重風險，也保留追查真正聚集位置所需的資料。'}
      ],
      correctIndex: 2, takeaway: '以不重複事件數、嚴重度、在用分母和調查時限管理後續改進。'
    }
  },
  'education:professional:0': {
    topic: '形成性評估設計',
    title: '堂上快問怎樣幫老師即時調整教法？',
    caseStudy: {
      title: 'Embedding Formative Assessment 學校試驗', date: '2018-07', place: '英格蘭中學',
      facts: 'EEF 委託評估在約 140 所中學推行的形成性評估計劃。計劃結合教師學習小組和互相觀課，鼓勵用學生回應調整教學。',
      limits: '這是整項教師發展計劃的評估，無法單靠它推斷某一種課堂工具或某個班別的成效。',
      source: {label: 'Education Endowment Foundation · 原評估報告', url: 'https://educationendowmentfoundation.org.uk/projects-and-evaluation/projects/embedding-formative-assessment'}
    },
    steps: [
      {label: '用錯誤選項辨識誤解', text: '以正在學的核心概念寫一道短題，將兩種常見誤解寫成選項，並請學生交一句理由。'},
      {label: '為不同回答預備下一步', text: '若很多學生混淆兩個概念，就用能凸顯差異的例子重教。若只有少數學生有相同困難，安排短時間分組練習。'},
      {label: '用新題驗證理解', text: '改換情境提出同一概念的新題。比較學生的解釋有沒有改變，才決定是否進入下一個重點。'}
    ],
    decision: {
      prompt: '教授百分率後，班上 70% 首題答對。查看理由發現，約半數學生以為分母永遠是 100。你會如何使用餘下五分鐘？',
      choices: [
        {label: '講解答案一次，再進入新課題', feedback: '答對的學生也可能只是猜中或碰巧用對。單看分數會看漏共同誤解。'},
        {label: '對比 20 人和 100 人的班別，然後用新例子再問', feedback: '聚焦學生誤解，用重測的解釋分辨大家是否理解以誰作分母。'},
        {label: '把原題再做一次，讓學生記熟答案', feedback: '短期答對可能來自記憶，仍未揭示學生在其他情境會選哪個分母。'}
      ],
      correctIndex: 1, takeaway: '設計形成性評估時同時寫好兩個部分，每種回答代表甚麼，以及老師接着如何教。'
    }
  },
  'education:professional:1': {
    topic: '評估方案與混雜因素',
    title: '教學方案推行後成績升了，如何查原因？',
    caseStudy: {
      title: '英格蘭形成性評估計劃的校級隨機評估', date: '2018-07', place: '英格蘭約 140 所中學',
      facts: 'Embedding Formative Assessment 評估以學校為分派單位。EEF 報告整體 Attainment 8 成績估計約相當於兩個月額外進度。',
      limits: '兩個月是評估機構對整體平均效果的表達。試驗估計連同不確定性解讀，並受應用場景及所量度成果限制。',
      source: {label: 'Education Endowment Foundation · 試驗設計與結果', url: 'https://educationendowmentfoundation.org.uk/projects-and-evaluation/projects/embedding-formative-assessment'}
    },
    steps: [
      {label: '預先定義主要成果', text: '選定共同評估和時間，記錄基線。確認兩組使用相同量尺、時段和判分方式。'},
      {label: '在能防止互相影響的層級分派', text: '若同校老師經常共享教材，逐班分派可能令兩組互相影響。用校級分派時也需按學校分析不確定性。'},
      {label: '檢查失訪與其他同時變化', text: '分組列出轉校、缺席及其他教學變動，清楚顯示整體差異可以合理歸因到甚麼程度。'}
    ],
    decision: {
      prompt: '八所學校願意參與。先加入的四所同時取得額外補課資源，結果高 6 分。下一輪如何更公平測試新教法？',
      choices: [
        {label: '清楚安排分批抽籤，收集共同基線和成績', feedback: '抽籤決定先後有助平衡原有差異。同步記錄補課與退出，能檢查偶然不平衡。'},
        {label: '用先加入的學校與去年的學生比較', feedback: '跨屆學生和其他資源可能有變，時間上的差異仍混在方案效果裏。'},
        {label: '只比較補課後分數最高的學生', feedback: '按事後成績選人會剔除大量相關觀察，也無法回答學校層級的改變。'}
      ],
      correctIndex: 0, takeaway: '先寫分派、基線和缺測處理方案，報告估計差異時同時交代精確度。'
    }
  },
  'education:professional:2': {
    topic: '學習數據與公平',
    title: '平均進步之下，哪群學生未被好好看見？',
    caseStudy: {
      title: '形成性評估試驗的整體證據與分組判讀', date: '2018-07', place: '英格蘭中學',
      facts: 'EEF 報告整體成效，也比較原來成績最低及最高的三分之一學生。較低的一組估算進步較大，子組樣本也較小。',
      limits: 'EEF 對分組結果的信心低於整體結果。分組依據是學生原來的成績，未解答語言、設備或使用渠道是否公平。',
      source: {label: 'Education Endowment Foundation · 原試驗成果指標', url: 'https://educationendowmentfoundation.org.uk/projects-and-evaluation/projects/embedding-formative-assessment'}
    },
    steps: [
      {label: '檢查每名學生是否有回應渠道', text: '課室平台只計有登入的學生時，先查設備、語言、缺席及介面因素。用符合學校規則的少量分組資料找出失聯位置。'},
      {label: '區分閱讀負擔與概念理解', text: '保持知識點和難度，提供簡短語句或圖示題型，再比對兩種作答。小組人數太少時用保護身份的方式內部覆核。'},
      {label: '用相同口徑比較改善', text: '同時列出各組應答、已答和理解比例。查看改版會否只提升完成率，概念誤解仍然存在。'}
    ],
    decision: {
      prompt: '平台顯示 82% 答對。只看提交記錄，有 10 名近期轉入學生中 7 人未作答。你會如何識別需要幫助的學生？',
      choices: [
        {label: '把 7 人每題都記為不懂', feedback: '積極跟進是合理，但以零分替代缺測會把登入或語言障礙寫成知識差距。'},
        {label: '只向已交卷的低分學生提供支援', feedback: '這照顧部分已見的需要，七名欠缺資料的學生仍無法被評估。'},
        {label: '補上紙本或簡明作答，分開列出欠交和概念錯誤', feedback: '新渠道可釐清作答障礙，再按不同需要提供支援。分開記錄能查到哪個措施有改善。'}
      ],
      correctIndex: 2, takeaway: '下一次同時看應答、已答和概念表現，並為身份保密的小組設覆核方式。'
    }
  },
  'healthcare:professional:0': {
    topic: '臨床資訊與交接',
    title: '病歷平台有連結，交接仍要確認甚麼？',
    caseStudy: {
      title: '香港電子健康紀錄互通系統投入服務', date: '2016-03-13', place: '香港公私營醫療機構',
      facts: '政府推出電子健康紀錄互通系統，讓獲授權的參與醫護按同意及存取規則查看互通紀錄。',
      limits: '這是推出當時的公報。平台可互通的資料和個案所需的最新資訊，仍應按紀錄來源與日期分辨。',
      source: {label: '香港政府新聞公報 · 互通系統推出', url: 'https://www.info.gov.hk/gia/general/201603/13/P201603110659.htm'}
    },
    steps: [
      {label: '標出交接所需資料', text: '按本機構的交接規則列出必要資訊，逐項核對身份、日期、來源及狀態。將未知、未更新及已確認明確區分。'},
      {label: '指出待確認事項和負責人', text: '把兩份紀錄之間的矛盾當作待辦，交給可核對原始資料的角色，並約定時間及回覆渠道。'},
      {label: '由接收方回述重點', text: '請接收方確認自己接手哪些事項，包括未完成的查證。以授權方式更新交接紀錄，留下可查核的時間和責任。'}
    ],
    decision: {
      prompt: '模擬轉介時，平台有兩份日期不同的紀錄。交接表上的「最近資料已核實」仍空白。你負責行政交接，應如何處理？',
      choices: [
        {label: '把較新一份當作已核實並勾選', feedback: '時間較新只說明版本先後，若來源及涵蓋欄位不同，仍需負責人確認。'},
        {label: '列明兩個來源，安排獲授權同事核對並請接收者確認待辦', feedback: '可追溯資訊缺口與責任人，接收者能識別仍未確認的部分。'},
        {label: '只回覆接收方「請自行查閱平台」', feedback: '平台提供查閱渠道，但欠缺這宗交接的矛盾位置、時間及責任人。'}
      ],
      correctIndex: 1, takeaway: '追蹤重要待辦是否被接收及按時完成，並按機構程序核對存取權限。'
    }
  },
  'healthcare:professional:1': {
    topic: '評估服務改善',
    title: '結構化交班後，如何確認服務有改善？',
    caseStudy: {
      title: 'I-PASS 結構化交班研究', date: '2014-11-06', place: '美國及加拿大九所兒科教學醫院',
      facts: '研究團隊比較推行 I-PASS 交班套件前後的資料，報告每百宗入院的醫療錯誤從 24.5 降至 18.8。',
      limits: '這是多院前後比較。研究評估整套培訓與流程，個別措施的效果及其他同期改動仍須分辨。',
      source: {label: 'Starmer 等 · I-PASS 原研究', url: 'https://pubmed.ncbi.nlm.nih.gov/25372088/'}
    },
    steps: [
      {label: '固定改善成果的量尺', text: '預先定義甚麼算交班遺漏，以及按多少宗交班衡量。收集報告的方法改動時，另行標記切換日期。'},
      {label: '檢查同時發生的變化', text: '把人手、病人量、季節和新通報流程與數據時間對照。有分階段推行時，可比較仍未開始的同類團隊。'},
      {label: '監察改善的代價', text: '並行查看交班時間、重要待辦能否追蹤及員工使用情況。成果改善若來自額外工時，需要一併納入可持續性評估。'}
    ],
    decision: {
      prompt: '試行交班表後，每百宗通報由 12 降至 7。同月匿名通報渠道暫停。另一個部門保留通報渠道，尚未推出交班表。你會如何評估？',
      choices: [
        {label: '維持相同的抽查標準，比較兩部門多個時段', feedback: '獨立抽查減少通報渠道變動的干擾，並可參考兩部門起點和走勢。'},
        {label: '把下跌的五宗全部視為表格減少的事故', feedback: '同時改了通報渠道，通報數下降可能反映發現能力變弱。'},
        {label: '只量度員工最滿意哪個欄位', feedback: '滿意度可幫助修改介面，但無法判斷交班遺漏是否減少。'}
      ],
      correctIndex: 0, takeaway: '用一致量尺追蹤漏項、交班時間及採用情況，為擴展決策提供基線和比較資料。'
    }
  },
  'healthcare:professional:2': {
    topic: '共享決策',
    title: '方案資料說完了，如何知道對方真的理解？',
    caseStudy: {
      title: 'Mayo Clinic Statin Choice 決策輔助研究', date: '2007-05-28', place: '美國 Mayo Clinic',
      facts: '原研究在門診隨機比較決策輔助工具與常規資料，使用工具的一組整體知識及決策把握有改善。',
      limits: '研究規模小，聚焦當地門診及特定藥物討論。理解效果與長期結果分開判讀，需要更多證據。',
      source: {label: 'Weymiller 等 · Statin Choice 原研究', url: 'https://pubmed.ncbi.nlm.nih.gov/17533211/'}
    },
    steps: [
      {label: '用同一尺度解釋選項', text: '將每個方案的效果、負擔和不確定性用同一期間與人數表達，並說明哪些條件對選擇有影響。'},
      {label: '確認當事人的優先次序', text: '問對方最在意時間、方便程度、私隱或其他要求，再請對方用自己的話說出兩個選項的差異。'},
      {label: '共同記錄決定及覆核條件', text: '記下對方理解的重點、尚想知道的資料、決定和再討論時點。由對方和專業人員確認有否理解一致。'}
    ],
    decision: {
      prompt: '在模擬服務會議，訪客在面談和視像覆查兩種安排之間選擇。她說「你幫我決定」，之後提到家中沒有私密空間。你會如何回應？',
      choices: [
        {label: '因視像最省交通時間，就直接預約', feedback: '回應了便利性，但未處理訪客已提出的私隱需要。'},
        {label: '把兩份資料交給她自行選，結束討論', feedback: '資料有用，訪客仍欠機會釐清兩種安排與私隱的取捨。'},
        {label: '問清她的優先次序，對照選項，再請她覆述和確認', feedback: '把私隱納入比較，能尊重訪客的參與程度，也能共同處理仍未解答的問題。'}
      ],
      correctIndex: 2, takeaway: '把理解、個人優先次序和再討論時點寫入練習的共識記錄。'
    }
  },
  'tourism:professional:0': {
    topic: '景點管理與訪客分流',
    title: '威尼斯入城收費後，有沒有真正紓緩擠迫？',
    caseStudy: {
      title: '威尼斯日間訪客入城費試行', date: '2024', place: '意大利威尼斯古城',
      facts: '威尼斯市於 2024 年選定 29 日試行入城費。符合收費條件的日間訪客須付 5 歐元，有另列豁免。',
      limits: '試行公布交代收費日、對象及豁免。登記或收入數字只覆蓋部分人流，也受節日與天氣等因素影響。',
      source: {label: '威尼斯市政府 · 2024 入城費試行', url: 'https://live.comune.venezia.it/it/node/142975'}
    },
    steps: [
      {label: '定義想改善的擠迫', text: '區分入境總人次、古城指定位置每小時密度，以及居民通行等待。每日平均不能代表最繁忙兩小時。'},
      {label: '安排相近情況的比較日', text: '選相近星期、假期和天氣作比較。記錄豁免人流，同時查看訪客有否改在前一日或另一入口到訪。'},
      {label: '比較改善與轉移', text: '列出原有熱點和鄰近區的人流變動，以及居民、旅客和營運者各受甚麼影響，再決定下一輪的時段或名額。'}
    ],
    decision: {
      prompt: '某收費日收入超過目標，熱門橋上排隊仍達 40 分鐘。鄰區的交通投訴也上升。下一輪應根據甚麼決定是否加價？',
      choices: [
        {label: '以收入超標作加價決定', feedback: '收入反映繳費金額，無法說明排隊或居民通行有否改善。'},
        {label: '補測各入口及鄰區人流，與相近日子比較再決定', feedback: '有助找出擠迫在哪個時段或地點轉移，再選時段、路線或收費的調整。'},
        {label: '只比較橋上當日排隊與去年全年平均', feedback: '全年平均混合淡旺季與不同時段，難以解釋試行當日的變化。'}
      ],
      correctIndex: 1, takeaway: '下一輪記錄每小時人流、等待時間和鄰區外溢，並先寫下怎樣算試點改善。'
    }
  },
  'tourism:professional:1': {
    topic: '定價與需求不確定性',
    title: '酒店要賣多啲房，定每房收多啲？',
    caseStudy: {
      title: 'Hilton 2024 年度酒店收入披露', date: '2024-12-31', place: 'Hilton 全球可比較酒店',
      facts: 'Hilton 年度報告分開列入住率、平均房價及每間可用房收入，並用可比較酒店看年度變化。',
      limits: '年度披露能看整體表現。個別酒店某一晚的需求、渠道成本或定價因果仍須用本地資料驗證。',
      source: {label: 'Hilton · 向美國 SEC 提交的 2024 年報', url: 'https://www.sec.gov/Archives/edgar/data/1585689/000158568925000008/hlt-20241231.htm'}
    },
    steps: [
      {label: '將價格和入住量轉成同口徑', text: '用收入除以可用房數比較每間可用房收入，並列清楚房數、日期和訂房渠道。'},
      {label: '計入每間已售房的成本', text: '從房費扣每間房的服務、清潔及渠道成本。將固定成本分開，然後用合理的高低入住情境測算。'},
      {label: '按最容易變動的假設補證據', text: '查看取消率、附近活動與訂房速度。訂好何時覆核價格，並用實際售出房和貢獻追蹤。'}
    ],
    decision: {
      prompt: '100 間房，每間已售房的變動成本為 160 港元。預計收 720 元可售 90 間，收 880 元可售 72 間。預測有誤差，應如何提案？',
      choices: [
        {label: '先列兩方案貢獻，再測高房價少賣兩間的結果', feedback: '兩方案預計貢獻分別 50,400 和 51,840 元。高房價少賣兩間便相同，值得按訂房走勢覆核。'},
        {label: '選 720 元，因為入住率永遠較重要', feedback: '入住率是營運指標。若價格較高，較少房數仍可能帶來相同或較高貢獻。'},
        {label: '選 880 元，因為定價愈高利潤愈高', feedback: '每房貢獻較高，但總貢獻還要乘售出房數。需求下調便可能改變結論。'}
      ],
      correctIndex: 0, takeaway: '寫下兩方案打和的入住量，逐日用取消、實售和渠道成本覆核。'
    }
  },
  'tourism:professional:2': {
    topic: '個人資料保護',
    title: '酒店需要把哪種旅客資料留在系統？',
    caseStudy: {
      title: 'FTC 完成對 Marriott 和 Starwood 的私隱命令', date: '2024-12', place: '美國監管，涉及全球酒店旅客資料',
      facts: 'FTC 在三次重大資料事件後完成命令，要求公司建立資訊安全計劃，並處理資料保留及刪除等事項。',
      limits: '命令針對指定公司。實際保存期限及義務仍須查經營所在地的法規和資料用途。',
      source: {label: '美國 FTC · 最終命令公告', url: 'https://www.ftc.gov/news-events/news/press-releases/2024/12/ftc-finalizes-order-marriott-starwood-requiring-them-implement-robust-data-security-program-address'}
    },
    steps: [
      {label: '畫出資料去向及用途', text: '從訂房、入住、付款至售後追蹤欄位、共用對象和複本。逐欄列出需要它的已核准用途。'},
      {label: '限制可見範圍及存放期限', text: '按角色只開放實際使用所需的欄位，並向適用負責人核實保存要求、刪除時點和例外。'},
      {label: '練習檢查存取和刪除', text: '以測試資料確認不同角色能見的畫面、閉鎖帳戶後權限和刪除結果。把例外留給授權人覆核。'}
    ],
    decision: {
      prompt: '訂房平台想讓所有櫃位及市場推廣職員查看證件影像，以方便為回頭客填表。未有覆核當地要求，你應先做哪一步？',
      choices: [
        {label: '先開放所有部門，日後用稽查記錄找問題', feedback: '存取記錄有助追查，但資料尚無核准用途便擴大暴露範圍。'},
        {label: '改用整組同事共用一個有權限的帳戶', feedback: '較難交代誰查看過資料，也沒有處理用途和保存期限。'},
        {label: '列清楚必要欄位及用途，核對要求後按角色設定', feedback: '找出真正需要證件資料的流程，再設定存取及保存範圍，可保留工作功能。'}
      ],
      correctIndex: 2, takeaway: '用測試帳戶確認角色、到期刪除及例外審批有紀錄。'
    }
  },
  'construction:professional:0': {
    topic: '工程數量核對',
    title: '兩個工程包的工程數量如何對得上？',
    caseStudy: {
      title: 'Crossrail 公開鐵路系統工程數量追蹤要求', date: '2021-09-15', place: '英國倫敦 Crossrail 系統合約',
      facts: 'Crossrail 公開的系統合約文件要求承建商追蹤已安裝數量，並與工程經理議定重要項目。數量報告連同工時、單位工時和完成比例提交。',
      limits: '日期是合約範本發布日。追蹤要求反映項目做法，沒有公布練習中的用料或各工程包實際數量。',
      source: {label: 'Crossrail Learning Legacy · 系統合約第 14.3.7.10 節', url: 'https://learninglegacy.crossrail.co.uk/wp-content/uploads/2021/09/2A-006-Crossrail-Systems-Contracts-Works-Information-Part-2B.pdf#page=133'}
    },
    steps: [
      {label: '查清工程項目量度邊界', text: '為每項數量記錄圖則版本、工程範圍、項目編號和計量單位。跨包位的起點終點寫在對照表。'},
      {label: '由兩份清單找重疊和缺口', text: '以空間或統一項目編碼檢查交界處。把相同構件的兩個記錄放一起，查看是否由兩隊同時計入。'},
      {label: '就出入保留覆核證據', text: '核對圖則標記和原來計算，交由範圍負責人覆核。改動時記錄原值、新值和依據，成本表才能追溯。'}
    ],
    decision: {
      prompt: 'A 工程包列線槽 120 米，B 包列 90 米。圖上兩包共有 15 米範圍，採購要在今天確認數量。你應怎樣回覆？',
      choices: [
        {label: '先訂 210 米，餘料留給將來使用', feedback: '可能重複採購。未確認共同範圍的歸屬，也會保留成本入帳爭議。'},
        {label: '以圖則及工程包界線確認該 15 米，只在確認後計一次', feedback: '若確實屬同一段，總數為 195 米。先釐清範圍可同時留下採購及成本核對依據。'},
        {label: '先平均把兩隊數量分配給兩張訂單', feedback: '訂單分配改變了，兩份清單的構件重複或漏計仍未核實。'}
      ],
      correctIndex: 1, takeaway: '出採購單前，凍結已核的圖則版本、數量及跨包覆核人。'
    }
  },
  'construction:professional:1': {
    topic: '荷載組合與安全評估',
    title: '永久狀態通過，施工中有哪些情境仍待覆核？',
    caseStudy: {
      title: '佛羅里達國際大學行人天橋倒塌調查', date: '2018-03-15', place: '美國佛羅里達州邁阿密',
      facts: '行人橋在施工期間倒塌。NTSB 調查將工程設計中的荷載及承載能力計算錯誤列入可能原因。',
      limits: '結論來自指定結構與施工情境，這裏只練習如何篩查證據及轉交專業覆核。',
      source: {label: '美國 NTSB · FIU 行人橋事故調查', url: 'https://www.ntsb.gov/investigations/pages/HWY18MH009.aspx'}
    },
    steps: [
      {label: '列出需要驗證的各個狀態', text: '逐段列出完工、尚未完成及臨時改動等狀態，對照工程文件中哪些載重情況已獲專業批准。'},
      {label: '比對計算假設與現場描述', text: '把現場狀態、圖則版本和受覆核的情境一起交給獲授權工程師。若假設有差異，記錄問題及覆核責任人。'},
      {label: '在確認前設專業審查關口', text: '核對獨立覆核是否已覆蓋變動的施工狀態，並按項目程序記下何時、由誰批准繼續。'}
    ],
    decision: {
      prompt: '在模擬文件審查，一份正式覆核只列「完工後」。現場順序已改，下一階段屬未列出的臨時狀態。你是資料協調員，應如何提交？',
      choices: [
        {label: '標記缺證據，按程序交獲授權工程師審查相關狀態', feedback: '清楚指出完工證據和施工狀態的差別，讓有權人員決定審查及批准條件。'},
        {label: '用已簽的完工覆核結案', feedback: '簽名證明的是報告所列情境，缺少新施工狀態的證據。'},
        {label: '只更新進度表，下一階段完成後再正式查核', feedback: '進度記錄可反映時間變化，尚未查清的新狀態需要在適用關口覆核。'}
      ],
      correctIndex: 0, takeaway: '在文件中列清楚實際施工狀態、審查涵蓋範圍及批准責任人。'
    }
  },
  'construction:professional:2': {
    topic: '變更控制',
    title: '改一張圖前，如何找到受影響的其他工程？',
    caseStudy: {
      title: 'Crossrail 公開工程技術查詢與現場變更程序', date: '2017-03-14', place: '英國倫敦 Crossrail',
      facts: 'Crossrail 的品質管理程序把不同團隊之間的技術查詢，與修改已覆核圖則的現場變更單分開處理，並涵蓋永久及臨時設施。',
      limits: '專案紀錄反映 Crossrail 的安排，個別工程包的實際審批要求須查其合約和程序。',
      source: {label: 'Crossrail Learning Legacy · 技術查詢及現場變更程序', url: 'https://learninglegacy.crossrail.co.uk/documents/project-technical-requests-procedure/'}
    },
    steps: [
      {label: '建立變更單和現行版本基線', text: '寫明變更原因、涉及哪張圖和哪個版本、誰提出，以及在等待審批時哪一份文件仍然有效。'},
      {label: '沿介面點名受影響人員', text: '要求設計、採購、現場及維修團隊各自核對範圍、已訂貨件和下游文件。把成本和工期分開估算。'},
      {label: '批准後確認新版本已送達', text: '用受控方法發布修訂，收回舊版或清楚標記已撤銷。請所有正在按圖作業的團隊確認收到。'}
    ],
    decision: {
      prompt: '模擬車站工程中，設計師以短訊提議移動設備位置。供應商已備料，現場明早按舊圖開工。你會如何管理這則變更？',
      choices: [
        {label: '把短訊轉發現場，讓他們按新位置執行', feedback: '現場收到信息，但採購、設計審查和受控圖則仍可能使用舊版本。'},
        {label: '只更新圖名，維持原採購和進度', feedback: '改圖本身不足以說明下游物料、工期和介面是否仍合用。'},
        {label: '登記變更並核對介面，按程序確認工序及新版本發布', feedback: '讓相關團隊知道建議仍待批准，之後可追溯改動的影響、批准和通知。'}
      ],
      correctIndex: 2, takeaway: '用變更單號追蹤設計、採購和現場所收到的版本，以及各自完成核對的時間。'
    }
  },
  'logistics:professional:0': {
    topic: '安全庫存與再訂貨點',
    title: '船期失準時，該用多少庫存換時間？',
    caseStudy: {
      title: 'Ever Given 擱淺阻塞蘇彝士運河', date: '2021-03', place: '埃及蘇彝士運河及相關航線',
      facts: '聯合國貿發會議海運報告記錄，Ever Given 擱淺令航線暫時中斷，通過運河的船舶及貨物安排受到延誤。',
      limits: '報告描述區域與整體海運影響。每家公司的到貨日期、需求和可替代運力須從自身資料取得。',
      source: {label: 'UNCTAD · Review of Maritime Transport 2021', url: 'https://digitallibrary.un.org/record/4042157/files/UNCTAD_RMT_2021-EN.pdf?ln=en#page=42'}
    },
    steps: [
      {label: '拆開正常需求和到貨變動', text: '以每天用量配合補貨需時，算出等貨期間的正常需要。按需求起伏與延誤長短，另外估計安全庫存。'},
      {label: '查看實際可調用數量', text: '以可售庫存加上能確認的在途到貨，扣除已配出未交付的訂單。對交期不明的貨分情境計算。'},
      {label: '按缺貨影響設定動作', text: '比較缺貨損失、持貨成本和可代用程度。把較昂貴的緊急運輸保留予缺貨影響較大且不能替代的貨。'}
    ],
    decision: {
      prompt: '每天需求 20 件，補貨 5 天，原安全庫存 40 件。新航期可能延至 8 天。倉有 170 件，已承諾交付 30 件，暫無可確認的新到貨。應怎樣判斷？',
      choices: [
        {label: '沿用 140 件的原訂貨點，等兩日再看', feedback: '扣去已承諾貨後正好只得 140 件。延遲到 8 天即需 160 件，尚未計安全庫存。'},
        {label: '先按 200 件的延誤情境試算，查可代貨和加急成本', feedback: '8 天正常需要 160 件，再以原緩衝 40 件試算。現有可用 140 件，值得立即比較補救選項。'},
        {label: '將所有貨品安全庫存一律加倍', feedback: '增加庫存可降部分風險，但各貨品重要性、替代性和在途狀態不同。'}
      ],
      correctIndex: 1, takeaway: '以核實交期更新缺口，比較缺貨成本和加急成本，再修訂訂貨點。'
    }
  },
  'logistics:professional:1': {
    topic: '供應鏈備援與共同風險',
    title: '兩家承運商是否等於有兩條後路？',
    caseStudy: {
      title: '蘇彝士運河堵塞對航運路線的影響', date: '2021-03', place: '埃及及亞歐海上交通',
      facts: 'Maersk 在 Ever Given 擱淺後公布船舶延誤及繞道安排。有船舶先轉走其他路線，待船隻重新浮起、運河預計重開後，再掉頭回原航線。',
      limits: '這是單一承運商披露的調動。個別備援路線能否取得班次、容量和必要文件，仍要另行核實。',
      source: {label: 'Maersk · 蘇彝士運河通航及改道更新', url: 'https://www.maersk.com/news/articles/2021/03/24/vessel-blockage-in-the-suez-canal'}
    },
    steps: [
      {label: '畫出每條路線用到的節點', text: '寫出承運商、運河或港口、轉運倉及資訊系統。再圈出兩條線共用的地方，以免把相同風險計作兩份保障。'},
      {label: '驗證備援是否真的能調用', text: '向供應商核對改航時間、容量、費用和文件。根據客戶最長可接受配送時間，先保留關鍵貨品可用的額度。'},
      {label: '寫下啟動條件與演練結果', text: '設定延誤或容量下降到哪種程度便轉線。演練通報、文件交接和首批改道到達所需時間。'}
    ],
    decision: {
      prompt: '常用兩家船公司共用同一航道。第三個方案由另一港接駁，較貴但可預留少量額度。冷門貨可等，關鍵零件斷貨兩天就停線。如何安排？',
      choices: [
        {label: '為關鍵零件預留獨立路線，設明確啟動條件', feedback: '降低同一節點拖跨兩家承運商的風險，並把較高的費用用在有停線影響的貨。'},
        {label: '把關鍵零件平均分給兩家船公司', feedback: '可降低個別船公司故障風險，但同一航道一旦停運，兩批都受影響。'},
        {label: '停運後才從第三家買即時運力', feedback: '可省預留費，但事故時其他貨主也會找替代運力，未必按所需時間取得位置。'}
      ],
      correctIndex: 0, takeaway: '用實際演練記錄啟動時間與最大承接量，然後調整預留和低優先貨的安排。'
    }
  },
  'logistics:professional:2': {
    topic: '資料品質與安全',
    title: '自動分揀出現兩筆掃描，包裹在哪裏？',
    caseStudy: {
      title: 'FedEx 啟用 Dubai World Central 區域空運樞紐', date: '2024-02-20', place: '阿聯酋杜拜',
      facts: 'FedEx 公布新樞紐設有自動分揀設備，處理附近多個地區的國際貨件。',
      limits: '公司公告說明設備和服務範圍，沒有公布各類掃描錯誤率、存取權限或其審查結果。',
      source: {label: 'FedEx · 區域樞紐啟用公告', url: 'https://newsroom.fedex.com/newsroom/amea/fedex-invests-usd-350-million-in-new-state-of-the-art-hub-at-dubai-world-central-airport-in-dubai-south'}
    },
    steps: [
      {label: '釐清包裹、事件與時間三個識別方式', text: '以包裹號連結貨件，以事件識別碼找重送紀錄，並分開實際掃描和資料到達時間。'},
      {label: '用實物流核對矛盾的紀錄', text: '先查出入站或交接單，按不同站點料流判斷哪些掃描需覆核。記錄原始事件，避免更正時失去證據。'},
      {label: '把事故調查權限限於所需資料', text: '只向調查人員提供足以核對貨件的欄位，按需要遮蔽姓名地址，保留檢視和更正的紀錄。'}
    ],
    decision: {
      prompt: '同一包裹在相隔很遠的兩站各有一次掃描，後一站的資料比預計晚兩小時才入庫。客戶查詢去哪裏了。你先做甚麼？',
      choices: [
        {label: '刪掉先進系統的一筆，只信最新入庫紀錄', feedback: '入庫時間可能受傳送延誤。刪除原始事件還會妨礙日後調查。'},
        {label: '把所有客戶詳細資料分享給全區同事找件', feedback: '未先確認誰需要哪些資料，會擴大接觸範圍，仍無法釐清事件次序。'},
        {label: '按掃描及入庫時間核對，請有權人員查實物交接', feedback: '同時處理時間偏差和實物位置，能保留證據並限制個人資料使用。'}
      ],
      correctIndex: 2, takeaway: '追蹤矛盾掃描和更正多久完成，並驗證權限及操作紀錄足以回查。'
    }
  },
  'biopharma:professional:0': {
    topic: '生產品質與批次調查',
    title: '溫控紀錄出現異常，哪些樣本應納入調查？',
    caseStudy: {
      title: 'Novo Nordisk 召回指定產品樣本', date: '2021-05-07', place: '美國特定流通渠道及批次',
      facts: 'Novo Nordisk 因部分樣本儲存條件低於既定範圍而宣布召回。公告以產品資料及批次界定範圍，並說明涉及的是樣本渠道。',
      limits: '資料是廠商召回公告，由 FDA 轉載。案例範圍限於公告所列樣本，未提供所有內部稽核資料。',
      source: {label: '美國 FDA · 轉載原廠召回公告', url: 'https://www.fda.gov/safety/recalls-market-withdrawals-safety-alerts/novo-nordisk-issues-voluntary-nationwide-recall-levemirr-tresibar-fiaspr-novologr-and-xultophyr'}
    },
    steps: [
      {label: '封存原始紀錄並界定調查範圍', text: '保留時段、位置和樣本編號。從交接記錄往前和往後找同時段或同儲存位置的相關樣本。'},
      {label: '查證異常和紀錄欠缺', text: '用獨立的記錄交叉檢查量測故障、交接漏報與實際偏差。為每個推測列出可證實或排除的資料。'},
      {label: '委託有權角色決定批次處置', text: '將確定受影響、仍待確認與已有排除證據的批次分列。品質負責人須記錄結論、後續措施和成效驗證。'}
    ],
    decision: {
      prompt: '在虛構倉庫紀錄裏，一段監察資料異常。A 倉位 5 箱有完整流水紀錄，B 倉位 2 箱轉移時間不明。品質團隊未完成初查，你會提交哪份範圍？',
      choices: [
        {label: '先只提交 5 箱，兩箱無記錄可排除', feedback: '缺少時間記錄無法排除兩箱受影響，需要保留為待查。'},
        {label: '分列 5 箱已配對及 2 箱待查，保留原記錄並找交接證據', feedback: '可同時維持可追溯性和查證範圍，讓授權人以同一資料集作決定。'},
        {label: '直接將同場所有產品列為已確認受影響', feedback: '這會把未知寫成已確認。可以先納入風險管理，但仍須分清證據狀態。'}
      ],
      correctIndex: 1, takeaway: '用批次清單對照庫存與流向，為尚欠證據的範圍指派負責人和查核期限。'
    }
  },
  'biopharma:professional:1': {
    topic: '臨床研究缺失資料',
    title: '有人退出研究後，原來的問題還答得到嗎？',
    caseStudy: {
      title: 'PIONEER 1 的兩種療效估量目標', date: '2019-10', place: 'PIONEER 1 多中心臨床試驗',
      facts: '原研究作者用 PIONEER 1 隨機研究說明兩種估量目標。一種評估按指派安排的效果，另一種評估全程維持分派方案且無救援處置的假設情境。',
      limits: '屬研究推論方法。退出、方案改變與量度遺失會影響可用證據，概括結果也無法代替個人臨床判斷。',
      source: {label: 'Aroda 等 · PIONEER 1 估量目標原文', url: 'https://pubmed.ncbi.nlm.nih.gov/31168921/'}
    },
    steps: [
      {label: '先寫研究真正要回答的問題', text: '說清是要評估按指派安排的成果，還是假設所有人維持方案的成果。兩者的假設和解釋不同。'},
      {label: '分開出現過的事件與沒有量得的結果', text: '列出每組退出、改方案及有沒有後續資料。查看缺失原因和起始狀況，避免假設失訪者和留在研究者一樣。'},
      {label: '用不同合理假設查結論是否穩定', text: '與統計團隊按預先方案處理缺失，再測關鍵假設改變後的估計。報告何時會改變結論及原因。'}
    ],
    decision: {
      prompt: '模擬試驗的 A 組有 18% 缺終點，多人因不便回訪，B 組缺 5%。只看有結果的人時，A 組較佳。你會如何寫分析計劃？',
      choices: [
        {label: '定清問題，查兩組缺失原因，再做預先規劃和敏感度分析', feedback: '能看結果是否依賴對失訪者的假設，亦保留按指派評估的原來問題。'},
        {label: '只留兩組完成研究的人，當成和原隨機樣本一樣', feedback: '完成研究的人可能有系統差異，18% 與 5% 的缺失會限制這種比較。'},
        {label: '將全部欠測結果固定為起始值，直接得最終結論', feedback: '起始值代入有自身假設。需要解釋為何適用，並與其他合理情況對照。'}
      ],
      correctIndex: 0, takeaway: '把每組缺失份額、原因和改變結論所需的假設列在結果旁。'
    }
  },
  'biopharma:professional:2': {
    topic: '上市後監察',
    title: '新安全證據出現後，怎樣判斷通報的分量？',
    caseStudy: {
      title: 'FDA 根據上市後安全研究更新部分 JAK 抑制劑警語', date: '2021-09-01', place: '美國監管及特定產品',
      facts: 'FDA 審視一項因應安全要求進行的 tofacitinib 隨機研究後，要求更新指定產品的警語，並說明部分同類產品的證據層次有別。',
      limits: '涉及特定研究人群、比較方案和監管決定。不同藥品、地區和人群的應用要各自查看原始資料。',
      source: {label: '美國 FDA · JAK 抑制劑藥物安全通報', url: 'https://www.fda.gov/safety/medical-product-safety-information/janus-kinase-jak-inhibitors-drug-safety-communication-fda-requires-warnings-about-increased-risk'}
    },
    steps: [
      {label: '分辨訊號資料的證據層次', text: '分開記錄個案自發報告、有比較組的研究，以及已公布的監管行動。標記研究涉及哪個產品及人群。'},
      {label: '比較分母、觀察時間及定義', text: '核對人數、追蹤時間、事件定義和比較人群。若產品只有自發報告，將較高或較低風險保持為待研究問題。'},
      {label: '交付覆核並追蹤新證據', text: '把證據及不確定性寫入訊號摘要，由藥物安全負責人按程序評估。再記下後續責任人和需要補的資料。'}
    ],
    decision: {
      prompt: 'A 產品有一項比較研究顯示訊號。B 產品屬相近類別，收到 23 份報告但未知使用人數。你要準備兩者的安全監察摘要，如何分類？',
      choices: [
        {label: '按報告數判斷 B 比 A 危險', feedback: '兩者的證據來源和觀察分母不同，單以通報件數無法直接排序。'},
        {label: '只記錄有比較研究的 A，等 B 的分母齊全才列出', feedback: 'B 的資料未足以估計風險，但仍有記錄、去重和提交覆核的價值。'},
        {label: '分列研究估計與自發訊號，標明未知量並交覆核', feedback: '能同時保留兩種證據，清楚標出哪些推斷有資料支持，以及哪些需後續調查。'}
      ],
      correctIndex: 2, takeaway: '記下人群、藥品、比較方式和未解答問題，按新研究及監管資訊更新摘要。'
    }
  },
  'retail:professional:0': {
    topic: '存貨周轉與缺貨風險',
    title: '存貨轉得快，顧客為甚麼仍買不到？',
    caseStudy: {
      title: 'Walmart 2025 財年存貨及履行網絡披露', date: '2025-01-31', place: 'Walmart 合併財務範圍',
      facts: 'Walmart 申報財年期末存貨，同時說明店舖與線上訂單整合履行的網絡。',
      limits: '合併報表呈現整體存貨。某間門市、某件商品的缺貨時間或網上與現場的爭貨程度，需要另外觀察。',
      source: {label: 'Walmart · 向美國 SEC 提交的 2025 財年報告', url: 'https://www.sec.gov/Archives/edgar/data/104169/000010416925000021/wmt-20250131.htm'}
    },
    steps: [
      {label: '確認周轉率的口徑', text: '用期間售貨成本除同期平均存貨，並記下是否含在途或電商庫存。再逐店逐貨比對可售量。'},
      {label: '找出缺貨的時段與需求', text: '用有貨時的相似時段估計被缺貨壓低的銷量，同時看顧客替代購買、有貨率和積貨比例。'},
      {label: '測試調配或補貨政策', text: '先在有明顯缺貨的門市試行，觀察缺貨時數、丟失的銷售及其他門店是否被抽走太多庫存。'}
    ],
    decision: {
      prompt: '全區存貨周轉上升，甲店週末連續缺暢銷奶品，乙店卻報較多臨期品。下一輪應怎樣調整？',
      choices: [
        {label: '所有店都削減庫存，維持周轉升勢', feedback: '可能再推高全區指標，同時加劇甲店高需求時段的缺貨。'},
        {label: '試點調配並改兩店補貨頻率，驗證缺貨和損耗', feedback: '直接對準貨品與時段，同時量度甲店有貨及乙店存貨消耗，可檢查改善是否轉移問題。'},
        {label: '全區以相同幅度加大所有奶品存貨', feedback: '甲店可能有幫助，但乙店臨期品可能增加，慢賣款也未必需要加貨。'}
      ],
      correctIndex: 1, takeaway: '用門店有貨率、缺貨時數、折價報廢與周轉率一起判斷補貨成效。'
    }
  },
  'retail:professional:1': {
    topic: '促銷實驗與偏差',
    title: '有廣告的訂單，本來會發生嗎？',
    caseStudy: {
      title: 'eBay 付費搜尋廣告隨機實地實驗', date: '2014-05', place: 'eBay 實驗所覆蓋的市場及顧客',
      facts: '研究用實地實驗比較投放和停止投放。結果顯示人群及廣告類型的差異，經常購買的用戶與較少回訪者的增量表現有別。',
      limits: '屬當時 eBay 的渠道與平台情境。商品、出價方式、宣傳種類和顧客組合轉變後須重新測試。',
      source: {label: 'Blake、Nosko、Tadelis · NBER 原研究', url: 'https://www.nber.org/papers/w20171'}
    },
    steps: [
      {label: '先定義真正新增的成果', text: '明確量度整店新增訂單或扣除優惠後的貢獻，避免把廣告平台顯示的歸因訂單全數當作增量。'},
      {label: '用同期隨機比較降低偏差', text: '將相似店舖或合資格顧客隨機分派到促銷與對照，安排相同時間並注意優惠流入對照組。'},
      {label: '再查分組及後續影響', text: '比較新客和常客，查看活動後有沒有減少購買、增加退貨或轉渠道，同時寫下樣本大小及不確定性。'}
    ],
    decision: {
      prompt: '優惠券活動有 400 張被使用，多數由每星期本來就買貨的會員領取。你想知道下次應否擴大預算，點安排？',
      choices: [
        {label: '隨機保留同期對照組，比較淨貢獻和後續購買', feedback: '能估計沒有優惠也會出現的購買，並把折扣、活動後移和新增收入合起來判斷。'},
        {label: '以已用優惠券張數直接當新增訂單', feedback: '常客可能原本就會買，用券只反映使用優惠，未提供無活動時的情況。'},
        {label: '比較促銷週末與前一個平日', feedback: '星期、人流與季節可同時變動，難以將差額歸因於優惠。'}
      ],
      correctIndex: 0, takeaway: '不同消費頻率分開看增量，次輪測試用扣優惠成本後的貢獻作主要指標。'
    }
  },
  'retail:professional:2': {
    topic: '顧客終身價值',
    title: '會員活躍度高，是否值得花更多錢挽留？',
    caseStudy: {
      title: 'Starbucks 披露美國 Rewards 活躍會員數', date: '2024-10-30', place: '美國 Starbucks Rewards',
      facts: 'Starbucks 財報稱美國 Rewards 的 90 天活躍會員達 3,380 萬，按年升 4%。',
      limits: '公司定義的活躍人數可說明參與規模。單靠數量無法得知每位會員的淨貢獻、留存期或獎勵帶來的增量。',
      source: {label: 'Starbucks · 2024 財年及第四季業績', url: 'https://investor.starbucks.com/news/financial-releases/news-details/2024/Starbucks-Reports-Q4-and-Full-Fiscal-Year-2024-Results/default.aspx'}
    },
    steps: [
      {label: '用同一批顧客估未來貢獻', text: '按首次加入時間分組，估計每期留下來的比例及消費貢獻。扣除配送、服務及獎勵等會隨購買增加的成本。'},
      {label: '分開本來會留下與活動帶來的改變', text: '透過同期比較量度挽留活動增加多少留存及貢獻，避免把原本會回購的收入計入活動回報。'},
      {label: '壓力測試留存時間', text: '用短期及較長期的留存假設比較。對高成本獎勵，查回收時間及退貨或點數兌換對估計的影響。'}
    ],
    decision: {
      prompt: '打算送每位將流失會員 60 元優惠。預估每位被成功挽留者多帶來 200 元淨貢獻，真正增量挽留率可能是 20% 或 40%。你怎樣決定？',
      choices: [
        {label: '活動必有利，因為 200 元多於 60 元', feedback: '200 元是每位被挽留者的貢獻，優惠支出按全體獲獎者計，兩者口徑不同。'},
        {label: '只看活動期間使用優惠的人數', feedback: '使用人數無法分清本來會留下和被挽留的人，也缺淨貢獻。'},
        {label: '作小型對照試驗，以 30% 為簡化打和門檻', feedback: '20% 對應每人 40 元，40% 對應 80 元。在每人都耗用 60 元的假設下，實測挽留接近 30% 時才值得細算其他成本。'}
      ],
      correctIndex: 2, takeaway: '按顧客群記錄獎勵實際支出、增量留存與淨貢獻，對低留存情境與試驗結果一併覆核。'
    }
  },
  'media:professional:0': {
    topic: '查證與編輯決策',
    title: '官方提供的照片出現疑點，編輯可以如何處理？',
    caseStudy: {
      title: '美聯社撤回威爾斯王妃官方照片', date: '2024-03-11', place: '英國照片，經國際通訊社發布',
      facts: '美聯社解釋，它在發布一張官方照片後注意到影像似被修改，於 3 月 10 日撤回照片並告知客戶。',
      limits: '這是美聯社對自身編輯處理的說明。外觀疑點會觸發查證，無法單靠照片判定哪些事情確曾發生或查明動機。',
      source: {label: '美聯社 · 原撤相決定說明', url: 'https://www.ap.org/media-center/ap-in-the-news/2024/why-the-ap-retracted-the-first-official-photo-of-the-princess-of-wales-since-her-abdominal-surgery/'}
    },
    steps: [
      {label: '保存影像及發布歷史', text: '保存收到的檔案、來源時間和原圖說。截圖可記錄所見，原檔才保留更完整的查證線索。'},
      {label: '要求原檔並獨立覆核', text: '向供應者查問編輯過的範圍，請第二位編輯按影像準則審查，另核對原圖能否支持圖說。'},
      {label: '同步處理所有發布版本', text: '若達更正或撤回條件，通知合作方和編輯系統，標示受影響的檔案和理由，保留跟進責任人。'}
    ],
    decision: {
      prompt: '機構提供的活動照片已上首頁。第二位編輯發現一個人物邊緣明顯不連續。機構說稍後才可交原檔。你值班，點處理？',
      choices: [
        {label: '靜靜刪圖，讓合作方自行處理', feedback: '自家頁面已改，仍有合作方可能繼續用舊圖，也沒有公開交代修正範圍。'},
        {label: '按準則暫停轉載並查原檔，通知已用稿合作方', feedback: '可限制問題延伸並保留查證環節。待證據及審查結論，再交代相應更正或撤回。'},
        {label: '保留照片並把疑點寫成確定造假', feedback: '外觀疑點值得查核，但尚未支持確定結論，也未解決照片是否符合刊載準則。'}
      ],
      correctIndex: 1, takeaway: '若發出撤回或更正，核對下游版本已收到通知並保留公開的變動記錄。'
    }
  },
  'media:professional:1': {
    topic: '平台指標與決策',
    title: '播放小時較長，哪一套片真正留得住觀眾？',
    caseStudy: {
      title: 'Netflix 公布 2023 年下半年觀看報告', date: '2024-05-23', place: 'Netflix 全球平台使用數據',
      facts: 'Netflix 加入片長和觀看次數指標，以總觀看小時除片長計算觀看次數，便於比較不同長度的作品。',
      limits: '這是平台自述口徑。推算觀看次數相當於多少個全長播放的累計時數，無法單獨得知獨立觀眾、完成率或成本。',
      source: {label: 'Netflix · 平台觀看資料原公告', url: 'https://about.netflix.com/en/news/what-we-watched-the-second-half-of-2023'}
    },
    steps: [
      {label: '配對指標與要做的決定', text: '若目標是觸及，想看多少人有觀看。若目標是完成，則看開播後留存和完成率。先記錄何謂一次播放。'},
      {label: '先調整片長及觀察時間', text: '用總觀看時間除以片長求等效完整播放次數。用相同上架天數、地區和類似曝光比較，避免受檔期影響。'},
      {label: '把團隊成本及其他成果加入', text: '查觀看到關鍵段落、後續行動以及單集成本。作品是否續製，還要看原先目標與製作預算。'}
    ],
    decision: {
      prompt: 'A 片長 2 小時，累計觀看 1,000 小時。B 片長 0.5 小時，共 600 小時。兩片同時上架，但沒有觀眾人數及留存資料。你會如何回覆續製建議？',
      choices: [
        {label: '報 A 500 次、B 1,200 次等效觀看，再取留存及成本數據', feedback: '先令總時間比較公平，並找回續製需要的實際觀眾和成本資料。'},
        {label: '續製 A，因為多 400 小時必然代表更高完成率', feedback: '較長影片容易累積較多小時，每位觀眾完成多少仍未知。'},
        {label: '續製 B，因為肯定多 700 名觀眾', feedback: '等效觀看差異是 700，但可以來自不同人看了一部分，或同一人重播。'}
      ],
      correctIndex: 0, takeaway: '續製前以同一檔期對照等效觀看、獨立觸及、留存和成本。'
    }
  },
  'media:professional:2': {
    topic: '內容治理',
    title: '自動審核錯刪內容，申訴應如何幫得上忙？',
    caseStudy: {
      title: 'Oversight Board 推翻巴西 Instagram 內容移除', date: '2021-01-28', place: '巴西，Instagram 葡語帖文',
      facts: 'Instagram 的自動系統移除一則乳癌公眾教育帖文。平台恢復內容，監督委員會仍覆核並指出帖文符合政策例外。',
      limits: '這宗決定針對一則葡語帖文及當時政策。其他內容的允許與處置需按照其情境和適用規則審查。',
      source: {label: 'Oversight Board · 完整案件決定', url: 'https://www.oversightboard.com/decision/ig-7thr3si1/'}
    },
    steps: [
      {label: '把判則例外寫成易查證的依據', text: '記錄哪條規則被觸發、用甚麼語言，以及衛教等例外所需的情境證據。覆核人要能查到原文。'},
      {label: '設通知及獨立人工覆核', text: '告知發布者移除理由和申訴方法，安排熟悉相應語言及政策的審查員查看圖文及例外。'},
      {label: '量度哪些類別的錯刪獲糾正', text: '按語言及類別記錄抽查錯刪、申訴翻案及等待時間。只看申訴人群會漏掉無法使用申訴的人。'}
    ],
    decision: {
      prompt: '自動系統標記一批混有衛教圖像的帖文，巴西葡語的申訴量突然上升。審查員時間有限，你會先做甚麼？',
      choices: [
        {label: '一律維持原處置，先降低案件積壓', feedback: '可以較快清案，但無法分辨符合政策例外的帖子，亦無法發現語言差異。'},
        {label: '將所有被標記圖像一律恢復', feedback: '可以糾正一部分錯刪，未逐案確認符合哪條規則或例外。'},
        {label: '優先覆核涉例外個案，再抽查未申訴貼文', feedback: '先處理可能錯刪的高訊號案例，也能從未申訴樣本發現沒有進入覆核渠道的問題。'}
      ],
      correctIndex: 2, takeaway: '查看葡語個案的翻案時間、抽查錯刪比例，並用結果更新通知及審查規則。'
    }
  },
  'food-service:professional:0': {
    topic: '食品安全監察與偏差處理',
    title: '供應商發召回通知，哪批門店記錄要先查？',
    caseStudy: {
      title: 'Taylor Farms 召回送往餐飲客戶的部分黃洋蔥', date: '2024-10-22', place: '美國指定餐飲客戶及供貨範圍',
      facts: 'FDA 記錄 Taylor Farms 啟動自願召回，並直接聯絡受影響的餐飲客戶。McDonald’s 停用受影響地區門店的已召回洋蔥。',
      limits: '公告針對指定供應及調查範圍。門店還須用自己的貨品、批次和收貨記錄核對。',
      source: {label: '美國 FDA · 洋蔥事件及召回紀錄', url: 'https://www.fda.gov/food/outbreaks-foodborne-illness/outbreak-investigation-e-coli-o157h7-onions-october-2024'}
    },
    steps: [
      {label: '提取通知的識別條件', text: '記錄貨品名、供應商、批次、日期及受影響渠道。把通知送給指定負責人，留存收到與回覆時間。'},
      {label: '將通知同門店收貨及用貨記錄對照', text: '從收貨單與庫存盤點找出相符和待確認項目。失去外箱標籤的存貨保留待查狀態，找其他單據核對。'},
      {label: '按既定程序追蹤門店回覆', text: '分開記錄已確認、待確認和可排除的數量，要求各門店回覆狀態。由具權限負責人處理未解決例外。'}
    ],
    decision: {
      prompt: '召回通知列出甲批次。甲店找到相符標籤，乙店的貨已拆外箱，只知相同送貨日期。你在總部負責核對，應怎安排？',
      choices: [
        {label: '乙店找不到標籤便標為未受影響', feedback: '資料欠缺仍待查證，送貨日期值得用原始單據再核對。'},
        {label: '分列甲店已確認及乙店待查，按召回程序交負責人', feedback: '可保留兩種不同證據狀態，並即時追蹤門店回覆和乙店收貨紀錄。'},
        {label: '所有門店一律填已確認，省去逐店對照', feedback: '有些貨可能不在通知範圍內，如此填報會妨礙追蹤實際批次及處置。'}
      ],
      correctIndex: 1, takeaway: '更新受影響批次的物料去向、每店狀態和未回覆門店，直至負責人核實。'
    }
  },
  'food-service:professional:1': {
    topic: '備料預測與浪費',
    title: '少備料會少浪費，點樣避免午市又沽清？',
    caseStudy: {
      title: 'Champions 12.3 評估餐廳減少食物浪費', date: '2019-02', place: '12 個國家、114 個餐廳營運地點',
      facts: '研究比較餐廳減少售前食物浪費的成本與收益，大多數樣本地點取得正財務回報。',
      limits: '原報告分析能提供數據的地點及多種做法。個別門店的回報仍受客量、食材成本和缺貨影響。',
      source: {label: 'Champions 12.3 · 餐廳減廢原報告', url: 'https://champions123.org/sites/default/files/2020-07/the-business-case-reducing-food-loss-and-waste-restaurants.pdf'}
    },
    steps: [
      {label: '分開未售出與不可避免廢料', text: '按菜式、時段和成因記錄廚房剩餘及售罄。只看廢料總重，無法辨識哪一道菜備料過量。'},
      {label: '以相似日子的需求作起點', text: '比較相同星期、午晚市及活動日期。把售罄時間標記出來，避免用受缺貨壓低的銷量預測需求。'},
      {label: '同時試量度損耗和服務水平', text: '小規模試行分段備料，用廢料重量、首段售罄時間、取消訂單和人手時間決定是否保留做法。'}
    ],
    decision: {
      prompt: '例假前兩週，午市 A 菜式每天剩 15 份，B 菜式有三天提早賣完。總部要求全部備料減 10%。你會如何設計一週試行？',
      choices: [
        {label: '先減 A 首段備量，按實時需求補充，同時追蹤兩道菜', feedback: '對準過量的菜式，並同時記錄售罄、廢料和人手。B 的售罄需按真實需求另作評估。'},
        {label: '統一減兩道菜 10%，只看每晚廢料總重', feedback: '廢料可能下降，B 提早賣完或額外缺貨不會反映在重量上。'},
        {label: '用 B 的已售數量當作最高需求，以後按該數備料', feedback: '一旦賣完，後面未購買的顧客不會出現在銷售紀錄，需求可能被低估。'}
      ],
      correctIndex: 0, takeaway: '同步記錄各菜式損耗、售罄、等待及分段備料工時，再比較相近日子。'
    }
  },
  'food-service:professional:2': {
    topic: '品質與異常處理',
    title: '異常報告互相矛盾，應怎樣向同事交代？',
    caseStudy: {
      title: 'FDA 完成連鎖餐飲供應洋蔥調查', date: '2024-12-03', place: '美國受調查供應鏈',
      facts: 'FDA 調查更新把病例相關資料與供應追溯合併判讀，將特定薄切洋蔥列作最可能來源，並公布調查已完成。',
      limits: '最可能來源是對多項證據的判斷。受調查樣本及批次有其範圍，個別來源和責任須按對應證據說明。',
      source: {label: '美國 FDA · 2024 年 12 月 3 日調查更新', url: 'https://www.fda.gov/food/outbreaks-foodborne-illness/outbreak-investigation-e-coli-o157h7-onions-october-2024'}
    },
    steps: [
      {label: '把線索按來源分組', text: '分列客戶報告、門店自查、供應單據及主管覆核。每條記錄加日期、批次或時段，查找可能的重複通報。'},
      {label: '按證據狀態寫更新', text: '清楚指出哪些已確認、哪些合理懷疑、哪些資料仍相互矛盾。按通報程序保留負責人及現時處置。'},
      {label: '回查處置是否到達每個班次', text: '確認現場、客服及供應聯絡人看到同一版本。訂下一次核對及更新時間，避免舊版資訊繼續流傳。'}
    ],
    decision: {
      prompt: '兩間門店收到同類投訴，同一供應商卻有兩批貨。客服已草擬「所有貨都有問題」。未完成供貨核對，給店員的第一版更新應怎寫？',
      choices: [
        {label: '原封發出草稿，令所有人馬上留意', feedback: '提醒及時，但把未知範圍寫成已確定，後續難分批次跟進。'},
        {label: '等到全部證據齊全才記錄和通知', feedback: '可能延誤按程序通報，前線也無法知道如何保留有用記錄。'},
        {label: '交代已知投訴、未確認的批次和下一次更新時間', feedback: '資訊能立即用於追查，也維持已知和可能之間的區分，方便日後更正範圍。'}
      ],
      correctIndex: 2, takeaway: '同一時間表追蹤各店批次和回覆，更新時保留更正原因及負責人。'
    }
  },
  'fashion:professional:0': {
    topic: '品質成本與生產取捨',
    title: '返工值唔值得做？先分清瑕疵種類',
    caseStudy: {
      title: 'Carter’s 召回指定嬰兒連腳睡衣', date: '2022-11-17', place: '美國及加拿大銷售範圍',
      facts: '美國 CPSC 公布召回指定款式，部分睡衣可能有細小金屬線而造成刺傷或割傷。通知提供款式和購買範圍。',
      limits: '公告對應指定款式及風險，沒有公布工廠返工成本。練習以已通過安全要求的外觀瑕疵計算取捨。',
      source: {label: '美國 CPSC · Carter’s 嬰兒睡衣召回', url: 'https://www.cpsc.gov/Recalls/2023/The-William-Carter-Company-Recalls-Infants-Yellow-Footed-Fleece-Pajamas-with-Animal-Graphic-Due-to-Puncture-and-Laceration-Hazards?language=en'}
    },
    steps: [
      {label: '先區分安全、功能與外觀', text: '安全疑慮交有權人調查並按程序處理，功能和外觀則以相應標準評定。分開記錄批次和件數。'},
      {label: '用合格件數比較返工成本', text: '把每件處理成本、返工後仍不合格的份額和剩餘價值計入。比較經覆檢可賣的數量與直接回收所得。'},
      {label: '先做小批返工及覆檢', text: '以小樣本估計成功率和所需工時，記錄不同瑕疵的結果。確認程序批准後，再決定是否擴大。'}
    ],
    decision: {
      prompt: '20 件衣服只涉及已確認可返工的外觀瑕疵，每件返工 25 元。預估 16 件可重新出售，每件回收 40 元收入，未合格可物料回收，每件得 5 元。直接回收每件亦得 5 元。應怎提案？',
      choices: [
        {label: '直接回收，因為 500 元返工成本大於 100 元回收所得', feedback: '已比較支出和回收收入，但未計返工成功後重新出售的 640 元。'},
        {label: '先做小批覆檢，再按預期淨值和實際成功率決定', feedback: '估算返工得 160 元，直接回收得 100 元。差距只得 60 元，少兩件成功便會改變選擇。'},
        {label: '一次過返工並按 20 件可賣交貨', feedback: '預計只得 16 件達標，也仍需實際覆檢，不能先把 20 件全當可售。'}
      ],
      correctIndex: 1, takeaway: '返工幾件後核對成功率、覆檢成本和交期，重新比較兩方案的淨值。'
    }
  },
  'fashion:professional:1': {
    topic: '生命週期與回收選擇',
    title: '舊衣送去收集後，在哪一步才算真正再利用？',
    caseStudy: {
      title: 'H&M Group 與 REMONDIS 成立 Looper Textile Co.', date: '2023-02-15', place: '歐洲舊衣及紡織品收集網絡',
      facts: '兩家公司公布合資項目，收集和分選使用過或不要的服裝及紡織品，再交不同下游用途。',
      limits: '屬公司公告所述計劃。要比較環境效果，還要知道實際去向、再用情況、處理耗用及有否替代新商品。',
      source: {label: 'H&M Group · Looper 合資原公告', url: 'https://hmgroup.com/news/hm-group-and-remondis-create-joint-venture-to-collect-sort-and-sell-used-and-unwanted-garments-and-textiles/'}
    },
    steps: [
      {label: '畫出服裝由收集到各種去向', text: '在收集量後分出修理、再售、材料回收和處置等路線。要求每一段以同一重量及時間範圍交代。'},
      {label: '確認材料和狀況能否配對用途', text: '比較完好程度、標籤和混紡成分。若去向不確定，向下游查實際接收和使用記錄。'},
      {label: '比較服務效果與額外耗用', text: '例如比較多穿多少次、取代多少物料、額外運輸和分選成本。用合理區間呈現未知部分。'}
    ],
    decision: {
      prompt: '計劃收了 100 公斤。25 公斤已有再售記錄，30 公斤有再加工接收記錄，45 公斤暫無去向證明。宣傳想寫「100% 循環使用」。你會如何覆核？',
      choices: [
        {label: '分開公布 25、30 和未有證明的 45 公斤', feedback: '可追溯每種處理狀態，並清楚保留待補證據。再加工接收也可追問實際產出。'},
        {label: '以全部已收作全部已循環', feedback: '收集是起點，45 公斤尚無下游資料，也未證實所有已接收材料完成再利用。'},
        {label: '只公布 25 公斤已再售，把其餘從總數移除', feedback: '能突出已有證據的去向，但會隱去未處理與其他用途，比例難以核對。'}
      ],
      correctIndex: 0, takeaway: '要求下游逐類提供已接收、已轉化和剩餘重量，並查是否真的替代新製物料。'
    }
  },
  'fashion:professional:2': {
    topic: '設計迭代與責任',
    title: '免手穿脫的鞋，誰在試用時仍會卡住？',
    caseStudy: {
      title: 'Nike 發布 GO FlyEase 免手穿脫鞋', date: '2021-02-01', place: 'Nike 全球產品發布',
      facts: 'Nike 公布 GO FlyEase，介紹開合結構和設計，目標是減少穿脫時依賴雙手。',
      limits: '公司發布交代設計意圖，未提供所有使用者和使用狀況的代表性證據。',
      source: {label: 'Nike · GO FlyEase 原發布', url: 'https://about.nike.com/en/newsroom/releases/nike-go-flyease-hands-free-shoe'}
    },
    steps: [
      {label: '與目標使用者定義一項具體任務', text: '由參與者描述在哪裏穿脫、可站或可坐、需要多大協助。觀察實際完成任務的過程及困難位置。'},
      {label: '比較新舊設計的得失', text: '用相同時段和任務比較首次操作、較多次重複後結果及可理解程度。分開紀錄不同能力和需要的使用者。'},
      {label: '持續記錄承諾與責任', text: '在改版紀錄列出修正了哪個障礙、仍未涵蓋哪些情境。以實測證據覆核商品描述及售後反饋。'}
    ],
    decision: {
      prompt: '八名同事都能站着穿新版鞋。三名目標使用者坐着試，有兩名需要額外協助。營銷想寫「人人都能免手穿脫」，你建議如何處理？',
      choices: [
        {label: '以同事全數成功作發布證據', feedback: '站着測試和坐着使用面對的條件不同，缺少對目標群的充分證據。'},
        {label: '只修改產品照片，保持原宣傳', feedback: '圖片可能更清楚，但不能處理已觀察到的操作困難和全體聲稱。'},
        {label: '以坐姿的代表性測試改版，限制尚未驗證的聲稱', feedback: '用實際使用情境辨識卡住的步驟，再以新樣本確認改版，商品資訊也可反映現有證據。'}
      ],
      correctIndex: 2, takeaway: '分組追蹤首次成功率、過程中所需協助及退貨原因，每次改版回查尚未處理的障礙。'
    }
  }
});

Object.assign(window.SubjectProfessionalCases = window.SubjectProfessionalCases || {}, {
  "software:professional:0": {
    topic: "實驗與因果推斷",
    title: "先辨清收益是否由改版帶來",
    caseStudy: {
      title: "Bing 測試廣告標題顯示方式", date: "2012", place: "美國",
      facts: "Bing 團隊測試改變廣告標題的顯示。微軟實驗負責人 Ron Kohavi 與合著者其後報告，測試顯示收入有所增加，主要使用體驗指標未見受損。",
      limits: "這是作者回顧的一次 Bing 測試。公開文章只概述結果，未提供可讓讀者重新分析的逐筆資料。",
      source: {label: "實驗團隊成員回顧（劍橋大學出版社）", url: "https://assets.cambridge.org/97811087/24265/excerpt/9781108724265_excerpt.pdf#page=2"}
    },
    steps: [
      {label: "定比較問題", text: "把「用戶更喜歡」改成指定期間的搜尋完成率，事先列出廣告收入或載入時間等不能明顯變差的指標。"},
      {label: "確保兩組可比", text: "隨機將用戶分到舊版和新版，讓同一用戶維持同一版本，並核對分組比例及資料缺漏。"},
      {label: "量度變化和不確定度", text: "同報絕對差及區間。若有保護指標越界，先查原因再決定是否擴大。"}
    ],
    decision: {
      prompt: "新版的完成率由 20% 升至 22%，但試驗只覆蓋桌面版一週，手機使用者佔全體六成。哪個推展方案最有證據支持？",
      choices: [
        {label: "全站推出，因為新版上升了 2 個百分點", feedback: "桌面觀察尚未涵蓋手機，用戶和互動方式都可能不同。"},
        {label: "等手機亦有隨機比較，再按各裝置的結果設定推出範圍", feedback: "先填補最大的證據缺口，也保留檢查桌面效果是否可重複的機會。"},
        {label: "找另一間公司的平均完成率代替手機對照組", feedback: "不同產品和客群的基準不能代替同一產品的對照組。"}
      ],
      correctIndex: 1,
      takeaway: "上線前寫下判準；推出後按裝置重看完成率、延遲和回退次數。"
    }
  },
  "software:professional:1": {
    topic: "系統容量與瓶頸",
    title: "擴容前先找出真正頂住上限的環節",
    caseStudy: {
      title: "Amazon Kinesis 北維珍尼亞服務中斷", date: "2020-11-25", place: "美國北維珍尼亞區域",
      facts: "AWS 事故摘要指出，加入伺服器後，Kinesis 前端的執行緒數量碰到作業系統上限。部分使用 Kinesis 的其他 AWS 服務亦受影響。",
      limits: "這是 AWS 對當次事故的回顧，細節適用於當時的架構。",
      source: {label: "AWS 事故摘要", url: "https://aws.amazon.com/message/11201/"}
    },
    steps: [
      {label: "畫出請求的依賴", text: "把入口、工作分配、後端處理及下游服務分開。記錄每段的容量和排隊，找出第一個偏離平日的環節。"},
      {label: "追一條假設", text: "加機器後才發生不代表機器性能不足，也要問每加一台，既有機器需要多做多少協調工作。"},
      {label: "控制恢復幅度", text: "先在小範圍確認修改能減低壓力，再以相同到達率和請求組合重測排隊、錯誤及尾端延遲。"}
    ],
    decision: {
      prompt: "假設每秒 80 項請求經過入口和資料庫。入口可處理 130 項，資料庫只能處理 60 項，且積壓不會被丟棄。哪些措施最能先驗證瓶頸？",
      choices: [
        {label: "把入口再加到每秒 180 項", feedback: "入口原本已快於到達率，資料庫仍每秒積壓約 20 項。"},
        {label: "只比較兩部機器的 CPU 型號", feedback: "規格無法顯示目前哪段排隊，亦不能判斷資料庫的等待原因。"},
        {label: "限制新增負載，量度資料庫等待，再對相同負載重測修改", feedback: "先控制積壓，再用數據找出後端瓶頸及驗證改善幅度。"}
      ],
      correctIndex: 2,
      takeaway: "以每段吞吐量、佇列長度、錯誤率及第 95 百分位延遲記錄修正前後表現。"
    }
  },
  "software:professional:2": {
    topic: "模型監察",
    title: "總準確度穩定時仍要查看誰被誤判",
    caseStudy: {
      title: "NIST 人面辨識人口群組效能評估", date: "2019-12-19", place: "美國",
      facts: "NIST 比較了多款人面辨識演算法在不同年齡、性別及人口組別的錯誤，研究發現不少演算法的表現隨組別和任務而異。",
      limits: "研究測試的是指定演算法和資料集，沒有確立差異的成因，也不等同部署後的表現。",
      source: {label: "NIST 研究報告", url: "https://www.nist.gov/publications/face-recognition-vendor-test-part-3-demographic-effects"}
    },
    steps: [
      {label: "固定要監察的錯誤", text: "一對一核對中，把錯誤拒絕與錯誤接受分開記錄，因為兩者的後果和分母不同。"},
      {label: "按相關人群和情境重算", text: "例如分開檢視裝置、光線和可合理蒐集的群組資料。小樣本的比率需連分母解讀。"},
      {label: "把訊號連到應對", text: "若某情境出現持續異常，先由人手覆核，並量度新版本能否改善該情境而不增加其他錯誤。"}
    ],
    decision: {
      prompt: "總準確度維持 97%，但新相機的一批低光樣本有較多拒絕，樣本只有 20 張。團隊應先怎樣做？",
      choices: [
        {label: "保留人工核驗，增加涵蓋不同情況的低光樣本，再依固定門檻比較", feedback: "同時減少誤拒造成的不便，以及因樣本太少而作錯判斷的風險。"},
        {label: "一直用 97% 作唯一上線指標", feedback: "高比例的正常樣本可以遮蓋個別情境的問題。"},
        {label: "立即降低所有相機的核驗門檻", feedback: "可能減少拒絕，卻提高錯誤接受；目前證據亦未覆蓋其他相機。"}
      ],
      correctIndex: 0,
      takeaway: "當日常基準與新場景的錯誤率開始分離，記錄分母、版本及場景，訂好覆核觸發點。"
    }
  },
  "electronics:professional:0": {
    topic: "功率預算與熱管理",
    title: "區分平均功耗與局部過熱",
    caseStudy: {
      title: "Galaxy Note7 首輪美國回收", date: "2016-09-15", place: "美國",
      facts: "美國消費品安全委員會公布指定 Galaxy Note7 手機回收，指出鋰離子電池可能過熱及起火。",
      limits: "回收通知說明當時已確認的危害和產品範圍，不能用整機功耗估算重建故障原因。",
      source: {label: "美國消費品安全委員會回收通知", url: "https://www.cpsc.gov/Recalls/2016/Samsung-Recalls-Galaxy-Note7-Smartphones"}
    },
    steps: [
      {label: "把電和熱分開量", text: "整機電量適合估計續航。要找熱點，則量度不同元件附近的溫度，並記錄環境和當時的負載。"},
      {label: "同時考慮持續及短時負載", text: "把充電、通訊和高運算等可能重疊的工況列出，測到熱平衡或按已定規則觀察峰值。"},
      {label: "以最不利部位判讀", text: "把量測誤差和已核准部件上限合併考慮。若局部超限，先由合資格團隊跟進再談放行。"}
    ],
    decision: {
      prompt: "虛構樣機平均功耗比原先低，但高環境溫度試驗時，某元件短時間越過該元件的內部限值。你會如何評估？",
      choices: [
        {label: "用較低平均功耗證明整機合格", feedback: "平均數沒有保留過熱發生的位置和時間。"},
        {label: "暫停放行，保留試驗條件並查證熱點、峰值與限值", feedback: "集中的熱量可令局部超限，先重現或排除感測誤差，才能作判斷。"},
        {label: "只增加續航測試輪數", feedback: "續航覆測可能提高平均耗電估算精度，但不等於覆蓋過熱工況。"}
      ],
      correctIndex: 1,
      takeaway: "記錄供電模式、環境、熱點位置、最高溫度及限值來源，讓改版前後能直接比較。"
    }
  },
  "electronics:professional:1": {
    topic: "統計製程控制",
    title: "零件未超規格，為甚麼仍要查趨勢",
    caseStudy: {
      title: "NIST／SEMATECH 光刻製程管制案例", date: "2003", place: "美國工程統計手冊收錄",
      facts: "案例利用光刻量測資料研究晶圓、批次等層次的變化，並示範如何建立管制圖。",
      limits: "2003 為手冊首版光碟所用版本的年份。公開案例的抽樣與界限不應直接套用到另一條電子產品線。",
      source: {label: "NIST／SEMATECH 光刻案例背景與資料", url: "https://www.itl.nist.gov/div898/handbook/pmc/section6/pmc611.htm"}
    },
    steps: [
      {label: "先查量度怎樣分組", text: "辨認同一批內的量測和跨批量測，合理分組才有機會看出變化由哪一層開始。"},
      {label: "分清兩種界限", text: "規格由產品功能要求制定，管制界限由參考製程資料估計。合格批仍可能含有偏移訊號。"},
      {label: "核對特殊原因", text: "查換線、換批、校驗和設備維修時間。先排除量測問題或確認真正偏移，再用新資料檢查改善。"}
    ],
    decision: {
      prompt: "裝配線連續八個批次集中在中心線上方，但每批尺寸都符合產品規格。組長提議馬上大幅調低機台設定。下一步怎樣比較穩妥？",
      choices: [
        {label: "只看合格批次，停止保存時間順序", feedback: "丟失時間順序後難以分清長期偏移與短期波動。"},
        {label: "把管制中心線改為最近八批的平均值", feedback: "改圖可以讓訊號消失，卻無法知道偏移來源。"},
        {label: "核對分組、量測及批次變更，查明偏移後再按程序處理", feedback: "先追查訊號與來源，可避免把正常波動誤當機台原因。"}
      ],
      correctIndex: 2,
      takeaway: "同時保存原始量值、時間、批次和量測工具版本；判定穩定後才重新估計基準。"
    }
  },
  "electronics:professional:2": {
    topic: "韌體驗證",
    title: "改韌體後如何復驗警報和狀態轉換",
    caseStudy: {
      title: "Baxter Spectrum 輸液設備軟件更正", date: "2023-07-28", place: "美國及波多黎各",
      facts: "Baxter 公布指定 Spectrum V8 及 Spectrum IQ 輸液泵軟件版本的更正。FDA 資料記錄部分更新版本收到較多錯誤阻塞警報報告。",
      limits: "公告只涉及列明的設備和軟件版本。以下練習使用虛構控制器，並不提供臨床器材操作指示。",
      source: {label: "FDA 刊登的 Baxter 更正公告", url: "https://www.fda.gov/safety/recalls-market-withdrawals-safety-alerts/baxter-issues-urgent-medical-device-correction-spectrum-v8-and-spectrum-iq-infusion-pumps-specific"}
    },
    steps: [
      {label: "用版本定位範圍", text: "把硬件型號、韌體版本、測試裝置和觀察到的警報一併記錄，避免混合更新前後的資料。"},
      {label: "按狀態設測試", text: "除正常啟動，也測試維護或中斷後恢復、接近門檻及訊號反覆跳動等情境。"},
      {label: "同時驗證兩種錯誤", text: "減少誤報時，還要證明真正異常仍能被偵測。記錄重覆試驗和預期輸出，供獨立覆核。"}
    ],
    decision: {
      prompt: "倉庫用的溫度控制器更新後，在接近警戒值時重覆誤報。只試過晴天正常開機流程。新版要怎樣驗證？",
      choices: [
        {label: "設計正常、異常及門檻附近的重覆測試，對照兩個版本的應有警報", feedback: "可重現錯報並驗證修正，同時留意會否出現漏報。"},
        {label: "調大警報延遲後直接推送全部裝置", feedback: "延遲可能壓下誤報，也可能拖延真正異常警告。"},
        {label: "只重試開機，結果相同便完成驗證", feedback: "正常開機沒有重現門檻附近的失效狀態。"}
      ],
      correctIndex: 0,
      takeaway: "在測試報告寫下版本、初始狀態、輸入序列、預期結果、實測及是否重覆出現。"
    }
  },
  "robotics:professional:0": {
    topic: "負載與安全裕量",
    title: "機械臂伸得更遠，重量相同也要重算",
    caseStudy: {
      title: "NASA 毅力號取樣機械臂設計", date: "2021-02-18", place: "火星耶澤羅撞擊坑",
      facts: "毅力號於該日着陸。NASA 的着陸資料列明，約兩米長的外部機械臂以五個關節定位，末端工具組包括鑽取岩芯所用設備。",
      limits: "資料描述火星車設計，沒有公開可供產線機械臂使用的負載上限。",
      source: {label: "NASA／JPL 毅力號着陸資料", url: "https://www.jpl.nasa.gov/news/press_kits/mars_2020/landing/mission/spacecraft/perseverance_rover/"}
    },
    steps: [
      {label: "計整個末端重量", text: "把工具、連接件和工件一起計算，並查重心相對於關節和末端安裝位置。"},
      {label: "檢查最不利姿態", text: "先比較力矩的靜態估計，再看啟停、碰撞保護和動態限制。相同重量在不同伸距也會有不同要求。"},
      {label: "按機型核對及驗證", text: "對照製造商的負載與姿態限制，再由合資格團隊按受控驗證程序收集實測。"}
    ],
    decision: {
      prompt: "在虛構設計審查中，夾具與貨件總重量維持 8 kg，但最外處的等效垂直力臂由 0.4 m 改為 0.7 m。團隊只批准過舊流程。怎樣處理新設計？",
      choices: [
        {label: "因總重量相同就沿用舊認證", feedback: "力臂變長，這個姿態下的靜態力矩會增加。"},
        {label: "以重量和最遠姿態重評，待機型限制及動態驗證確認後再批准", feedback: "用簡化模型先看變動，再查清模型未涵蓋的限制。"},
        {label: "只把機械臂最高速度調低便批准", feedback: "減速不會自行消除較遠姿態的靜態力矩。"}
      ],
      correctIndex: 1,
      takeaway: "每次更改工具、工件或行程時，更新重量、重心、姿態與動態條件的核對表。"
    }
  },
  "robotics:professional:1": {
    topic: "感測與失效處理",
    title: "把感測器有輸出與系統可安全反應分開",
    caseStudy: {
      title: "美國坦佩自動駕駛測試事故調查", date: "2018-03-18", place: "美國亞利桑那州坦佩",
      facts: "美國運輸安全委員會調查一宗測試中的自動駕駛車撞倒行人的事件，報告把系統設計、人類監督及測試風險管理列入分析。",
      limits: "個案屬道路試驗。這裏借用系統安全的思路，應用在虛構工場而非重現車輛測試。",
      source: {label: "NTSB 事故調查", url: "https://www.ntsb.gov/investigations/Pages/HWY18MH010.aspx"}
    },
    steps: [
      {label: "找出完整訊號鏈", text: "由感測器接收資料開始，追蹤辨認、控制決策、停止指令及實際停止。畫出每一步可見的證據。"},
      {label: "先定義何時資料不可信", text: "在設計審查中列出遺失、過期與互相矛盾的讀數。設定清晰的降級行為及人員接手規則。"},
      {label: "看得見實際結果", text: "在隔離的驗證環境比較告警時間、從告警至停止的時間及獨立保護是否有效。"}
    ],
    decision: {
      prompt: "倉庫展示機的人員偵測畫面在斷線後凍結，馬達仍收到原有動作指令。哪個修改最能處理目前缺口？",
      choices: [
        {label: "加大畫面文字，提醒操作員多留意", feedback: "提示有幫助，但凍結的讀數仍可能被誤當即時狀態。"},
        {label: "增加畫面刷新率，維持原行為", feedback: "刷新顯示速度無法證明感測資料已更新。"},
        {label: "把資料時效納入安全狀態，並驗證訊號中斷時是否按設計停止及通報", feedback: "同時處理過期辨認、控制反應和人員告警，並可量度整條鏈的表現。"}
      ],
      correctIndex: 2,
      takeaway: "在驗證紀錄分開列出讀數何時過期、何時發出停止，以及設備何時實際停下。"
    }
  },
  "robotics:professional:2": {
    topic: "最佳化與路徑規劃",
    title: "先剔除不可行路線，再比較時間",
    caseStudy: {
      title: "毅力號以 AutoNav 通過 Snowdrift Peak", date: "2023-09-21", place: "火星耶澤羅撞擊坑",
      facts: "NASA／JPL 公布毅力號通過一片密佈岩石區域。團隊規劃大方向，車上的 AutoNav 避開從軌道影像看不到的岩石，實際行程比直線長。",
      limits: "日期為 NASA 公告日。這次行程的結果受當地地形與任務目標影響。",
      source: {label: "NASA／JPL AutoNav 任務報告", url: "https://www.jpl.nasa.gov/news/autonomous-systems-help-nasas-perseverance-do-more-science-on-mars/"}
    },
    steps: [
      {label: "定義不可違反的限制", text: "畫出障礙、不可進入範圍和轉向空間。在規劃模型先剔除不符合的路線。"},
      {label: "選目標及比較代價", text: "以總時間、耗電或交通干擾排序可行路線。直線里數只是其中一項代價。"},
      {label: "預留局部改道", text: "全局目標不變時按新感測資料更新局部路線，並保留警示及改道紀錄。"}
    ],
    decision: {
      prompt: "平面圖上，路線甲長 32 m，但要穿過機械人禁行區。乙長 44 m，預計無需等候。丙長 40 m，但繁忙時要在閘口等候 30 秒。車速相同，單程時間應怎樣比較？",
      choices: [
        {label: "排除甲，再用行駛時間加等候時間比較乙與丙", feedback: "按規則保留可行路線，再用完整的時間口徑衡量。"},
        {label: "採用甲，因為它最短", feedback: "甲違反禁行限制，不能放進候選。"},
        {label: "採用丙，因為它比乙少四米", feedback: "要知道四米省下的時間是否大於等閘時間，才能直接定案。"}
      ],
      correctIndex: 0,
      takeaway: "試走記錄遇障礙、等閘和改道的時間，再用實地分布更新估算。"
    }
  },
  "aerospace:professional:0": {
    topic: "性能與限制條件",
    title: "跑道夠長，要先問用哪組條件計算",
    caseStudy: {
      title: "西南航空 1248 號班機降落後衝出跑道", date: "2005-12-08", place: "美國芝加哥中途機場",
      facts: "NTSB 記錄客機降落後衝出跑道。調查把煞車條件報告、性能計算工具的假設，以及着陸距離和安全裕量納入分析。",
      limits: "這是特定民航事件調查。案例和虛構數字只供閱讀性能證據及理解審查思路。",
      source: {label: "美國 NTSB 事故調查", url: "https://www.ntsb.gov/investigations/Pages/DCA06MA009.aspx/"}
    },
    steps: [
      {label: "對齊估計與可用範圍", text: "用核准方法取得指定重量、風向、跑道狀況下的所需距離，再比較可用距離。"},
      {label: "找出最敏感或不確定的輸入", text: "例如煞車狀況更新可令結果有不同範圍。交代資料的時點與採用假設。"},
      {label: "用明確的審查門檻", text: "由授權人員決定要補資料或評估替代方案。記錄跳過假設核對會造成甚麼判讀偏差。"}
    ],
    decision: {
      prompt: "課堂審查表顯示可用跑道為 1,600 米。已核准模型在乾地條件估算需 1,400 米，但題目指定的濕滑情境需 1,710 米。哪個報告結論與題設相符？",
      choices: [
        {label: "引用乾地 1,400 米，因為原本算過", feedback: "乾地結果不代表新情境的所需距離。"},
        {label: "指出濕滑模型下短 110 米，提交依程序評估其他方案", feedback: "1,710 減 1,600 等於 110 米，符合題設條件。"},
        {label: "把兩個結果平均後與可用距離比較", feedback: "平均兩個情境不代表目前的狀況，也不能取代其中一個判準。"}
      ],
      correctIndex: 1,
      takeaway: "保存使用的性能資料版本、模型條件及當次決定的時間和依據。"
    }
  },
  "aerospace:professional:1": {
    topic: "工程驗證與可追溯性",
    title: "要查到是哪一件產品、哪個版本通過驗證",
    caseStudy: {
      title: "阿拉斯加航空 1282 號班機門塞分離調查", date: "2024-01-05", place: "美國俄勒岡州及華盛頓州",
      facts: "NTSB 記錄一架客機起飛後門塞分離。調查指出門塞在製造過程打開時未按要求留下移除記錄，四枚原應固定門塞的螺栓在交付前已缺失。",
      limits: "這是最終報告對特定飛機與工序的調查結果，以下選項是獨立的教學情境。",
      source: {label: "NTSB 最終報告 AIR-25-04", url: "https://www.ntsb.gov/investigations/AccidentReports/Reports/AIR2504.pdf"}
    },
    steps: [
      {label: "用要求編號連起證據", text: "每項重要功能找得到工件識別、設計版次、核准測試和結果。"},
      {label: "把返工當成驗證範圍變動", text: "工件再開啟或拆卸後，列明受影響的裝配與檢查，查清舊結果是否仍適用。"},
      {label: "交接時找缺口", text: "讓獨立覆核者由紀錄查回具體證據。找不到受影響項目已復原的證據時，把它列為待解決事項。"}
    ],
    decision: {
      prompt: "裝配件原先通過驗收，及後為更換旁邊零件而被移離再裝回，移除及復驗一欄沒有紀錄。如何決定可否交付？",
      choices: [
        {label: "以第一次通過驗收的紀錄放行", feedback: "原驗收早於返工，未涵蓋現在的裝配狀態。"},
        {label: "問一位當班同事曾否見過它便放行", feedback: "回憶可能幫助調查，但未提供可連到該件產品的復驗證據。"},
        {label: "列作未結項，核對返工範圍並取得這件產品的復驗紀錄", feedback: "新證據可對應現行配置、受影響要求和核准判準。"}
      ],
      correctIndex: 2,
      takeaway: "用工件識別追查每次變更及驗證，清楚列出未覆蓋項目。"
    }
  },
  "aerospace:professional:2": {
    topic: "空間資料誤差",
    title: "分辨真實移動和兩幅衛星圖未對齊",
    caseStudy: {
      title: "Copernicus 公開 Sentinel-2 全球參考影像", date: "2026-02-18", place: "全球衛星影像產品",
      facts: "Copernicus 公布在資料平台提供 Sentinel-2 全球參考影像及相應地面控制點。該參考資料用於細化 Sentinel-2 影像幾何位置。",
      limits: "日期為公開資料平台公告日期。地物變化判斷仍受影像解析度、地形及配準品質影響。",
      source: {label: "Copernicus Sentinel Online 資料公告", url: "https://sentinels.copernicus.eu/web/sentinel/-/copernicus-sentinel-2-global-reference-image-gri-now-on-cdse"}
    },
    steps: [
      {label: "統一坐標基準", text: "確認兩期資料的位置格式、投影及像元大小相容，否則同一位置可能落在不同像元。"},
      {label: "用不動地物估計偏移", text: "比較穩定路口或建築角點在兩幅圖上的位置。分散地選點，分辨整體偏移和局部扭曲。"},
      {label: "比較變動與誤差大小", text: "如果聲稱的地物移動與配準殘差相近，暫列未能判定，另找獨立資料驗證。"}
    ],
    decision: {
      prompt: "兩幅影像顯示海岸向東約 7 米，但多個固定路口也一致向東 6 至 8 米。甚麼結論有較充分根據？",
      choices: [
        {label: "先檢查和修正配準，再以固定點及獨立影像覆核海岸變化", feedback: "固定點有相似偏移，表示影像對齊問題足以解釋目前的表象。"},
        {label: "直接報告海岸移動 7 米", feedback: "數字與固定點偏差相若，現有證據未能分開兩種原因。"},
        {label: "把地圖顯示比例放大後重讀一次", feedback: "放大畫面不會增加原資料的位置準確度。"}
      ],
      correctIndex: 0,
      takeaway: "對外報告同時列出位置估計、配準殘差、影像日期和不確定區域。"
    }
  },
  "materials:professional:0": {
    topic: "材料選擇與全生命週期",
    title: "由新料與回收材料的整段生命週期比較",
    caseStudy: {
      title: "美國 ReCell 電池回收研究中心啟用", date: "2019-02-15", place: "美國伊利諾伊州 Argonne 國家實驗室",
      facts: "美國能源部公布啟用 ReCell 中心，集合多個研究單位開發鋰離子電池回收技術，包括力求保留正極材料價值的直接回收研究。",
      limits: "啟用公告說明研究方向，未證實任何一種回收方案在所有組成和規模下更省成本或減少排放。",
      source: {label: "美國能源部 ReCell 公告", url: "https://www.energy.gov/articles/energy-department-announces-opening-battery-recycling-center-argonne-national-lab"}
    },
    steps: [
      {label: "先確立同等功能", text: "比較符合相同規格、能提供同一使用時間及性能的材料。若使用期不同，估計所需更換次數。"},
      {label: "定下比較邊界", text: "列原料、加工、運輸、維修及退役，把替代新料的效益和回收損耗列作假設。"},
      {label: "試算會反轉結果的假設", text: "特別比較回收量、良率、耗能和有效壽命。取得試產數據後才收窄估計範圍。"}
    ],
    decision: {
      prompt: "回收料的新料用量較少，但小批樣件只驗過初始性能，壽命仍未明。如何決定能否把回收料列為低環境影響方案？",
      choices: [
        {label: "按回收成分百分比直接排序", feedback: "組成比例未能反映加工損耗和日後更換的影響。"},
        {label: "先做壽命試驗，並以相等服務年期比較兩者的投入、損耗及退役", feedback: "把尚未核實但足以改變結果的因素放入同一比較。"},
        {label: "以每公斤材料的出廠能耗作唯一指標", feedback: "出廠能耗可作成分，但未包括使用和退役。"}
      ],
      correctIndex: 1,
      takeaway: "保存功能單位、比較邊界、回收投入和壽命的證據。"
    }
  },
  "materials:professional:1": {
    topic: "疲勞與失效調查",
    title: "零件有裂紋時如何把檢查集中在證據上",
    caseStudy: {
      title: "聯合航空 232 號班機發動機失效調查", date: "1989-07-19", place: "美國愛荷華州蘇城",
      facts: "美國事故調查指出，發動機風扇盤由原有材料缺陷開始產生疲勞裂紋，既往檢查未能發現裂紋。",
      limits: "個案涉及航空引擎鈦合金部件。裂紋來源及檢驗缺口不能直接套用於其他材料。",
      source: {label: "美國 FAA 事故教訓與 NTSB 報告", url: "https://www.faa.gov/lessons_learned/transport_airplane/accidents/N1819U"}
    },
    steps: [
      {label: "保留原始失效證據", text: "保留斷件、檢驗記錄、製造批次及使用歷史，讓人可重建裂紋何時出現。"},
      {label: "比較可能原因", text: "由專責團隊比較裂紋位置、使用循環、環境及同批次表現，分開原始缺陷和使用期間新增的損傷。"},
      {label: "用可驗證的準則重檢", text: "確認檢驗方式能否發現題目關注的缺陷，並把結果連回相同構件與條件。"}
    ],
    decision: {
      prompt: "兩隻虛構連接件有裂紋。同批未使用件曾通過一次靜態強度測試。應先做哪項工作？",
      choices: [
        {label: "以同批件靜態試驗合格排除疲勞", feedback: "靜態強度不反映反覆受力後的裂紋發展。"},
        {label: "先清潔斷面，再直接改用厚件", feedback: "可能破壞可供識別原因的痕跡，而且厚度未必是關鍵。"},
        {label: "保留斷件及負載紀錄，先由專責團隊比較裂紋與同批條件", feedback: "先固定證據和候選原因，才有基礎調整檢驗與設計。"}
      ],
      correctIndex: 2,
      takeaway: "以部件批次、工況和循環估計追溯影響範圍，不把單一破裂原因預設為所有個案的答案。"
    }
  },
  "materials:professional:2": {
    topic: "實驗設計",
    title: "找出加工因素是否互相影響",
    caseStudy: {
      title: "NIST 高性能陶瓷磨削試驗案例", date: "2003", place: "美國 NIST 工程統計手冊收錄",
      facts: "NIST 手冊用真實陶瓷試驗的一部分經修改數據，示範如何比較磨削方向、速度、磨料粒度及批次等因素對強度的影響。",
      limits: "2003 為手冊首版光碟所用版本的年份。案例未提供實際試驗日期，亦只重分析一種陶瓷的修改數據。",
      source: {label: "NIST／SEMATECH 陶瓷全因子實驗案例", url: "https://itl.nist.gov/div898/handbook/pri/section4/pri471.htm"}
    },
    steps: [
      {label: "先定量甚麼", text: "訂出強度、變異和失效率等要觀察的量，確定測量方式與試件來源。"},
      {label: "以組合分辨交互作用", text: "同時比較兩項因素的組合，例如快慢和方向。某速度可能只在一個方向有利。"},
      {label: "重覆及隨機安排", text: "將實驗跨批次平衡和隨機排序，為每條件留多件量測，避免把批次差異判成加工效果。"}
    ],
    decision: {
      prompt: "測試新陶瓷時，第一批全部採用加工設定甲，第二批全部用乙。乙的強度較高。哪個補充實驗最有助判斷原因？",
      choices: [
        {label: "在每批隨機分配甲和乙，保持測試方法一致並重覆", feedback: "同批內可比較兩種設定，減少批次與設定混在一起。"},
        {label: "在第三批全部用乙，結果高就證明設定成效", feedback: "第三批仍沒有同批甲組，批次和設定仍難分開。"},
        {label: "只覆算兩批平均值一次", feedback: "重算無法補回原設計沒有的比較。"}
      ],
      correctIndex: 0,
      takeaway: "公開試件分配、每組樣本數及組內波動，讓同事能檢查結論。"
    }
  },
  "sensors:professional:0": {
    topic: "校準追溯與漂移",
    title: "校準超差時向前追查哪些讀數受影響",
    caseStudy: {
      title: "NIST 新設加速度計振動校準服務", date: "2015", place: "美國 NIST",
      facts: "NIST 指出其於 2015 年推出一項加速度計校準服務，測量振動下儀器的靈敏度等特性，並提供對應的量測參考。",
      limits: "服務頁介紹校準範圍。以下的超差數字和追查情境屬虛構，不代表任何儀器通用門檻。",
      source: {label: "NIST 加速度計振動校準服務", url: "https://www.nist.gov/programs-projects/dynamic-mechanical-metrology-acceleration-force-and-acoustics/vibration"}
    },
    steps: [
      {label: "核對比較是否可比", text: "看參考標準、測點、量程、頻率、安裝及證書上的不確定度。相同型號不代表兩次設定一致。"},
      {label: "先保留調整前的結果", text: "若校準前已超出門檻，記錄實測量和方向。不要用調整後合格掩蓋原本的偏差。"},
      {label: "圈出回看範圍", text: "由最後一次可信比對開始，找出依賴該儀器且接近判斷門檻的結果，按程序復核。"}
    ],
    decision: {
      prompt: "同一測點中上次偏差為 +0.2 單位，這次調整前為 +1.8 單位。假設容許偏差為 ±1.0。調整後合格。哪種跟進最恰當？",
      choices: [
        {label: "只保留調整後新證書", feedback: "歷史量測的風險仍未知，調整後數字無法追溯前一次誤差。"},
        {label: "保存三個讀值，查明證書與條件一致，回看可能受影響的舊判斷", feedback: "可記錄由 +0.2 至 +1.8 的變化，亦可按實際用途排序覆核。"},
        {label: "假定所有舊讀數都恰好多了 1.8 單位", feedback: "單次校準未能說明偏差何時出現，也未證實各測點偏差相同。"}
      ],
      correctIndex: 1,
      takeaway: "設中途核查及可追溯的器材使用紀錄，日後縮短超差資料的追查區間。"
    }
  },
  "sensors:professional:1": {
    topic: "不確定度預算",
    title: "找出裝置、安裝與參考哪項最值得改善",
    caseStudy: {
      title: "NIST 三軸加速度計固有特性研究", date: "2017-05-30", place: "美國 NIST",
      facts: "研究團隊以三軸加速度計為例，指出實驗室安裝或對準差異會影響測試比較，提出較少受安裝座標差異影響的描述方式。",
      limits: "研究針對三軸加速度計及其量測模型。不同感測原理需建立自己的誤差來源清單。",
      source: {label: "NIST 三軸加速度計研究公告", url: "https://www.nist.gov/news-events/news/2017/05/intrinsic-properties-secret-lives-accelerometers"}
    },
    steps: [
      {label: "先列來源，再把單位對齊", text: "參考器、安裝及讀數波動分開估計，並轉成對同一報告量的標準不確定度。"},
      {label: "查會否一齊偏移", text: "共用同一參考的量測可能相關。只有獨立來源可直接用平方相加後開根號來合成。"},
      {label: "先處理主要來源", text: "在其他條件相同時，優先改善對合成值貢獻較大的項目，而非只讓螢幕多顯示小數。"}
    ],
    decision: {
      prompt: "一套虛構檢測的獨立標準不確定度為讀值 0.2、參考器 0.3、安裝 0.8，貢獻單位一致。其他條件不變，哪個先行試驗最值得？",
      choices: [
        {label: "把電腦顯示多加兩位小數", feedback: "顯示格式不減少安裝造成的實際差異。"},
        {label: "先用更多次讀數把 0.2 的成分再減一半", feedback: "重覆讀數有用途，但主要的 0.8 安裝成分仍留在結果中。"},
        {label: "用可重覆定位的治具比對現有安裝方式，再估計安裝成分", feedback: "先針對最大成分做可覆驗比較，比較有機會實質縮小不確定度。"}
      ],
      correctIndex: 2,
      takeaway: "重新編寫預算時記錄每項的數值、來源、假設及該次改動的效果。"
    }
  },
  "sensors:professional:2": {
    topic: "品質控制",
    title: "化驗讀數看似偏高時先覆核採樣品質",
    caseStudy: {
      title: "EPA 研究弗林特順序取樣的鉛量度", date: "2019-06-15", place: "美國密歇根州弗林特",
      facts: "美國環保署研究利用同一住址連續取得的多個水樣，比較不同順序的鉛讀數，研究供水系統中不同部位可能對結果有何影響。",
      limits: "這是研究所用的取樣設計。單一住址或取樣位置的數值不代表整個區域，也不替代當地公共衞生評估。",
      source: {label: "美國 EPA 公開研究論文", url: "https://www.epa.gov/sites/default/files/2020-02/documents/sequential_dw_sampling_as_a_tool_for_evaluating_lead_in_flint_mi_0.pdf"}
    },
    steps: [
      {label: "把樣本身分和順序保留下來", text: "標記位置、時間和取樣次序。只有知道樣本怎樣取得，才可分清讀數所代表的範圍。"},
      {label: "雙重檢查現場與化驗", text: "現場空白樣可提示容器和處理帶來的污染。化驗校準檢查及平行樣可指出儀器或重覆性問題。"},
      {label: "標示證據品質", text: "若空白或重覆樣有超差，先保存原始紀錄並按程序查原因及重採，才決定怎樣解讀該批結果。"}
    ],
    decision: {
      prompt: "兩個現場樣本結果偏高。同批原本應接近零的現場空白樣也偏高，但實驗室校準驗證合格。哪一步最能完善證據？",
      choices: [
        {label: "先把該批標作待判，查容器及現場流程，並按計劃重採", feedback: "校準合格未排除現場或容器污染，空白樣正提示這個缺口。"},
        {label: "把空白樣的數值從每個樣本機械扣掉", feedback: "未知道污染來源在每個樣本是否同量，直接扣除可能造成新偏差。"},
        {label: "只用樣本原始讀數宣布結果已確定", feedback: "空白偏高未解釋，結果的證據品質不足。"}
      ],
      correctIndex: 0,
      takeaway: "用一張質控表連接空白、重覆、校準和樣本紀錄，記下哪一道覆核會改變判斷。"
    }
  },
  "solar:professional:0": {
    topic: "實際與預期輸出比較",
    title: "先用相同天氣條件比較預期與發電",
    caseStudy: {
      title: "美國聯邦設施 75 套光伏系統表現評估", date: "2021-12", place: "美國聯邦設施",
      facts: "美國能源部報告比較 75 套實際光伏系統的監測產量和模型估計，並分開整理設備可用率與發電表現。",
      limits: "案例限於報告的聯邦設施及監測時段，其中的比率不代表所有屋頂。",
      source: {label: "美國能源部《Understanding Solar Photovoltaic System Performance》", url: "https://www.energy.gov/sites/default/files/2022-02/understanding-solar-photo-voltaic-system-performance.pdf"}
    },
    steps: [
      {label: "核對相同比較範圍", text: "實際與預期應使用同一計量點、時段及設備範圍，並標出缺數或停機。"},
      {label: "把天氣放回模型", text: "以同期日照和其他可用現場資料估算可期望電量，並解釋模型的損耗假設。"},
      {label: "拆解剩下差額", text: "把停機、限發、遮擋與機組不一致分開。修復後以相近條件重看。"}
    ],
    decision: {
      prompt: "上月實測 800 kWh，長期典型天氣模型原估 1,000 kWh，換成上月實測日照後預期是 850 kWh。初步可如何報告？",
      choices: [
        {label: "設備效率下跌 20%，立即更換組件", feedback: "20% 同時混入天氣差異，不能直接當設備效率下跌。"},
        {label: "同期模型與實測差 50 kWh，先核對停機、限發及計量", feedback: "比較相同天氣後可縮窄差額。差額仍需定位來源。"},
        {label: "把 800 kWh 重寫成 850 kWh", feedback: "預期值不應取代真實計量，應保留兩者及用途。"}
      ],
      correctIndex: 1,
      takeaway: "在配對圖同時展示實測、同期預期、有效量測時間和已知設備狀態。"
    }
  },
  "solar:professional:1": {
    topic: "項目敏感度分析",
    title: "試算售電和發電哪項可令項目由盈轉虧",
    caseStudy: {
      title: "Scituate 堆填區光伏項目商業安排案例", date: "2014-04", place: "美國麻省 Scituate",
      facts: "美國 EPA 的個案記錄該鎮利用封閉堆填區設置 3 MW 光伏，並介紹與開發商的購電安排及當時預計發電量。",
      limits: "預計發電及項目收益屬當年估計。當地安排、保養及費用不可直接套用於其他電力市場。",
      source: {label: "美國 EPA Scituate 光伏案例，項目及購電章節", url: "https://www.epa.gov/sites/default/files/2015-04/documents/scituate_landfill_case_study.pdf#page=2"}
    },
    steps: [
      {label: "先畫現金流來源", text: "按年分開發電量、售價或節省電費、運維及一次成本。明確誰付哪一筆。"},
      {label: "改動會左右結果的假設", text: "先逐一改天氣、費率、維修或延遲月份，找出敏感項目，再把可同時出現的風險放在一個情境。"},
      {label: "找出不再打和的條件", text: "把打和條件及資料來源交由同事覆核，優先核實較難估計且影響較大的變數。"}
    ],
    decision: {
      prompt: "虛構項目首年發電 100,000 kWh、售價每 kWh 1.20 元、年成本 105,000 元。若產量或售價各有下跌 15% 的可能，哪個說法適合項目審查？",
      choices: [
        {label: "仍會盈利，因原有 15,000 元餘額", feedback: "單一項跌 15% 已把 120,000 元收入減至 102,000 元，少於成本。"},
        {label: "把收入下跌等同成本也會下跌", feedback: "題設沒有證明成本隨產量或售價變動。"},
        {label: "承認任何一項跌 15% 都可使首年轉虧，核查合約及發電預測", feedback: "單項收入 102,000 元已低於成本，兩項一同下跌更需另算。"}
      ],
      correctIndex: 2,
      takeaway: "把首年試算與長期折現分開，定期用實際產量和合約價重算臨界點。"
    }
  },
  "solar:professional:2": {
    topic: "能源地理與選址",
    title: "日照條件以外還要排除哪些場地限制",
    caseStudy: {
      title: "Scituate 封閉堆填區改作光伏用途", date: "2014-04", place: "美國麻省 Scituate",
      facts: "美國 EPA 案例介紹一座約 3 MW 的光伏電站建於封閉市政堆填區，並提到土地再用及封蓋保護是場地設計的考慮。",
      limits: "這是指定地點及當地批准下的項目，並不是其他堆填區的建設規格。",
      source: {label: "美國 EPA Scituate 光伏場地案例", url: "https://www.epa.gov/sites/default/files/2015-04/documents/scituate_landfill_case_study.pdf"}
    },
    steps: [
      {label: "初選先看資源及用途", text: "以地圖比較年度日照、陰影、坡度、土地用途及距可接駁點的路徑。"},
      {label: "優先核實無法妥協的限制", text: "封蓋保護、結構負荷、排水和准許用途未獲證實時，保留備選場地。"},
      {label: "比較可行方案的送出電量", text: "把遮蔭、接駁容量和維修可達性放入比較，避免用單一日照值取代項目結果。"}
    ],
    decision: {
      prompt: "甲場日照估計高 5%，但封蓋保護約束未完成審查。乙場日照略低，場地用途、接駁與現場條件已有可核實資料。哪種處理適合下一輪選址？",
      choices: [
        {label: "保留乙作可行方案，先向授權團隊核實甲的場地限制再評分", feedback: "先處理沒有核實的硬性約束，保留用相同口徑比較的機會。"},
        {label: "立即選甲，因為年日照最高", feedback: "日照高不能證明甲場可建，也未涵蓋接駁及日後維修。"},
        {label: "永久排除甲並不查資料", feedback: "資料未齊與確定不合規是兩回事；留待查證可保留選擇。"}
      ],
      correctIndex: 0,
      takeaway: "交付地圖時為每項場地約束註明資料日期、來源及是否已確認。"
    }
  },
  "renewable:professional:0": {
    topic: "電網調度與可靠性",
    title: "快速回應與可維持多久要分開",
    caseStudy: {
      title: "AEMO 公布 Hornsdale 儲能初期運作評估", date: "2018-04-05", place: "南澳洲",
      facts: "澳洲能源市場營運機構評估 Hornsdale 電池儲能系統初期運行，記錄其快速功率反應與頻率調節服務表現。",
      limits: "初期運作和服務規格屬當時市場及設備狀況，不能視為任何時長的供電保證。",
      source: {label: "澳洲能源市場營運機構初期運作評估", url: "https://www.aemo.com.au/-/media/Files/Media_Centre/2018/Initial-operation-of-the-Hornsdale-Power-Reserve.pdf"}
    },
    steps: [
      {label: "先辨認調度目的", text: "短時頻率支援需要足夠反應速度；長時間供應另需有可用電量。兩種目標要各有量度。"},
      {label: "按時段核對容量", text: "功率以 MW 表示當刻可出力，上線前還要查 MWh、剩餘電量和補充電力時間。"},
      {label: "用完整事件覆核", text: "觀察首次反應、能否維持、退出後有否接棒資源，以及下次應急前的準備。"}
    ],
    decision: {
      prompt: "虛構電池能快速以 30 MW 出力，但只剩 15 MWh 可用。飛輪等其他資源只夠支援最初幾秒。面對兩小時持續 30 MW 缺口，可怎樣判斷？",
      choices: [
        {label: "電池額定 30 MW，足夠填補兩小時缺口", feedback: "速率達標仍需要 60 MWh，現有電量只有 15 MWh。"},
        {label: "計劃短時橋接，並找能接續兩小時缺口的其他資源", feedback: "以 30 MW 供應時 15 MWh 約維持半小時，接續方案仍必要。"},
        {label: "讓電池一直試到耗盡才通知其他團隊", feedback: "失去短期緩衝後，後備資源未必能及時接手。"}
      ],
      correctIndex: 1,
      takeaway: "日常演練分開記錄反應時間、可用電量及需接棒的最遲時點。"
    }
  },
  "renewable:professional:1": {
    topic: "情境分析與模型限制",
    title: "找出儲能模型在哪些天氣和負荷會失準",
    caseStudy: {
      title: "NREL《Storage Futures Study》電網運作情境研究", date: "2022", place: "美國電力系統模型",
      facts: "美國國家可再生能源實驗室以多個儲能發展情境研究電網運作，模擬不同電源組合下的調度與儲能使用。",
      limits: "這是正式發表的模型研究，情境依賴成本、設備和輸入資料，並非實際調度結果。",
      source: {label: "美國政府出版辦公室收錄 NREL 研究報告", url: "https://www.govinfo.gov/app/details/GOVPUB-E9-PURL-gpo177463"}
    },
    steps: [
      {label: "核對模型的時間尺度", text: "年平均值適合看總量。要分析可靠性，則用逐時或更適合的時間尺度保留尖峰及儲能狀態。"},
      {label: "加入多個有因果關係的情境", text: "例如雲多或風弱的日子可能同時影響供應水平和充回電的機會，不能只改年平均值。"},
      {label: "比較何時有未供應電量", text: "除成本，也列出缺口持續時間和發生條件，讓決策人知道甚麼輸入可反轉結論。"}
    ],
    decision: {
      prompt: "同一電網兩個情境的年再生能源發電量相同。甲平均分布，乙可能連續三天低出力。你會怎樣判斷兩者對四小時電池的要求？",
      choices: [
        {label: "兩個情境年電量相同，所以需求一樣", feedback: "年總量沒保留低出力時的連續時段。"},
        {label: "把三天低出力平均攤全年後才估容量", feedback: "會消除儲能可能無法重新充電的關鍵情境。"},
        {label: "用兩條逐時曲線試算電量餘額、充放及未供應時段", feedback: "保留持續缺口及可重新充電的時段，才能看清四小時資源的作用及限制。"}
      ],
      correctIndex: 2,
      takeaway: "保留模型輸入與版本，另以高需求、低再生出力時段重跑假設。"
    }
  },
  "renewable:professional:2": {
    topic: "市場與政策情境",
    title: "把合約收入與項目仍承擔的風險分開",
    caseStudy: {
      title: "英國公布第六輪再生能源差價合約結果", date: "2024-09-03", place: "英國電力市場",
      facts: "英國政府公布第六輪差價合約分配結果，按技術及項目列出獲分配容量、交付年度和中標行使價。",
      limits: "公布的是當輪合約分配。獲分配容量及交付年不代表已建成供電。",
      source: {label: "英國能源安全及淨零部第六輪分配結果", url: "https://www.gov.uk/government/publications/contracts-for-difference-cfd-allocation-round-6-results"}
    },
    steps: [
      {label: "核對合約覆蓋的價格", text: "查價差以哪個基準和期間計算，再判斷甚麼收入有一定保障。"},
      {label: "另列合約外的風險", text: "把工料成本、融資、發電量、接駁和延誤分開列，查何者仍由項目承擔。"},
      {label: "用交付時點核對方案", text: "透過時間線分辨中標、簽約、完工和實際運行，並比較延誤情境。"}
    ],
    decision: {
      prompt: "虛構項目已獲一份鎖定部分售電價格的合約，但海底接駁可能延遲一年，主要設備報價亦上升。下一輪項目審查應做甚麼？",
      choices: [
        {label: "保留合約價格假設，同時重算接駁延遲、成本及融資情境", feedback: "價格風險減少並不會自動清除工程或交付風險。"},
        {label: "以簽約年份列作發電投產年份", feedback: "未完成接駁前不能以合約容量當可交付發電。"},
        {label: "只看新的設備報價，假設延期沒有其他成本", feedback: "延期可能改變現金流、融資及合約履行條件。"}
      ],
      correctIndex: 0,
      takeaway: "報表把已分配、建設中與已投產的容量分開，並註明政策及合約適用範圍。"
    }
  },
  "environment:professional:0": {
    topic: "實驗品質與風險",
    title: "實驗評估先核對取樣目的與對照",
    caseStudy: {
      title: "EPA 弗林特飲用水調查", date: "2016", place: "美國密歇根州弗林特",
      facts: "美國環保署分開記錄城市供水中的持續監測、住戶順序取樣，以及同地有過濾與無過濾水樣的比較。各組採樣有不同目的。",
      limits: "報告針對弗林特指定時段與取樣點。以下練習是虛構監測設計，並不設定通用健康判準。",
      source: {label: "美國環保署弗林特取樣目的及資料", url: "https://www.epa.gov/flint/flint-water-sampling-objectives"}
    },
    steps: [
      {label: "把問題配對採樣設計", text: "查設備作用用同地同時配對，查空間分布則要多個代表地點。不混用兩類結論。"},
      {label: "先定資料品質要求", text: "寫明採樣條件、樣本識別、化驗方法、空白及重覆對照，再開始收集資料。"},
      {label: "分開訊號和需要復核的結果", text: "標記看似異常的讀數及不完整批次，再按抽樣計劃復核，保存排除或保留理由。"}
    ],
    decision: {
      prompt: "虛構河段整治後，下游讀數下降，但整治前只在雨後取樣，整治後只在晴天取樣。哪一種後續設計最能評估工程效果？",
      choices: [
        {label: "比較前後兩批平均，全部歸因於工程", feedback: "天氣條件與工程前後重疊，未能分開兩個解釋。"},
        {label: "在相同天氣時段同步取上游和下游樣本，保留重覆測試和流量資料", feedback: "同時提高前後和區域比較的可比性，並能檢查仍有哪些不確定因素。"},
        {label: "刪去雨後讀數，剩餘結果代表整治前狀況", feedback: "刪除資料不能補回整治前缺失的晴天樣本。"}
      ],
      correctIndex: 1,
      takeaway: "先寫一份能回答具體問題的採樣設計，再選用與設計相符的比較方法。"
    }
  },
  "environment:professional:1": {
    topic: "環境影響比較",
    title: "比較物料時從提供同一服務開始",
    caseStudy: {
      title: "英格蘭環境署購物袋生命週期研究", date: "2011-07-25", place: "英國",
      facts: "英格蘭環境署研究英國 2006 年市售購物袋，比較製造、使用及棄置等階段造成的環境影響，並檢視重用情境。",
      limits: "發布時間為 2011 年。研究使用當時的袋型、使用習慣和廢物情境，結果未必適用於香港。",
      source: {label: "英國政府發布的環境署購物袋研究", url: "https://www.gov.uk/government/publications/life-cycle-assessment-of-supermarket-carrierbags-a-review-of-the-bags-available-in-2006"}
    },
    steps: [
      {label: "先說比較同一服務", text: "用把相同數量的購物品帶回家的次數作共同基準，核對每袋容量及實際使用次數。"},
      {label: "列出不同影響與範圍", text: "逐項比較製造、運送、清潔和棄置。在報告分開碳排、用水與廢物，避免將一個指標當完整答案。"},
      {label: "試算本地使用情境", text: "若重用次數或末端處理會反轉結果，應收集本地資料，再報出結論適用哪些條件。"}
    ],
    decision: {
      prompt: "商場比較一隻可重用袋和一次性袋，收銀台只記發出件數。哪個補充資料最有助公平比較？",
      choices: [
        {label: "為每種袋加一個顏色分類", feedback: "顏色能識別袋款，但不說明如何提供相同運送服務。"},
        {label: "只量單件的物料重量", feedback: "重量有助估計投入，卻看不出每次用品運送所需件數或能重用多少次。"},
        {label: "記錄承載量、實際重用次數及本地棄置去向，按相同購物運送量比較", feedback: "把服務量和本地生活後果放進比較，才可看見哪些條件改變結果。"}
      ],
      correctIndex: 2,
      takeaway: "對最不肯定的重用率另列高低情境，讓讀者知道哪項補量最有價值。"
    }
  },
  "environment:professional:2": {
    topic: "監測與復育",
    title: "清理工程結束後如何判斷復育續效",
    caseStudy: {
      title: "新貝德福德港岸際清理及復育", date: "2024", place: "美國麻省新貝德福德港",
      facts: "美國環保署記錄，港內部分污染由沉積物處理項目跟進。岸際污染土壤及沉積物的清除在 2024 年完成，部分岸際地點亦補植本地植物。",
      limits: "這是岸際清理里程碑。海港不同部位與食物鏈的狀況需分開監測。",
      source: {label: "美國環保署新貝德福德港清理概況", url: "https://www.epa.gov/new-bedford-harbor/general-information-about-new-bedford-harbor-cleanup"}
    },
    steps: [
      {label: "分清做了甚麼和達到甚麼", text: "清理泥量和種植面積可證明工程完成。復育成效還需要後續沉積物、植被或生境資料。"},
      {label: "建立跨季比較基準", text: "用可比較的季節、位置與指標觀察清理區和參考區。標記暴風、沖刷或補植以解釋變化。"},
      {label: "事先約定何時跟進", text: "如果覆蓋率或污染指標走勢偏離目標，先檢查資料及場地狀況，再由專責團隊評估加密監測或補做工作。"}
    ],
    decision: {
      prompt: "工程完成當月苗木成活率為 92%。承辦人建議據此直接宣布復育成功。下一輪報告應怎樣寫？",
      choices: [
        {label: "報告初期成活，並安排跨季追蹤植被、岸線及相關環境指標", feedback: "既如實記錄當期證據，也留下檢查長期效果的機會。"},
        {label: "以 92% 直接代表未來數年成效", feedback: "單月數值未涵蓋極端天氣、季節變動或維護差異。"},
        {label: "只報告用了多少預算代替監測", feedback: "預算反映投入，無法證明場地生態變化。"}
      ],
      correctIndex: 0,
      takeaway: "把已完成工作與需持續觀察的結果分欄保存，另列覆核期限和責任人。"
    }
  },
  "agriculture-food:professional:0": {
    topic: "食品危害分析",
    title: "用批次與供應紀錄界定需要覆查的範圍",
    caseStudy: {
      title: "美國 FDA 調查尤馬地區羅馬生菜相關事件", date: "2018-11-01", place: "美國亞利桑那州尤馬及多州供應鏈",
      facts: "美國 FDA 公布調查資料，指出團隊以訪談和供應鏈追溯等證據，把調查聚焦於尤馬種植區的羅馬生菜。",
      limits: "公告日期為環境評估公開日。區域關聯與個別批次責任應由負責調查的機構按證據判斷。",
      source: {label: "美國 FDA 事件調查時間線", url: "https://www.fda.gov/food/outbreaks-foodborne-illness/fda-investigated-multistate-outbreak-e-coli-o157h7-infections-linked-romaine-lettuce-yuma-growing"}
    },
    steps: [
      {label: "將危害與產品批次連起來", text: "記錄品名、來源、供應批和收貨日期，再問疑似問題可能涉及哪些貨品。"},
      {label: "分清確定和可能受影響", text: "逐一核對發現異常的去向與當天的進出貨，標記缺少對應紀錄或混批的部分。"},
      {label: "把防備和跟查同時安排", text: "對需要覆核的批次按既有程序處理，補齊供應與分發紀錄，交由授權人員確定跟進範圍。"}
    ],
    decision: {
      prompt: "虛構倉庫同一天收到兩批蔬菜。供應商發出只涉及其中一批的問題通報。倉庫把部分外箱拆開，但內部收貨標籤落實不一。先怎樣辦？",
      choices: [
        {label: "只看顏色和外觀排除問題", feedback: "外觀不能替代批次證據。"},
        {label: "暫緩分發未能辨明批次的貨品，核對來源與分發紀錄，按程序交負責人覆核", feedback: "可限制尚未釐清貨品繼續流轉，同時用紀錄縮小需跟查範圍。"},
        {label: "把全部紀錄先合併為當日總數", feedback: "總數會掩蓋兩批貨物的交接差異。"}
      ],
      correctIndex: 1,
      takeaway: "安排模擬追溯，驗證能否由一件產品快速追回批次、來源和分發去向。"
    }
  },
  "agriculture-food:professional:1": {
    topic: "實驗設計與產量比較",
    title: "同一田區和多個年期如何比較處理",
    caseStudy: {
      title: "伊利諾伊大學 Morrow Plots 長期田間試驗", date: "1876", place: "美國伊利諾伊州厄巴納",
      facts: "伊利諾伊大學記錄 Morrow Plots 自十九世紀起長期比較種植方式，保存不同輪作及土壤管理條件下的作物產量。",
      limits: "1876 為試驗建立年份。管理條件歷經變動，單年數據不足以概括多年效果。",
      source: {label: "伊利諾伊大學 Morrow Plots 項目歷史", url: "https://morrow.aces.illinois.edu/the-morrow-plots-a-landmark-for-agriculture/"}
    },
    steps: [
      {label: "把差異大的位置分區", text: "先辨認坡度、土質及灌溉等差異。每一相近區內放入所要比較的處理。"},
      {label: "讓每項都有可重覆樣本", text: "量度相同面積和收成階段，安排區內隨機分配，讓觀察不被較肥沃田區主導。"},
      {label: "報出條件及變異", text: "把收量轉成每公頃，再按區、季節分開看，避免將平均數當成所有地點的預測。"}
    ],
    decision: {
      prompt: "農場用新方案的三幅田都最接近水源，舊方案的三幅田離水較遠。新方案平均產量高。哪個下一輪設計最有說服力？",
      choices: [
        {label: "只增加近水田數目", feedback: "新方案與靠近水源仍然重疊。"},
        {label: "按農場總產量直接評斷", feedback: "總量沒有能讓處理互相對照的分組。"},
        {label: "在近水和遠水區內各自隨機分配新舊方案，並用同樣方式量產量", feedback: "同一區內比較可減少水源距離帶來的誤導，也可觀察方案是否受地點影響。"}
      ],
      correctIndex: 2,
      takeaway: "將試驗圖、處理名單、收成面積、季節和每組結果一起記錄。"
    }
  },
  "agriculture-food:professional:2": {
    topic: "風險與市場情境",
    title: "產量預測下降時規劃採購替代性",
    caseStudy: {
      title: "USDA 發布佛羅里達橙產量下調預測", date: "2025-03-27", place: "美國佛羅里達州",
      facts: "美國農業部 2025 年 3 月展望估計 2024／25 季佛羅里達橙產量較上季下降，並把颶風及柑橘樹病害列入背景。",
      limits: "這是發布當時的產量預測。某州產量變化不能直接從同一比例推算全部市場價格。",
      source: {label: "美國 USDA《Fruit and Tree Nuts Outlook》2025 年 3 月", url: "https://esmis.nal.usda.gov/sites/default/release-files/h989r3203/2n49vz489/k643cx565/FTS-381.pdf"}
    },
    steps: [
      {label: "先確認供應來源份額", text: "按來源算有多少採購可能受影響，另核對運輸、存貨及替代批次準備時間。"},
      {label: "把產量和價格分開試算", text: "考慮其他產區的供應、加工需求及固定價份額。分開做短缺和價格上升情境。"},
      {label: "預先訂出啟動點", text: "以可用存貨和有把握的交貨量決定何時啟用第二來源，再用新預測更新計劃。"}
    ],
    decision: {
      prompt: "果汁廠七成原料來自甲區，甲區下季可能減產。廠方有三週存貨，但合格替代供應商最快五週交貨。哪個方案更能管理交貨風險？",
      choices: [
        {label: "列出甲區不同供貨量情境，立即核實其他來源及到貨時點", feedback: "替代交期超過庫存覆蓋期，提早核實可避免等到用完才發現缺口。"},
        {label: "按產量跌幅直接同幅加價", feedback: "未知道固定價合約、其他來源和需求反應，沒有充分價格證據。"},
        {label: "等看到實際出貨短缺才聯絡替代供應商", feedback: "五週替代交期可能令工廠先出現供應斷層。"}
      ],
      correctIndex: 0,
      takeaway: "把地區集中度、庫存覆蓋週數與替代交期放在同一採購風險表，定期重估。"
    }
  },
  "cybersecurity:professional:0": {
    topic: "風險量化與限制",
    title: "兩個相同的平均損失，風險一樣大嗎？",
    caseStudy: {
      title: "Equifax 資料外洩和解", date: "2019-07-22", place: "美國",
      facts: "美國消費者金融保護局公布全國性和解，Equifax 須提供合計最高 7 億美元的款項，用於消費者救濟及相關罰款等。",
      limits: "和解上限是監管案件的金額。估算這宗事故的整體損失或未來外洩機率，仍需獨立的資料與假設。",
      source: {label: "美國消費者金融保護局和解公告", url: "https://www.consumerfinance.gov/enforcement/actions/equifax-inc/"}
    },
    steps: [
      {label: "先劃定金額口徑", text: "事件的成本可包括修復、服務中斷及受影響人士的支援。各項分開估算，標明由誰承擔及有否重疊。"},
      {label: "用範圍估算機率和損失", text: "用基準及不利情境比較優先次序。歷史事故少時，讓假設和可信程度跟着數字一起呈報。"},
      {label: "核對可承受的後果", text: "把平均年損失和最大可承受的中斷、資料敏感度及受影響人數一起看，再議定應對措施。"}
    ],
    decision: {
      prompt: "模擬評估中，甲事故每年機率估計 2%，單次成本 100 萬元。乙事故每年機率估計 5%，單次成本 40 萬元。團隊最多可吸收單次 70 萬元損失。你會怎樣呈報？",
      choices: [
        {label: "兩者平均都是 2 萬元，排在同一優先次序", feedback: "平均值的計算成立。甲一旦發生可能超出可承受額，這個差別會影響資源分配。"},
        {label: "優先處理乙，因為較常發生", feedback: "較頻密的事件可推高日常負擔，但現有資料顯示甲的單次成本超出可承受額。"},
        {label: "並列平均值，另標示甲越過承受上限", feedback: "這樣能保留兩個估算的可比性，並讓決策者看見甲的後果。再檢查成本和機率的估算範圍。"}
      ],
      correctIndex: 2,
      takeaway: "寫下每項估算的時間尺度、來源及不利情境，並在下一次評估時更新假設。"
    }
  },
  "cybersecurity:professional:1": {
    topic: "威脅建模",
    title: "支援人員可看到哪些資料？",
    caseStudy: {
      title: "NIST 發布 19 個零信任架構實作範例", date: "2025-06-11", place: "美國",
      facts: "美國國家標準與技術研究院的國家網絡安全卓越中心與合作方在實驗室實作 19 個不同架構的範例，為組織提供部署參考。",
      limits: "這是實驗室的架構示例。組織仍要按自身資產、工作流程及服務依賴評估。",
      source: {label: "美國 NIST 架構研究公告", url: "https://www.nist.gov/news-events/news/2025/06/nist-offers-19-ways-build-zero-trust-architectures"}
    },
    steps: [
      {label: "畫出資料去向", text: "從正常支援工作畫出客服人員、支援平台、客戶記錄和外部供應商的資料流。圈出哪些地方跨越帳戶角色及組織的界線。"},
      {label: "寫下工作被濫用或出錯的後果", text: "例如錯配角色可讓員工看到無關記錄。列出受影響資料、持續時間和誰可以察覺。"},
      {label: "用正常工作驗證控制", text: "在測試環境以假資料驗證角色最少需要哪些權限，另測試到期撤權是否妨礙正常支援和輪班交接。"}
    ],
    decision: {
      prompt: "假設外判支援團隊需在當值時查閱指派給自己的客戶個案。服務不可中斷，營運主管也要查到誰開過記錄。你會建議哪種安排？",
      choices: [
        {label: "用個人帳戶限制個案範圍、設當值有效期並記錄查閱", feedback: "同時處理授權範圍、撤回時間和責任追蹤。試行時要測試正常輪班及錯配角色的情境。"},
        {label: "只加多重驗證，保留全庫讀取", feedback: "多重驗證有助確認登入者。全庫可讀的設計仍可能讓有權登入的人查到無關客戶。"},
        {label: "全部改由一名主管代查", feedback: "能集中管理查閱，但值班尖峰可能積壓，亦增加單一人員依賴。"}
      ],
      correctIndex: 0,
      takeaway: "檢查架構圖是否對得上真實工作，然後為各項控制寫出可以觀察的通過條件。"
    }
  },
  "cybersecurity:professional:2": {
    topic: "事故通報與復原",
    title: "服務恢復前，怎樣知道可以重新開放？",
    caseStudy: {
      title: "大英圖書館事故後分階段恢復服務", date: "2023-10", place: "英國倫敦",
      facts: "大英圖書館說明 2023 年 10 月的網絡事故影響多項服務，並以公開頁面更新服務狀態。其後以分階段方式恢復部分服務。",
      limits: "館方公開資料反映自己的服務與時間線。其他機構的復原順序、通報責任及期限按地區和個案而異。",
      source: {label: "大英圖書館事故及服務更新", url: "https://www.bl.uk/about/cyber-attack"}
    },
    steps: [
      {label: "核實影響和可依賴的通訊渠道", text: "把已知事實、未核實消息和下一次更新時間分欄。在主系統失效時用已驗證的替代渠道聯絡使用者與服務主管。"},
      {label: "排列服務及其依賴", text: "標出哪些使用者服務需要驗證身分、索引或後台記錄，再決定哪些可在限制模式重開。為無法上網的人保留替代渠道。"},
      {label: "定義可重開的證據", text: "要求從已驗證的備份還原，核對資料完整、登入權限及抽樣操作，並記錄監測、回退和簽核負責人。"}
    ],
    decision: {
      prompt: "演練當日，圖書館已驗證了一份公開館藏索引備份，帳戶資料完整性仍在核對。讀者急需找書，原服務負責人可在場監測。此時怎樣復原？",
      choices: [
        {label: "把整個服務一次重開，然後再核對帳戶", feedback: "讀者可立刻取回更多功能，但錯誤帳戶資料可能在未確認下被使用或被改動。"},
        {label: "先開不需登入的唯讀索引，交代限制及下次更新時間", feedback: "已驗證的服務部分可先滿足找書需要。逐項核對後才開放其餘功能，並保留可回退的方案。"},
        {label: "直至全部功能恢復才提供任何更新", feedback: "能讓團隊集中處理技術問題，但讀者缺乏安排時間的資訊。團隊亦錯失發出替代服務指引的機會。"}
      ],
      correctIndex: 1,
      takeaway: "每次演練量度從確認到首次更新的時間、抽樣核對結果，以及服務重開後的可回退時間。"
    }
  },
  "networks:professional:0": {
    topic: "封包損失與重傳",
    title: "怎樣分辨偶爾掉包和一段時間完全斷線？",
    caseStudy: {
      title: "國際太空站部署容斷網絡", date: "2016-05", place: "國際太空站及美國地面系統",
      facts: "NASA 記錄國際太空站在 2016 年 5 月為實驗設備部署容斷網絡。這類網絡在下一段連線未能建立時暫存資料，待可用連線出現再傳。",
      limits: "太空通訊的中斷及長延遲條件，和本地網絡的偶發掉包及一般重傳設定不同。",
      source: {label: "NASA 格倫研究中心容斷網絡技術資料", url: "https://www.nasa.gov/glenn/glenn-expertise-space-exploration/scan/high-rate-delay-tolerant-networking/"}
    },
    steps: [
      {label: "按時間畫出失敗分布", text: "連續十次失敗可能集中在同一段斷線。以固定間隔觀察確認訊號和重連時間，比只報平均失敗率更能說明模式。"},
      {label: "按期限及大小安排等待", text: "若資料須在幾分鐘內到達，下一個可靠連線窗口可能太遲。應先找替代路徑，或提早說明服務只能在指定時段交付。"},
      {label: "檢查重試會消耗甚麼", text: "每次重傳會佔用時間、頻寬及電量。按訊息時效設定等待或保存優先級，並監測重複資料和佇列積壓。"}
    ],
    decision: {
      prompt: "教學情境有輕量狀態訊息及大型影像，已測出每小時有約 15 分鐘可靠連線。狀態要在下一個窗口送達，影像可等至翌日。怎樣安排？",
      choices: [
        {label: "窗口一到先傳完所有影像，再傳狀態", feedback: "大型影像佔用窗口的時間較長，可能令有期限的狀態訊息錯過送達。"},
        {label: "持續以相同頻率重傳所有資料", feedback: "偶發掉包時可能有效。長時間沒有連線期間仍重試，會徒耗電量和傳輸資源。"},
        {label: "可靠窗口先送狀態；影像暫存並分批送出", feedback: "較能滿足狀態期限，並為影像保留後續時間。仍要監測暫存容量、逾期和重送紀錄。"}
      ],
      correctIndex: 2,
      takeaway: "用逾期比例、佇列長度和每次成功傳送的資源消耗驗證策略。"
    }
  },
  "networks:professional:1": {
    topic: "診斷網絡瓶頸",
    title: "固網和手機同時失效，先查哪一層？",
    caseStudy: {
      title: "Rogers 全國性網絡事故", date: "2022-07-08", place: "加拿大",
      facts: "加拿大廣播電視及通訊委員會委託的報告指出，Rogers 在核心網絡升級期間發生全國性中斷，固網和流動服務都受影響。",
      limits: "報告針對特定營運商的事故。其他固網及流動服務同時失效時，仍需根據其網絡配置和觀測資料定位。",
      source: {label: "加拿大 CRTC 委託的事故技術評估", url: "https://crtc.gc.ca/eng/publications/reports/xonarp2023.htm"}
    },
    steps: [
      {label: "先按地區、接入方式和目的地分組", text: "比較同一地區不同營運商、同一營運商不同接入方式，以及相同客戶存取多種服務的結果。"},
      {label: "找受影響路徑的共用部分", text: "多個程式同時失效時，先核對流量經過哪些閘道和轉發設施。對照未受影響樣本可以縮小調查範圍。"},
      {label: "用變更紀錄和分段數據核實", text: "比較升級開始時間、路徑連通性及各段流量。建立原因假設後，先取可驗證、低影響的證據，再決定是否回復變更。"}
    ],
    decision: {
      prompt: "模擬服務中，固網及手機使用同一營運商時都失去數個服務。其他營運商可連這些服務，服務端健康檢查通過，該營運商 5 分鐘前有核心網絡變更。你先做甚麼？",
      choices: [
        {label: "比對受影響路徑的共用段、事故時間和變更紀錄", feedback: "可以驗證目前最吻合的共用層假設。若時間或路徑無法對應，再轉查其他原因。"},
        {label: "立刻升級所有網站伺服器的容量", feedback: "加容量對網站過載有用。現有資料顯示只有一個營運商受影響，優先查網站容量可能延誤定位。"},
        {label: "只為固網更換用戶路由器", feedback: "能處理個別固網故障。這次手機同時受影響，這項措施覆蓋的範圍太窄。"}
      ],
      correctIndex: 0,
      takeaway: "先畫受影響與未受影響用戶的路徑，為最可能的共同環節寫出能確認或排除它的觀測。"
    }
  },
  "networks:professional:2": {
    topic: "網絡監測",
    title: "圖表失去資料時，服務真的中斷了嗎？",
    caseStudy: {
      title: "Cloudflare 控制平面與分析服務中斷", date: "2023-11-02", place: "Cloudflare 全球服務及美國資料中心",
      facts: "Cloudflare 事後報告將受影響的管理介面和分析功能，與仍能處理主要網絡流量的資料平面分開交代。",
      limits: "報告由服務商發出，各產品受到的影響有異。某個監測頁面未收到資料時，仍要核對實際使用路徑。",
      source: {label: "Cloudflare 事故檢討報告", url: "https://blog.cloudflare.com/post-mortem-on-cloudflare-control-plane-and-analytics-outage/"}
    },
    steps: [
      {label: "分開量度三種行為", text: "替終端請求、管理設定操作和監測資料到達各設指標，讓每個指標能回答一個使用者會問的問題。"},
      {label: "用獨立探測辨認監測盲點", text: "從外部位置發送簡單但具代表性的請求，再對比監測資料的新鮮程度。資料缺失單獨標記，避免把空值當成零。"},
      {label: "按影響通報及保存時間線", text: "記錄哪些客戶可以正常使用、哪些功能無法執行，附上受影響時段。修復後核對缺失資料有否回補。"}
    ],
    decision: {
      prompt: "模擬監測圖表 12 分鐘沒有資料，三個外部探測仍能完成讀取，管理介面每次儲存設定都失敗。你會發布哪個狀態？",
      choices: [
        {label: "全面中斷，所有網絡請求失敗", feedback: "現有獨立探測證據支持讀取仍可完成。全面中斷會令用戶無法判斷實際影響。"},
        {label: "讀取抽樣正常、設定儲存失敗、監測資料延遲；分開驗證", feedback: "說明已知影響及樣本範圍。再測重要客戶路徑、保留監測缺口和告警時間。"},
        {label: "整體正常，因為探測都通過", feedback: "讀取探測只能證明測過的路徑有回應。它沒有檢查管理操作和圖表資料。"}
      ],
      correctIndex: 1,
      takeaway: "為各類監測列出獨立訊號、多久沒有資料要告警，以及負責核對的團隊。"
    }
  }
});

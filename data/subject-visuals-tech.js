Object.assign(window.SubjectVisuals ||= {}, {
  software: {
    basic: [
      {kind:'flow', labels:['單價','乘以件數','總價'], caption:'總價由單價乘件數計算。'},
      {kind:'flow', labels:['讀入資料','依序運算','輸出結果'], caption:'程式按指令次序處理輸入，再輸出結果。'},
      {kind:'parts', labels:['數值資料','類別資料','選擇圖表'], caption:'先辨認資料類型，才選合適的圖表表達。'}
    ],
    intermediate: [
      {kind:'flow', labels:['成功次數','除以總次數','乘百分之百'], caption:'成功比例要用成功次數除以全部操作次數。'},
      {kind:'flow', labels:['輸入分數','檢查門檻','顯示結果'], caption:'條件判斷根據門檻選擇不同輸出。'},
      {kind:'parts', labels:['每組總量','各組平均','比較比例'], caption:'比較資料時須分清平均值與各組所佔比例。'}
    ],
    advanced: [
      {kind:'flow', labels:['正確判斷','除以總判斷','準確率'], caption:'準確率只量度已檢查判斷中有多少正確。'},
      {kind:'flow', labels:['資料筆數增加','逐筆檢查','檢查次數增加'], caption:'逐筆搜尋時，資料越多可能需要檢查越多筆。'},
      {kind:'compare', labels:['抽樣群組','整體使用者'], caption:'若樣本與整體使用者不同，樣本結果可能有偏差。'}
    ],
    university: [
      {kind:'flow', labels:['隨機抽樣','計算樣本比例','估計整體'], caption:'先用樣本比例估計整體，再考慮抽樣不確定度。'},
      {kind:'flow', labels:['已排序資料','範圍減半','重複比較'], caption:'二分搜尋每次比較後縮小候選範圍。'},
      {kind:'flow', labels:['已知資料','建立回歸關係','預測新數值'], caption:'回歸用已知資料的關係作預測，仍須檢查誤差。'}
    ],
    professional: [
      {kind:'compare', labels:['A 組完成率','B 組完成率','差額'], caption:'先比較兩組完成率，再檢查分組與其他因素才推論效果。'},
      {kind:'flow', labels:['工作到達','各站處理','瓶頸排隊'], caption:'到達量超過較慢站的處理量，隊列便會累積。'},
      {kind:'cycle', labels:['監測輸入','檢查輸出','發現變化','更新模型'], caption:'模型上線後仍須循環監測資料和表現。'}
    ]
  },
  cybersecurity: {
    basic: [
      {kind:'flow', labels:['第一位選項','第二位選項','組合總數'], caption:'每一位的可選數目相乘，得出所有組合。'},
      {kind:'flow', labels:['輸入帳戶','核對密碼','決定能否進入'], caption:'系統核對帳戶與憑證後才決定是否放行。'},
      {kind:'flow', labels:['說明用途','取得同意','使用資料'], caption:'收集個人資料前，應先說明用途並取得有效同意。'}
    ],
    intermediate: [
      {kind:'flow', labels:['正常登入','被錯誤告警','計算誤報率'], caption:'誤報率以被錯誤標記的正常登入作分子。'},
      {kind:'compare', labels:['工作所需權限','多出的權限'], caption:'只給完成工作所需權限，能減少不必要的存取。'},
      {kind:'parts', labels:['權限範圍','操作記錄','負責人'], caption:'權限設定也要配合記錄和明確責任。'}
    ],
    advanced: [
      {kind:'compare', labels:['真正事件','其他告警'], caption:'告警中真正事件所佔比例，不等於攻擊偵測率。'},
      {kind:'parts', labels:['加密保密','完整性檢查'], caption:'加密保護內容，完整性檢查用來發現竄改。'},
      {kind:'flow', labels:['辨認威脅','評估影響','安排應對'], caption:'風險判斷須把威脅與可能影響連起來。'}
    ],
    university: [
      {kind:'flow', labels:['攻擊基數','真陽性','誤報','警報可信度'], caption:'即使偵測到攻擊，正常登入的誤報亦會影響警報可信度。'},
      {kind:'flow', labels:['密碼','加入隨機鹽','產生雜湊'], caption:'相同密碼加入不同隨機鹽後，雜湊通常不同。'},
      {kind:'cycle', labels:['辨認風險','選擇控制','檢查效果','重新評估'], caption:'風險治理會隨系統和威脅變化而重複。'}
    ],
    professional: [
      {kind:'flow', labels:['事件機率','乘以損失','期望損失'], caption:'期望損失是機率與損失的簡化乘積，不能代表所有風險。'},
      {kind:'flow', labels:['辨認資料資產','列出存取路徑','限制權限','驗證控制'], caption:'威脅建模找出可能路徑，再測試控制是否有效。'},
      {kind:'flow', labels:['發現事故','按規則通報','修復系統','檢查復原'], caption:'事故處理要按適用規則通報，並驗證服務是否恢復。'}
    ]
  },
  networks: {
    basic: [
      {kind:'flow', labels:['發射訊號','穿過媒介','接收資料'], caption:'發射端以訊號傳送資料，接收端將訊號還原。'},
      {kind:'flow', labels:['資料量','除以時間','平均速率'], caption:'平均傳輸速率由資料量除以所用時間。'},
      {kind:'flow', labels:['完整資料','分成封包','送到接收端'], caption:'網絡會將資料分成封包再傳送。'}
    ],
    intermediate: [
      {kind:'cycle', labels:['一次波動','下一次波動','每秒次數'], caption:'頻率表示一秒內完成多少次週期。'},
      {kind:'compare', labels:['MB：位元組','Mb：位元'], caption:'位元組與位元不同，換算後才能比較傳輸時間。'},
      {kind:'parts', labels:['應用資料','傳輸規則','網絡路由'], caption:'不同協議層分工處理資料、傳送與路由。'}
    ],
    advanced: [
      {kind:'compare', labels:['有用訊號','背景雜訊'], caption:'訊號變弱而雜訊不變時，接收端更難辨認資料。'},
      {kind:'flow', labels:['去程時間','回程時間','往返延遲'], caption:'往返時間包括請求去程和回應回程。'},
      {kind:'flow', labels:['目的地址','選擇下一站','到達目的地'], caption:'路由器根據目的地址決定封包下一站。'}
    ],
    university: [
      {kind:'parts', labels:['可用頻寬','訊噪比','理論容量'], caption:'香農容量同時受頻寬和訊噪比限制。'},
      {kind:'flow', labels:['到達率','服務率','排隊時間'], caption:'到達率越接近服務率，簡化模型的等待時間越長。'},
      {kind:'compare', labels:['傳送延遲','遺失重傳'], caption:'評估可靠性時，要把延遲和重傳一併觀察。'}
    ],
    professional: [
      {kind:'cycle', labels:['傳送封包','檢查收到','遺失則重傳'], caption:'封包遺失會引起重傳，增加完成傳送所需時間。'},
      {kind:'flow', labels:['量度本地連線','檢查跨站連線','與基準比較'], caption:'逐段比較量度結果，才能定位可能瓶頸。'},
      {kind:'cycle', labels:['收集指標','找出異常','排查原因','確認修復'], caption:'網絡監測以持續量度和排查來維持服務。'}
    ]
  },
  chip: {
    basic: [
      {kind:'compare', labels:['導體易導電','絕緣體難導電'], caption:'兩類材料對電流的阻礙不同，可在晶片中分工。'},
      {kind:'flow', labels:['矽元素','製成矽晶圓','清潔表面'], caption:'矽是元素，製成晶圓後仍須處理表面污染。'},
      {kind:'flow', labels:['選定單位','比較尺寸','計算比例'], caption:'比較晶片尺寸時，須先把量度換成同一單位。'}
    ],
    intermediate: [
      {kind:'parts', labels:['電壓','電阻','電流'], caption:'在符合歐姆定律的條件下，電流等於電壓除以電阻。'},
      {kind:'parts', labels:['溶質質量','溶液體積','濃度'], caption:'濃度把溶質質量連到指定的溶液體積。'},
      {kind:'flow', labels:['合格晶粒','除以總晶粒','良率'], caption:'良率以合格晶粒佔檢查總數的比例表示。'}
    ],
    advanced: [
      {kind:'flow', labels:['電壓與電流','算出功率','考慮散熱'], caption:'耗電功率由電壓乘電流估算，散熱需求隨之評估。'},
      {kind:'compare', labels:['固定其他條件','只改處理時間'], caption:'只改一項反應條件，才較易比較它對品質的影響。'},
      {kind:'parts', labels:['量度平均','觀察分布','檢查異常'], caption:'製程量度要同時看中心位置和數據分散程度。'}
    ],
    university: [
      {kind:'flow', labels:['改變摻雜','載子數目改變','導電性改變'], caption:'摻雜會影響可移動載子，進而改變半導體導電性。'},
      {kind:'flow', labels:['起始濃度','經過反應時間','剩餘濃度'], caption:'反應動力學描述濃度如何隨時間變化。'},
      {kind:'cycle', labels:['量度製程','畫控制圖','調查異常','再量度'], caption:'統計製程控制持續追蹤變化並調查異常。'}
    ],
    professional: [
      {kind:'parts', labels:['環境溫度','功率與熱阻','估計結溫'], caption:'結溫可由環境溫度加上功率乘熱阻作簡化估算。'},
      {kind:'flow', labels:['設定溫度組別','重複量度厚度','比較平均與變異'], caption:'比較製程條件時須兼看平均厚度與量度變異。'},
      {kind:'flow', labels:['訂出假設','設計實驗','分析結果','決定下一步'], caption:'實驗設計先控制條件，再用結果支援製程決策。'}
    ]
  },
  electronics: {
    basic: [
      {kind:'cycle', labels:['電池','接通開關','燈泡','返回電池'], caption:'閉合電路讓電流有完整路徑，燈泡才可亮起。'},
      {kind:'compare', labels:['毫安培','安培'], caption:'電流單位要先換算，才可比較量度結果。'},
      {kind:'flow', labels:['讀入訊號','檢查邏輯','選擇輸出'], caption:'電子邏輯根據輸入條件決定輸出。'}
    ],
    intermediate: [
      {kind:'parts', labels:['電壓','電阻','電流'], caption:'在符合歐姆定律的條件下，電壓除電阻得到電流。'},
      {kind:'flow', labels:['目標尺寸','量度尺寸','求出相對誤差'], caption:'相對誤差將尺寸差額除以目標尺寸。'},
      {kind:'flow', labels:['條件為真','邏輯運算','啟動輸出'], caption:'布林條件只有符合指定邏輯時才啟動輸出。'}
    ],
    advanced: [
      {kind:'flow', labels:['電壓乘電流','得到功率','乘運作時間','得到電能'], caption:'功率表示當下用電速率，乘時間才得到用電量。'},
      {kind:'flow', labels:['合格件數','除以檢查件數','良率'], caption:'產品良率以合格件數佔檢查件數的比例表示。'},
      {kind:'cycle', labels:['讀入狀態','判斷條件','更新輸出','再讀狀態'], caption:'控制流程按當前狀態決定下一個動作。'}
    ],
    university: [
      {kind:'parts', labels:['電阻 R','電容 C','時間常數 RC'], caption:'RC 電路的時間常數由電阻和電容相乘。'},
      {kind:'flow', labels:['各項量度誤差','依關係合成','結果不確定度'], caption:'結果的不確定度要依各量度誤差的關係合成。'},
      {kind:'flow', labels:['感測輸入','嵌入式程式','驅動輸出'], caption:'嵌入式系統讀取外界訊號，再控制硬件輸出。'}
    ],
    professional: [
      {kind:'parts', labels:['元件耗電','轉換損耗','總輸入功率'], caption:'功率預算要把各元件耗電與轉換損耗加總。'},
      {kind:'flow', labels:['連續量度','辨認趨勢','調查製程'], caption:'即使未超出規格，持續偏移也值得調查。'},
      {kind:'cycle', labels:['定義韌體需求','測試輸入輸出','記錄缺陷','修正再測'], caption:'韌體驗證把預期行為與實際輸出反覆核對。'}
    ]
  },
  robotics: {
    basic: [
      {kind:'parts', labels:['施加的力','障礙阻力','物件運動'], caption:'有力作用不保證物件移動，還要看其他力與約束。'},
      {kind:'flow', labels:['感測輸入','程式處理','停止輸出'], caption:'機械人依感測資料作判斷，再輸出動作指令。'},
      {kind:'parts', labels:['起點座標','移動方向','終點座標'], caption:'座標和角度共同描述機械人的位置與方向。'}
    ],
    intermediate: [
      {kind:'flow', labels:['走過距離','除以時間','平均速度'], caption:'平均速度由路程除以所用時間。'},
      {kind:'cycle', labels:['設定目標','量度實際','比較誤差','調整速度'], caption:'回饋控制反覆比較目標和實際速度。'},
      {kind:'flow', labels:['模型尺寸','設定比例','實際尺寸'], caption:'按相同比例換算，模型距離才對應實際路程。'}
    ],
    advanced: [
      {kind:'parts', labels:['施力大小','離軸距離','產生力矩'], caption:'垂直施力時，力矩由力乘離軸距離求得。'},
      {kind:'flow', labels:['目標位置','量度實際位置','計算偏差','比較容差'], caption:'位置偏差須與容許範圍比較後才判定。'},
      {kind:'parts', labels:['水平速度','垂直速度','合成速度'], caption:'速度是向量，合成時要考慮各方向分量。'}
    ],
    university: [
      {kind:'parts', labels:['質量','加速度','合力'], caption:'依牛頓第二定律，合力等於質量乘加速度。'},
      {kind:'flow', labels:['目標與實際差','乘比例增益','控制輸出'], caption:'比例控制把當下誤差轉成控制輸出。'},
      {kind:'flow', labels:['本地座標','套用變換矩陣','全局座標'], caption:'座標變換把同一位置表達在另一個參考框架。'}
    ],
    professional: [
      {kind:'parts', labels:['負載重量','力臂長度','重力矩','安全裕量'], caption:'選擇機械臂時須估算負載力矩並預留安全裕量。'},
      {kind:'flow', labels:['讀取感測器','檢查資料時效','過期則停機'], caption:'感測資料過期時，控制系統要按設計規則進入安全狀態。'},
      {kind:'flow', labels:['列出可行路徑','比較距離與限制','選擇路徑'], caption:'路徑規劃在可行方案中按目標和限制選擇。'}
    ]
  },
  aerospace: {
    basic: [
      {kind:'compare', labels:['向上升力','向下重力'], caption:'升力與重力方向相反，會共同影響飛行狀態。'},
      {kind:'flow', labels:['圖上距離','乘比例尺','實際距離'], caption:'圖上的長度須按比例尺換算成實際長度。'},
      {kind:'parts', labels:['經度','緯度','地圖位置'], caption:'經緯度共同指定地球表面的位置。'}
    ],
    intermediate: [
      {kind:'flow', labels:['飛行距離','除以時間','平均速度'], caption:'平均速度以航程除以飛行所用時間。'},
      {kind:'flow', labels:['實際載重','除以容許載重','使用比例'], caption:'載重比例要與指定的容許載重比較。'},
      {kind:'flow', labels:['地圖量距','查比例尺','估算實地距離'], caption:'地圖距離按比例尺換算，才可作路線估算。'}
    ],
    advanced: [
      {kind:'cycle', labels:['衛星繞行','完成一圈','再次繞行'], caption:'軌道週期表示衛星完成一圈所需時間。'},
      {kind:'flow', labels:['測試限制','扣除實際值','剩餘裕量'], caption:'安全餘量是指定限制與實際使用值的差額。'},
      {kind:'flow', labels:['出發地時間','換算時區','目的地時間'], caption:'跨時區比較時間，須先換到同一時間基準。'}
    ],
    university: [
      {kind:'parts', labels:['質量','速度','動量'], caption:'動量由質量乘速度得出，亦有方向。'},
      {kind:'parts', labels:['測距結果','不確定範圍','可能值域'], caption:'量度值應連同不確定範圍一併閱讀。'},
      {kind:'flow', labels:['衛星觀測','地圖投影','分析位置'], caption:'遙感影像需配合投影和地理參照才可定位。'}
    ],
    professional: [
      {kind:'flow', labels:['核准條件','所需距離','可用距離','再核其他限制'], caption:'性能比較須先確認適用條件，再核對所有相關限制。'},
      {kind:'flow', labels:['版本要求','試驗結果','量測不確定度','判定合格'], caption:'工程驗證要把要求、測試版本與量度結果連起來。'},
      {kind:'flow', labels:['空間資料','檢查座標基準','估算位置誤差'], caption:'空間資料的誤差分析要先確認座標基準一致。'}
    ]
  },
  materials: {
    basic: [
      {kind:'flow', labels:['物質成分','內部結構','材料性質'], caption:'材料由哪些物質組成、如何排列，都會影響重量和耐用性。'},
      {kind:'parts', labels:['質量','體積','密度'], caption:'密度等於質量除以體積。'},
      {kind:'flow', labels:['選擇量度項','記錄數值','標明單位'], caption:'材料量度必須標明單位，數值才有意義。'}
    ],
    intermediate: [
      {kind:'parts', labels:['材料 A 質量','混合物總質量','所佔比例'], caption:'混合比例由某材料質量除以混合物總質量。'},
      {kind:'compare', labels:['原來長度','受力後長度'], caption:'比較受力前後長度，才能看出變形量。'},
      {kind:'parts', labels:['三次量度','平均值','分散程度'], caption:'平均只描述中心，還要看各次量度有多分散。'}
    ],
    advanced: [
      {kind:'flow', labels:['同種材料','改變冷卻速度','量度性質'], caption:'固定材料並只改冷卻速度，較易觀察處理影響。'},
      {kind:'compare', labels:['樣本 A 負荷','樣本 B 負荷'], caption:'相同測試條件下比較負荷，結論只適用於該測試。'},
      {kind:'flow', labels:['抽取批次樣本','量度差異','評估整批'], caption:'用樣本推斷批次時，要留意抽樣是否有代表性。'}
    ],
    university: [
      {kind:'parts', labels:['兩相成分','整體成分','各相比例'], caption:'相圖中的槓桿定則用成分位置推算兩相比例。'},
      {kind:'parts', labels:['施加的力','截面積','平均應力'], caption:'平均應力是垂直作用力除以受力截面積。'},
      {kind:'flow', labels:['測試條件','量度失效時間','分析可靠度'], caption:'可靠度分布描述樣本在特定條件下的失效差異。'}
    ],
    professional: [
      {kind:'flow', labels:['購置成本','維修與更換','使用年期','總成本'], caption:'材料選擇要把使用年期內的更換成本一併比較。'},
      {kind:'flow', labels:['觀察裂紋','查使用環境','比對失效機制'], caption:'失效調查須比較振動、腐蝕等可能條件。'},
      {kind:'flow', labels:['設定因素','安排對照試驗','分析性質差異'], caption:'實驗設計以受控比較找出因素與材料性質的關係。'}
    ]
  },
  sensors: {
    basic: [
      {kind:'flow', labels:['環境溫度','感測器量度','顯示讀數'], caption:'感測器把被量度的物理量轉成可讀數值。'},
      {kind:'flow', labels:['收集讀數','加總','除以讀數個數'], caption:'平均數由所有讀數總和除以讀數個數。'},
      {kind:'parts', labels:['溶質多少','溶液體積','濃度'], caption:'溶液濃度表示指定體積內有多少溶質。'}
    ],
    intermediate: [
      {kind:'flow', labels:['起始刻度','每格數值','讀出位置'], caption:'讀取刻度時要把跨過的格數乘以每格數值。'},
      {kind:'flow', labels:['最大讀數','減最小讀數','數值範圍'], caption:'範圍用最大與最小讀數的差表示波動。'},
      {kind:'flow', labels:['已知標準物','量度儀器讀數','調整校準'], caption:'以已知標準物作參照，才能檢查儀器偏差。'}
    ],
    advanced: [
      {kind:'compare', labels:['參考值','感測器顯示'], caption:'兩個數值相減可看出感測器的量度偏差。'},
      {kind:'flow', labels:['量度讀數','比較警報門檻','決定是否觸發'], caption:'閾值規則按讀數是否越過門檻作判斷。'},
      {kind:'compare', labels:['目標物反應','其他物干擾'], caption:'感測反應要分辨目標物與其他物質造成的訊號。'}
    ],
    university: [
      {kind:'flow', labels:['已知輸入','量度輸出','建立校準曲線'], caption:'校準曲線把已知輸入與儀器輸出聯繫起來。'},
      {kind:'compare', labels:['平均值相同','A 組波動小','B 組波動大'], caption:'平均值相同不代表波動相同，標準差描述分散程度。'},
      {kind:'flow', labels:['低濃度訊號','背景與干擾','判斷檢出限'], caption:'檢出限要與背景訊號和干擾一併評估。'}
    ],
    professional: [
      {kind:'flow', labels:['上次校準','今次參考量度','比較偏差','檢查漂移'], caption:'相同條件下比較歷次偏差，可發現儀器漂移。'},
      {kind:'parts', labels:['來源一誤差','來源二誤差','合成不確定度'], caption:'獨立不確定度來源按平方和開根號合成。'},
      {kind:'cycle', labels:['量度標準樣','檢查控制結果','調查異常','恢復監測'], caption:'品質控制持續用標準樣檢查量度是否可信。'}
    ]
  },
  solar: {
    basic: [
      {kind:'flow', labels:['陽光','光伏電池','電能','用電設備'], caption:'光伏電池把部分光能轉成可供設備使用的電能。'},
      {kind:'flow', labels:['每排板數','乘以排數','面板總數'], caption:'相同排列下，面板總數由每排數目乘排數。'},
      {kind:'parts', labels:['太陽位置','板面方向','可得日照'], caption:'太陽位置與面板方位共同影響板面接收的日照。'}
    ],
    intermediate: [
      {kind:'flow', labels:['輸出功率','乘運作時間','發電量'], caption:'發電量由平均功率乘持續時間作簡化估算。'},
      {kind:'flow', labels:['原發電量','增加的發電量','計算增幅'], caption:'百分比增幅以增加量除以原來發電量。'},
      {kind:'flow', labels:['附近地形','形成遮蔭','影響板面日照'], caption:'地形或建築遮蔭會減少面板收到的陽光。'}
    ],
    advanced: [
      {kind:'compare', labels:['輸入光能','有用電能'], caption:'光伏效率是有用電能佔輸入光能的比例。'},
      {kind:'flow', labels:['每日發電量','多日加總','除以日數'], caption:'平均每日發電量須用總發電量除以天數。'},
      {kind:'cycle', labels:['季節轉變','日照條件變化','發電量變化'], caption:'季節循環令日照條件改變，發電表現也會變。'}
    ],
    university: [
      {kind:'parts', labels:['輻照度','面板面積','入射功率','電力輸出'], caption:'效率比較電力輸出與輻照度乘面積所得的入射功率。'},
      {kind:'flow', labels:['額定容量','乘期間時數','理論最大發電','對比實際發電'], caption:'容量因數比較實際發電量與額定容量的期間上限。'},
      {kind:'compare', labels:['高日照地點','低日照地點'], caption:'空間分布不同，會令各地光伏資源有差異。'}
    ],
    professional: [
      {kind:'compare', labels:['預期輸出','實際輸出'], caption:'以實際對預期輸出比值檢查系統表現。'},
      {kind:'flow', labels:['收入情境','扣除維修費','比較淨額'], caption:'敏感度分析改變收入假設，再看淨額受多大影響。'},
      {kind:'parts', labels:['日照資源','土地與遮蔭','接網條件'], caption:'光伏選址須同時檢查資源、用地和接網條件。'}
    ]
  },
  renewable: {
    basic: [
      {kind:'flow', labels:['風推葉片','旋轉機械能','發電機','電能'], caption:'風能先推動葉片，再經發電機轉成電能。'},
      {kind:'compare', labels:['上午輸出','下午輸出'], caption:'把不同時段數值放在一起，才看得出輸出變化。'},
      {kind:'parts', labels:['用電需求','能源供應','供需是否相符'], caption:'能源供應須按時與用電需求比較。'}
    ],
    intermediate: [
      {kind:'flow', labels:['設備功率','乘運作時間','發電量'], caption:'發電量等於平均輸出功率乘運作時間。'},
      {kind:'parts', labels:['風電供應','其他供應','總供應'], caption:'風電份額由風電量除以所有能源供應量。'},
      {kind:'compare', labels:['方案成本','可供能源'], caption:'比較能源方案時要把成本與可供應量放在一起看。'}
    ],
    advanced: [
      {kind:'flow', labels:['輸入儲能','儲存損失','送出能源'], caption:'儲能送出的能量通常少於充入的能量。'},
      {kind:'flow', labels:['用電需求','減去可用供應','供需缺口'], caption:'供應低於需求時，差額須由其他來源補上。'},
      {kind:'parts', labels:['直接成本','環境影響','社會成本'], caption:'能源選擇也要考慮未反映在價格中的外部成本。'}
    ],
    university: [
      {kind:'compare', labels:['充電能源','放電能源'], caption:'往返效率是放電量相對充電量的比例。'},
      {kind:'flow', labels:['未來收入','選定折現率','換算今天現值'], caption:'折現把未來收入換算成今天可比較的價值。'},
      {kind:'flow', labels:['建設投資','未來現金流','折現比較'], caption:'投資評估要把建設支出與未來現金流按時間比較。'}
    ],
    professional: [
      {kind:'flow', labels:['預測需求','估算供應','發現缺口','安排補足'], caption:'調度須及時補足需求與可用供應之間的缺口。'},
      {kind:'compare', labels:['基準情境','低產量情境'], caption:'改變產量假設後，要比較兩個情境的淨額。'},
      {kind:'parts', labels:['市場價格','政策規則','項目收入'], caption:'項目收入會同時受市場條件與適用政策影響。'}
    ]
  },
  environment: {
    basic: [
      {kind:'parts', labels:['污染物質量','水的體積','濃度'], caption:'水中濃度表示每單位體積所含的污染物質量。'},
      {kind:'flow', labels:['設施位置','附近住宅','評估影響'], caption:'設施與住宅的距離影響噪音和空氣暴露評估。'},
      {kind:'parts', labels:['生物','棲息環境','相互作用'], caption:'生態系統由生物、環境及彼此關係組成。'}
    ],
    intermediate: [
      {kind:'compare', labels:['水樣 pH','中性 pH'], caption:'在相同溫度條件下，pH 低於中性值表示酸性。'},
      {kind:'flow', labels:['上游排放','河水流動','下游監測'], caption:'上游排放可能隨水流到下游，監測要順流域安排。'},
      {kind:'parts', labels:['生產者','初級消費者','捕食者','分解者'], caption:'食物網透過多條攝食關係連接不同生物。'}
    ],
    advanced: [
      {kind:'compare', labels:['處理前樣本','處理後樣本'], caption:'同地點前後濃度差可描述變化，未必單憑此證明原因。'},
      {kind:'parts', labels:['污染源位置','人群分布','接觸風險'], caption:'相同污染物在不同地點可造成不同人群暴露。'},
      {kind:'flow', labels:['選定指標物種','定期觀察','判斷環境變化'], caption:'指標物種的變化可提供環境狀況的線索。'}
    ],
    university: [
      {kind:'parts', labels:['流入污染量','留在水中','被移除量'], caption:'質量平衡要求流入量等於各去向數量之和。'},
      {kind:'flow', labels:['污染來源','接觸途徑','接觸時間','受影響人群'], caption:'風險暴露評估須追蹤來源、途徑、時間與人群。'},
      {kind:'flow', labels:['污染物暴露','生物反應','生態風險'], caption:'生態風險須把污染暴露與生物可能受影響程度連起來。'}
    ],
    professional: [
      {kind:'flow', labels:['現場水樣','檢查空白樣','超限則調查'], caption:'空白樣超出內部限值時，先調查量度污染來源。'},
      {kind:'compare', labels:['方案 A 排放','方案 B 排放'], caption:'同一服務範圍和口徑下，才可比較兩方案排放。'},
      {kind:'cycle', labels:['訂出復育目標','定期監測','評估結果','調整措施'], caption:'復育需持續監測成效，並按結果調整措施。'}
    ]
  }
});

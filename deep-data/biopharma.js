window.INDUSTRY_DEEP_DIVE = {
 id:'biopharma',title:'生物製藥',intro:'從生物機制、研發證據到生產與供應，理解藥物如何從概念走向合適的醫療用途。',
 sections:[
  {title:'從疾病機制到候選藥物',objective:'理解研發為何先研究生物機制。',paragraphs:['研究人員會觀察疾病中細胞、蛋白質或其他生物過程的變化，並尋找可能影響該過程的作用目標。抗體、蛋白質等生物藥物與一般小分子藥物在結構和製造上可能不同。','找到目標不表示治療一定有效：疾病機制通常複雜，實驗模型也未必完整反映人體。候選物需要繼續檢查品質、安全性和可能的治療作用。'],sourceIndices:[0,1]},
  {title:'臨床研究與不確定性',objective:'區分實驗室結果、臨床試驗與批准。',paragraphs:['臨床前研究可先探索作用和潛在風險；在人身上研究時，試驗設計、對照、參與者選擇及倫理監督都影響證據的解讀。不同階段的研究目的及規模可能不同。','即使早期研究有希望，也不代表所有患者都受益。監管機構會按其制度評估品質、安全和療效證據；批准條件及上市後監察因地區、產品和時期而異。'],sourceIndices:[3,4]},
  {title:'由細胞生產到品質檢查',objective:'理解生產、純化和品質管理的關係。',paragraphs:['某些生物藥物利用經設計的細胞製造所需分子；製程包括培養、收集與純化。生產方法依產品不同，並非所有生物藥都由同一種細胞製造。','因生物來源和製程可能影響成品，企業須控制生產條件並檢查身份、純度及其他適用品質項目。即使兩批產品用途相同，也需要符合規定的品質標準。'],sourceIndices:[0,1]},
  {title:'研發分工、成本和可及性',objective:'分析藥物從研究到患者涉及哪些角色。',paragraphs:['研究機構、試驗中心、製造商、監管部門、醫療機構和患者可能參與不同階段。製造及臨床研究需要長期投入，但候選物不一定最終獲批。','獲批後仍涉及生產能力、儲運、價格與支付等問題；各地醫療制度和覆蓋範圍不一。研究、品質、法規及臨床專業需要合作，不能單憑藥物名稱判斷是否適合個別患者。'],sourceIndices:[0,1,2]}
 ],
 diagram:{title:'候選產品的證據與供應',kind:'flow',nodes:['生物機制','候選物與研究','監管評估','生產及監察'],caption:'簡化示意；實際研發常反覆修訂，部分候選物會中止。'},
 realCase:{title:'重組人胰島素的研發與批准',date:'1982-10-28',description:'美國 FDA 歷史資料記錄，研究人員在 1978 年利用重組 DNA 技術研發生物合成人胰島素，FDA 於 1982 年批准 Humulin。這是特定產品及美國制度下的歷史例子，不能推斷其他藥物的結果。',sourceIndex:0},
 scenario:{title:'候選藥物早期結果令人鼓舞',prompt:'假設一項實驗室研究發現候選物影響目標分子，下一步應如何分配資源？',options:[{label:'進一步設計適當研究並檢查風險',impact:'需要時間與費用，但能逐步確認作用是否可重現及安全性；結果仍可能不支持繼續。'},{label:'先提高生產規模以準備後續需要',impact:'或可提早了解量產問題，但不能代替必要研究和適用的監管程序。'}]},
 quiz:[
  {question:'實驗室發現候選物作用於目標後，可以直接推論甚麼？',options:['一定適合所有患者','仍需研究安全性和人體效果','已經自動獲各地批准'],answer:1,explanation:'模型不能完全代表人體；候選物仍需按適用制度收集品質、安全和療效證據。'},
  {question:'生產某些蛋白質藥物時，細胞可能扮演甚麼角色？',options:['製造所需生物分子','取代所有品質檢查','只負責運送成品'],answer:0,explanation:'某些製程利用細胞生產蛋白質，之後仍需收集、純化和品質控制。'},
  {question:'臨床試驗的對照組有甚麼用途？',options:['保證研究沒有任何偏差','自動決定售價','協助比較結果，但仍須考慮研究設計'],answer:2,explanation:'對照可協助理解結果是否與介入有關；樣本、設計及其他因素仍影響可信度。'},
  {question:'藥物在某地獲批准後，能否假定全球自動批准？',options:['可以','不能，地區制度及批准條件可能不同','只要公司規模大便可以'],answer:1,explanation:'各地監管制度和審批要求可能不同，須按產品及所在地查核。'},
  {question:'為何藥物可及性不只涉及研發？',options:['還涉及供應、價格及當地支付制度','因為所有藥物都免費','因為生產和運輸完全相同'],answer:0,explanation:'即使產品獲批准，製造、儲運、費用及支付安排仍影響患者能否取得。'}
 ],
 sources:[
  {title:'美國 FDA：胰島素百年歷史',url:'https://www.fda.gov/about-fda/fda-history-exhibits/100-years-insulin',accessed:'2026-12-03'},
  {title:'美國 FDA：生物製品科學與規管',url:'https://www.fda.gov/about-fda/histories-product-regulation/science-and-regulation-biological-products',accessed:'2026-12-03'},
  {title:'香港 InnoHK：健康研究中心',url:'https://www.innohk.gov.hk/en/r-d-centres/health-innohk/',accessed:'2026-12-03'},
  {title:'美國 FDA：藥物研發流程',url:'https://www.fda.gov/patients/learn-about-drug-and-device-approvals/drug-development-process',accessed:'2026-12-03'},
  {title:'美國 FDA：臨床研究與試驗設計',url:'https://www.fda.gov/patients/drug-development-process/step-3-clinical-research',accessed:'2026-12-03'}
 ]
};

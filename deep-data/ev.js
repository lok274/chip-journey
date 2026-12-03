window.INDUSTRY_DEEP_DIVE = {
  id:'ev',title:'電動車與動力電池',intro:'從電池、電機和充電出發，理解車輛設計與實際營運之間的取捨。',
  sections:[
    {title:'電池與電機分工',objective:'解釋電池如何為車輛提供動力。',paragraphs:['電池儲存能量並向電力電子設備供電；電力電子設備控制電機，電機把電能轉成車輪需要的機械動力。實際車型的系統設計和驅動配置各異。','電池管理系統監察電池狀況並配合安全控制；溫度、充放電方式及使用條件會影響表現。回生煞車可回收部分減速能量，不能回收全部能量。'],sourceIndices:[0,3]},
    {title:'續航和能耗',objective:'用電池能量與每公里能耗理解續航。',paragraphs:['電池可用能量常以千瓦時表示；每公里消耗的電能則受車重、速度、地形、空調和載重影響。估算續航時，必須把可用電量和實際能耗放在一起考慮。','例如只作示意，若可用電量為 60 千瓦時、平均每公里耗 0.2 千瓦時，簡單計算約為 300 公里；環境、電池狀態和保留電量會使實際結果不同。'],sourceIndices:[0,1]},
    {title:'充電是車與設施共同限制',objective:'比較停泊時間、充電功率及電力供應。',paragraphs:['充電所需時間不只取決於充電器標示功率，車輛可接受的功率、電池狀態、溫度及設備負載管理也會影響實際結果；充電過程功率可能改變。','長時間停泊可能適合較低功率補電；短時間周轉可能需要更高功率，但電網容量、場地、排隊和設備費用都要一併評估。'],sourceIndices:[1,4,5]},
    {title:'產業鏈與車隊決策',objective:'分析商用車轉型的成本與營運條件。',paragraphs:['礦物、材料、電池、車輛、充電和維修企業互相依賴。車隊除比較購車價格，還要考慮能源、維修、司機排班、充電等待及殘值。','香港政府在 2026 年指出部分商用電動車面對購置成本、續航、載重和充電時間等挑戰。具體車型和路線不同，應以實地測試與當時資料判斷。'],sourceIndices:[1,2]}
  ],
  diagram:{title:'電動車能量路徑',kind:'flow',nodes:['電網或充電設施','電池儲能','電力控制與電機','車輪運動'],caption:'示意驅動路徑；減速時部分能量可透過回生系統回收。'},
  realCase:{title:'香港商用車充電挑戰',date:'2026-10-28',description:'香港政府答覆立法會提問時指出，部分電動商用車仍面對較高車價、續航及載重限制和較長充電時間；政府亦介紹配套方案，部分措施當時仍在規劃。',sourceIndex:1},
  scenario:{title:'為送貨車隊安排充電',prompt:'假設車輛白天頻密行駛、晚上停泊，營運商如何比較？',options:[{label:'利用夜間停泊安排一般充電',impact:'或可利用較長停泊時間，但須確認每輛車次日所需電量及停車場供電容量。'},{label:'增設較高功率充電設施',impact:'可能支援較快周轉，但需比較設備、電網升級和用電成本。'}]},
  quiz:[
    {question:'示意車輛可用電量 60 千瓦時，每公里耗 0.2 千瓦時，簡單估算可行多少公里？',options:['約 300 公里','約 12 公里','約 60 公里'],answer:0,explanation:'60 除以 0.2 等於 300；這是簡化估算，實際受路況、溫度等影響。'},
    {question:'影響實際充電時間的因素是甚麼？',options:['只有充電器外觀','車輛可接受功率、電池狀態及設備供電','只取決於車身顏色'],answer:1,explanation:'充電器、車輛和電池狀況共同限制功率，實際功率也可能隨充電進度變化。'},
    {question:'回生煞車能否回收所有減速能量？',options:['一定可以','回生只在充電站運作','不能，系統存在損耗及運作限制'],answer:2,explanation:'回生可回收部分能量，但摩擦、電力轉換和電池接收能力等限制會造成損耗。'},
    {question:'商用車隊比較車輛時，甚麼做法較合適？',options:['同時考慮路線、載重、充電及成本','只看廣告最高續航','只看一次購車價'],answer:0,explanation:'營運路線、載重與充電條件可能令實際續航和總成本不同。'},
    {question:'選用更高功率的充電設施是否一定有最短等待？',options:['一定，只要標示功率高','不一定，仍受車輛能力、電網及排隊影響','等待時間與充電設施無關'],answer:1,explanation:'設備功率只是其中一項限制，車輛可接受的功率、供電和使用情況也會影響結果。'}
  ],
  sources:[
    {title:'美國能源部：鋰離子電池',url:'https://www.energy.gov/science/articles/charging-development-lithium-ion-batteries',accessed:'2026-12-03'},
    {title:'香港政府：充電及商用車挑戰',url:'https://www.info.gov.hk/gia/general/202610/28/P2026102800314p.htm',accessed:'2026-12-03'},
    {title:'香港政府：電動車路線圖',url:'https://www.info.gov.hk/gia/general/202302/22/P2023022200282p.htm',accessed:'2026-12-03'},
    {title:'美國能源部：電動車部件及運作',url:'https://afdc.energy.gov/vehicles/how-do-all-electric-cars-work',accessed:'2026-12-03'},
    {title:'美國能源部：電動車充電時間及設施',url:'https://afdc.energy.gov/fuels/electricity-stations',accessed:'2026-12-03'},
    {title:'美國能源部：充電設備選擇與充電速度因素（第 30 頁）',url:'https://betterbuildingssolutioncenter.energy.gov/sites/default/files/slides/Selecting%20and%20Connecting%20EV%20Chargers%20-%20Slides.pdf#page=30',accessed:'2026-12-03'}
  ]
};

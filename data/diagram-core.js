Object.assign(window.IndustryDiagrams ||= {}, {
  solar: {
    kind:'flow', title:'陽光點樣變成屋企用嘅電？',
    nodes:[
      [3, '太陽能板', '有日照時，太陽能板把光能轉為直流電，送往逆變器。', '直流 DC'],
      [4, '逆變器', '逆變器把太陽能板輸出的直流電轉為家居電路可用的交流電。', '直流 → 交流'],
      [5, '屋企', '交流電經家居配電進入有需要的電器。圖中是一種簡化供電方式。', '交流 AC']
    ]
  },
  chip: {
    kind:'flow', title:'晶圓點樣變成可用嘅晶片？',
    nodes:[
      [0, '切出晶圓', '矽晶錠切成薄片。晶圓是之後製造電路的基底。'],
      [2, '光刻轉印', '光把圖案轉到光阻上。圖案再用於後續加工，多層電路會重複製作。'],
      [8, '封裝晶粒', '加工完成的晶圓切成晶粒，再用封裝保護晶粒及接通外部電路。']
    ]
  }
});

window.DiagramCoreArt = {
  solar:[
    '<g class="diagram-sun"><circle cx="92" cy="16" r="9" fill="#fbbf24"/><path d="M92 2v3m0 22v4M78 16h-4m32 0h4m-28-8-3-3m22 3 3-3m-22 20-3 3m22-3 3 3" stroke="#eaa616" stroke-width="2"/></g><path d="M25 28h64l9 30H12z" fill="var(--stage-stroke)" stroke="var(--stage-accent)" stroke-width="2"/><path d="M20 43h74M45 29l-5 28m23-28 5 28M52 58v6m-17 0h35" stroke="var(--studio-surface)" stroke-width="2"/>',
    '<rect x="17" y="15" width="86" height="45" rx="9" fill="var(--studio-blue-soft)" stroke="var(--stage-stroke)" stroke-width="3"/><path d="M27 37h20m-20 5h20m8-18v27m11-14q7-11 13 0t14 0" fill="none" stroke="var(--stage-accent)" stroke-width="3" stroke-linecap="round"/><path d="M7 37h10m86 0h10" stroke="var(--stage-stroke)" stroke-width="3"/>',
    '<path d="M31 34h58v30H31z" fill="var(--studio-blue-soft)" stroke="var(--stage-stroke)" stroke-width="3"/><path d="M22 37l38-24 38 24" fill="none" stroke="var(--stage-stroke)" stroke-width="5" stroke-linejoin="round"/><path class="diagram-house-light" d="M41 42h15v13H41zM67 42h13v13H67z" stroke="var(--stage-stroke)" stroke-width="2"/><path d="M51 64h18" stroke="var(--stage-accent)" stroke-width="3"/>'
  ],
  chip:[
    '<ellipse cx="60" cy="36" rx="43" ry="23" fill="var(--stage-wafer)" stroke="var(--stage-stroke)" stroke-width="2"/><path d="M21 30h78M23 42h74M39 17v35m20-39v46m21-41v35" fill="none" stroke="var(--stage-bg)" stroke-width="2"/>',
    '<path d="M20 15h80" stroke="var(--stage-stroke)" stroke-width="8"/><path d="M34 25v19m26-19v19m26-19v19" stroke="var(--stage-uv)" stroke-width="5" stroke-linecap="round"/><path d="M17 51h86v12H17z" fill="var(--stage-wafer)"/><path d="M17 46h19v5H17zm36 0h15v5H53zm32 0h18v5H85z" fill="var(--stage-photoresist)"/>',
    '<path d="M29 21h62v43H29z" fill="var(--stage-stroke)"/><rect x="41" y="30" width="38" height="25" rx="4" fill="var(--stage-accent)"/><path d="M17 29h12m-12 9h12m-12 9h12m-12 9h12m62-27h12m-12 9h12m-12 9h12m-12 9h12" stroke="var(--stage-copper)" stroke-width="4"/>'
  ]
};

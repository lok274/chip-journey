(() => {
  const symbols = {
    material: '<circle cx="200" cy="104" r="49" fill="#d8e9fb" stroke="#4d87b6" stroke-width="4"/><path d="M177 109l14-25 17 25 15-23" fill="none" stroke="#4d87b6" stroke-width="5"/>',
    wafer: '<ellipse cx="200" cy="110" rx="120" ry="60" fill="#d9edf8" stroke="#5891b7" stroke-width="4"/><path d="M120 84h160M88 107h224M110 132h180" stroke="#7aaac9" stroke-width="2"/>',
    cell: '<rect x="96" y="61" width="208" height="96" rx="8" fill="#5593c2"/><path d="M96 93h208M96 126h208M150 61v96M200 61v96M250 61v96" stroke="#e9f5ff" stroke-width="3"/><circle cx="330" cy="51" r="20" fill="#f6c86c"/><path d="M318 73l-26 22M332 79l-25 23" stroke="#dfa63b" stroke-width="3"/>',
    module: '<path d="M93 63h214l-19 102H75z" fill="#3f81b4" stroke="#1e5e91" stroke-width="4"/><path d="M146 63l-14 102M201 63l-12 102M255 63l-10 102M87 111h210" stroke="#b6def5" stroke-width="3"/>',
    inverter: '<rect x="105" y="60" width="78" height="99" rx="9" fill="#4b90be"/><rect x="217" y="60" width="78" height="99" rx="9" fill="#6cbba9"/><path d="M183 109h34m-8-8 8 8-8 8" stroke="#456f8e" stroke-width="4" fill="none"/><text x="144" y="119" fill="white" font-size="23" text-anchor="middle">DC</text><text x="256" y="119" fill="white" font-size="23" text-anchor="middle">AC</text>',
    grid: '<path d="M90 150l55-64 55 64z" fill="#d9e9f9" stroke="#6293b9" stroke-width="4"/><rect x="112" y="132" width="65" height="36" fill="#d9e9f9" stroke="#6293b9" stroke-width="4"/><rect x="240" y="75" width="61" height="88" rx="8" fill="#70b8aa"/><path d="M178 145h62M271 88v18m-10-9h20" stroke="#4f8191" stroke-width="4"/>',
    materials: '<circle cx="142" cy="111" r="39" fill="#d4e8fb" stroke="#6e9dc2" stroke-width="3"/><circle cx="255" cy="111" r="39" fill="#d2eee8" stroke="#5aa897" stroke-width="3"/><text x="142" y="117" text-anchor="middle" font-size="20" fill="#366b93">＋</text><text x="255" y="117" text-anchor="middle" font-size="20" fill="#287d6d">−</text>',
    coating: '<rect x="73" y="132" width="254" height="26" rx="5" fill="#a5b8ca"/><path d="M112 132V99h175v33" fill="#66a6cc"/><rect x="164" y="65" width="72" height="24" rx="5" fill="#477da3"/><path d="M200 89v10" stroke="#477da3" stroke-width="5"/>',
    assembly: '<rect x="99" y="60" width="202" height="100" rx="15" fill="#dcebf7" stroke="#598cad" stroke-width="4"/><path d="M125 81h150M125 99h150M125 117h150M125 135h150" stroke="#65ae9e" stroke-width="8"/>',
    formation: '<rect x="139" y="58" width="122" height="110" rx="12" fill="#62aaa2" stroke="#39827b" stroke-width="4"/><path d="M176 115l16 16 36-41" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>',
    pack: '<rect x="75" y="60" width="250" height="110" rx="13" fill="#d6e8f5" stroke="#5e91b5" stroke-width="4"/><g fill="#5ca997"><rect x="91" y="78" width="42" height="74" rx="5"/><rect x="145" y="78" width="42" height="74" rx="5"/><rect x="199" y="78" width="42" height="74" rx="5"/><rect x="253" y="78" width="42" height="74" rx="5"/></g>',
    drive: '<rect x="73" y="78" width="87" height="65" rx="8" fill="#65a99d"/><circle cx="266" cy="111" r="48" fill="#d8e9fa" stroke="#5187af" stroke-width="5"/><path d="M160 110h54m-9-8 9 8-9 8M266 87v48M242 111h48" fill="none" stroke="#4f87aa" stroke-width="4"/>',
    regeneration: '<rect x="44" y="84" width="48" height="52" rx="6" fill="#70b6a8" stroke="#438e84" stroke-width="3"/><circle cx="200" cy="110" r="44" fill="#d8e9fa" stroke="#5187af" stroke-width="5"/><circle cx="344" cy="110" r="28" fill="#d8e9fa" stroke="#5187af" stroke-width="5"/><path d="M155 110H100m8-8-8 8 8 8M311 110h-60m8-8-8 8 8 8" fill="none" stroke="#42a995" stroke-width="5"/><path d="M192 89l-10 25h20l-7 21 27-32h-19l8-14z" fill="#4a91b9"/><text x="68" y="155" text-anchor="middle" fill="#547189" font-size="12">電池</text><text x="200" y="170" text-anchor="middle" fill="#547189" font-size="12">電機</text><text x="344" y="155" text-anchor="middle" fill="#547189" font-size="12">車輪</text>',
    recycling: '<path d="M130 86a70 70 0 0 1 120-20l10 17M270 130a70 70 0 0 1-120 20l-10-17" fill="none" stroke="#42a995" stroke-width="9" stroke-linecap="round"/><path d="M250 65l10 18-20 0M150 152l-10-19 20 1" fill="#42a995"/><rect x="173" y="72" width="54" height="76" rx="8" fill="#78b7d3"/>',
    discover: '<circle cx="194" cy="111" r="54" fill="#dceafa" stroke="#668cb5" stroke-width="4"/><circle cx="194" cy="111" r="23" fill="#b5a4df"/><circle cx="194" cy="111" r="9" fill="#694aad"/><path d="M238 72l30-24M238 150l30 24" stroke="#946ec4" stroke-width="5"/>',
    preclinical: '<path d="M170 57h60m-47 0v45l-35 48q-10 17 10 17h84q20 0 10-17l-35-48V57" fill="#dceafa" stroke="#668cb5" stroke-width="4"/><path d="M163 141h74l17 23h-108z" fill="#afcfee"/><circle cx="185" cy="139" r="5" fill="#9076bd"/><circle cx="210" cy="150" r="5" fill="#9076bd"/>',
    clinical: '<circle cx="137" cy="84" r="19" fill="#b5a4df"/><circle cx="199" cy="78" r="23" fill="#80a9d4"/><circle cx="263" cy="84" r="19" fill="#b5a4df"/><path d="M104 156c0-35 20-48 33-48s33 13 33 48M164 156c0-39 21-52 35-52s35 13 35 52M230 156c0-35 20-48 33-48s33 13 33 48" fill="#dceafa" stroke="#668cb5" stroke-width="3"/>',
    review: '<rect x="133" y="57" width="134" height="119" rx="9" fill="#e1ecf8" stroke="#668cb5" stroke-width="4"/><path d="M156 91h84M156 112h84M156 133h55" stroke="#7f9fbf" stroke-width="5"/><circle cx="240" cy="145" r="18" fill="#b7a1df" stroke="#7e64ae" stroke-width="3"/>',
    manufacture: '<path d="M96 172v-60l55-31v31l55-31v31l55-31v91z" fill="#dceafa" stroke="#668cb5" stroke-width="4"/><rect x="118" y="135" width="23" height="20" fill="#9bbadd"/><rect x="173" y="135" width="23" height="20" fill="#9bbadd"/><rect x="228" y="135" width="23" height="20" fill="#9bbadd"/>',
    monitor: '<path d="M200 58l62 21v41c0 33-24 49-62 61-38-12-62-28-62-61V79z" fill="#dceafa" stroke="#668cb5" stroke-width="4"/><path d="M157 124h24l11-20 13 31 11-19h25" fill="none" stroke="#708ac6" stroke-width="5"/>',
    sunshine: '<circle cx="300" cy="65" r="25" fill="#f6c86c"/><path d="M108 95h151l-13 67H95z" fill="#478db7" stroke="#396e91" stroke-width="4"/><path d="M145 95l-10 67m47-67-9 67m47-67-8 67M103 128h150" stroke="#d9eff9" stroke-width="3"/>',
    wind: '<path d="M200 96v73" stroke="#668ca9" stroke-width="8"/><circle cx="200" cy="94" r="11" fill="#5585a3"/><path d="M200 86l-12-44 17-1zM210 97l43 14-7 14zM193 101l-30 34-12-13z" fill="#83afc8"/><path d="M86 72h51M75 90h46" stroke="#b6cedc" stroke-width="4" stroke-linecap="round"/>',
    hydro: '<path d="M80 96q30-13 60 0t60 0t60 0t60 0v68H80z" fill="#b4dff1"/><circle cx="220" cy="125" r="30" fill="#659fc3" stroke="#3e799d" stroke-width="4"/><path d="M220 98v54m-27-27h54m-46-19 38 38m0-38-38 38" stroke="#e1f1f7" stroke-width="3"/>',
    geothermal: '<path d="M80 105h240v65H80z" fill="#e9d2b5"/><path d="M102 140q27-18 54 0t54 0t54 0" fill="none" stroke="#da9370" stroke-width="5"/><path d="M170 153V80h70v52" fill="none" stroke="#678dad" stroke-width="7"/><path d="M180 69q-10-11 0-20m25 20q-10-11 0-20m25 20q-10-11 0-20" fill="none" stroke="#b8c8d5" stroke-width="4"/>',
    powergrid: '<path d="M89 164h222M125 164l35-96h80l35 96M160 69l-20 95m100-95 20 95M138 120h124M149 93h102" fill="none" stroke="#6089a4" stroke-width="5"/><path d="M80 78h240" stroke="#9ab8c8" stroke-width="4"/>',
    balance: '<rect x="94" y="64" width="212" height="113" rx="10" fill="#e0ecf7" stroke="#668cb5" stroke-width="4"/><path d="M115 145l36-24 28 10 30-39 29 14 45-25" fill="none" stroke="#4ba78e" stroke-width="6"/><circle cx="151" cy="121" r="5" fill="#4ba78e"/><circle cx="209" cy="92" r="5" fill="#4ba78e"/>',
    deposit: '<path d="M103 89l97-45 97 45zM118 98h164v65H118z" fill="#d8e8f4" stroke="#6085a5" stroke-width="4"/><path d="M151 101v59m49-59v59m49-59v59M104 166h192" stroke="#6085a5" stroke-width="5"/><circle cx="200" cy="76" r="13" fill="#b69251"/>',
    credit: '<rect x="74" y="84" width="95" height="68" rx="8" fill="#d8e8f4" stroke="#6085a5" stroke-width="3"/><rect x="233" y="84" width="95" height="68" rx="8" fill="#e8e0ca" stroke="#b69251" stroke-width="3"/><path d="M170 101h62m-8-7 8 7-8 7M230 134h-61m8-7-8 7 8 7" fill="none" stroke="#6e8fa3" stroke-width="4"/>',
    payment: '<rect x="78" y="78" width="100" height="74" rx="9" fill="#d8e8f4" stroke="#6085a5" stroke-width="4"/><rect x="224" y="78" width="100" height="74" rx="9" fill="#e8e0ca" stroke="#b69251" stroke-width="4"/><path d="M179 115h44m-9-9 9 9-9 9" fill="none" stroke="#6e8fa3" stroke-width="4"/>',
    insurance: '<path d="M200 53l61 22v42c0 32-24 48-61 60-37-12-61-28-61-60V75z" fill="#e8e0ca" stroke="#b69251" stroke-width="4"/><path d="M174 113h52M200 87v52" stroke="#a37c3d" stroke-width="5"/>',
    markets: '<rect x="88" y="69" width="224" height="104" rx="9" fill="#e2edf6" stroke="#789bb4" stroke-width="4"/><path d="M110 148l35-31 35 15 35-45 35 14 40-23" fill="none" stroke="#a68547" stroke-width="5"/><circle cx="180" cy="132" r="5" fill="#a68547"/>',
    oversight: '<rect x="120" y="57" width="160" height="121" rx="9" fill="#e6edf4" stroke="#789bb4" stroke-width="4"/><path d="M144 90h108m-108 25h108m-108 25h65" stroke="#88a6ba" stroke-width="5"/><circle cx="250" cy="150" r="23" fill="#e8d9b5" stroke="#a68547" stroke-width="4"/>'
  };
  const beforeSymbols = {
    material: '<path d="M108 148l35-72 36 29 31-51 74 94z" fill="#d6c4a4" stroke="#9e8a70" stroke-width="4"/><path d="M164 132l22-28 22 28" fill="none" stroke="#9e8a70" stroke-width="3"/>',
    wafer: symbols.material,
    cell: symbols.wafer,
    module: '<g fill="#75abd0" stroke="#4c82ae" stroke-width="3"><rect x="98" y="74" width="55" height="55" rx="4"/><rect x="172" y="74" width="55" height="55" rx="4"/><rect x="246" y="74" width="55" height="55" rx="4"/></g>',
    inverter: '<rect x="119" y="69" width="162" height="90" rx="8" fill="#5593c2"/><path d="M173 69v90m54-90v90M119 114h162" stroke="#d5edfa" stroke-width="3"/><text x="200" y="190" text-anchor="middle" fill="#55738f" font-size="16">DC</text>',
    grid: symbols.inverter,
    materials: '<g fill="#d5e6f5" stroke="#6e9dc2" stroke-width="3"><circle cx="125" cy="102" r="25"/><circle cx="200" cy="102" r="25"/><circle cx="275" cy="102" r="25"/></g>',
    coating: symbols.materials,
    assembly: '<rect x="98" y="78" width="205" height="14" rx="4" fill="#65a9cc"/><rect x="98" y="105" width="205" height="14" rx="4" fill="#e2d6b9"/><rect x="98" y="132" width="205" height="14" rx="4" fill="#65ae9e"/>',
    formation: symbols.assembly,
    pack: '<g fill="#70b6a8" stroke="#438e84" stroke-width="3"><rect x="80" y="79" width="50" height="72" rx="6"/><rect x="143" y="79" width="50" height="72" rx="6"/><rect x="206" y="79" width="50" height="72" rx="6"/><rect x="269" y="79" width="50" height="72" rx="6"/></g>',
    drive: symbols.pack,
    regeneration: symbols.drive,
    recycling: symbols.pack,
    discover: '<circle cx="130" cy="109" r="21" fill="#dceafa" stroke="#668cb5" stroke-width="3"/><circle cx="200" cy="109" r="21" fill="#dceafa" stroke="#668cb5" stroke-width="3"/><circle cx="270" cy="109" r="21" fill="#dceafa" stroke="#668cb5" stroke-width="3"/>',
    preclinical: symbols.discover,
    clinical: symbols.preclinical,
    review: symbols.clinical,
    manufacture: symbols.review,
    monitor: symbols.manufacture,
    sunshine: symbols.module,
    wind: '<path d="M85 81h190M111 111h205M78 142h170" stroke="#85b7c8" stroke-width="7" stroke-linecap="round"/>',
    hydro: '<path d="M75 90q30-15 60 0t60 0t60 0t60 0M75 119q30-15 60 0t60 0t60 0t60 0M75 148q30-15 60 0t60 0t60 0t60 0" fill="none" stroke="#81bbd5" stroke-width="7"/>',
    geothermal: '<path d="M80 105h240v65H80z" fill="#e9d2b5"/><path d="M102 140q27-18 54 0t54 0t54 0" fill="none" stroke="#da9370" stroke-width="5"/>',
    powergrid: '<circle cx="120" cy="110" r="35" fill="#f5d285"/><path d="M200 66v90m-26-55 26-35 26 35M260 91h45v58h-45z" fill="#c3e6df" stroke="#5c9b91" stroke-width="4"/>',
    balance: '<circle cx="125" cy="103" r="29" fill="#f5d285"/><path d="M220 95v69M220 95l-30-30m30 30 37-25m-37 25 10 44" stroke="#80a9c0" stroke-width="5"/>',
    deposit: '<rect x="125" y="82" width="150" height="82" rx="12" fill="#e8e0ca" stroke="#b69251" stroke-width="4"/><circle cx="217" cy="123" r="7" fill="#9c7e48"/>',
    credit: '<path d="M103 89l97-45 97 45zM118 98h164v65H118z" fill="#d8e8f4" stroke="#6085a5" stroke-width="4"/><path d="M151 101v59m49-59v59m49-59v59" stroke="#6085a5" stroke-width="5"/>',
    payment: '<rect x="133" y="80" width="134" height="78" rx="9" fill="#d8e8f4" stroke="#6085a5" stroke-width="4"/><path d="M133 105h134" stroke="#6085a5" stroke-width="7"/>',
    insurance: '<circle cx="200" cy="84" r="22" fill="#c7dcea"/><path d="M151 159c0-38 24-51 49-51s49 13 49 51" fill="#e2edf6" stroke="#789bb4" stroke-width="4"/>',
    markets: '<rect x="102" y="82" width="86" height="72" rx="8" fill="#d8e8f4" stroke="#6085a5" stroke-width="3"/><rect x="213" y="82" width="86" height="72" rx="8" fill="#e8e0ca" stroke="#b69251" stroke-width="3"/>',
    oversight: '<rect x="133" y="64" width="134" height="105" rx="9" fill="#e6edf4" stroke="#789bb4" stroke-width="4"/><path d="M154 92h92m-92 24h92m-92 24h64" stroke="#88a6ba" stroke-width="5"/>'
  };
  function picture(step, done, showBadge = true) {
    const shape = (done ? step.visual.afterSvg : step.visual.beforeSvg) || (done ? symbols : beforeSymbols)[step.visual.kind] || symbols.material;
    const accent = done && showBadge ? '<circle cx="330" cy="170" r="18" fill="#2c9d85"/><path d="M320 170l7 7 12-15" fill="none" stroke="white" stroke-width="4" stroke-linecap="round"/>' : '';
    return `<svg viewBox="0 0 400 220" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><g data-scene>${shape}</g>${accent}</svg>`;
  }

  const processShapes = {
    person: '<circle cx="16" cy="9" r="5"/><path d="M6 28v-2a10 10 0 0 1 20 0v2z"/>',
    group: '<circle cx="16" cy="8" r="4"/><circle cx="5" cy="12" r="2.5"/><circle cx="27" cy="12" r="2.5"/><path d="M9 28v-5a7 7 0 0 1 14 0v5zM2 25v-4a4 4 0 0 1 5-4m23 8v-4a4 4 0 0 0-5-4"/>',
    chat: '<path d="M3 5h26v17H16l-7 6v-6H3zM9 11h14M9 16h10"/>',
    file: '<path d="M7 3h12l6 6v20H7zM19 3v7h6M11 15h10m-10 5h10m-10 5h7"/>',
    list: '<rect x="5" y="4" width="22" height="24" rx="2"/><path d="M9 10h2m3 0h9M9 16h2m3 0h9M9 22h2m3 0h9"/>',
    checked: '<rect x="5" y="4" width="22" height="24" rx="2"/><path d="m9 17 4 4 10-10"/>',
    report: '<path d="M5 3h15l7 7v19H5zM20 3v8h7M9 23v2m6-6v6m6-9v9"/>',
    chart: '<path d="M4 4v24h24M8 22l6-7 5 3 9-10M23 8h5v5"/>',
    compare: '<path d="M4 28h24M7 24V14h6v10M19 24V6h6v18"/>',
    target: '<circle cx="16" cy="16" r="12"/><circle cx="16" cy="16" r="7"/><circle cx="16" cy="16" r="2"/>',
    code: '<rect x="3" y="5" width="26" height="22" rx="2"/><path d="m10 12-4 4 4 4m12-8 4 4-4 4m-4-9-4 10"/>',
    screen: '<rect x="3" y="4" width="26" height="18" rx="2"/><path d="M16 22v6m-7 0h14M8 9h16M8 13h9"/>',
    table: '<rect x="3" y="5" width="26" height="22" rx="2"/><path d="M3 12h26M3 19h26M12 5v22m8-22v22"/>',
    data: '<path d="M4 8h7m6-3h10m-6 10h8M4 16h10m-5 9h13m4 2h3M3 24h2m24-14h1"/>',
    model: '<path d="M7 7l10 8-10 10m10-10 9-8m-9 8 9 10"/><circle cx="6" cy="6" r="3" fill="#e7f2fc"/><circle cx="6" cy="26" r="3" fill="#e7f2fc"/><circle cx="17" cy="15" r="3" fill="#e7f2fc"/><circle cx="26" cy="6" r="3" fill="#e7f2fc"/><circle cx="26" cy="26" r="3" fill="#e7f2fc"/>',
    shield: '<path d="M16 3l11 4v8c0 8-5 12-11 15C10 27 5 23 5 15V7z"/><path d="m10 16 4 4 8-9"/>',
    lock: '<rect x="6" y="14" width="20" height="14" rx="3"/><path d="M10 14V9a6 6 0 0 1 12 0v5m-6 5v4"/>',
    alert: '<path d="M16 4l13 23H3zM16 12v7m0 4v1"/>',
    key: '<circle cx="9" cy="10" r="6"/><path d="m14 14 13 13m-5-5 4-4m-1 7 4-4"/>',
    phone: '<rect x="9" y="2" width="14" height="28" rx="3"/><path d="M13 6h6m-4 19h2"/>',
    router: '<rect x="3" y="16" width="26" height="9" rx="2"/><path d="M8 16V8m16 8V8M7 21h1m4 0h1m4 0h1M11 7q5-4 10 0m-13-3q8-6 16 0"/>',
    packets: '<rect x="3" y="6" width="11" height="8" rx="2"/><rect x="18" y="6" width="11" height="8" rx="2"/><rect x="3" y="18" width="11" height="8" rx="2"/><rect x="18" y="18" width="11" height="8" rx="2"/>',
    signal: '<path d="M3 16h6l3-8 5 16 5-13 3 5h4"/>',
    route: '<circle cx="6" cy="6" r="3"/><circle cx="26" cy="26" r="3"/><path d="M9 6h12a5 5 0 0 1 0 10H10a5 5 0 0 0 0 10h13"/>',
    dispatch: '<path d="M2 16h10m0 0 11-10m-11 10 11 10m-3-20h7v7m-7 13h7v-7"/>',
    circuit: '<rect x="4" y="4" width="24" height="24" rx="3"/><path d="M8 11h6l3 5h7M8 21h5l3-4"/><circle cx="8" cy="11" r="1.7" fill="#e7f2fc"/><circle cx="8" cy="21" r="1.7" fill="#e7f2fc"/><circle cx="24" cy="16" r="1.7" fill="#e7f2fc"/>',
    chip: '<rect x="8" y="8" width="16" height="16" rx="2"/><path d="M12 4v4m8-4v4m-8 16v4m8-4v4M4 12h4m-4 8h4m16-8h4m-4 8h4m-16-9h6v6h-6z"/>',
    tools: '<path d="M25 4a7 7 0 0 0-9 9L4 25l3 3 12-12a7 7 0 0 0 9-9l-4 4-3-3z"/>',
    robot: '<path d="M5 28h22M9 28v-7l8-12 7 6m-2-3 4-4m-1 7 4 2"/><circle cx="17" cy="9" r="3" fill="#e7f2fc"/>',
    position: '<path d="M16 27s9-10 9-16A9 9 0 0 0 7 11c0 6 9 16 9 16z"/><circle cx="16" cy="11" r="3"/>',
    plane: '<path d="m16 3 3 9 10 5v3l-10-2v6l4 3v2l-7-2-7 2v-2l4-3v-6L3 20v-3l10-5z"/>',
    orbit: '<circle cx="16" cy="16" r="7"/><ellipse cx="16" cy="16" rx="14" ry="10" transform="rotate(-38 16 16)"/><circle cx="27" cy="10" r="2.8" fill="#e7f2fc"/>',
    satellite: '<path d="m5 9 7-6 4 5-7 6zm15 15 7-6 4 5-7 6zM14 12l5-4 5 6-5 4zM10 13l5 5m5-2 4 4M12 27q6-1 7-7m-10 3q4-1 5-5"/>',
    dish: '<path d="M4 5a17 17 0 0 0 23 23zM13 15l10-9m-3-3q7 0 8 7m-1-9q5 1 6 6M15 26l-3 4m-3 0h9"/>',
    particles: '<circle cx="7" cy="8" r="3"/><circle cx="19" cy="6" r="3"/><circle cx="25" cy="15" r="3"/><circle cx="14" cy="19" r="3"/><circle cx="6" cy="24" r="3"/><circle cx="24" cy="26" r="3"/>',
    molecules: '<path d="m9 11 7 5 8-7m-8 7 1 9"/><circle cx="6" cy="9" r="3.5" fill="#e7f2fc"/><circle cx="16" cy="16" r="4.5" fill="#e7f2fc"/><circle cx="26" cy="7" r="3.5" fill="#e7f2fc"/><circle cx="17" cy="26" r="3.5" fill="#e7f2fc"/>',
    layers: '<path d="m3 11 13-6 13 6-13 6zM3 17l13 6 13-6M3 23l13 6 13-6"/>',
    meter: '<path d="M3 24v-3a13 13 0 0 1 26 0v3zM8 19l1-3m7-6v3m7 3 1 3m-8 2 6-8"/><circle cx="16" cy="21" r="1.4"/>',
    drop: '<path d="M16 3C12 10 5 16 5 21a11 11 0 0 0 22 0c0-5-7-11-11-18zM9 21a7 7 0 0 0 5 5"/>',
    rawWater: '<path d="M16 3C12 10 5 16 5 21a11 11 0 0 0 22 0c0-5-7-11-11-18zM13 14h1m4 3h1m-9 4h1m4 4h1m5-4h1"/>',
    reservoir: '<path d="M4 9h24v18H4zM6 17q5-4 10 0t10 0M6 22q5-4 10 0t10 0M10 9V4h12v5"/>',
    pipe: '<path d="M3 9h16v7h10v7H12v-7H3zM5 7v11m22-4v10"/>',
    tap: '<path d="M3 17h6v-5h12a7 7 0 0 1 7 7v3h-6v-2a2 2 0 0 0-2-2h-7v5H3zM15 7v5m-4-5h8m5 18v3"/>',
    filter: '<path d="M3 6h26L19 17v8l-6 4V17zM8 11h16m-12 4h8"/>',
    power: '<path d="M18 2 6 18h9l-1 12 12-17h-9z"/>',
    tower: '<path d="M6 29 12 4h8l6 25M8 16h16M10 9h12M8 19l17 7m-1-7-17 7M5 16h22"/>',
    building: '<path d="M4 28V12l8-6v6l8-6v6l8-6v22zM8 23v-4m6 4v-4m6 4v-4m5 4v-4"/>',
    house: '<path d="m2 15 14-11 14 11M6 13v15h20V13M13 28v-9h6v9"/>',
    coil: '<path d="M4 4v24m24-24v24M10 4v24m12-24v24M10 8q-7 0-7 4t7 4q-7 0-7 4t7 4m12-16q7 0 7 4t-7 4q7 0 7 4t-7 4M14 4v24m4-24v24"/>',
    flask: '<path d="M11 3h10m-8 0v9L6 24a3 3 0 0 0 3 5h14a3 3 0 0 0 3-5l-7-12V3M10 21h12"/>',
    bottles: '<path d="M5 8h8v4l2 3v14H3V15l2-3zm14-5h8v8l2 3v15H17V14l2-3zM4 20h10m4-2h10"/>',
    box: '<path d="M4 8h24v20H4zM4 8l4-4h16l4 4M13 8v8h6V8"/>',
    truck: '<path d="M3 8h16v14H3zM19 12h6l5 6v4H19"/><circle cx="9" cy="24" r="3" fill="#e7f2fc"/><circle cx="25" cy="24" r="3" fill="#e7f2fc"/>',
    bin: '<path d="M8 9l2 19h12l2-19M5 9h22M12 9V5h8v4m-4 4v11"/>',
    bins: '<path d="M4 11l1 16h8l1-16m-12 0h14M18 11l1 16h8l1-16m-12 0h14M8 7h3m10 0h5m-17 8v7m14-7v7"/>',
    reuse: '<path d="M5 15a11 11 0 0 1 19-7l3 4m-6-1 6 1 1-6m-1 11a11 11 0 0 1-19 7l-3-4m6 1-6-1-1 6"/>',
    leaf: '<path d="M6 25C4 11 14 5 29 4c-1 15-7 26-21 23m-4 2L23 10"/>',
    coins: '<circle cx="12" cy="13" r="8"/><circle cx="21" cy="21" r="8"/><path d="M12 9v7m9 1v8"/>',
    card: '<rect x="3" y="6" width="26" height="20" rx="3"/><path d="M3 12h26m-21 8h7"/>',
    book: '<path d="M16 8C12 5 8 4 3 5v21c5-1 9 0 13 3 4-3 8-4 13-3V5c-5-1-9 0-13 3zm0 0v21M7 10l5 1m8 0 5-1m-18 7 5 1m8 0 5-1"/>',
    scale: '<path d="M16 3v24m-7 1h14M5 8h22M7 8 2 20h10L7 8zm18 0-5 12h10L25 8z"/>',
    clinic: '<path d="M5 28V7h22v21M2 28h28M16 10v9m-4.5-4.5h9M13 28v-5h6v5"/>',
    field: '<path d="M3 8h26v16H3zM16 8v16M3 14h5v4H3m26-4h-5v4h5"/><circle cx="16" cy="16" r="3"/>',
    ball: '<circle cx="16" cy="16" r="12"/><path d="m16 10 5 4-2 6h-6l-2-6zm0 0V4m5 10 7-2m-9 8 4 5m-10-5-4 5m2-11-7-2"/>',
    megaphone: '<path d="M4 12h6l15-8v24l-15-8H4zm6 8 4 9h5l-4-7m12-7h3"/>',
    flag: '<path d="M7 29V4h18l-4 5 4 5H7"/>'
  };

  const processPairs = {
    software: ['chat:list', 'file:code', 'data:table', 'table:model', 'model:report', 'screen:chart'],
    cybersecurity: ['target:shield', 'screen:list', 'person:lock', 'signal:alert', 'alert:shield', 'alert:screen'],
    networks: ['phone:router', 'file:packets', 'packets:route', 'router:signal', 'packets:chat', 'signal:report'],
    electronics: ['chat:list', 'list:circuit', 'circuit:layers', 'layers:chip', 'chip:code', 'chip:meter'],
    robotics: ['box:list', 'position:signal', 'signal:screen', 'screen:robot', 'robot:target', 'alert:shield'],
    aerospace: ['signal:plane', 'plane:target', 'list:satellite', 'satellite:orbit', 'satellite:dish', 'satellite:report'],
    materials: ['chat:list', 'particles:layers', 'file:layers', 'layers:meter', 'layers:report', 'layers:box'],
    sensors: ['chat:target', 'meter:signal', 'signal:screen', 'meter:compare', 'meter:report', 'report:screen'],
    education: ['person:list', 'list:target', 'target:book', 'book:group', 'file:report', 'report:book'],
    healthcare: ['group:shield', 'person:clinic', 'file:report', 'list:chat', 'clinic:person', 'clinic:checked'],
    fintech: ['chat:screen', 'person:lock', 'card:file', 'file:checked', 'signal:alert', 'screen:report'],
    legal: ['chat:file', 'data:list', 'file:book', 'book:file', 'chat:scale', 'file:checked'],
    accounting: ['coins:file', 'file:table', 'table:compare', 'table:report', 'report:checked', 'report:chart'],
    insurance: ['group:shield', 'shield:file', 'file:checked', 'alert:shield', 'shield:dispatch', 'list:shield'],
    property: ['person:house', 'position:file', 'list:coins', 'file:building', 'file:key', 'building:tools'],
    electricity: ['building:power', 'coil:tower', 'tower:house', 'chart:compare', 'alert:tools', 'power:meter'],
    water: ['rawWater:reservoir', 'rawWater:drop', 'reservoir:tap', 'drop:pipe', 'rawWater:filter', 'meter:report'],
    chemicals: ['bottles:list', 'bottles:flask', 'particles:molecules', 'flask:filter', 'bottles:truck', 'box:bins'],
    waste: ['box:reuse', 'bin:bins', 'truck:bins', 'bins:box', 'bin:leaf', 'bin:truck'],
    sports: ['group:field', 'field:shield', 'person:ball', 'ball:flag', 'ball:screen', 'table:group'],
    advertising: ['group:list', 'list:target', 'target:chat', 'chat:dispatch', 'megaphone:chart', 'table:report'],
    solar: ['particles:layers', 'layers:layers', 'layers:circuit', 'circuit:layers', 'power:signal', 'power:house'],
    renewable: ['power:power', 'signal:power', 'drop:power', 'signal:power', 'power:house', 'chart:meter'],
    environment: ['meter:report', 'bins:bin', 'rawWater:drop', 'filter:signal', 'bin:bins', 'table:report'],
    'agriculture-food': ['leaf:list', 'leaf:leaf', 'leaf:box', 'box:checked', 'box:truck', 'box:report'],
    ev: ['particles:layers', 'layers:layers', 'layers:box', 'power:meter', 'box:circuit', 'power:motor', 'motor:power', 'box:bins'],
    construction: ['chat:list', 'list:model', 'file:box', 'layers:building', 'building:checked', 'tools:report'],
    logistics: ['list:route', 'box:checked', 'box:building', 'box:route', 'file:checked', 'truck:box'],
    biopharma: ['file:list', 'file:report', 'table:report', 'report:checked', 'list:checked', 'signal:report'],
    'medical-devices': ['chat:list', 'list:model', 'screen:report', 'report:checked', 'file:checked', 'alert:report'],
    tourism: ['position:route', 'plane:file', 'list:key', 'file:key', 'position:flag', 'chat:report'],
    retail: ['person:list', 'list:box', 'box:table', 'box:screen', 'card:box', 'box:checked'],
    media: ['chat:list', 'list:table', 'screen:screen', 'screen:file', 'file:dispatch', 'chat:report'],
    'food-service': ['list:book', 'box:checked', 'box:bins', 'box:checked', 'box:person', 'bin:report'],
    fashion: ['list:file', 'particles:layers', 'layers:layers', 'layers:cloth', 'box:person', 'cloth:reuse'],
    finance: ['coins:building', 'file:table', 'card:checked', 'file:shield', 'coins:chart', 'file:report']
  };
  const specialShapes = {
    motor: '<circle cx="16" cy="16" r="11"/><path d="M9 20v-8l7 6 7-6v8M3 12H1m2 8H1m28-8h2m-2 8h2"/>',
    cloth: '<path d="M11 4 3 10l5 7 4-2v13h14V15l4 2 2-7-8-6c-2 5-11 5-13 0z"/>',
    packet: '<path d="M7 10h18v12H7zM8 14h6m-6 4h13"/>'
  };
  const operationModes = {
    software:'collect build sort build scan move',
    cybersecurity:'build scan scan scan move scan',
    networks:'move split move move join scan',
    electronics:'collect build build join move scan',
    robotics:'collect scan build move scan scan',
    aerospace:'change change build move move scan',
    materials:'collect join change scan scan move',
    sensors:'collect scan change scan scan move',
    solar:'sort split build join change move',
    renewable:'change change change change move scan',
    environment:'scan sort change change sort scan',
    'agriculture-food':'collect change sort join move scan',
    ev:'join change join scan join move move sort',
    construction:'collect build move join scan scan',
    logistics:'collect build move move scan move',
    biopharma:'collect scan collect scan scan scan',
    'medical-devices':'collect build scan scan scan scan',
    education:'collect collect build move scan build',
    healthcare:'move move scan collect move scan',
    tourism:'collect move build scan move scan',
    retail:'collect sort move move move scan',
    media:'collect build build join move scan',
    'food-service':'collect scan sort change move scan',
    fashion:'build join change join move change',
    finance:'move build move scan move scan',
    fintech:'collect scan move scan scan scan',
    legal:'collect sort scan build collect scan',
    accounting:'collect sort scan join scan scan',
    insurance:'join scan scan scan split scan',
    property:'collect scan build join move scan',
    electricity:'change move move scan scan scan',
    water:'move change move move sort scan',
    chemicals:'sort change change sort move sort',
    waste:'sort sort move change change move',
    sports:'collect scan change build move scan',
    advertising:'collect build build move move scan'
  };

  const escapeLabel = value => String(value).replace(/[&<>]/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;'}[char]));

  function processLabel(x, text, ink) {
    const characters = [...text];
    const split = characters.length > 8 ? Math.ceil(characters.length / 2) : characters.length;
    const first = escapeLabel(characters.slice(0, split).join(''));
    const second = escapeLabel(characters.slice(split).join(''));
    const lines = second ? `<tspan x="${x}" dy="-12">${first}</tspan><tspan x="${x}" dy="20">${second}</tspan>` : first;
    return `<text x="${x}" y="187" text-anchor="middle" fill="${ink}" font-size="${characters.length > 18 ? 14 : 17}" font-weight="600">${lines}</text>`;
  }

  const clamp = value => Math.min(1, Math.max(0, value));
  const span = (value, start, end) => clamp((value - start) / (end - start));
  const lerp = (start, end, fraction) => start + (end - start) * fraction;
  const ink = 'var(--stage-stroke)';
  const outputInk = 'var(--studio-success)';

  function glyph(kind, color) {
    return `<g fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${processShapes[kind] || specialShapes[kind]}</g>`;
  }

  function operation(step, sectorId, index) {
    const [source, result] = processPairs[sectorId][index].split(':');
    const mode = operationModes[sectorId].split(' ')[index];
    const fragmented = ['collect', 'sort', 'join', 'split', 'build'].includes(mode);
    const conductivity = ['electricity', 'renewable', 'solar', 'ev'].includes(sectorId);
    const fuel = conductivity ? 'power' : (sectorId === 'water' ? 'drop' : 'file');
    const fragment = sectorId === 'networks' ? 'packet' : mode === 'sort' ? source : 'file';
    const count = sectorId === 'networks' ? 4 : 3;
    const sourceLabel = step.visual.before.replace('：準備了解', '').replace(/^先了解/, '');
    const resultLabel = step.visual.after.replace('：已探索', '').replace(/^再考慮/, '');
    const scene = `<svg viewBox="0 0 400 220" aria-hidden="true" data-operation-mode="${mode}"><defs><clipPath id="lab-result-reveal"><rect data-reveal x="239" y="23" width="0" height="187"/></clipPath></defs><g data-scene>
      <rect x="17" y="23" width="144" height="178" rx="14" fill="var(--studio-blue-soft)" stroke="var(--stage-border)" stroke-width="2"/>
      <rect x="239" y="23" width="144" height="178" rx="14" fill="var(--studio-surface)" stroke="var(--stage-border)" stroke-width="2" stroke-dasharray="5 5"/>
      <path d="M146 108h102" fill="none" stroke="var(--stage-border)" stroke-width="3" stroke-dasharray="4 5"/>
      <path data-track d="M146 108h102" pathLength="1" fill="none" stroke="var(--stage-accent)" stroke-width="3" stroke-dasharray="1" stroke-dashoffset="1"/>
      <g data-source transform="translate(53 59) scale(2.25)">${glyph(source, ink)}</g>
      ${processLabel(89, sourceLabel, ink)}
      <g clip-path="url(#lab-result-reveal)">
        <rect x="239" y="23" width="144" height="178" rx="14" fill="var(--studio-blue-soft)" stroke="var(--stage-accent)" stroke-width="2"/>
        <g transform="translate(275 59) scale(2.25)">${glyph(result, outputInk)}</g>
        ${processLabel(311, resultLabel, ink)}
      </g>
      ${mode === 'change' ? '<g data-chamber visibility="hidden"><rect x="177" y="76" width="46" height="64" rx="10" fill="var(--studio-surface)" stroke="var(--stage-accent)" stroke-width="2"/><path d="M184 88h32m-32 40h32" stroke="var(--stage-border)" stroke-width="2"/></g>' : ''}
      ${mode === 'scan' ? '<g data-scan visibility="hidden" fill="none" stroke="var(--stage-accent)" stroke-width="4"><circle r="18"/><path d="M13 13l15 15" stroke-linecap="round"/><path d="M-12 0h24" stroke-width="2"/></g>' : ''}
      ${fragmented ? Array.from({length:count}, () => `<g data-part visibility="hidden"><rect x="-11" y="-9" width="22" height="18" rx="4" fill="var(--studio-surface)" stroke="var(--stage-accent)" stroke-width="2"/><g transform="translate(-7 -7) scale(.44)">${glyph(fragment, ink)}</g></g>`).join('') :
        `<g data-carrier visibility="hidden">${glyph(mode === 'change' ? source : fuel, outputInk)}</g><g data-converted visibility="hidden">${mode === 'change' ? glyph(result, outputInk) : ''}</g>`}
    </g></svg>`;
    const setVisible = (element, visible) => element.setAttribute('visibility', visible ? 'visible' : 'hidden');
    return {
      scene,
      mode,
      parts:fragmented ? count : 0,
      draw(svg, fraction) {
        const running = fraction > 0 && fraction < 1;
        const staged = span(fraction, .05, .82);
        const delivery = span(fraction, .63, 1);
        const move = (element, x, y, scale = 1) => element.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${scale.toFixed(3)})`);
        svg.querySelector('[data-track]').setAttribute('stroke-dashoffset', 1 - staged);
        svg.querySelector('[data-reveal]').setAttribute('width', 145 * delivery);

        if (fragmented) {
          svg.querySelectorAll('[data-part]').forEach((part, i) => {
            const travel = span(fraction, i * .08, .8 + i * .05);
            const separation = (i - (count - 1) / 2) * (count === 4 ? 25 : 38);
            const startY = ['join', 'build', 'collect', 'sort'].includes(mode) ? 108 + separation : 108;
            const endY = ['split', 'sort'].includes(mode) ? 108 + separation : 108;
            setVisible(part, running && travel > 0 && travel < 1);
            move(part, lerp(116, 285, travel), lerp(startY, endY, travel) + Math.sin(travel * Math.PI) * separation / 2, mode === 'join' ? lerp(1.15, .72, travel) : 1);
          });
          return;
        }

        const carrier = svg.querySelector('[data-carrier]');
        const scan = svg.querySelector('[data-scan]');
        const chamber = svg.querySelector('[data-chamber]');
        if (scan) {
          const sweep = span(fraction, .02, .59);
          setVisible(scan, running && fraction < .66);
          move(scan, lerp(53, 127, sweep), lerp(83, 125, sweep));
        }
        if (chamber) {
          setVisible(chamber, running);
          const outgoing = svg.querySelector('[data-converted]');
          setVisible(carrier, running && fraction < .51);
          setVisible(outgoing, running && fraction >= .51 && fraction < .93);
          move(carrier, lerp(98, 184, span(fraction, 0, .49)), 91);
          move(outgoing, lerp(184, 281, span(fraction, .51, .93)), 91, lerp(.55, 1, delivery));
          return;
        }
        const dispatch = scan ? span(fraction, .57, .96) : span(fraction, 0, .96);
        setVisible(carrier, running && dispatch > 0 && dispatch < 1);
        move(carrier, lerp(108, 285, dispatch), 94 - Math.sin(dispatch * Math.PI) * 18);
      }
    };
  }

  window.SectorVisuals = Object.freeze({ picture, operation });
})();

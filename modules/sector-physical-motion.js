(() => {
  const ink = 'var(--stage-stroke, #395e7b)';
  const blue = 'var(--stage-accent, #327bae)';
  const soft = 'var(--stage-wafer, #a6d3ef)';
  const panel = 'var(--studio-surface, #fff)';
  const green = 'var(--studio-success, #17826b)';
  const amber = 'var(--studio-warning, #e6a82f)';
  const ground = `<path d="M34 164h332" stroke="${ink}" stroke-width="2" opacity=".32"/>`;
  const clamp = value => Math.min(1, Math.max(0, value));
  const phase = (value, start, end) => clamp((value - start) / (end - start));
  const lerp = (from, to, fraction) => from + (to - from) * fraction;
  const rect = (x, y, w, h, fill = soft, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}" stroke="${ink}" stroke-width="2" ${extra}/>`;
  const circle = (x, y, r, fill = blue, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
  const path = (line, stroke = ink, width = 3, extra = '') => `<path d="${line}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
  const label = (x, y, words) => `<text x="${x}" y="${y}" text-anchor="middle" fill="${ink}" font-size="16">${words}</text>`;
  const part = (name, contents) => `<g data-part="${name}">${contents}</g>`;
  const repeat = (count, make) => Array.from({length:count}, (_, index) => make(index)).join('');
  function set(svg, name, attr, value) {
    svg.querySelector(`[data-part="${name}"]`).setAttribute(attr, typeof value === 'number' ? value.toFixed(2) : value);
  }
  function move(svg, name, x, y) {
    set(svg, name, 'transform', `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
  }
  function turn(svg, name, angle, x, y) {
    set(svg, name, 'transform', `rotate(${angle.toFixed(2)} ${x} ${y})`);
  }
  function reveal(svg, name, fraction) {
    set(svg, name, 'stroke-dashoffset', 1 - fraction);
  }
  function line(name, geometry, stroke = green, width = 5) {
    return path(geometry, stroke, width, `data-part="${name}" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"`);
  }
  function lesson(art, draw) {
    const marked = art.replace(/data-part="([^"]+)"/g, (attribute, name) => name.endsWith('-track') ? attribute : `${attribute} data-motion-object`);
    return {scene:`<svg viewBox="0 0 400 200" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><g data-scene>${marked}</g></svg>`, draw};
  }
  function transit(svg, name, fraction) {
    const track = svg.querySelector(`[data-part="${name}-track"]`);
    if (!track.getTotalLength || !track.getPointAtLength) {
      set(svg, name, 'opacity', 0);
      return;
    }
    const point = track.getPointAtLength(track.getTotalLength() * fraction);
    move(svg, name, point.x, point.y);
  }
  function tracer(name, route, color = blue) {
    return path(route, ink, 3, `data-part="${name}-track" opacity=".36"`) + line(`${name}-line`, route, color, 3) +
      part(name, circle(0, 0, 6, color, `stroke="${panel}" stroke-width="2"`));
  }
  function trace(svg, name, fraction) {
    transit(svg, name, fraction);
    reveal(svg, `${name}-line`, fraction);
  }
  const house = path('M304 124v35h46v-35m-53 1 30-28 31 28') + rect(322, 140, 12, 20, panel);
  const panelCell = (x, y, w, h) => rect(x, y, w, h, blue) + path(`M${x + 8} ${y + 3}v${h - 6}m${w - 16}-${h - 6}v${h - 6}`, '#d7f3ff', 1.4);
  const solarPanel = (x, y) => panelCell(x, y, 78, 47) + path(`M${x + 39} ${y + 47}v16m-23 0h46`);
  const battery = (x, y) => rect(x, y, 65, 44, soft) + path(`M${x + 21} ${y}v-6m24 6v-6m-31 23h10m18 0h10m-5-5v10`);

  function silicon() {
    const rocks = [[0, 0], [16, -13], [-15, -8], [23, 6], [-23, 8]];
    return lesson(ground + path('M148 77h86l-20 75h-46z', ink, 4) + rect(162, 152, 60, 9, amber)
      + repeat(rocks.length, index => part(`grain-${index}`, `<path d="m-8 0 5-9 13 3 1 8-12 4z" fill="${amber}" stroke="${ink}" stroke-width="2"/>`))
      + rect(268, 134, 78, 25, soft, 'data-part="refined"')
      + label(64, 189, '含矽原料') + label(191, 189, '提純') + label(306, 189, '高純度矽'),
    (svg, fraction) => {
      const output = phase(fraction, .54, .98);
      rocks.forEach(([x, y], index) => {
        const progress = phase(fraction, .04 + index * .035, .56 + index * .035);
        const height = progress < .65 ? lerp(123, 69, progress / .65) : lerp(69, 133, (progress - .65) / .35);
        move(svg, `grain-${index}`, lerp(65 + x, 188 + x * .3, progress), height + y * (1 - progress));
        set(svg, `grain-${index}`, 'opacity', 1 - phase(progress, .83, 1));
      });
      set(svg, 'refined', 'width', 78 * output);
      set(svg, 'refined', 'opacity', output);
    });
  }

  function wafer() {
    return lesson(ground + rect(89, 90, 150, 62, soft) + `<ellipse cx="90" cy="121" rx="10" ry="31" fill="${soft}" stroke="${ink}" stroke-width="2"/>`
      + repeat(4, index => part(`slice-${index}`, `<ellipse cx="238" cy="121" rx="7" ry="31" fill="${blue}" stroke="${ink}" stroke-width="2"/>`))
      + part('wire', path('M238 45v100', amber, 4, 'stroke-dasharray="5 5"'))
      + label(145, 181, '矽晶體') + label(305, 181, '薄晶圓'),
    (svg, fraction) => {
      const cut = phase(fraction, 0, .57);
      move(svg, 'wire', 0, Math.sin(Math.PI * cut / 2) * 37 - 29);
      set(svg, 'wire', 'opacity', 1 - phase(fraction, .56, .83));
      for (let index = 0; index < 4; index++) {
        const shift = phase(fraction, .16 + index * .08, .63 + index * .09);
        move(svg, `slice-${index}`, (32 + index * 18) * shift, 0);
        set(svg, `slice-${index}`, 'opacity', .16 + .84 * phase(shift, 0, .5));
      }
    });
  }

  function contacts() {
    const traces = [91, 123, 155].map(y => `M93 ${y}h211`);
    return lesson(rect(76, 65, 248, 99, soft) + rect(91, 79, 216, 76, blue, 'opacity=".32"')
      + traces.map((geometry, i) => line(`contact-${i}`, geometry, '#eaf7ff', 4)).join('')
      + part('head', rect(71, 32, 44, 28, amber) + path('M93 59v28', ink, 4))
      + label(200, 188, '電極接點'),
    (svg, fraction) => {
      const row = Math.min(2, Math.floor(fraction * 3));
      const scan = clamp(fraction * 3 - row);
      move(svg, 'head', 211 * scan, row * 23);
      set(svg, 'head', 'opacity', 1 - phase(fraction, .92, 1));
      traces.forEach((_, index) => reveal(svg, `contact-${index}`, clamp(fraction * 3 - index)));
    });
  }

  function photovoltaicModule() {
    const cells = [[72, 59], [144, 42], [262, 57], [84, 127], [165, 144], [275, 126]];
    return lesson(ground + rect(96, 85, 208, 78, panel)
      + repeat(cells.length, index => part(`cell-${index}`, panelCell(-26, -14, 52, 27)))
      + line('connector', 'M134 111h132v34H134', '#bce8ff', 4)
      + part('cover', rect(96, 85, 208, 78, 'none') + path('M101 91h198m-194 7h85', '#b6e6f7', 3))
      + label(200, 189, '電池片 → 接線 → 保護層'),
    (svg, fraction) => {
      cells.forEach(([x, y], index) => {
        const join = phase(fraction, .05 + index * .035, .38 + index * .035);
        move(svg, `cell-${index}`, lerp(x, 134 + (index % 3) * 66, join), lerp(y, index < 3 ? 111 : 145, join));
      });
      reveal(svg, 'connector', phase(fraction, .57, .79));
      const lower = phase(fraction, .72, 1);
      move(svg, 'cover', 0, lerp(-58, 0, lower));
      set(svg, 'cover', 'opacity', .7 + .3 * lower);
    });
  }

  function solarCurrent() {
    const device = rect(164, 86, 68, 60, soft) + path('M176 115h16m11 0q5-13 10 0t10 0', ink, 3);
    const load = rect(296, 105, 64, 42, panel) + path('M305 126q7-18 14 0t14 0t14 0', blue);
    return lesson(ground + solarPanel(42, 100) + device + load + circle(65, 45, 18, amber)
      + tracer('light', 'M79 57l20 36', amber) + tracer('dc', 'M120 124h42', blue)
      + tracer('ac', 'M233 124h62', green)
      + label(85, 188, '太陽能板') + label(198, 188, '逆變器') + label(330, 188, '交流輸出'),
    (svg, fraction) => {
      trace(svg, 'light', phase(fraction, 0, .31));
      trace(svg, 'dc', phase(fraction, .25, .63));
      trace(svg, 'ac', phase(fraction, .62, 1));
    });
  }

  function directCurrent() {
    return lesson(ground + solarPanel(123, 100) + circle(70, 44, 20, amber)
      + rect(286, 96, 62, 52, panel) + path('M301 120h33m-32 6h4m4 0h4m4 0h4m4 0h4', blue, 3)
      + tracer('light', 'M90 52l56 43', amber) + tracer('power', 'M202 124h82', blue)
      + label(156, 186, '光伏板') + label(318, 186, '直流輸出'),
    (svg, fraction) => {
      trace(svg, 'light', phase(fraction, 0, .49));
      trace(svg, 'power', phase(fraction, .44, 1));
    });
  }

  function solarSupply() {
    const destinations = [
      ['即時用電', 47, 'M279 57v-19h22v19m-28-16 17-14 17 14'],
      ['電池儲能', 102, 'M278 90h22v19h-22zM285 90v-4m9 4v-4m-13 14h6m5 0h5m-2-2v4'],
      ['併網輸電', 156, 'M280 164l6-25h8l6 25m-17-12h14m-16 8h18']
    ];
    return lesson(solarPanel(40, 76) + rect(162, 83, 51, 37, soft) + tracer('supply', 'M118 101h43', blue)
      + destinations.map(([words, y, drawing], index) =>
        tracer(`branch-${index}`, `M213 102h28V${y}h32`, green) + path(drawing, ink, 2.5) + label(346, y + 4, words)).join('')
      + label(99, 186, '光伏發電') + label(188, 186, '系統配置'),
    (svg, fraction) => {
      trace(svg, 'supply', phase(fraction, 0, .34));
      for (let index = 0; index < destinations.length; index++) {
        trace(svg, `branch-${index}`, phase(fraction, .28 + index * .105, .72 + index * .12));
      }
    });
  }

  function slurry() {
    const ingredients = [[108, 51], [127, 42], [281, 51], [259, 39], [296, 74], [91, 74]];
    return lesson(ground + path('M146 83h110l-13 70h-83z', ink, 4)
      + rect(161, 144, 80, 14, blue, 'data-part="slurry"')
      + repeat(ingredients.length, index => part(`particle-${index}`, circle(0, 0, 8, index % 2 ? blue : amber)))
      + part('paddle', path('M201 86v55m-21 0h42', green, 6))
      + label(201, 187, '混合成電極漿料'),
    (svg, fraction) => {
      ingredients.forEach(([x, y], index) => {
        const flow = phase(fraction, .025 + index * .03, .57 + index * .025);
        move(svg, `particle-${index}`, lerp(x, 175 + index * 10, flow), lerp(y, 132, flow));
        set(svg, `particle-${index}`, 'opacity', 1 - phase(flow, .79, 1));
      });
      const mix = phase(fraction, .48, 1);
      const depth = 6 + 17 * mix;
      set(svg, 'slurry', 'height', depth);
      set(svg, 'slurry', 'y', 153 - depth);
      turn(svg, 'paddle', Math.sin(mix * 18) * (1 - mix) * 24, 201, 95);
    });
  }

  function coating() {
    return lesson(ground + rect(42, 128, 316, 17, soft)
      + rect(45, 115, 0, 11, blue, 'data-part="film"')
      + part('coater', rect(39, 70, 63, 29, green) + path('M70 99v18', blue, 6) + circle(82, 112, 9, soft, `stroke="${ink}" stroke-width="2"`))
      + path('M291 107V70h62v37m-48-25 5 7 5-7m11 0 5 7 5-7', ink, 3)
      + label(86, 187, '金屬箔') + label(200, 187, '塗層') + label(322, 187, '乾燥'),
    (svg, fraction) => {
      const coat = phase(fraction, 0, .76);
      move(svg, 'coater', 241 * coat, -28 * phase(fraction, .76, 1));
      set(svg, 'film', 'width', 282 * coat);
      set(svg, 'film', 'height', lerp(11, 7, phase(fraction, .72, 1)));
      set(svg, 'film', 'y', lerp(115, 119, phase(fraction, .72, 1)));
    });
  }

  function layers() {
    const materials = [blue, amber, green, amber, blue];
    return lesson(ground + rect(116, 132, 168, 23, panel)
      + repeat(materials.length, index => part(`layer-${index}`, rect(-63, -5, 126, 9, materials[index])))
      + part('cap', rect(117, 79, 166, 65, 'none') + path('M145 80V68m109 12V68'))
      + label(200, 188, '電極、隔離膜 → 電芯'),
    (svg, fraction) => {
      materials.forEach((_, index) => {
        const insert = phase(fraction, .04 + index * .105, .37 + index * .105);
        move(svg, `layer-${index}`, lerp(index % 2 ? 309 : 92, 200, insert), lerp(44 + index * 14, 133 - index * 12, insert));
      });
      const seal = phase(fraction, .7, 1);
      move(svg, 'cap', 0, -45 * (1 - seal));
      set(svg, 'cap', 'opacity', seal);
    });
  }

  function charge() {
    return lesson(ground + battery(245, 100) + rect(60, 74, 80, 57, panel) + path('M72 103h13l7-12 9 24 8-12h19', green)
      + tracer('out', 'M140 91h136v2', blue) + tracer('back', 'M279 145H101v-15', green)
      + rect(252, 131, 51, 6, green, 'data-part="charge"')
      + label(100, 185, '充放電設備') + label(278, 185, '測試電芯'),
    (svg, fraction) => {
      trace(svg, 'out', phase(fraction, .04, .53));
      trace(svg, 'back', phase(fraction, .56, 1));
      const progress = Math.sin(Math.PI * fraction * .83);
      set(svg, 'charge', 'width', 6 + progress * 45);
    });
  }

  function batteryPack() {
    return lesson(ground + rect(89, 90, 225, 71, panel)
      + repeat(4, index => part(`unit-${index}`, rect(-20, -22, 39, 44, blue) + path('M-12-7h24m-12-8v16', '#f3f9ff', 2)))
      + part('board', rect(119, 79, 166, 16, green) + path('M142 88h115', '#f3f9ff', 2))
      + label(200, 185, '電芯入盒，再連接管理系統'),
    (svg, fraction) => {
      for (let index = 0; index < 4; index++) {
        const insert = phase(fraction, index * .11, .39 + index * .11);
        move(svg, `unit-${index}`, lerp(81 + index * 81, 124 + index * 51, insert), lerp(52 - index * 5, 130, insert));
      }
      move(svg, 'board', 0, -62 * (1 - phase(fraction, .67, 1)));
    });
  }

  function drivetrain(reverse) {
    const motor = rect(164, 100, 76, 51, soft) + path('M175 127h15l7-12 9 24 8-12h15', ink, 3);
    return lesson(ground + battery(37, 103) + motor + path('M239 124h79', ink, 7)
      + circle(324, 124, 37, soft, `stroke="${ink}" stroke-width="4"`)
      + part('wheel', path('M324 93v62m-31-31h62m-52-21 42 42m0-42-42 42', ink, 4))
      + tracer('power', reverse ? 'M160 125h-56' : 'M104 125h56', green)
      + label(69, 185, '電池') + label(200, 185, '電動機') + label(324, 185, '車輪'),
    (svg, fraction) => {
      trace(svg, 'power', phase(fraction, .04, .83));
      const rotation = reverse ? (1 - (1 - fraction) ** 2) * 340 : phase(fraction, .29, 1) * 386;
      turn(svg, 'wheel', rotation, 324, 124);
    });
  }

  function batteryRecovery() {
    return lesson(ground + rect(43, 101, 101, 59, panel)
      + part('lid', rect(43, 86, 101, 15, blue))
      + repeat(3, index => part(`unit-${index}`, rect(-12, -17, 24, 34, soft) + path('M-5 0h10m-5-5v10', ink, 2)))
      + rect(245, 88, 49, 70, panel) + rect(306, 88, 49, 70, panel)
      + label(94, 186, '退役電池包') + label(270, 186, '評估') + label(332, 186, '分類'),
    (svg, fraction) => {
      move(svg, 'lid', 0, -44 * phase(fraction, 0, .3));
      for (let index = 0; index < 3; index++) {
        const extract = phase(fraction, .26 + index * .09, .45 + index * .09);
        const transfer = phase(fraction, .43 + index * .09, .75 + index * .1);
        move(svg, `unit-${index}`, lerp(65 + index * 29, index === 1 ? 330 : 260 + index * 9, transfer),
          lerp(126 - extract * 50, 126, transfer));
      }
    });
  }

  const fan = (x, y) => repeat(3, index => `<path d="M${x} ${y}q-7-12-4-44h14q4 31-10 44z" fill="${blue}" stroke="${ink}" stroke-width="1.4" transform="rotate(${index * 120} ${x} ${y})"/>`) + circle(x, y, 8, soft, `stroke="${ink}" stroke-width="2"`);
  function turbine(kind) {
    const wind = kind === 'wind', hydro = kind === 'water';
    const piping = wind ? 'M40 82h103' : hydro ? 'M43 69h64l50 53h24' : 'M39 131h61V66h59l20 57';
    const supply = wind ? path('M46 69h62m-54 37h66', blue, 4)
      : hydro ? path('M37 87q16-11 32 0t32 0', blue, 4) : path('M46 154q8-15 16 0t16 0t16 0', amber, 4);
    const support = wind ? path('M194 88l-14 73h40l-15-73z', ink, 4) : rect(165, 85, 71, 74, panel);
    return lesson(ground + supply + support + tracer('drive', piping, hydro ? blue : amber)
      + part('blades', fan(200, wind ? 87 : 122)) + rect(260, 104, 80, 43, soft)
      + tracer('power', wind ? 'M207 89h58v13h34' : 'M233 122h64', green)
      + label(85, 184, wind ? '風' : hydro ? '水流' : '地下熱源')
      + label(201, 184, wind ? '轉子' : '渦輪') + label(300, 184, '發電'),
    (svg, fraction) => {
      trace(svg, 'drive', phase(fraction, 0, .43));
      turn(svg, 'blades', phase(fraction, .29, 1) * 484, 200, wind ? 87 : 122);
      trace(svg, 'power', phase(fraction, .53, 1));
    });
  }

  function transmission() {
    const tower = path('M161 158l14-92h17l15 92m-37-55h28m-34 31h42m-37-29 30 25m-5-25-26 25', ink, 3);
    return lesson(ground + rect(40, 117, 57, 41, panel) + path('M45 117V91h14v26m8 0V96h13v21')
      + tower + house + rect(309, 129, 10, 9, amber, 'data-part="lamp"')
      + tracer('line', 'M96 111l78-34h17l42 24 75 24', green)
      + label(70, 186, '發電') + label(184, 186, '輸配電') + label(328, 186, '負載'),
    (svg, fraction) => {
      trace(svg, 'line', phase(fraction, .02, .91));
      set(svg, 'lamp', 'opacity', phase(fraction, .83, 1));
    });
  }

  function structure() {
    return lesson(ground + rect(106, 151, 193, 12, soft) + path('M77 151V30h221m-219 93 55-92', ink, 4)
      + repeat(3, index => part(`piece-${index}`, index < 2 ? rect(0, 0, 18, 62, blue) : rect(0, 0, 170, 15, green)))
      + path('M157 32v53m77-53v32m51-32v51', amber, 2, 'stroke-dasharray="5 5"')
      + label(193, 188, '地基 → 承重柱 → 橫樑'),
    (svg, fraction) => {
      for (let index = 0; index < 2; index++) {
        const insert = phase(fraction, index * .21, .43 + index * .18);
        move(svg, `piece-${index}`, lerp(index ? 222 : 163, index ? 259 : 128, insert), lerp(50, 89, insert));
      }
      move(svg, 'piece-2', 113, lerp(36, 76, phase(fraction, .63, 1)));
    });
  }

  function equipmentCheck() {
    return lesson(ground + path('M58 163V61h285v102m-264-70h241', ink, 5)
      + path('M142 94v36h65', blue, 5) + rect(193, 113, 29, 28, panel)
      + part('fixture', rect(233, 89, 48, 23, soft) + path('M243 111h28', blue, 4))
      + path('M241 111l-23 45h80l-25-45z', amber, 3, 'data-part="light"')
      + tracer('test', 'M208 127h48V94', green)
      + label(194, 186, '接駁及測試設備'),
    (svg, fraction) => {
      const fit = phase(fraction, 0, .5);
      move(svg, 'fixture', 0, 34 * (1 - fit));
      trace(svg, 'test', phase(fraction, .51, .91));
      set(svg, 'light', 'opacity', phase(fraction, .85, 1));
    });
  }

  function warehouse(shelf) {
    const parcel = rect(-22, -19, 44, 36, '#dcb477') + path('M-21-10h42m-25-8v16', ink, 2);
    const rack = path('M269 158V63h73v95m-71-64h69m-69 31h69', ink, 5) + rect(277, 102, 25, 20, '#dcb477');
    const truck = rect(93, 97, 81, 44, blue) + rect(174, 113, 32, 28, soft) + circle(112, 145, 10, ink) + circle(184, 145, 10, ink);
    return lesson(ground + (shelf ? rack + path('M56 148h180m-127-8v8m45-8v8m46-8v8', ink, 3) : house)
      + (shelf ? '' : part('truck', truck)) + part('parcel', parcel)
      + label(108, 186, shelf ? '到倉' : '配送車') + label(308, 186, shelf ? '存放位置' : '收件點'),
    (svg, fraction) => {
      if (shelf) {
        const push = phase(fraction, .02, .55);
        const lift = phase(fraction, .56, .83);
        const place = phase(fraction, .83, 1);
        move(svg, 'parcel', lerp(93, 246, push) + 57 * place, lerp(124, 79, lift));
      } else {
        const drive = phase(fraction, .02, .59);
        const unload = phase(fraction, .58, 1);
        move(svg, 'truck', 64 * drive, 0);
        move(svg, 'parcel', 127 + 64 * drive + 90 * unload, 119 - Math.sin(unload * Math.PI) * 27 + 23 * unload);
      }
    });
  }

  function packageGoods() {
    return lesson(ground + rect(70, 107, 52, 35, blue, 'data-part="goods"')
      + path('M164 101v56h104v-56m-104 11h104', ink, 4)
      + part('lid', rect(163, 89, 106, 16, '#dcb477') + path('M209 89v16', amber, 4))
      + part('label', rect(218, 121, 30, 18, panel) + path('M225 124v11m4-11v11m4-11v11m4-11v11m4-11v11', ink, 1.4))
      + label(200, 187, '貨品入箱、封箱及貼標'),
    (svg, fraction) => {
      const pack = phase(fraction, 0, .53);
      set(svg, 'goods', 'x', lerp(70, 181, pack));
      set(svg, 'goods', 'y', 107 - Math.sin(pack * Math.PI) * 54);
      set(svg, 'goods', 'opacity', 1 - phase(pack, .69, 1));
      move(svg, 'lid', 0, lerp(-48, 0, phase(fraction, .51, .77)));
      move(svg, 'label', 51 * (1 - phase(fraction, .76, 1)), -44 * (1 - phase(fraction, .76, 1)));
    });
  }

  function clampTest() {
    return lesson(ground + rect(70, 96, 64, 46, soft) + rect(265, 96, 64, 46, soft)
      + path('M103 118h192', ink, 2, 'opacity=".27" stroke-dasharray="5 5"')
      + rect(132, 107, 136, 22, blue, 'data-part="sample"')
      + part('left', rect(91, 101, 42, 38, panel))
      + part('right', rect(268, 101, 42, 38, panel))
      + line('data', 'M164 71h14l11-9 10 4 12-17 18-9h18', green)
      + label(200, 185, '施力、觀察變形、記錄數據'),
    (svg, fraction) => {
      const stretch = 28 * phase(fraction, .18, .79);
      move(svg, 'left', -stretch / 2, 0);
      move(svg, 'right', stretch / 2, 0);
      set(svg, 'sample', 'x', 132 - stretch / 2);
      set(svg, 'sample', 'width', 136 + stretch);
      set(svg, 'sample', 'height', lerp(22, 16, fraction));
      reveal(svg, 'data', phase(fraction, .27, 1));
    });
  }

  function liquid(sea) {
    const source = sea ? path('M42 75q14-12 28 0t28 0 28 0m-80 20q14-12 28 0t28 0', blue, 4)
      : rect(39, 70, 66, 72, soft) + path('M46 101q13-10 26 0t26 0', blue, 3);
    const destination = sea ? path('M305 120h45q0 25-24 25v11h-12v-16q-9-7-9-20m29-3v-26h16v29', ink, 4)
      : house + path('M308 122h8q9 0 9 10', blue, 3);
    return lesson(ground + source + destination + rect(154, 104, 73, 40, panel)
      + tracer('water', 'M97 125h47v-40h96v41h61', blue)
      + label(78, 183, sea ? '海水' : '儲水') + label(188, 183, sea ? '獨立管網' : '食水管網')
      + label(331, 183, sea ? '沖廁' : '用戶'),
    (svg, fraction) => trace(svg, 'water', fraction));
  }

  function robot() {
    return lesson(ground + rect(65, 147, 84, 15, soft) + rect(290, 143, 50, 18, panel)
      + rect(0, 0, 34, 28, amber, 'data-part="object"') + rect(297, 108, 37, 34, 'none', 'stroke-dasharray="6 5"')
      + path('M103 147 146 59l48 15', blue, 8) + circle(146, 58, 11, soft, `stroke="${ink}" stroke-width="3"`)
      + path('M194 74 225 90', blue, 7, 'data-part="elbow"')
      + part('grip', path('M-17 0h34v17m-34-17v17', ink, 4))
      + label(104, 186, '機械臂') + label(307, 186, '放置位置'),
    (svg, fraction) => {
      const pickup = phase(fraction, .08, .34);
      const carry = phase(fraction, .34, .79);
      const lower = phase(fraction, .78, 1);
      const x = lerp(225, 315, carry);
      const y = 90 + 20 * pickup - 52 * Math.sin(carry * Math.PI / 2) + 55 * lower;
      if (pickup < 1) {
        set(svg, 'object', 'x', 208);
        set(svg, 'object', 'y', 112);
      } else {
        set(svg, 'object', 'x', x - 17);
        set(svg, 'object', 'y', y + 2);
      }
      set(svg, 'elbow', 'd', `M194 74 ${x.toFixed(2)} ${y.toFixed(2)}`);
      move(svg, 'grip', x, y);
    });
  }

  function thread(weave) {
    if (weave) {
      return lesson(ground + rect(97, 54, 191, 100, panel) + repeat(7, index => path(`M${116 + index * 26} 62v83`, blue, 4))
        + repeat(6, index => line(`weft-${index}`, `M103 ${72 + index * 13}h178`, index % 2 ? blue : green, 5))
        + part('shuttle', path('m-15 0 8-6h16l9 6-9 6H-7z', amber, 4)) + label(195, 185, '經紗與緯紗交織'),
      (svg, fraction) => {
        const row = Math.min(5, Math.floor(fraction * 6));
        const sweep = clamp(fraction * 6 - row);
        move(svg, 'shuttle', lerp(105, 280, sweep), 72 + row * 13);
        for (let index = 0; index < 6; index++) reveal(svg, `weft-${index}`, clamp(fraction * 6 - index));
      });
    }
    const strand = (index, fraction) => {
      const y = 81 + index * 18;
      return `M52 ${y}Q123 ${lerp(y, 146 - index * 22, fraction)} 190 ${lerp(y, 112, fraction)} T268 ${lerp(y, 112, fraction)}`;
    };
    return lesson(ground + repeat(4, index => path(strand(index, 0), index % 2 ? blue : green, 4, `data-part="strand-${index}"`))
      + part('spool', rect(274, 83, 52, 59, soft) + path('M280 99h40m-40 10h40m-40 10h40m-37 10h31', blue, 5))
      + label(77, 184, '纖維') + label(301, 184, '紗線'),
    (svg, fraction) => {
      for (let index = 0; index < 4; index++) set(svg, `strand-${index}`, 'd', strand(index, fraction));
      move(svg, 'spool', -4 * Math.sin(fraction * 17) * (1 - fraction), 0);
    });
  }

  const scenes = {
    solar: [silicon, wafer, contacts, photovoltaicModule, solarCurrent, solarSupply],
    ev: [slurry, coating, layers, charge, batteryPack, () => drivetrain(false), () => drivetrain(true), batteryRecovery],
    renewable: [directCurrent, () => turbine('wind'), () => turbine('water'), () => turbine('heat'), transmission],
    construction: {3:structure, 4:equipmentCheck},
    logistics: {1:packageGoods, 2:() => warehouse(true), 5:() => warehouse(false)},
    materials: {3:clampTest},
    water: {2:() => liquid(false), 3:() => liquid(true)},
    robotics: {3:robot},
    fashion: {1:() => thread(false), 2:() => thread(true)}
  };

  window.SectorPhysicalMotion = Object.freeze({
    scene(_step, sectorId, index) { return scenes[sectorId]?.[index]?.() || null; }
  });
})();

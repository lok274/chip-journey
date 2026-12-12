(() => {
  const ink = 'var(--stage-stroke)';
  const blue = 'var(--stage-accent)';
  const surface = 'var(--studio-surface)';
  const aqua = '#65bad1';
  const green = '#399c78';
  const amber = '#d68546';
  const clamp = value => Math.max(0, Math.min(1, value));
  const portion = (value, start, end) => clamp((value - start) / (end - start));
  const mix = (from, to, fraction) => from + (to - from) * fraction;
  const find = (svg, part) => svg.querySelector(`[data-motion-object="${part}"]`);
  const set = (svg, part, name, value) => find(svg, part).setAttribute(name, value);
  const translate = (svg, part, x, y) => set(svg, part, 'transform', `translate(${x} ${y})`);
  const object = (id, drawing) => `<g data-motion-object="${id}">${drawing}</g>`;
  const bed = `<path d="M33 159h212l-22 33H58z" fill="#b58468" stroke="${ink}" stroke-width="2"/><path d="M55 174h165" stroke="#d3a58d" stroke-width="3" stroke-dasharray="8 8"/>`;
  const crate = `<path d="M259 139h105l-11 48h-83z" fill="#d69c69" stroke="${ink}" stroke-width="3"/><path d="M269 154h83m-80 14h77" stroke="#f0c397" stroke-width="3"/>`;
  const crop = `<path d="M0 17C-7 5-16 3-21-8-7-8-1-1 0 8 4-5 14-11 23-9 17 1 10 5 0 17Z" fill="${green}" stroke="${ink}" stroke-width="1.8"/>`;
  const seeds = [73, 132, 193];

  const growth = {
    markup: bed + seeds.map((x, i) => `<circle cx="${x}" cy="161" r="4" fill="#775548"/>` +
      `<path data-motion-object="stem-${i}" d="" stroke="${green}" stroke-width="5" fill="none"/>` +
      object('leaf-' + i, crop)).join(''),
    draw(svg, progress) {
      seeds.forEach((x, i) => {
        const grown = portion(progress, i * .09, 1);
        const tip = 160 - grown * (52 + i * 6);
        set(svg, 'stem-' + i, 'd', `M${x} 161Q${x + 12 * grown} ${(160 + tip) / 2} ${x} ${tip}`);
        set(svg, 'leaf-' + i, 'transform', `translate(${x} ${tip}) rotate(${-38 * (1 - grown)}) scale(${grown})`);
      });
    }
  };

  const harvest = {
    markup: bed + crate + seeds.map((x, i) =>
      `<path d="M${x} 161v-29" stroke="${green}" stroke-width="4"/>` + object('crop-' + i, crop)).join(''),
    draw(svg, progress) {
      seeds.forEach((x, i) => {
        const moved = portion(progress, i * .18, .64 + i * .18);
        translate(svg, 'crop-' + i, mix(x, 281 + i * 29, moved), mix(121, 135, moved) - Math.sin(moved * Math.PI) * 66);
      });
    }
  };

  const packing = {
    markup: `<path d="M36 164h323" stroke="${ink}" stroke-width="4"/><path d="M44 174h314" stroke="${blue}" stroke-width="14" stroke-dasharray="5 9"/>` +
      `<path d="M259 117h103v50H259z" fill="#d69c69" stroke="${ink}" stroke-width="3"/>` +
      object('lid', '<path d="M0 0h102v12H0z" fill="#f0c397" stroke="#875747" stroke-width="3"/>') +
      seeds.map((x, i) => object('item-' + i, `<circle r="12" fill="${green}" stroke="${ink}" stroke-width="2"/><path d="M-2-9q-1-9 11-8" stroke="${green}" stroke-width="3" fill="none"/>`)).join(''),
    draw(svg, progress) {
      seeds.forEach((x, i) => {
        const moved = portion(progress, i * .15, .48 + i * .15);
        translate(svg, 'item-' + i, mix(x, 277 + i * 28, moved), mix(150, 139, moved) - Math.sin(moved * Math.PI) * 60);
      });
      set(svg, 'lid', 'transform', `translate(259 117) rotate(${mix(-38, 0, portion(progress, .72, 1))})`);
    }
  };

  const filtering = {
    markup: `<path d="M29 93v76h111V93M259 93v76h111V93M140 118h119" fill="none" stroke="${ink}" stroke-width="4"/>` +
      `<rect x="168" y="81" width="63" height="75" rx="8" fill="${surface}" stroke="${ink}" stroke-width="3"/><path d="M178 93v50m14-50v50m15-50v50m14-50v50" stroke="#a4835d" stroke-width="5"/>` +
      '<rect data-motion-object="intake" x="32" y="108" width="105" height="58" fill="#96aaa2"/>' +
      `<rect data-motion-object="clean" x="262" y="166" width="105" height="0" fill="${aqua}"/>` +
      [0, 1, 2].map(i => object('drop-' + i, `<circle r="6" fill="${aqua}" stroke="${blue}" stroke-width="2"/>`)).join('') +
      [0, 1, 2, 3].map(i => object('sediment-' + i, '<circle r="3.5" fill="#806349"/>')).join(''),
    draw(svg, progress) {
      const fill = portion(progress, .42, 1) * 59;
      set(svg, 'intake', 'y', 108 + progress * 40);
      set(svg, 'intake', 'height', 58 - progress * 40);
      set(svg, 'clean', 'y', 166 - fill);
      set(svg, 'clean', 'height', fill);
      for (let i = 0; i < 3; i++) {
        const flow = portion(progress, .06 + i * .12, .73 + i * .12);
        translate(svg, 'drop-' + i, mix(110, 294, flow), 118);
        set(svg, 'drop-' + i, 'visibility', flow > 0 && flow < 1 ? 'visible' : 'hidden');
      }
      for (let i = 0; i < 4; i++) translate(svg, 'sediment-' + i, 52 + i * 19, mix(119 + i * 5, 156, progress));
    }
  };

  const sorting = {
    markup: [0, 1, 2].map(i => `<path d="M${50 + i * 104} 142h83l-9 42H${59 + i * 104}z" fill="${surface}" stroke="${[blue, green, amber][i]}" stroke-width="3"/>`).join('') +
      Array.from({length:6}, (_, i) => object('part-' + i, i % 3 === 0 ? `<path d="M-10-10h20v20h-20z" fill="${aqua}" stroke="${ink}" stroke-width="2"/>`
        : i % 3 === 1 ? `<path d="M-10 8q-2-18 21-18 0 16-21 18Z" fill="${green}" stroke="${ink}" stroke-width="2"/>`
          : `<circle r="9" fill="${amber}" stroke="${ink}" stroke-width="2"/>`)).join(''),
    draw(svg, progress) {
      for (let i = 0; i < 6; i++) {
        const moved = portion(progress, i * .07, .62 + i * .07);
        const x = mix(152 + (i % 4) * 22, 80 + (i % 3) * 104 + (i > 2 ? 19 : 0), moved);
        translate(svg, 'part-' + i, x, mix(83 + (i > 3 ? 21 : 0), 157, moved) - Math.sin(moved * Math.PI) * 30);
      }
    }
  };

  const circuit = {
    markup: `<rect x="69" y="53" width="259" height="127" rx="11" fill="#398b79" stroke="${ink}" stroke-width="4"/>` +
      [0, 1, 2].map(i => `<path data-motion-object="trace-${i}" d="M99 ${80 + i * 34}h61l20 ${i === 1 ? -17 : 15}h108" pathLength="1" fill="none" stroke="#f5c97d" stroke-width="4" stroke-linejoin="round" stroke-dasharray="1"/>`).join('') +
      [0, 1, 2].map(i => `<circle cx="99" cy="${80 + i * 34}" r="6" fill="#f5c97d"/>`).join('') +
      '<path data-motion-object="sweep" stroke="#a0eaf0" stroke-width="3" stroke-dasharray="4 4"/>',
    draw(svg, progress) {
      for (let i = 0; i < 3; i++) set(svg, 'trace-' + i, 'stroke-dashoffset', 1 - portion(progress, i * .11, .78 + i * .11));
      const x = mix(75, 322, progress);
      set(svg, 'sweep', 'd', `M${x} 58v116`);
      set(svg, 'sweep', 'visibility', progress > 0 && progress < 1 ? 'visible' : 'hidden');
    }
  };

  const scenes = {
    'agriculture-food': [null, growth, harvest, packing],
    electronics: [null, null, circuit],
    environment: [null, null, filtering, null, sorting],
    'food-service': [null, null, sorting, null, packing],
    waste: [null, sorting]
  };
  window.SectorMaterialMotion = {
    scene(sectorId, index) {
      const model = scenes[sectorId]?.[index];
      if (!model) return null;
      return {
        scene:`<svg viewBox="0 0 400 220" aria-hidden="true" data-operation-mode="material"><g data-scene>${model.markup}</g></svg>`,
        duration:1840,
        draw:model.draw
      };
    }
  };
})();

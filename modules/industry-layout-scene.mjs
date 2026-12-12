import * as THREE from '../vendor/three-r183/three.module.min.js';
import {createGameStage} from './mini-game-stage.mjs';
import {getLayoutReadout, homePositions, pieceColors} from './industry-layout-games.mjs';

const ids = ['a', 'b'];
const palette = {
  timber: 0xc68c5e, panel: 0xddeaf0, frame: 0x536375, dark: 0x19283e, soft: 0x4e9da4,
  bright: 0xf5cc83, white: 0xe4f3fd, green: 0x74bfa3, blue: 0x5b96ce, lavender: 0xad9bd3
};

function workshop() {
  const materials = new Map();
  function material(color) {
    if (!materials.has(color)) {
      materials.set(color, new THREE.MeshStandardMaterial({color, roughness: .68}));
    }
    return materials.get(color);
  }
  function mesh(parent, geometry, color, x, y, z) {
    const model = new THREE.Mesh(geometry, material(color));
    model.position.set(x, y, z);
    parent.add(model);
    return model;
  }
  const box = (parent, color, w, h, d, x = 0, y = 0, z = 0) =>
    mesh(parent, new THREE.BoxGeometry(w, h, d), color, x, y, z);
  const round = (parent, color, r, h, x = 0, y = 0, z = 0) =>
    mesh(parent, new THREE.CylinderGeometry(r, r, h, 12), color, x, y, z);
  const ball = (parent, color, r, x = 0, y = 0, z = 0) =>
    mesh(parent, new THREE.SphereGeometry(r, 12, 8), color, x, y, z);
  return {material, box, round, ball};
}

function buildModels({box, round, ball}) {
  const {timber, panel, frame, dark, soft, bright, white, green, blue, lavender} = palette;

  function table(group, color, width = 1.19, depth = .66, height = .62) {
    box(group, color, width, .1, depth, 0, height, 0);
    for (const x of [-width * .39, width * .39]) {
      for (const z of [-depth * .34, depth * .34]) box(group, frame, .08, height, .08, x, height / 2, z);
    }
  }

  function chair(group, x, z, color, side = 1) {
    box(group, color, .27, .08, .26, x, .22, z);
    box(group, color, .28, .38, .06, x, .35, z + .13 * side);
    for (const offset of [-.093, .093]) box(group, frame, .055, .22, .15, x + offset, .11, z);
  }

  function screen(group, color, y, width, height) {
    box(group, frame, width, height, .1, 0, y, 0);
    box(group, color, width - .12, height - .12, .012, 0, y, .056);
  }

  function counter(group, color, width = 1.2) {
    box(group, color, width - .08, .56, .57, 0, .28, 0);
    box(group, timber, width, .075, .69, 0, .58, 0);
    box(group, dark, width - .26, .075, .02, 0, .14, .291);
  }

  function shelf(group, color, height = .85, display = false) {
    for (const x of [-.46, .46]) box(group, color, .08, height, .5, x, height / 2, 0);
    const levels = display ? [.18, height * .57, height - .06] : [.11, height * .52, height - .06];
    for (const level of levels) {
      box(group, timber, .95, .05, .49, 0, level, 0);
      if (display) {
        round(group, bright, .09, .18, -.23, level + .12, .02);
        box(group, lavender, .18, .19, .18, .01, level + .12, .02);
        ball(group, green, .09, .24, level + .115, .02);
      }
    }
  }

  function sign(group, color, width = .78) {
    box(group, frame, .11, .8, .1, 0, .4, 0);
    box(group, frame, .51, .09, .43, 0, .04, 0);
    box(group, color, width, .31, .09, 0, .84, 0);
    box(group, panel, width * .60, .047, .012, -.028, .84, .054);
    const upper = box(group, panel, .13, .044, .014, width * .22, .872, .056);
    const lower = box(group, panel, .13, .044, .014, width * .22, .808, .056);
    upper.rotation.z = -.56;
    lower.rotation.z = .56;
  }

  function door(group, color, height = .92) {
    for (const side of [-.36, .36]) box(group, color, .10, height, .12, side, height / 2, 0);
    box(group, color, .82, .1, .14, 0, height - .035, 0);
    box(group, panel, .93, .032, .4, 0, .018, .26);
  }

  return {
    board(group) {
      for (const x of [-.55, .55]) {
        box(group, frame, .05, 1.06, .065, x, .53, 0);
        box(group, frame, .085, .08, .55, x, .055, 0);
      }
      box(group, timber, 1.37, .68, .10, 0, .81, 0);
      box(group, white, 1.27, .57, .022, 0, .81, .059);
      box(group, blue, .63, .035, .02, -.15, .95, .076);
      box(group, soft, .80, .027, .015, -.08, .82, .076);
      box(group, blue, .32, .028, .015, -.31, .71, .076);
    },
    'group-table'(group) {
      round(group, timber, .61, .081, 0, .51, 0);
      round(group, frame, .09, .45, 0, .23, 0);
      for (const x of [-.39, .39]) chair(group, x, .43, blue);
      round(group, bright, .1, .035, .16, .566, -.17);
      box(group, white, .22, .035, .18, -.18, .566, -.12);
    },
    'school-desks'(group) {
      table(group, timber, .65, .52, .37);
      box(group, panel, .19, .028, .17, -.10, .435, .013);
      chair(group, 0, .51, blue);
    },
    bookcase: group => shelf(group, green, 1.12, true),
    'cafe-bar'(group) {
      counter(group, 0x866558, 2.15);
      box(group, frame, .61, .34, .46, .44, .77, 0);
      for (const x of [-.72, -.48, -.24]) round(group, panel, .078, .17, x, .703, .055);
      box(group, bright, .21, .058, .17, .5, .681, .216);
    },
    stools(group) {
      for (const x of [-.27, .27]) {
        round(group, bright, .18, .06, x, .3, 0);
        round(group, frame, .045, .26, x, .15, 0);
        round(group, frame, .14, .05, x, .025, 0);
      }
    },
    door: group => door(group, green),
    'coffee-pickup'(group) {
      counter(group, 0x9e6b58);
      box(group, frame, .56, .056, .39, 0, .67, .07);
      round(group, white, .12, .22, .08, .8, .09);
      round(group, bright, .121, .035, .08, .926, .09);
      box(group, timber, .22, .19, .18, -.18, .777, .11);
    },
    register(group) {
      counter(group, blue, 1.02);
      box(group, dark, .38, .08, .33, .05, .659, .12);
      const till = box(group, dark, .37, .245, .06, .05, .823, .055);
      till.rotation.x = -.3;
      box(group, green, .284, .130, .03, .05, .85, .089);
    },
    'clinic-room'(group) {
      door(group, blue, .88);
      box(group, panel, .28, .68, .12, .53, .34, 0);
      box(group, soft, .24, .16, .04, .52, .65, .081);
    },
    divider(group) {
      box(group, panel, .11, .62, .94, 0, .33, 0);
      box(group, frame, .29, .08, 1.07, 0, .05, 0);
    },
    reception(group) {
      counter(group, soft, 1.25);
      box(group, soft, .67, .32, .11, -.21, .70, -.18);
      box(group, white, .37, .054, .018, .04, .31, .3);
      box(group, white, .16, .04, .015, .04, .21, .3);
    },
    signpost: group => sign(group, blue),
    bench(group) {
      table(group, frame, 2.12, 1.03, .44);
      box(group, panel, .33, .66, .22, -.37, .74, -.38);
      box(group, dark, .86, .08, .17, -.37, 1.03, -.36);
    },
    screen(group) {
      box(group, frame, .42, .06, .4, 0, .04, 0);
      box(group, frame, .12, .18, .10, 0, .15, 0);
      screen(group, 0x7fa7bd, .43, .7, .53);
      round(group, bright, .08, .012, -.16, .48, .07).rotation.x = Math.PI / 2;
      box(group, white, .20, .041, .015, .07, .43, .068);
    },
    keypad(group) {
      box(group, lavender, .59, .18, .45, 0, .09, 0);
      round(group, bright, .105, .06, -.12, .2, .03);
      box(group, panel, .12, .047, .12, .15, .19, .03);
    },
    window(group) {
      box(group, timber, 2.13, 1.47, .08, 0, .73, 0);
      box(group, blue, 1.91, .95, .094, 0, .91, .039);
      box(group, panel, .064, .95, .032, 0, .91, .10);
      box(group, panel, 1.9, .065, .027, 0, .90, .10);
      box(group, panel, 2.02, .07, .29, 0, .45, .09);
    },
    sofa(group) {
      box(group, lavender, 1.28, .28, .65, 0, .19, 0);
      box(group, lavender, 1.30, .52, .17, 0, .28, -.24);
      for (const x of [-.56, .56]) box(group, lavender, .14, .37, .63, x, .23, .015);
      box(group, panel, .45, .09, .52, 0, .374, .045);
    },
    'work-desk'(group) {
      table(group, timber);
      box(group, panel, .37, .042, .24, -.17, .69, .09);
      box(group, bright, .15, .24, .13, .32, .754, -.135);
      chair(group, 0, .62, blue);
    },
    'tall-shelf': group => shelf(group, timber, 1.25, false),
    'shop-shelf': group => shelf(group, lavender, 1.09, true),
    showcase(group) {
      box(group, lavender, 1.27, .36, .65, 0, .18, 0);
      box(group, lavender, .62, .29, .49, .16, .48, -.03);
      box(group, bright, .37, .34, .32, .155, .8, -.025);
      ball(group, soft, .14, -.36, .5, .07);
      box(group, panel, .44, .09, .012, 0, .22, .335);
    },
    'low-rack': group => shelf(group, soft, .56, true),
    bleachers(group) {
      for (const [i, z] of [-.25, .031, .31].entries()) {
        box(group, blue, 1.4, .1 + i * .11, .26, 0, .05 + i * .055, z);
      }
    },
    goals(group) {
      door(group, white, .66);
      for (const x of [-.29, -.10, .10, .29]) box(group, panel, .024, .57, .04, x, .29, -.018);
    },
    cones(group) {
      for (const x of [-.22, .22]) {
        box(group, bright, .25, .04, .25, x, .02, 0);
        for (const [level, radius] of [.081, .060, .045, .030].entries()) {
          round(group, bright, radius, .053, x, .05 + level * .053, 0);
        }
      }
    },
    'score-sign': group => sign(group, green, .86),
    'ball-cart'(group) {
      box(group, blue, .86, .32, .59, 0, .29, 0);
      box(group, frame, .92, .095, .67, 0, .13, 0);
      for (const x of [-.303, .30]) {
        for (const z of [-.226, .226]) round(group, dark, .085, .08, x, .078, z).rotation.x = Math.PI / 2;
        ball(group, bright, .13, x, .51, 0);
      }
      ball(group, panel, .12, 0, .50, -.15);
    }
  };
}

function positionOf([x, z, y = 0]) {
  return new THREE.Vector3(x, y, z);
}

export function createScene(canvas, {dispatch, onContextLoss}, config) {
  const stage = createGameStage(canvas, onContextLoss, {background: 0x14253b});
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-5.1, 5.1, 3.6, -3.6, .1, 36);
  const kit = workshop();
  const {material, box, round, ball} = kit;
  const model = buildModels(kit);
  const pickables = [];
  const textures = [];
  let view = 0;
  let overhead = false;
  let animation = 0;
  let state;
  let pressed;

  scene.add(new THREE.HemisphereLight(0xe6f5ff, 0x57738f, 2.45));
  const light = new THREE.DirectionalLight(0xfff1d5, 2.35);
  light.position.set(-4.5, 7.2, 4.5);
  scene.add(light);

  function cameraPose() {
    camera.position.set(Math.sin(view) * 10.5, overhead ? 15 : 8.6, Math.cos(view) * (overhead ? 3.2 : 9.8));
    camera.lookAt(0, .1, .0);
  }
  cameraPose();

  function sprite(parent, text, x, y, z, width, decoration = '#96b7ce') {
    const sheet = document.createElement('canvas');
    sheet.width = 160;
    sheet.height = 54;
    const ctx = sheet.getContext('2d');
    ctx.fillStyle = '#1b314a';
    ctx.fillRect(1, 1, 158, 52);
    ctx.strokeStyle = decoration;
    ctx.lineWidth = 3;
    ctx.strokeRect(2, 2, 155, 50);
    ctx.fillStyle = '#f1f8ff';
    ctx.font = 'bold 29px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 80, 27, 146);
    const texture = new THREE.CanvasTexture(sheet);
    texture.colorSpace = THREE.SRGBColorSpace;
    textures.push(texture);
    const textModel = new THREE.Sprite(new THREE.SpriteMaterial({map: texture, depthTest: false, depthWrite: false}));
    textModel.renderOrder = 3;
    textModel.position.set(x, y, z);
    textModel.scale.set(width, width * 54 / 160, 1);
    parent.add(textModel);
    return textModel;
  }

  const clear = new THREE.MeshBasicMaterial({transparent: true, opacity: 0, depthWrite: false});
  function hitArea(parent, w, h, d, x, y, z, action) {
    const area = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), clear);
    area.position.set(x, y, z);
    area.userData.action = action;
    parent.add(area);
    pickables.push(area);
  }

  box(scene, config.theme[0], 8.28, .16, 5.12, 0, -.145, 0);
  for (const x of [-4.12, 4.12]) box(scene, config.theme[1], .033, .025, 5.0, x, -.051, 0);
  for (const z of [-2.52, 2.52]) box(scene, config.theme[1], 8.2, .025, .034, 0, -.05, z);
  if (config.staticLabel === '運動場') {
    box(scene, palette.panel, .034, .018, 3.76, 0, -.039, -.12);
    for (const z of [-1.97, 1.77]) box(scene, palette.panel, 5.78, .018, .037, 0, -.039, z);
    const circle = new THREE.Mesh(new THREE.RingGeometry(.48, .505, 28), new THREE.MeshBasicMaterial({color: palette.panel, side: THREE.DoubleSide}));
    circle.rotation.x = -Math.PI / 2;
    circle.position.set(0, -.028, -.12);
    scene.add(circle);
  }
  for (const [kind, x, z] of config.fixtures) {
    const fixture = new THREE.Group();
    fixture.position.set(x, 0, z);
    model[kind](fixture);
    scene.add(fixture);
  }
  // The front storage strip distinguishes the movable pieces from the scenery.
  box(scene, palette.dark, 2.61, .07, .74, -2.86, -.04, 2.14);
  sprite(scene, config.staticLabel, 3.42, 1.00, -2.15, 1.24);

  const slotMeshes = {};
  for (const [id, [, x, z, y = 0]] of Object.entries(config.slots)) {
    const base = round(scene, config.theme[1], .49, .055, x, y - .015, z);
    base.material = material(config.theme[1]).clone();
    base.material.emissive.set(0x1b3345);
    slotMeshes[id] = base;
    round(scene, config.theme[0], .415, .018, x, y + .017, z);
    const marker = sprite(scene, id, x, y + .36, z - .37, .68);
    marker.userData.action = {type: 'slot', value: id};
    pickables.push(marker);
    hitArea(scene, .99, .14, .94, x, y + .029, z, {type: 'slot', value: id});
  }

  const pieceModels = Object.fromEntries(ids.map((id, i) => {
    const group = new THREE.Group();
    const highlight = round(group, pieceColors[id], .44, .042, 0, .014, 0);
    highlight.material = highlight.material.clone();
    const [, kind] = config.objects[id];
    model[kind](group);
    const action = {type: 'item', value: id};
    const indicator = sprite(group, i ? '乙' : '甲', 0, 1.30, .02, .69, pieceColors[id]);
    indicator.userData.action = action;
    pickables.push(indicator);
    hitArea(group, .92, 1.05, .78, 0, .54, .02, action);
    group.position.copy(positionOf(homePositions[id]));
    scene.add(group);
    return [id, {group, highlight}];
  }));

  const guides = new THREE.Group();
  scene.add(guides);
  const actors = ids.map((_, index) => {
    const visitor = new THREE.Group();
    const light = config.staticLabel === '模型單位' && index === 0;
    const sight = index === 0 && ['課室', '原型工作台', '小店'].includes(config.staticLabel);
    const touch = index === 1 && config.staticLabel === '原型工作台';
    if (light || sight || touch) {
      ball(visitor, light ? palette.bright : palette.panel, .09);
    } else {
      const color = index ? 0xb1e7db : 0xf9cf8d;
      round(visitor, color, .10, .17, 0, .101, 0);
      ball(visitor, color, .069, 0, .246, 0);
    }
    visitor.visible = false;
    scene.add(visitor);
    return visitor;
  });
  const paletteMaterials = {
    fail: new THREE.MeshBasicMaterial({color: 0xf7a482}),
    pass: new THREE.MeshBasicMaterial({color: 0x84ebd9}),
    sun: new THREE.MeshBasicMaterial({color: 0xffd589})
  };

  function draw() {
    stage.renderer.render(scene, camera);
  }

  function updateRoutes(next) {
    for (const old of [...guides.children]) {
      old.geometry.dispose();
      guides.remove(old);
    }
    return getLayoutReadout(config, next).map(({id, slot, ok}, index) => {
      const actor = actors[index];
      actor.visible = false;
      if (!slot) return null;
      const start = positionOf(config.origins[index]);
      const finish = positionOf(config.slots[slot].slice(1));
      start.y += .064;
      finish.y += .064;
      // Elevate the line of sight towards the display or soft daylight path.
      if (config.staticLabel === '課室' && index === 0) finish.y += .84;
      if (config.staticLabel === '原型工作台' && index === 0) finish.y += .48;
      const end = ok ? finish : start.clone().lerp(finish, .65);
      if (start.distanceToSquared(end) < .001) end.x += .05;
      const curve = new THREE.LineCurve3(start, end);
      const material = ok ? (config.staticLabel === '模型單位' && index === 0 ? paletteMaterials.sun : paletteMaterials.pass) : paletteMaterials.fail;
      const guide = new THREE.Mesh(new THREE.TubeGeometry(curve, 8, .034, 6, false), material);
      guides.add(guide);
      if (!ok) {
        const stop = new THREE.Mesh(new THREE.SphereGeometry(.104, 10, 8), material);
        stop.position.copy(end);
        guides.add(stop);
      }
      return curve;
    });
  }

  function render(next, {reducedMotion}) {
    cancelAnimationFrame(animation);
    const previous = state;
    state = next;
    const starts = ids.map(id => pieceModels[id].group.position.clone());
    const finals = ids.map(id => positionOf(next.placements[id] ? config.slots[next.placements[id]].slice(1) : homePositions[id]));
    for (const id of ids) {
      const piece = pieceModels[id];
      piece.highlight.material.emissive.set(next.selected === id ? 0x785621 : 0x131c23);
    }
    for (const [id, slot] of Object.entries(slotMeshes)) {
      slot.material.emissive.set(next.selected ? 0x31546b : 0x172b3c);
    }
    const routes = updateRoutes(next);
    const moving = starts.some((value, index) => value.distanceToSquared(finals[index]) > .0001);
    const testing = next.checked && next.run !== previous?.run;
    function update(pieceFraction, routeFraction) {
      for (const [index, id] of ids.entries()) {
        const pos = pieceModels[id].group.position;
        pos.lerpVectors(starts[index], finals[index], pieceFraction);
        if (moving && starts[index].distanceToSquared(finals[index]) > .0001) pos.y += .25 * Math.sin(Math.PI * pieceFraction);
      }
      for (const [index, curve] of routes.entries()) {
        if (curve && next.checked) {
          const actor = actors[index];
          actor.visible = true;
          curve.getPoint(routeFraction, actor.position);
        }
      }
      draw();
    }
    if (reducedMotion || (!moving && !testing)) {
      update(1, 1);
      return;
    }
    const start = performance.now();
    function frame(now) {
      const elapsed = Math.max(0, now - start);
      const fraction = Math.min(1, elapsed / (testing ? 680 : 330));
      const ease = 1 - (1 - fraction) ** 2;
      update(moving ? ease : 1, testing ? fraction : next.checked ? 1 : 0);
      if (fraction < 1) animation = requestAnimationFrame(frame);
    }
    animation = requestAnimationFrame(frame);
  }

  const ray = new THREE.Raycaster();
  stage.listen('pointerdown', event => {
    if (event.isPrimary && event.button === 0) pressed = {id: event.pointerId, x: event.clientX, y: event.clientY};
  });
  stage.listen('pointercancel', () => { pressed = undefined; });
  stage.listen('pointerup', event => {
    const tap = pressed;
    pressed = undefined;
    if (!tap || tap.id !== event.pointerId || Math.hypot(tap.x - event.clientX, tap.y - event.clientY) > 11) return;
    const {left, top, width, height} = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2((event.clientX - left) / width * 2 - 1, 1 - (event.clientY - top) / height * 2), camera);
    const action = ray.intersectObjects(pickables, false)[0]?.object.userData.action;
    if (action) dispatch(action);
  });
  stage.observeResize((width, height) => {
    const aspect = width / height;
    const halfHeight = Math.max(3.03, 4.19 / aspect);
    camera.left = -halfHeight * aspect;
    camera.right = halfHeight * aspect;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
    draw();
  });

  return {
    render,
    changeView(direction) {
      if (direction) view += direction * Math.PI / 11;
      else overhead = !overhead;
      cameraPose();
      draw();
    },
    resetView() {
      view = 0;
      overhead = false;
      cameraPose();
    },
    dispose() {
      cancelAnimationFrame(animation);
      for (const texture of textures) texture.dispose();
      for (const child of [...guides.children]) {
        child.geometry.dispose();
        guides.remove(child);
      }
      for (const material of Object.values(paletteMaterials)) material.dispose();
      stage.dispose(scene);
    }
  };
}

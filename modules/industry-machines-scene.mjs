import * as THREE from '../vendor/three-r183/three.module.min.js';
import {createGameStage} from './mini-game-stage.mjs';

const palette = {
  platform: 0x254158,
  stand: 0x587b94,
  bright: 0xe4f3fb,
  mint: 0x79dcc5,
  amber: 0xffc167,
  water: 0x80e0ff
};
const up = new THREE.Vector3(0, 1, 0);
const tau = Math.PI * 2;

function position(object, x, y, z) {
  object.position.set(x, y, z);
  return object;
}

function workshop(scene) {
  const materials = new Map();
  const textures = [];
  function brushed(color) {
    if (!materials.has(color)) materials.set(color, new THREE.MeshStandardMaterial({color, roughness: .72}));
    return materials.get(color);
  }
  function mesh(geometry, color, x, y, z, parent = scene) {
    const material = typeof color === 'number' ? brushed(color) : color;
    const item = position(new THREE.Mesh(geometry, material), x, y, z);
    parent.add(item);
    return item;
  }
  const box = (w, h, d, color, x, y, z, parent) => mesh(new THREE.BoxGeometry(w, h, d), color, x, y, z, parent);
  const tube = (top, bottom, h, color, x, y, z, parent) => mesh(new THREE.CylinderGeometry(top, bottom, h, 18), color, x, y, z, parent);
  const ball = (r, color, x, y, z, parent) => mesh(new THREE.SphereGeometry(r, 12, 8), color, x, y, z, parent);
  function bar(start, end, radius, color, parent) {
    const a = new THREE.Vector3(...start);
    const b = new THREE.Vector3(...end);
    const difference = b.clone().sub(a);
    const center = a.clone().addScaledVector(difference, .5);
    const item = tube(radius, radius, difference.length(), color, center.x, center.y, center.z, parent);
    item.quaternion.setFromUnitVectors(up, difference.normalize());
    return item;
  }
  function group(x = 0, y = 0, z = 0, parent = scene) {
    const item = position(new THREE.Group(), x, y, z);
    parent.add(item);
    return item;
  }
  function label(labelText, x, y, z, width) {
    const surface = document.createElement('canvas');
    surface.width = 256;
    surface.height = 72;
    const ink = surface.getContext('2d');
    ink.fillStyle = '#173044';
    ink.fillRect(3, 4, 250, 64);
    ink.strokeStyle = '#6f9cba';
    ink.lineWidth = 3;
    ink.strokeRect(5, 6, 246, 60);
    ink.font = 'bold 31px system-ui, sans-serif';
    ink.fillStyle = '#f1fbff';
    ink.textAlign = 'center';
    ink.textBaseline = 'middle';
    ink.fillText(labelText, 128, 36, 235);
    const texture = new THREE.CanvasTexture(surface);
    texture.colorSpace = THREE.SRGBColorSpace;
    textures.push(texture);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({map: texture, depthTest: false}));
    position(sprite, x, y, z);
    sprite.scale.set(width, width * .28, 1);
    sprite.renderOrder = 3;
    scene.add(sprite);
  }
  return {mesh, box, tube, ball, bar, group, label, textures};
}

const windTunnel = ({mesh, box, tube, ball, group, bar, label}) => {
  const fan = group(-2.42, .88, -.32);
  const motor = tube(.53, .53, .18, palette.stand, 0, 0, 0, fan);
  motor.rotation.z = Math.PI / 2;
  for (const [y,z] of [[.26,0],[-.26,0],[0,-.26],[0,.26]]) {
    box(.03, y ? .35 : .11, z ? .35 : .11, palette.bright, .11, y, z, fan);
  }
  box(.58, .48, .66, palette.stand, -2.45, .22, -.32);
  tube(.06, .12, .8, palette.stand, 0, .4, -.25);
  const shape = new THREE.Shape();
  shape.moveTo(-.94, -.02);
  shape.quadraticCurveTo(-.99, .24, -.54, .22);
  shape.quadraticCurveTo(.2, .25, 1.01, .002);
  shape.quadraticCurveTo(.10, -.11, -.52, -.14);
  shape.quadraticCurveTo(-.89, -.17, -.94, -.02);
  const foil = mesh(new THREE.ExtrudeGeometry(shape, {depth: 1.2, bevelEnabled: false, curveSegments: 10}),
    0xabdaf3, 0, .92, -.86);
  const flow = Array.from({length: 32}, (_, index) =>
    ball(.047, index % 4 ? palette.water : palette.bright, 0, 0, 0));
  for (const x of [1.43, 1.71, 1.99, 2.27]) {
    bar([x, .04, -.92], [x, .04, .53], .012, palette.stand);
  }
  label('送風', -2.32, 1.66, -.28, .81);
  label('機翼', .17, 1.74, -.08, .76);
  return ({angle, speed}, _scores, _fraction, t) => {
    fan.rotation.x = -t * speed * 9;
    foil.rotation.z = angle;
    for (const [index, particle] of flow.entries()) {
      const x = ((index * .21 + t * (1 + speed * 2.6)) % 5.05) - 2.44;
      const band = index % 4;
      const separation = angle > .4 ? Math.max(0, x) * Math.sin(t * 2 + index) * .13 : 0;
      const y = .41 + band * .32 + .31 * Math.exp(-1.8 * x * x) * Math.sin(angle * 2.6) + separation;
      position(particle, x, y, -.51 + index % 3 * .32);
      particle.scale.set(.65 + speed * .67, 1, 1);
    }
  };
};

const irrigationBed = ({box, tube, ball, bar, group, label}) => {
  const plants = [];
  const wetlands = [];
  for (const [index, x] of [-1.54, 1.54].entries()) {
    box(2.58, .22, 1.45, 0x705039, x, .13, -.24);
    box(2.44, .045, 1.30, 0x977358, x, .27, -.24);
    wetlands.push(box(2.1, .037, 1.06, 0x477f91, x, .30, -.24));
    const crops = [];
    for (const side of [-.39, .1]) {
      for (const span of [-.73, 0, .73]) {
        const plant = group(span + x, .31, side);
        tube(.023, .035, .42, 0x76bc69, 0, .20, 0, plant);
        for (const direction of [-1, 1]) {
          const leaf = ball(.14, 0x83c16b, direction * .11, .3 + direction * .07, 0, plant);
          leaf.scale.set(1.19, .40, .77);
          leaf.rotation.z = direction * .35;
        }
        ball(.079, 0x75af60, 0, .45, 0, plant);
        crops.push(plant);
      }
    }
    plants.push(crops);
    label(index ? '右種植畦' : '左種植畦', x, 1.34, -.19, 1.18);
  }
  tube(.24, .28, .45, 0x459ab9, 0, .26, -1.15);
  bar([-2.4,.51,-.73], [2.4,.51,-.73], .045, 0x69c6d8);
  for (const x of [-1.6, 1.6]) {
    bar([x,.51,-.73], [x,.61,.25], .036, 0x69c6d8);
  }
  const drops = Array.from({length: 20}, () => ball(.055, palette.water, 0, 0, 0));
  return (_values, {readings}, _fraction, t) => {
    const water = readings.map(row => row[1]);
    for (const [side, crops] of plants.entries()) {
      for (const plant of crops) plant.scale.y = .61 + Math.min(4, water[side]) * .105;
      wetlands[side].visible = water[side] > 4;
    }
    for (const [index, drop] of drops.entries()) {
      const side = index < 10 ? 0 : 1;
      drop.visible = index % 10 < water[side] * 1.6;
      const fall = (index * .185 + t * 1.35) % 1;
      position(drop, (side ? 1.54 : -1.54) + (index % 5 - 2) * .31,
        .8 - fall * .52, -.39 + index % 3 * .29);
    }
  };
};

const sieveBench = ({box, tube, ball, bar, group, label}) => {
  const tray = group(0, .85, -.26);
  for (const z of [-.76, .76]) box(3.77, .22, .07, 0x7d70b1, 0, .09, z, tray);
  for (const x of [-1.85, 1.85]) box(.07, .22, 1.6, 0x7d70b1, x, .09, 0, tray);
  const wires = Array.from({length: 14}, (_, index) =>
    box(.022, .04, 1.51, 0xbbbad8, (index - 6.5) * .27, 0, 0, tray));
  for (const z of [-.48, 0, .48]) box(3.62, .04, .017, 0xbfb3da, 0, 0, z, tray);
  box(3.94, .18, 1.84, 0x536490, 0, .16, -.26);
  for (const z of [-1.1, .59]) box(3.97, .16, .08, 0x6b83b5, 0, .29, z);
  for (const x of [-1.95, 1.95]) {
    box(.08, .16, 1.68, 0x6b83b5, x, .29, -.26);
    bar([x,.4,-.76], [x,.91,-.76], .047, palette.stand);
  }
  const feed = tube(.40, .27, .26, 0x9d85cc, -.90, 1.68, -.53);
  feed.rotation.z = .18;
  const beads = Array.from({length: 12}, (_, index) =>
    ball(index < 6 ? .086 : .147, index < 6 ? 0x75e0d5 : 0xffbc63, 0, 0, 0));
  label('篩網', .44, 1.54, -.30, .81);
  label('收集盤', 1.14, .58, .62, .96);
  return ({aperture, rate}, {readings}, fraction, t) => {
    tray.position.y = .86 + Math.sin(t * 18) * (1 - fraction) * .03;
    const pitch = [.24, .36, .52][aperture];
    for (const [index, wire] of wires.entries()) {
      wire.position.x = (index - 6.5) * pitch;
      wire.visible = Math.abs(wire.position.x) < 1.82;
    }
    for (const [index, bead] of beads.entries()) {
      const size = index < 6 ? 0 : 1;
      const collected = size ? index - 6 >= readings[1][1] : index < readings[0][1];
      const landingHeight = (size ? .147 : .086) + (collected ? .26 : .89);
      const delay = (index % 6) * (rate ? .045 : .017);
      const p = THREE.MathUtils.clamp((fraction - delay) * 1.65, 0, 1);
      const destinationX = (index % 6 - 2.5) * .53;
      const destinationZ = size ? -.43 : .07;
      position(bead, -.9 + (destinationX + .9) * p,
        1.65 + (landingHeight - 1.65) * p * p, -.54 + (destinationZ + .54) * p);
    }
  };
};

const circuitBench = ({box, tube, ball, bar, group, label}) => {
  box(4.9, .18, 2.3, 0x22746b, 0, .16, -.37);
  const y = .32, back = -1.04, front = .31;
  const wireColor = 0xe5b477;
  bar([-2,y,back], [-.4,y,back], .054, wireColor);
  bar([.31,y,back], [2,y,back], .054, wireColor);
  for (const x of [-2, 2]) bar([x,y,back], [x,y,front], .056, wireColor);
  bar([-2,y,front], [2,y,front], .055, wireColor);
  box(.67, .4, .89, 0xab6e54, -2, .45, -.35);
  box(.45, .08, .71, 0xf3be78, -2, .69, -.35);
  tube(.077, .077, .061, 0xf7de97, -2, .77, -.64);
  const pivot = group(-.35, y, back);
  box(.69, .073, .11, 0xfdd08b, .32, .038, 0, pivot);
  for (const x of [-.35, .32]) tube(.09, .09, .05, palette.stand, x, y, back);
  box(.40, .14, .15, 0xe9cc94, .35, y + .055, front);
  for (const x of [.21, .32, .42]) box(.034, .158, .16, 0x9b6269, x, y + .055, front);
  tube(.23, .25, .16, 0xb2d3d3, 2, .31, -.29);
  const baseMaterial = new THREE.MeshStandardMaterial({color: 0x648288, emissiveIntensity: .45});
  const bulb = ball(.201, baseMaterial, 2, .54, -.29);
  const pulses = Array.from({length: 14}, () => ball(.06, 0xe1ffee, 0, y, 0));
  label('開關', -.1, 1.15, -1.0, .83);
  label('指示燈', 2.04, 1.06, -.23, 1.0);
  return ({bridge, resistor}, {passed}, _fraction, t) => {
    pivot.rotation.z = bridge ? 0 : .55;
    const color = !bridge ? 0x527680 : passed ? 0x71f3ce : 0xffa36f;
    bulb.material.color.setHex(color);
    bulb.material.emissive.setHex(bridge ? color : 0x0);
    for (const [index, pulse] of pulses.entries()) {
      pulse.visible = Boolean(bridge);
      const s = (index / pulses.length + t * (.34 / resistor)) % 1 * 10.70;
      if (s < 4) position(pulse, s - 2, y + .07, back);
      else if (s < 5.35) position(pulse, 2, y + .07, back + s - 4);
      else if (s < 9.35) position(pulse, 2 - (s - 5.35), y + .07, front);
      else position(pulse, -2, y + .07, front - (s - 9.35));
    }
  };
};

const laminateBench = ({box, tube, bar, group, label}) => {
  for (const x of [-2.19, 2.19]) {
    box(.42, .55, 1.13, palette.stand, x, .31, -.39);
    box(.47, .10, 1.19, 0xa9c5d8, x, .63, -.39);
  }
  const laminate = Array.from({length: 17}, (_, index) => {
    const tile = group((index - 8) * .276, .68, -.40);
    box(.29, .11, 1.08, 0x9c6445, 0, .02, 0, tile);
    box(.29, .06, 1.08, 0xdf9d6a, 0, .106, 0, tile);
    const firstFibres = [];
    const alternateFibres = [];
    for (const z of [-.38, .10, .40]) {
      firstFibres.push(bar([-.138,.142,z], [.138,.142,z], .012, 0xfbe1ad, tile));
    }
    for (const x of [-.077, .079]) {
      alternateFibres.push(bar([x,.142,-.52], [x,.142,.52], .010, 0xfbe1ad, tile));
    }
    return {tile, firstFibres, alternateFibres};
  });
  const weight = group();
  box(.72, .37, .58, 0xf3bf68, 0, .22, 0, weight);
  tube(.16, .16, .07, 0x9e7045, 0, .46, 0, weight);
  label('砝碼', .04, 1.69, -.45, .89);
  label('固定支點', -2.28, 1.01, -.58, 1.12);
  label('固定支點', 2.28, 1.01, -.58, 1.12);
  return ({layer, load}, {readings}, fraction) => {
    const xOfWeight = load ? 1.1 : 0;
    const depth = readings[0][1] * .037 * fraction;
    const elevation = x => .69 - depth * Math.max(0, 1 - (x / 2.2) ** 2);
    for (const [index, {tile, firstFibres, alternateFibres}] of laminate.entries()) {
      const x = (index - 8) * .276;
      tile.position.y = elevation(x);
      tile.rotation.z = Math.atan(depth * 2 * x / (2.2 ** 2));
      const crossed = layer === 3 && index % 2 === 0;
      for (const fibre of firstFibres) fibre.visible = !crossed;
      for (const fibre of alternateFibres) fibre.visible = crossed;
    }
    position(weight, xOfWeight, elevation(xOfWeight) + .14 + .24 * (1 - fraction), -.40);
  };
};

const turbineStand = ({mesh, box, tube, ball, group, bar, label}) => {
  tube(.11, .26, 1.83, 0xc0d7e6, .33, .98, -.52);
  tube(.38, .49, .13, palette.stand, .33, .13, -.52);
  const nacelle = group(.33, 1.91, -.52);
  box(.38, .29, .68, 0xb7d6ec, 0, 0, -.04, nacelle);
  const rotor = group(0, 0, .29, nacelle);
  ball(.13, 0xa6cee3, 0, 0, .085, rotor);
  const blades = [];
  const outline = new THREE.Shape();
  outline.moveTo(-.04,.11);
  outline.quadraticCurveTo(-.092,.51,-.072,1.17);
  outline.quadraticCurveTo(.014,1.28,.061,1.13);
  outline.quadraticCurveTo(.16,.58,.045,.108);
  outline.lineTo(-.04,.11);
  for (let i = 0; i < 3; i++) {
    const arm = group(0, 0, 0, rotor);
    arm.rotation.z = i / 3 * tau;
    const blade = mesh(new THREE.ExtrudeGeometry(outline, {depth: .047, bevelEnabled: false}),
      palette.bright, 0, 0, 0, arm);
    blades.push(blade);
  }
  const flecks = Array.from({length: 20}, (_, i) => ball(.055, i % 2 ? 0x72d9e7 : 0xb8eff4, 0, 0, 0));
  for (const x of [-2.28, -1.7]) {
    bar([x,.85,.70], [x + .38,.85,.32], .027, 0x61cfd7);
    bar([x + .19,.85,.33], [x + .38,.85,.32], .026, 0x61cfd7);
    bar([x + .36,.85,.52], [x + .38,.85,.32], .026, 0x61cfd7);
  }
  label('風向', -2.1, 1.28, .4, .87);
  label('發電機', 1.58, 1.12, -.17, 1.06);
  box(.58, .60, .54, 0x4680ad, 1.51, .32, -.44);
  return ({yaw, pitch}, {readings}, _fraction, t) => {
    nacelle.rotation.y = yaw < 1 ? -.8 : .24;
    rotor.rotation.z = -t * readings[0][1] * .94;
    blades.forEach(blade => { blade.rotation.y = (pitch - 4) * .13; });
    for (const [index, particle] of flecks.entries()) {
      const travel = (index * .16 + t * .49) % 1;
      position(particle, -2.48 + travel * 4.44, 1.35 + index % 4 * .22, .67 - travel * .88);
      particle.scale.set(1.45, .79, .82);
    }
  };
};

const sensorStand = ({box, tube, ball, bar, group, label}) => {
  const needles = [];
  for (const [index, x] of [-1.31, 1.31].entries()) {
    const panel = tube(.95, .95, .23, 0x5c7792, x, 1.14, -.55);
    panel.rotation.x = Math.PI / 2;
    const face = tube(.86, .86, .055, 0x283e60, x, 1.14, -.407);
    face.rotation.x = Math.PI / 2;
    for (let tick = 0; tick <= 9; tick++) {
      const phi = Math.PI * (2.05 - 1.35 * tick / 9);
      const tip = [x + .84 * Math.cos(phi), 1.14 + .84 * Math.sin(phi), -.35];
      const inner = [x + .69 * Math.cos(phi), 1.14 + .69 * Math.sin(phi), -.35];
      bar(inner, tip, .024, tick === (index ? 6 : 0) ? palette.mint : 0xbacfe1);
    }
    const needle = group(x, 1.14, -.31);
    box(.64, .038, .029, palette.amber, .31, 0, 0, needle);
    ball(.073, palette.bright, 0, 0, .03, needle);
    needles.push(needle);
    box(1.4, .12, .72, 0x708da6, x, .15, -.55);
    label(index ? '高點 · 6' : '零點 · 0', x, 2.27, -.42, 1.34);
  }
  return (_values, {readings}, fraction) => {
    for (const [index, needle] of needles.entries()) {
      const value = Math.min(9, readings[index][1]) * (.18 + .82 * fraction);
      needle.rotation.z = Math.PI * (2.05 - 1.35 * value / 9);
    }
  };
};

const models = {
  aerospace: windTunnel,
  'agriculture-food': irrigationBed,
  chemicals: sieveBench,
  electronics: circuitBench,
  materials: laminateBench,
  renewable: turbineStand,
  sensors: sensorStand
};

export function createMachineScene(canvas, {dispatch, onContextLoss}, config) {
  const stage = createGameStage(canvas, onContextLoss, {background: 0x13273d});
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera();
  camera.position.set(4.1, 5.4, 8.1);
  camera.lookAt(0, .64, -.12);
  camera.updateMatrixWorld();
  scene.add(new THREE.HemisphereLight(0xeaf8ff, 0x435a79, 2.30));
  const key = new THREE.DirectionalLight(0xfff0d7, 2.10);
  position(key, -1, 4, 5);
  scene.add(key);

  const tools = workshop(scene);
  const {box, tube, group, label} = tools;
  const platform = new THREE.Color(config.color).lerp(new THREE.Color(palette.platform), .78);
  box(6.42, .23, 3.82, platform.getHex(), 0, -.11, .03);
  const machine = models[config.industry](tools);

  const knobs = config.controls.map(({id, label: caption}, index) => {
    const pad = group(index ? 1.39 : -1.39, .08, 1.41);
    const plate = box(1.64, .16, .58, 0x355974, 0, .04, 0, pad);
    plate.userData.control = id;
    const hit = tube(.23, .25, .18, 0x5691b3, 0, .19, 0, pad);
    hit.userData.control = id;
    const grip = group(0, .292, 0, pad);
    const bar = box(.36, .065, .13, 0xd4edf3, 0, 0, 0, grip);
    bar.userData.control = id;
    label(caption, pad.position.x, .29, 1.81, 1.12);
    return {grip, targets: [plate, hit, bar]};
  });
  const targets = knobs.flatMap(({targets}) => targets);
  const ray = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let pressed, state, frame;
  const start = performance.now();

  function draw() {
    stage.renderer.render(scene, camera);
  }

  function render(next, {reducedMotion}) {
    cancelAnimationFrame(frame);
    const values = config.values(next.selected);
    const readings = config.measure(values);
    const tested = state && state.run !== next.run;
    state = next;
    config.controls.forEach(({id, options}, index) => {
      const selected = options.findIndex(item => item.id === next.selected[id]);
      knobs[index].grip.rotation.y = -.78 + selected * .78;
    });
    if (reducedMotion) {
      machine(values, readings, 1, .36);
      draw();
      return;
    }
    const beginning = performance.now();
    const duration = tested ? 1550 : 1010;
    function animate(now) {
      const proportion = Math.min(1, (now - beginning) / duration);
      machine(values, readings, proportion, (now - start) / 1000);
      draw();
      if (proportion < 1) frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
  }

  stage.listen('pointerdown', event => {
    if (event.isPrimary && event.button === 0) pressed = {id: event.pointerId, x: event.clientX, y: event.clientY};
  });
  stage.listen('pointercancel', () => { pressed = undefined; });
  stage.listen('pointerup', event => {
    const tap = pressed;
    pressed = undefined;
    if (!tap || tap.id !== event.pointerId || !state || Math.hypot(tap.x - event.clientX, tap.y - event.clientY) > 10) return;
    const bounds = canvas.getBoundingClientRect();
    pointer.set((event.clientX - bounds.left) / bounds.width * 2 - 1, 1 - (event.clientY - bounds.top) / bounds.height * 2);
    ray.setFromCamera(pointer, camera);
    const hit = ray.intersectObjects(targets, false)[0]?.object.userData.control;
    const control = config.controls.find(({id}) => id === hit);
    if (!control) return;
    const active = control.options.findIndex(item => item.id === state.selected[control.id]);
    dispatch({type: 'adjust', value: control.id + ':' + control.options[(active + 1) % control.options.length].id});
  });

  stage.observeResize((width, height) => {
    const aspect = width / height;
    const halfHeight = Math.max(2.33, 3.57 / aspect);
    const halfWidth = halfHeight * aspect;
    camera.left = -halfWidth;
    camera.right = halfWidth;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
    draw();
  });

  return {render, dispose() {
    cancelAnimationFrame(frame);
    for (const texture of tools.textures) texture.dispose();
    stage.dispose(scene);
  }};
}

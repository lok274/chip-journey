import * as THREE from '../vendor/three-r183/three.module.min.js';
import {createGameStage} from './mini-game-stage.mjs';
import {raisedThread, repeatedRow, shuttleSide, warpThreads, weaveRows} from './fashion-weaving-game.mjs';

const warpX = Array.from({length: warpThreads}, (_, index) => -1.55 + 3.1 * index / (warpThreads - 1));
const clothZ = [1.08, 0.76, 0.44, 0.12];
const feedZ = -0.56;
const threadY = 0.91;
const crossingHeight = 0.069;
const shuttleX = 2.27;
const clothEdge = 1.68;
const controlsZ = 2.08;

export function createScene(canvas, {dispatch, onContextLoss}) {
  const stage = createGameStage(canvas, onContextLoss, {background: 0x142941});
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-3.7, 3.7, 2.55, -2.55, 0.1, 35);
  camera.position.set(2.45, 7.5, 9.65);
  camera.lookAt(0, 0.53, 0.18);
  scene.add(new THREE.HemisphereLight(0xfff6e6, 0x4c6382, 2.15));
  const key = new THREE.DirectionalLight(0xfff7e3, 2.18);
  key.position.set(-3.5, 5.7, 4);
  scene.add(key);

  const material = (color, extra = {}) => new THREE.MeshStandardMaterial({color, roughness: 0.72, ...extra});
  const floor = material(0x263f58);
  const seam = material(0x425974);
  const walnut = material(0x79533d);
  const oak = material(0xb78457);
  const brass = material(0xb4966a, {metalness: 0.25});
  const metal = material(0x607487, {metalness: 0.3});
  const tray = material(0x2e4c62);
  const worm = material(0xcab48e);
  const brightWarp = material(0xffebc5);
  const mutedWarp = material(0xcfbe98);
  const coolYarn = material(0x50c5b7);
  const incorrectYarn = material(0xea9a81);
  const leverIdle = material(0x365976);
  const leverActive = material(0xffc47b);
  const targets = [];
  const textures = [];

  function mesh(parent, geometry, surface, x = 0, y = 0, z = 0) {
    const object = new THREE.Mesh(geometry, surface);
    object.position.set(x, y, z);
    parent.add(object);
    return object;
  }

  function box(parent, surface, width, height, depth, x, y, z) {
    return mesh(parent, new THREE.BoxGeometry(width, height, depth), surface, x, y, z);
  }

  function label(parent, copy, x, y, z, width, action) {
    const art = document.createElement('canvas');
    art.width = 156;
    art.height = 56;
    const context = art.getContext('2d');
    context.fillStyle = '#14283e';
    context.fillRect(2, 2, 152, 52);
    context.strokeStyle = '#90abc3';
    context.lineWidth = 2;
    context.strokeRect(2, 2, 152, 52);
    context.fillStyle = '#fff1d0';
    context.font = '700 30px system-ui, sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(copy, 78, 28);
    const texture = new THREE.CanvasTexture(art);
    texture.colorSpace = THREE.SRGBColorSpace;
    textures.push(texture);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({map: texture, depthTest: false}));
    sprite.position.set(x, y, z);
    sprite.scale.set(width, width * 56 / 156, 1);
    sprite.renderOrder = 4;
    sprite.userData.action = action;
    parent.add(sprite);
    targets.push(sprite);
  }

  box(scene, floor, 6.21, 0.13, 4.88, 0, -0.05, 0.02);
  for (const z of [-1.34, -0.28, 0.78, 1.84]) box(scene, seam, 6.12, 0.009, 0.012, 0, 0.019, z);
  for (const side of [-1, 1]) {
    const x = side * 1.96;
    box(scene, walnut, 0.31, 0.18, 3.94, x, 0.13, 0);
    for (const z of [-1.62, 1.62]) {
      box(scene, walnut, 0.22, 0.82, 0.22, x, 0.52, z);
      box(scene, brass, 0.26, 0.074, 0.26, x, 0.94, z);
    }
    box(scene, oak, 0.25, 0.20, 3.75, x, 0.76, 0);
    box(scene, tray, 0.88, 0.11, 0.75, side * shuttleX, 0.79, feedZ);
  }
  for (const z of [-1.64, 1.64]) {
    const axle = mesh(scene, new THREE.CylinderGeometry(0.14, 0.14, 4.19, 20), oak, 0, 0.78, z);
    axle.rotation.z = Math.PI / 2;
    for (const side of [-1, 1]) box(scene, walnut, 0.27, .29, .3, 2.10 * side, .77, z);
  }
  const clothRoll = mesh(scene, new THREE.CylinderGeometry(0.19, 0.19, 3.24, 20), worm, 0, 0.74, 1.58);
  clothRoll.rotation.z = Math.PI / 2;
  // Guide slots make the two groups visibly distinct as they rise.
  for (const [index, x] of warpX.entries()) {
    box(scene, metal, 0.052, 0.27, 0.061, x, 0.73, -1.1);
    box(scene, index % 2 === 0 ? oak : brass, 0.16, 0.063, 0.14, x, 0.87, -1.1);
  }

  const levers = {};
  for (const [group, x, copy] of [['odd', -0.82, '提奇數組'], ['even', 0.82, '提偶數組']]) {
    box(scene, walnut, 1.23, 0.15, 0.59, x, 0.11, controlsZ);
    const lever = box(scene, leverIdle, 1.07, 0.19, 0.55, x, 0.27, controlsZ);
    lever.userData.action = {type: 'group', value: group};
    targets.push(lever);
    levers[group] = lever;
    label(scene, copy, x, 0.53, controlsZ + 0.14, 1.09, lever.userData.action);
  }

  const shuttle = new THREE.Group();
  scene.add(shuttle);
  const shuttleBody = new THREE.Shape()
    .moveTo(-0.4, 0).lineTo(-0.23, -0.14).lineTo(0.23, -0.14)
    .lineTo(0.4, 0).lineTo(0.23, 0.14).lineTo(-0.23, 0.14).closePath();
  const hull = new THREE.ExtrudeGeometry(shuttleBody, {depth: 0.10, bevelEnabled: true, bevelSegments: 2, bevelThickness: 0.025, bevelSize: 0.025});
  hull.rotateX(-Math.PI / 2);
  const shuttleTop = mesh(shuttle, hull, coolYarn);
  const bobbin = mesh(shuttle, new THREE.CylinderGeometry(0.062, 0.062, 0.36, 14), walnut, 0, 0.107, 0);
  bobbin.rotation.z = Math.PI / 2;
  for (const part of [shuttleTop, bobbin]) {
    part.userData.action = {type: 'weave'};
    targets.push(part);
  }
  label(shuttle, '梭仔', 0, 0.25, 0.15, 0.58, shuttleTop.userData.action);
  shuttle.position.set(-shuttleX, threadY, feedZ);

  const warpUnit = new THREE.CylinderGeometry(0.026, 0.026, 1, 7);
  const weftUnit = new THREE.CylinderGeometry(0.045, 0.045, 1, 9);
  const sectionCount = clothZ.length + 4;
  const warp = warpX.map(() => Array.from({length: sectionCount}, () => mesh(scene, warpUnit, mutedWarp)));
  const finished = Array.from({length: weaveRows}, () => mesh(scene, weftUnit, coolYarn));
  const working = mesh(scene, weftUnit, coolYarn);
  const p = new THREE.Vector3();
  const q = new THREE.Vector3();
  const direction = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);

  function thread(segment, x1, y1, z1, x2, y2, z2) {
    p.set(x1, y1, z1);
    q.set(x2, y2, z2);
    direction.subVectors(q, p);
    const length = direction.length();
    if (length < 0.01) {
      segment.visible = false;
      return;
    }
    segment.visible = true;
    segment.position.copy(p).lerp(q, 0.5);
    segment.quaternion.setFromUnitVectors(up, direction.divideScalar(length));
    segment.scale.y = length;
  }

  function drawArrangement(state, rows) {
    for (const [i, x] of warpX.entries()) {
      const raised = raisedThread(state.group, i);
      const lift = raised ? 0.23 : state.group ? -0.07 : 0;
      const points = [[threadY, -1.65], [threadY + lift, -1.08], [threadY + lift, feedZ], [threadY, -0.1]];
      for (let row = rows.length - 1; row >= 0; row--) {
        const above = raisedThread(rows[row], i);
        points.push([threadY + (above ? crossingHeight : -crossingHeight), clothZ[row]]);
      }
      points.push([threadY, 1.65]);
      warp[i].forEach((piece, index) => {
        if (index >= points.length - 1) {
          piece.visible = false;
          return;
        }
        const [y1, z1] = points[index];
        const [y2, z2] = points[index + 1];
        piece.material = raised || index > 2 ? brightWarp : mutedWarp;
        thread(piece, x, y1, z1, x, y2, z2);
      });
    }

    for (const [i, row] of finished.entries()) {
      if (i >= rows.length) {
        row.visible = false;
      } else {
        row.material = repeatedRow(rows, i) ? incorrectYarn : coolYarn;
        thread(row, -clothEdge, threadY, clothZ[i], clothEdge, threadY, clothZ[i]);
      }
    }
    for (const [group, lever] of Object.entries(levers)) {
      lever.material = state.group === group ? leverActive : leverIdle;
      lever.position.y = state.group === group ? 0.23 : 0.27;
    }
  }

  function drawFrame(state) {
    drawArrangement(state, state.rows);
    working.visible = false;
    shuttle.position.set(shuttleSide(state.rows.length) * shuttleX, threadY, feedZ);
    stage.renderer.render(scene, camera);
  }

  function crossingFrame(state, rows, row, progress, incorrect) {
    drawArrangement(state, rows);
    const from = shuttleSide(row);
    const travel = Math.min(progress / 0.7, 1);
    const easedTravel = travel * travel * (3 - 2 * travel);
    shuttle.position.set(THREE.MathUtils.lerp(shuttleX * from, -shuttleX * from, easedTravel), threadY, feedZ);
    const beat = Math.max((progress - 0.7) / 0.3, 0);
    const z = THREE.MathUtils.lerp(feedZ, clothZ[row], beat);
    const end = THREE.MathUtils.clamp(shuttle.position.x, -clothEdge, clothEdge);
    working.material = incorrect && beat > 0.5 ? incorrectYarn : coolYarn;
    thread(working, from * clothEdge, threadY, z, end, threadY, z);
    stage.renderer.render(scene, camera);
  }

  let current;
  let frame = 0;
  function render(next, {reducedMotion}) {
    cancelAnimationFrame(frame);
    const previous = current;
    current = next;
    const difference = next.rows.length - (previous?.rows.length || 0);
    const oneRowChanged = previous && Math.abs(difference) === 1;
    if (!oneRowChanged || reducedMotion) {
      drawFrame(next);
      return;
    }

    const advancing = difference > 0;
    const rows = advancing ? previous.rows : next.rows;
    const active = advancing ? next.rows : previous.rows;
    const incorrect = repeatedRow(active);
    const start = performance.now();
    const duration = advancing ? 720 : 470;
    function animate(now) {
      const progress = Math.min(Math.max((now - start) / duration, 0), 1);
      if (progress < 1) {
        crossingFrame(next, rows, rows.length, advancing ? progress : 1 - progress, incorrect);
        frame = requestAnimationFrame(animate);
      } else {
        drawFrame(next);
      }
    }
    frame = requestAnimationFrame(animate);
  }

  const ray = new THREE.Raycaster();
  let pressed;
  stage.listen('pointerdown', event => {
    if (event.isPrimary && event.button === 0 && current) {
      pressed = {id: event.pointerId, x: event.clientX, y: event.clientY};
    }
  });
  stage.listen('pointercancel', () => { pressed = undefined; });
  stage.listen('pointerup', event => {
    const start = pressed;
    pressed = undefined;
    if (!start || start.id !== event.pointerId || Math.hypot(start.x - event.clientX, start.y - event.clientY) > 10) return;
    const bounds = canvas.getBoundingClientRect();
    ray.setFromCamera({
      x: (event.clientX - bounds.left) / bounds.width * 2 - 1,
      y: 1 - (event.clientY - bounds.top) / bounds.height * 2
    }, camera);
    const target = ray.intersectObjects(targets, false)[0]?.object;
    if (target) dispatch(target.userData.action);
  });

  stage.observeResize((width, height) => {
    const aspect = width / height;
    const halfHeight = Math.max(2.38, 3.67 / aspect);
    const halfWidth = halfHeight * aspect;
    camera.left = -halfWidth;
    camera.right = halfWidth;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
    if (current) drawFrame(current);
  });

  return {
    render,
    dispose() {
      cancelAnimationFrame(frame);
      for (const texture of textures) texture.dispose();
      stage.dispose(scene);
    }
  };
}

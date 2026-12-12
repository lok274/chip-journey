import * as THREE from '../vendor/three-r183/three.module.min.js';
import {createGameStage} from './mini-game-stage.mjs';
import {pipeJunctions, traceWater, valveLocations, valveNames, waterLinks} from './water-distribution-game.mjs';

const pipeHeight = 0.30;
const flowDuration = 2300;

export function createScene(canvas, {dispatch, onContextLoss}) {
  const stage = createGameStage(canvas, onContextLoss, {background: 0x102337});
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-4.5, 4.5, 3.25, -3.25, 0.1, 40);
  camera.position.set(3.80, 8.50, 12.80);
  camera.lookAt(-0.13, 0.30, 0.02);
  scene.add(new THREE.HemisphereLight(0xd8f7ff, 0x526278, 2.00));
  const sun = new THREE.DirectionalLight(0xffe9d0, 2.12);
  sun.position.set(-3, 7, 5);
  scene.add(sun);

  const matte = (color, extra = {}) => new THREE.MeshStandardMaterial({color, roughness: 0.68, ...extra});
  const deck = matte(0x214159);
  const border = matte(0x466d84);
  const paving = matte(0x385a6c);
  const tank = matte(0x508cbb, {metalness: 0.24});
  const tankTrim = matte(0x93b6ca, {metalness: 0.22});
  const waterSurface = matte(0x4ad0ea, {emissive: 0x123c51, roughness: 0.40});
  const closedPipe = matte(0x57788c, {metalness: 0.25});
  const activePipe = matte(0x3799ab, {emissive: 0x164451, metalness: 0.20});
  const leakBody = matte(0xa64b43, {emissive: 0x3a1518});
  const leakAccent = matte(0xff956f, {emissive: 0x591f15});
  const openValve = matte(0x43b7ae, {metalness: 0.34, emissive: 0x114a47});
  const closedValve = matte(0xc87d49, {metalness: 0.34, emissive: 0x4d2214});
  const pulseMaterial = new THREE.MeshBasicMaterial({color: 0xb4fbff});
  const buildingBody = {north: matte(0xb38c57), south: matte(0x4d83a5)};
  const slateRoof = matte(0x466a87);
  const offWindow = matte(0x53748a);
  const onWindow = matte(0x8aebef, {emissive: 0x277b85});
  const textures = [];
  const targets = [];

  function mesh(geometry, material, x, y, z) {
    const object = new THREE.Mesh(geometry, material);
    object.position.set(x, y, z);
    scene.add(object);
    return object;
  }

  function box(width, height, depth, material, x, y, z) {
    return mesh(new THREE.BoxGeometry(width, height, depth), material, x, y, z);
  }

  function cylinder(radius, height, material, x, y, z) {
    return mesh(new THREE.CylinderGeometry(radius, radius, height, 24), material, x, y, z);
  }

  function label(text, x, y, z, width, color = '#d8f8ff') {
    const plate = document.createElement('canvas');
    plate.width = 128;
    plate.height = 56;
    const ink = plate.getContext('2d');
    ink.fillStyle = '#18334b';
    ink.fillRect(1, 1, 126, 54);
    ink.strokeStyle = '#8db0c4';
    ink.lineWidth = 3;
    ink.strokeRect(2, 2, 124, 52);
    ink.fillStyle = color;
    ink.font = `bold ${text.length === 1 ? 50 : 37}px system-ui, sans-serif`;
    ink.textAlign = 'center';
    ink.textBaseline = 'middle';
    ink.fillText(text, 64, 30);
    const texture = new THREE.CanvasTexture(plate);
    texture.colorSpace = THREE.SRGBColorSpace;
    textures.push(texture);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({map: texture, depthWrite: false}));
    sprite.position.set(x, y, z);
    sprite.scale.set(width, width * plate.height / plate.width, 1);
    scene.add(sprite);
    return sprite;
  }

  box(8.28, 0.20, 4.48, deck, -0.05, -0.13, 0);
  box(8.30, 0.048, 4.51, border, -0.05, -0.03, 0);
  box(8.15, 0.026, 4.33, paving, -0.05, 0, 0);
  for (const z of [-1.30, 0, 1.30]) box(7.76, 0.038, 0.08, deck, -0.11, 0.01, z);

  const [tankX, tankZ] = pipeJunctions.tank;
  cylinder(0.53, 0.24, tankTrim, tankX, 0.16, tankZ);
  cylinder(0.48, 0.88, tank, tankX, 0.66, tankZ);
  cylinder(0.50, 0.085, tankTrim, tankX, 1.11, tankZ);
  cylinder(0.38, 0.08, waterSurface, tankX, 1.16, tankZ);
  label('水箱', tankX, 1.55, tankZ, 0.95);

  const outlets = {};
  for (const [id, text] of [['north', '上區'], ['south', '下區']]) {
    const [x, z] = pipeJunctions[id];
    box(0.98, 0.16, 0.90, tankTrim, x + 0.15, 0.11, z);
    box(0.78, 0.73, 0.67, buildingBody[id], x + 0.15, 0.50, z);
    box(0.92, 0.14, 0.78, slateRoof, x + 0.15, 0.93, z);
    const windows = [-0.19, 0.19].map(offset => box(0.21, 0.24, 0.035, offWindow, x + 0.15 + offset, 0.59, z + 0.35));
    outlets[id] = {windows};
    label(text, x + 0.15, 1.32, z, 0.83);
  }

  const connections = new Map();
  const yAxis = new THREE.Vector3(0, 1, 0);
  for (const {id, from, to} of waterLinks) {
    const start = new THREE.Vector3(pipeJunctions[from][0], pipeHeight, pipeJunctions[from][1]);
    const end = new THREE.Vector3(pipeJunctions[to][0], pipeHeight, pipeJunctions[to][1]);
    const axis = new THREE.Vector3().subVectors(end, start);
    const midpoint = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
    const conduit = cylinder(0.108, axis.length(), closedPipe, midpoint.x, pipeHeight, midpoint.z);
    conduit.quaternion.setFromUnitVectors(yAxis, axis.normalize());
    const dots = Array.from({length: 3}, () => mesh(new THREE.SphereGeometry(0.061, 9, 7), pulseMaterial, start.x, pipeHeight, start.z));
    dots.forEach(dot => { dot.visible = false; });
    connections.set(id, {start, end, conduit, dots});
  }
  for (const [junction, [x, z]] of Object.entries(pipeJunctions)) {
    if (junction === 'tank' || junction === 'north' || junction === 'south') continue;
    cylinder(0.143, 0.24, junction === 'leak' ? leakBody : border, x, pipeHeight, z);
  }

  const [leakX, leakZ] = pipeJunctions.leak;
  const leakRing = mesh(new THREE.TorusGeometry(0.207, 0.040, 8, 18), leakAccent, leakX, 0.47, leakZ);
  leakRing.rotation.x = Math.PI / 2;
  const leakDrops = Array.from({length: 4}, () => mesh(new THREE.SphereGeometry(0.065, 9, 7), pulseMaterial, leakX, 0.5, leakZ));
  leakDrops.forEach(drop => { drop.visible = false; });
  label('漏點', leakX, 0.75, leakZ - 0.44, 0.85, '#ffd2bc');

  const handles = {};
  for (const [id, [x, z]] of Object.entries(valveLocations)) {
    const flange = cylinder(0.28, 0.30, tankTrim, x, 0.33, z);
    const wheel = cylinder(0.30, 0.13, openValve, x, 0.61, z);
    const grip = box(0.50, 0.11, 0.11, tankTrim, x, 0.705, z);
    const tag = label(valveNames[id].letter, x, 0.84, z, 0.71);
    for (const control of [flange, wheel, grip, tag]) {
      control.userData.valve = id;
      targets.push(control);
    }
    handles[id] = {wheel, grip};
  }

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let pointerStart;
  let frame = 0;

  function draw() {
    stage.renderer.render(scene, camera);
  }

  function drawFlow(network, phase) {
    for (const [id, {start, end, dots}] of connections.entries()) {
      const direction = network.flow.get(id);
      if (!direction) continue;
      const pace = 0.0032 / start.distanceTo(end);
      dots.forEach((dot, index) => {
        const offset = (phase * pace + (index + 0.5) / dots.length) % 1;
        dot.position.lerpVectors(start, end, direction === 1 ? offset : 1 - offset);
        dot.position.y = 0.46;
      });
    }
    if (network.leak) {
      leakDrops.forEach((drop, index) => {
        const offset = (phase / 680 + index / leakDrops.length) % 1;
        const outward = index % 2 ? -1 : 1;
        drop.position.set(leakX + outward * 0.37 * offset, 0.49 + Math.sin(Math.PI * offset) * 0.40 - offset * 0.29, leakZ + 0.77 * offset);
      });
    }
    draw();
  }

  function render(state, {reducedMotion}) {
    cancelAnimationFrame(frame);
    const network = traceWater(state.valves);
    for (const [id, {conduit, dots}] of connections.entries()) {
      const movingWater = network.flow.has(id);
      conduit.material = movingWater ? activePipe : closedPipe;
      for (const dot of dots) dot.visible = movingWater;
    }
    for (const [id, {wheel, grip}] of Object.entries(handles)) {
      wheel.material = state.valves[id] ? openValve : closedValve;
      grip.rotation.y = (id === 'bypass' ? Math.PI / 2 : 0) + (state.valves[id] ? 0 : Math.PI / 2);
    }
    for (const [id, {windows}] of Object.entries(outlets)) {
      for (const window of windows) window.material = network[id] ? onWindow : offWindow;
    }
    for (const drop of leakDrops) drop.visible = network.leak;
    drawFlow(network, 0);
    if (reducedMotion) return;
    const started = performance.now();
    function animate(now) {
      const elapsed = now - started;
      drawFlow(network, elapsed);
      if (elapsed < flowDuration) frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
  }

  stage.listen('pointerdown', event => {
    if (event.isPrimary && event.button === 0) pointerStart = {id: event.pointerId, x: event.clientX, y: event.clientY};
  });
  stage.listen('pointercancel', () => { pointerStart = undefined; });
  stage.listen('pointerup', event => {
    const tap = pointerStart;
    pointerStart = undefined;
    if (!tap || tap.id !== event.pointerId || Math.hypot(tap.x - event.clientX, tap.y - event.clientY) > 9) return;
    const bounds = canvas.getBoundingClientRect();
    pointer.set(2 * (event.clientX - bounds.left) / bounds.width - 1, 1 - 2 * (event.clientY - bounds.top) / bounds.height);
    raycaster.setFromCamera(pointer, camera);
    const valve = raycaster.intersectObjects(targets, false)[0]?.object.userData.valve;
    if (valve) dispatch({type: 'valve', value: valve});
  });

  stage.observeResize((width, height) => {
    const aspect = width / height;
    const halfHeight = Math.max(2.65, 4.45 / aspect);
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
    for (const texture of textures) texture.dispose();
    const detached = new Set([activePipe, closedPipe, openValve, closedValve, onWindow, offWindow]);
    scene.traverse(object => detached.delete(object.material));
    for (const material of detached) material.dispose();
    stage.dispose(scene);
  }};
}

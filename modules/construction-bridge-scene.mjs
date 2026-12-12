import * as THREE from '../vendor/three-r183/three.module.min.js';
import {createGameStage} from './mini-game-stage.mjs';
import {curveAt, currentReading, endPier, flexLimit, positions} from './construction-bridge-game.mjs';

const deckHeight = 1.53;
const deckTop = 1.68;
const sagScale = 0.062;
const loadBlue = 0x65b8eb;
const socketGold = 0xd4a962;

export function createScene(canvas, {dispatch, onContextLoss}) {
  const stage = createGameStage(canvas, onContextLoss, {background: 0x15283f});
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-5.2, 5.2, 3, -3, 0.1, 50);
  camera.position.set(3.55, 6.5, 12.2);
  camera.lookAt(0, 0.84, 0);
  scene.add(new THREE.HemisphereLight(0xe1f7ff, 0x435773, 2.15));
  const sun = new THREE.DirectionalLight(0xfdf1d7, 2.2);
  sun.position.set(-4, 8, 5);
  scene.add(sun);

  const material = (color, extra = {}) => new THREE.MeshStandardMaterial({color, roughness: 0.67, ...extra});
  const bank = material(0x7c8e86);
  const bankEdge = material(0x93a58b);
  const water = material(0x326785, {roughness: 0.42});
  const pier = material(0x9da69d);
  const pierCap = material(0x6f8185);
  const extraPierMaterial = material(0xc3a46c, {metalness: 0.15});
  const centerCap = material(0xe8cb89);
  const neutralDeck = material(0x839bb0);
  const stressedDeck = material(0xcca297);
  const railMaterial = material(0xdfe4d8, {metalness: 0.4});
  const crate = material(0xf5b758);
  const crateTrim = material(0x8b5b30);
  const lineMaterial = new THREE.LineBasicMaterial({color: 0xb9f2f6, transparent: true, opacity: 0.25});
  const base = new THREE.Group();
  scene.add(base);

  function addMesh(parent, geometry, surface, x, y, z) {
    const mesh = new THREE.Mesh(geometry, surface);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }

  function box(parent, surface, width, height, depth, x, y, z) {
    return addMesh(parent, new THREE.BoxGeometry(width, height, depth), surface, x, y, z);
  }

  function buildPier(parent, body, cap, x) {
    box(parent, cap, 0.83, 0.15, 1.37, x, 0.04, 0);
    box(parent, body, 0.53, 1.31, 1.04, x, 0.71, 0);
    box(parent, cap, 0.73, 0.21, 1.26, x, 1.32, 0);
  }

  box(base, water, 11.3, 0.12, 4.65, 0, -0.055, 0);
  for (const side of [-1, 1]) {
    box(base, bank, 1.5, 0.34, 4.65, side * 4.86, 0.02, 0);
    box(base, bankEdge, 0.3, 0.11, 4.61, side * 4.16, 0.075, 0);
    buildPier(base, pier, pierCap, side * endPier);
  }
  for (const [x, z, width] of [[-2.9, -1.8, 0.9], [0.4, -1.38, 2.1], [-1.7, 1.58, 1.2], [2.65, 1.83, 1.2], [0, 2.17, 1]]) {
    const geom = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(x, 0.023, z),
      new THREE.Vector3(x + width, 0.023, z)
    ]);
    base.add(new THREE.Line(geom, lineMaterial));
  }

  const movingPier = new THREE.Group();
  scene.add(movingPier);
  buildPier(movingPier, extraPierMaterial, centerCap, 0);
  movingPier.visible = false;

  const segmentCount = 33;
  const deckWidth = 8.5;
  const segmentWidth = deckWidth / segmentCount;
  const segments = Array.from({length: segmentCount}, (_, index) => {
    const x = (index + 0.5) * segmentWidth - deckWidth / 2;
    const group = new THREE.Group();
    group.position.x = x;
    scene.add(group);
    const board = box(group, neutralDeck, segmentWidth + 0.007, 0.24, 1.52, 0, 0, 0);
    for (const z of [-0.69, 0.69]) box(group, railMaterial, segmentWidth + 0.005, 0.052, 0.059, 0, 0.13, z);
    return {x, group, board};
  });

  const weight = new THREE.Group();
  scene.add(weight);
  box(weight, crate, 0.66, 0.47, 0.55, 0, 0.235, -0.1);
  for (const x of [-0.18, 0.18]) {
    box(weight, crateTrim, 0.04, 0.489, 0.559, x, 0.238, -0.1);
  }
  box(weight, crateTrim, 0.67, 0.039, 0.564, 0, 0.061, -0.1);

  const targets = [];
  const loadMarks = {};
  const sockets = {};
  for (const [value, {loadX, supportX}] of Object.entries(positions)) {
    const pad = material(loadBlue, {emissive: 0x3b86b1, emissiveIntensity: 0.18});
    const socket = material(socketGold, {emissive: 0xa97342, emissiveIntensity: 0.14});
    const loadMark = addMesh(base, new THREE.CylinderGeometry(0.26, 0.29, 0.082, 20), pad, loadX, deckTop + 0.041, 0.63);
    const anchor = box(base, socket, 0.66, 0.16, 0.43, supportX, 0.11, 1.57);
    box(base, pierCap, 0.25, 0.07, 0.046, supportX, 0.205, 1.57);
    box(base, pierCap, 0.053, 0.07, 0.24, supportX, 0.205, 1.57);
    loadMark.userData.action = {type: 'load', value};
    anchor.userData.action = {type: 'support', value};
    targets.push(loadMark, anchor);
    loadMarks[value] = loadMark;
    sockets[value] = anchor;
  }

  const beamReference = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(-4, deckHeight, 0.93),
    new THREE.Vector3(4, deckHeight, 0.93)
  ]);
  const referenceLine = new THREE.Line(beamReference, new THREE.LineDashedMaterial({
    color: 0xb8d8e5, dashSize: 0.12, gapSize: 0.1, transparent: true, opacity: 0.55
  }));
  referenceLine.computeLineDistances();
  scene.add(referenceLine);

  let state;
  let frame = 0;
  let pressed;
  let shownSag = 0;

  function draw() {
    stage.renderer.render(scene, camera);
  }

  function apply(state, reading, sagProgress, lift, weightX) {
    shownSag = sagProgress;
    const deflection = x => curveAt(x, reading) * sagScale * sagProgress;
    movingPier.visible = state.support !== 'none';
    movingPier.position.x = positions[state.support]?.supportX ?? 0;
    for (const {x, group, board} of segments) {
      group.position.y = deckHeight - deflection(x);
      const gradient = (deflection(x - 0.05) - deflection(x + 0.05)) / 0.1;
      group.rotation.z = Math.atan(gradient);
      board.material = reading?.index > flexLimit && deflection(x) > 0.09 ? stressedDeck : neutralDeck;
    }
    for (const [id, mark] of Object.entries(loadMarks)) {
      mark.material.emissiveIntensity = state.load === id ? 1.25 : 0.18;
      mark.position.y = deckTop + 0.037 - deflection(positions[id].loadX);
    }
    for (const [id, mark] of Object.entries(sockets)) {
      mark.material.emissiveIntensity = state.support === id ? 0.88 : 0.14;
    }
    weight.position.set(weightX, deckTop - deflection(weightX) + lift, 0);
    referenceLine.visible = Boolean(reading?.index);
    draw();
  }

  function render(next, {reducedMotion}) {
    cancelAnimationFrame(frame);
    const old = state;
    state = next;
    const reading = currentReading(next);
    const targetX = positions[next.load].loadX;
    const testing = old && next.run > old.run;
    const moving = old && next.load !== old.load;
    if (reducedMotion || (!testing && !moving)) {
      apply(next, reading, reading ? 1 : 0, 0, targetX);
      return;
    }

    const started = performance.now();
    const duration = testing ? 870 : 340;
    const startX = weight.position.x;
    const startSag = testing ? 0 : shownSag;
    function animate(now) {
      const elapsed = Math.min(1, (now - started) / duration);
      const settle = 1 - (1 - elapsed) ** 3;
      const progress = testing ? Math.max(0, (elapsed - 0.38) / 0.62) : THREE.MathUtils.lerp(startSag, 1, settle);
      const lift = testing ? 0.58 * Math.sin(Math.PI * Math.min(1, elapsed / 0.68)) : 0.29 * Math.sin(Math.PI * elapsed);
      apply(next, reading, reading ? progress : 0, lift, THREE.MathUtils.lerp(startX, targetX, settle));
      if (elapsed < 1) frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
  }

  const raycaster = new THREE.Raycaster();
  stage.listen('pointerdown', event => {
    if (event.isPrimary && event.button === 0) pressed = {pointer: event.pointerId, x: event.clientX, y: event.clientY};
  });
  stage.listen('pointercancel', () => { pressed = undefined; });
  stage.listen('pointerup', event => {
    const tap = pressed;
    pressed = undefined;
    if (!tap || tap.pointer !== event.pointerId || Math.hypot(tap.x - event.clientX, tap.y - event.clientY) > 10) return;
    const bounds = canvas.getBoundingClientRect();
    raycaster.setFromCamera(new THREE.Vector2(
      (event.clientX - bounds.left) / bounds.width * 2 - 1,
      1 - (event.clientY - bounds.top) / bounds.height * 2
    ), camera);
    const action = raycaster.intersectObjects(targets, false)[0]?.object.userData.action;
    if (action) dispatch(action);
  });

  stage.observeResize((width, height) => {
    const ratio = width / height;
    const halfHeight = Math.max(2.37, 5.2 / ratio);
    camera.left = -halfHeight * ratio;
    camera.right = halfHeight * ratio;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
    draw();
  });

  return {
    render,
    dispose() {
      cancelAnimationFrame(frame);
      for (const surface of [neutralDeck, stressedDeck]) {
        if (segments.every(({board}) => board.material !== surface)) surface.dispose();
      }
      stage.dispose(scene);
    }
  };
}

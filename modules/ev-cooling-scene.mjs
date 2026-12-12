import * as THREE from '../vendor/three-r183/three.module.min.js';
import { createGameStage } from './mini-game-stage.mjs';
import { batteryLoad, currentCoolingTest, heatColor } from './ev-cooling-game.mjs';

const cellPositions = [-2.04, -0.68, 0.68, 2.04];
const pumpLevels = ['low', 'medium', 'high'];

export function createScene(canvas, { dispatch, onContextLoss }) {
  const stage = createGameStage(canvas, onContextLoss, { background: 0x121f35 });
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-4, 4, 2, -2, 0.1, 50);
  camera.position.set(3.7, 6.9, 10);
  camera.lookAt(0, 0.28, 0.16);

  const lights = new THREE.HemisphereLight(0xc4eaff, 0x405478, 2.25);
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(-2.5, 7, 3.8);
  scene.add(lights, key);

  const base = new THREE.Group();
  const names = [];
  const targets = [];
  const compartment = new THREE.MeshStandardMaterial({ color: 0x304967, roughness: 0.72 });
  const edge = new THREE.MeshStandardMaterial({ color: 0x5d7797, metalness: 0.22, roughness: 0.55 });
  const cellBase = new THREE.MeshStandardMaterial({ color: 0x223d5c });
  const cells = [];

  function addMesh(container, geometry, material, x, y, z) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    container.add(mesh);
    return mesh;
  }

  function box(container, material, width, height, depth, x, y, z) {
    return addMesh(container, new THREE.BoxGeometry(width, height, depth), material, x, y, z);
  }

  function label(name, x, y, z, width) {
    const textureCanvas = document.createElement('canvas');
    textureCanvas.width = 128;
    textureCanvas.height = 48;
    const context = textureCanvas.getContext('2d');
    context.fillStyle = '#162842';
    context.fillRect(2, 2, 124, 44);
    context.strokeStyle = '#8baeca';
    context.lineWidth = 2;
    context.strokeRect(2, 2, 124, 44);
    context.font = 'bold 26px sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillStyle = '#ffffff';
    context.fillText(name, 64, 25);
    const texture = new THREE.CanvasTexture(textureCanvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    names.push(texture);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false }));
    sprite.position.set(x, y, z);
    sprite.scale.set(width, width * 0.375, 1);
    sprite.renderOrder = 3;
    scene.add(sprite);
  }

  scene.add(base);
  box(base, compartment, 5.8, 0.22, 3.55, 0, 0, 0.05);
  box(base, edge, 5.88, 0.12, 0.12, 0, 0.17, -1.66);
  box(base, edge, 5.88, 0.12, 0.12, 0, 0.17, 1.79);
  for (const x of [-2.89, 2.89]) box(base, edge, 0.12, 0.12, 3.4, x, 0.17, 0.08);

  cellPositions.forEach((x, index) => {
    const body = new THREE.MeshStandardMaterial({ color: 0x79bdc5, roughness: 0.52, metalness: 0.15 });
    box(base, cellBase, 1.09, 0.21, 1.04, x, 0.2, -0.22);
    box(base, body, 1.02, 0.58, 0.95, x, 0.54, -0.22);
    for (const z of [-0.52, 0.08]) box(base, edge, 1.08, 0.045, 0.09, x, 0.85, z);
    label('ABCD'[index], x, 1.05, -0.02, 0.62);
    cells.push(body);
  });

  const routeSwitches = {};
  for (const [route, x, name] of [['near', -1.72, '近端'], ['balanced', 1.72, '分流']]) {
    const handle = new THREE.MeshStandardMaterial({ color: 0xf3c35c, emissive: 0x503103, roughness: 0.5 });
    const knob = addMesh(base, new THREE.CylinderGeometry(0.29, 0.32, 0.24, 16), handle, x, 0.36, 1.25);
    knob.userData.action = { type: 'route', value: route };
    const shaft = box(base, handle, 0.48, 0.095, 0.12, x, 0.54, 1.25);
    shaft.userData.action = knob.userData.action;
    targets.push(knob, shaft);
    routeSwitches[route] = shaft;
    label(name, x, 0.62, 1.72, 0.86);
  }
  const pumpMaterial = new THREE.MeshStandardMaterial({ color: 0x3281b1, emissive: 0x193f5f, metalness: 0.18, roughness: 0.5 });
  const pump = addMesh(base, new THREE.CylinderGeometry(0.35, 0.39, 0.34, 18), pumpMaterial, 0, 0.36, 1.34);
  pump.userData.pump = true;
  targets.push(pump);
  const pumpRotor = new THREE.Group();
  pumpRotor.position.set(0, 0.55, 1.34);
  base.add(pumpRotor);
  for (let index = 0; index < 3; index++) {
    const angle = index * 2 * Math.PI / 3;
    const blade = box(pumpRotor, edge, 0.29, 0.03, 0.065, 0.13 * Math.cos(angle), 0, 0.13 * Math.sin(angle));
    blade.rotation.y = -angle;
    blade.userData.pump = true;
    targets.push(blade);
  }
  label('水泵', 0, 0.65, 1.83, 0.9);

  const pipeMaterial = new THREE.MeshStandardMaterial({ color: 0x218ab0, emissive: 0x165168, roughness: 0.58 });
  const flowMaterial = new THREE.MeshBasicMaterial({ color: 0x99f2ff });
  const directionMaterial = new THREE.MeshBasicMaterial({ color: 0x65d8ea });
  const up = new THREE.Vector3(0, 1, 0);
  const routeModels = {};

  function buildRoute(paths) {
    const group = new THREE.Group();
    scene.add(group);
    const streams = paths.map(({ points, width }) => {
      const vectorPoints = points.map(([x, z]) => new THREE.Vector3(x, 0.26, z));
      const curve = new THREE.CatmullRomCurve3(vectorPoints, false, 'catmullrom', 0.14);
      group.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 44, width, 7, false), pipeMaterial));
      const marker = new THREE.Mesh(new THREE.ConeGeometry(width * 2, 0.19, 5), directionMaterial);
      marker.position.copy(curve.getPointAt(0.56));
      marker.quaternion.setFromUnitVectors(up, curve.getTangentAt(0.56));
      group.add(marker);
      const droplets = Array.from({ length: 3 }, () => {
        const bead = new THREE.Mesh(new THREE.SphereGeometry(width * 1.27, 9, 7), flowMaterial);
        group.add(bead);
        return bead;
      });
      return { curve, droplets };
    });
    return { group, streams };
  }

  routeModels.near = buildRoute([
    { width: 0.07, points: [[0, 1.34], [-0.72, 0.52], [-2.64, 0.52], [-2.64, -0.89], [-0.56, -0.89], [-0.21, 0.68], [0.17, 1.34]] },
    { width: 0.033, points: [[-0.14, 1.33], [0.61, 0.62], [2.63, 0.62], [2.63, -0.88], [0.52, -0.88], [0.22, 0.94], [0.12, 1.34]] }
  ]);
  routeModels.balanced = buildRoute([
    { width: 0.057, points: [[-0.14, 1.33], [-1.05, 0.6], [-2.64, 0.6], [-2.64, -1.03], [-0.17, -1.03], [0.04, 0.86], [0.16, 1.34]] },
    { width: 0.064, points: [[0.12, 1.34], [0.56, 0.82], [2.64, 0.82], [2.64, -1.2], [0.4, -1.2], [0.35, 0.78], [0.24, 1.39]] }
  ]);

  let model = { route: 'near', pump: 'low', run: 0 };
  let frame = 0;
  let pressed;

  function draw() {
    stage.renderer.render(scene, camera);
  }

  function drawTest(state, result, progress) {
    const phase = progress * (pumpLevels.indexOf(state.pump) + 0.75);
    cells.forEach((cell, index) => {
      const heat = result ? THREE.MathUtils.lerp(batteryLoad[index], result.heat[index], progress) : batteryLoad[index];
      cell.color.set(heatColor(heat));
    });
    pumpRotor.rotation.y = phase * Math.PI * 2;
    for (const { curve, droplets } of routeModels[state.route].streams) {
      droplets.forEach((drop, index) => drop.position.copy(curve.getPointAt((index / droplets.length + phase) % 1)));
    }
    draw();
  }

  function render(state, { reducedMotion }) {
    cancelAnimationFrame(frame);
    const shouldAnimate = state.run > model.run && !reducedMotion;
    model = state;
    for (const [route, model] of Object.entries(routeModels)) {
      model.group.visible = route === state.route;
      const handle = routeSwitches[route];
      handle.rotation.y = route === state.route ? -Math.PI / 4 : Math.PI / 2;
      handle.material.emissive.set(route === state.route ? 0xb77911 : 0x503103);
    }
    pumpMaterial.emissiveIntensity = 0.6 + pumpLevels.indexOf(state.pump) * 0.45;
    const result = currentCoolingTest(state);
    if (!shouldAnimate) {
      drawTest(state, result, result ? 1 : 0);
      return;
    }
    const started = performance.now();
    function simulate(now) {
      const progress = Math.min(1, Math.max(0, (now - started) / 1300));
      drawTest(state, result, progress);
      if (progress < 1) frame = requestAnimationFrame(simulate);
    }
    frame = requestAnimationFrame(simulate);
  }

  const ray = new THREE.Raycaster();
  stage.listen('pointerdown', event => {
    if (event.isPrimary && event.button === 0) pressed = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  stage.listen('pointercancel', () => { pressed = undefined; });
  stage.listen('pointerup', event => {
    const tap = pressed;
    pressed = undefined;
    if (!tap || tap.id !== event.pointerId || Math.hypot(tap.x - event.clientX, tap.y - event.clientY) > 10) return;
    const bounds = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2((event.clientX - bounds.left) / bounds.width * 2 - 1, 1 - (event.clientY - bounds.top) / bounds.height * 2), camera);
    const hit = ray.intersectObjects(targets, false)[0]?.object.userData;
    if (hit?.action) dispatch(hit.action);
    if (hit?.pump) {
      const next = (pumpLevels.indexOf(model.pump) + 1) % pumpLevels.length;
      dispatch({ type: 'pump', value: pumpLevels[next] });
    }
  });

  stage.observeResize((width, height) => {
    const aspect = width / height;
    const halfHeight = Math.max(2.1, 3.18 / aspect);
    const halfWidth = halfHeight * aspect;
    camera.left = -halfWidth;
    camera.right = halfWidth;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
    draw();
  });

  return {
    render,
    dispose() {
      cancelAnimationFrame(frame);
      for (const texture of names) texture.dispose();
      stage.dispose(scene);
    }
  };
}

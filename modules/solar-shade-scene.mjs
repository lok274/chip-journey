import * as THREE from '../vendor/three-r183/three.module.min.js';
import {createGameStage} from './mini-game-stage.mjs';
import {panelOutput, roofShadow, solarModel} from './solar-shade-game.mjs';

const {sites, angles, chimney, cellOffsets, panelY} = solarModel;

export function createScene(canvas, {dispatch, onContextLoss}) {
  const stage = createGameStage(canvas, onContextLoss, {background: 0x102139});
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-6, 6, 4, -4, 0.1, 45);
  camera.position.set(5.3, 7.6, 10.3);
  camera.lookAt(0, 0.45, 0.15);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x536f9a, 2.2));
  const sunlight = new THREE.DirectionalLight(0xffecc8, 2.05);
  scene.add(sunlight);

  const material = (color, props) => new THREE.MeshStandardMaterial({color, roughness: 0.76, ...props});
  const flat = (color, props) => new THREE.MeshBasicMaterial({color, ...props});
  const navy = material(0x26445e);
  const concrete = material(0x819fbc);
  const slate = material(0x385578);
  const edge = material(0xc3e2f2);
  const slateRoof = material(0x41617a);
  const chimneyWall = material(0x9b5948);
  const chimneyCap = material(0xc28064);
  const chimneyVent = material(0x612e28);
  const windowFrame = material(0x2a455d);
  const windowLight = flat(0xffcf76);
  const sunMaterial = flat(0xffcf71);
  const cellLit = material(0x2b6fa5, {metalness: 0.25});
  const cellShaded = material(0x182d52);
  const marker = material(0x2f5875);
  const markerActive = material(0x4ac5a9);
  const dcLight = new THREE.LineBasicMaterial({color: 0xffd078});
  const acLight = new THREE.LineBasicMaterial({color: 0x70e3f2});

  function box(width, height, depth, surface, x, y, z, parent = scene) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), surface);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }

  box(9.45, 0.15, 4.04, navy, 0, -0.28, -0.13);
  box(9.55, 0.11, 4.16, concrete, 0, -0.055, -0.13);
  box(9.62, 0.08, 0.1, edge, 0, -0.065, 1.94);
  box(9.62, 0.08, 0.1, edge, 0, -0.065, -2.21);
  for (const x of [-4.78, 4.78]) box(0.08, 0.08, 4.2, edge, x, -0.065, -0.13);

  const tilePoints = [];
  for (let x = -4.2; x <= 4.2; x += 0.6) tilePoints.push(x, 0.005, -2.18, x, 0.005, 1.91);
  for (let z = -1.88; z < 1.91; z += 0.41) tilePoints.push(-4.72, 0.005, z, 4.72, 0.005, z);
  const tileGeometry = new THREE.BufferGeometry();
  tileGeometry.setAttribute('position', new THREE.Float32BufferAttribute(tilePoints, 3));
  scene.add(new THREE.LineSegments(tileGeometry, new THREE.LineBasicMaterial({color: 0x6785a5, transparent: true, opacity: 0.62})));

  const [minX, , minZ] = chimney.min;
  const [maxX, height, maxZ] = chimney.max;
  const chimneyX = (minX + maxX) / 2;
  const chimneyZ = (minZ + maxZ) / 2;
  box(maxX - minX, height - 0.12, maxZ - minZ, chimneyWall, chimneyX, (height - 0.12) / 2, chimneyZ);
  box(maxX - minX, 0.12, maxZ - minZ, chimneyCap, chimneyX, height - 0.06, chimneyZ);
  for (const y of [0.44, 0.84, 1.23, 1.63]) box(0.81, 0.014, 0.987, chimneyVent, chimneyX, y, chimneyZ);
  box(0.46, 0.014, 0.63, chimneyVent, chimneyX, height + 0.007, chimneyZ);

  const shadowGeometry = new THREE.BufferGeometry();
  const shadowPositions = new THREE.Float32BufferAttribute(new Float32Array(12 * 3), 3);
  shadowGeometry.setAttribute('position', shadowPositions);
  const shadow = new THREE.Mesh(shadowGeometry, flat(0x263648, {transparent: true, opacity: 0.52, side: THREE.DoubleSide, depthWrite: false}));
  shadow.frustumCulled = false;
  scene.add(shadow);

  function updateShadow(period) {
    const points = roofShadow(period);
    let vertex = 0;
    for (let index = 1; index < points.length - 1; index++) {
      for (const [x, z] of [points[0], points[index], points[index + 1]]) {
        shadowPositions.setXYZ(vertex++, x, 0.013, z);
      }
    }
    shadowPositions.needsUpdate = true;
  }

  const roofMarkers = new Map();
  const clickable = [];
  for (const [id, {x, z}] of Object.entries(sites)) {
    const pad = box(1.79, 0.045, 1.45, marker, x, 0.058, z);
    pad.userData.site = id;
    roofMarkers.set(id, pad);
    clickable.push(pad);
    for (const side of [-1, 1]) {
      box(0.13, 0.46, 0.14, slate, x + side * 0.68, 0.27, z + 0.34);
      box(0.13, 0.52, 0.14, slate, x + side * 0.68, 0.32, z - 0.34);
    }
  }

  const siteLetters = {
    shade: [[-0.4, 0.5], [0, -0.5], [0, -0.5], [0.4, 0.5], [-0.25, 0.12], [0.25, 0.12]],
    clear: [[-0.34, 0.5], [-0.34, -0.5], [-0.34, -0.5], [0.20, -0.5], [0.20, -0.5], [0.39, -0.25], [0.39, -0.25], [0.14, 0], [0.14, 0], [-0.34, 0], [0.14, 0], [0.42, 0.24], [0.42, 0.24], [0.22, 0.5], [0.22, 0.5], [-0.34, 0.5]]
  };
  const labelInk = new THREE.LineBasicMaterial({color: 0xdff3ff});
  for (const [id, points] of Object.entries(siteLetters)) {
    const {x, z} = sites[id];
    box(0.46, 0.05, 0.46, slate, x, 0.05, z + 1.02);
    const geometry = new THREE.BufferGeometry().setFromPoints(points.map(([dx, dz]) => new THREE.Vector3(x + dx * 0.35, 0.08, z + 1.02 + dz * 0.30)));
    scene.add(new THREE.LineSegments(geometry, labelInk));
  }

  const panel = new THREE.Group();
  scene.add(panel);
  const panelFrame = box(1.71, 0.102, 1.29, edge, 0, -0.045, 0, panel);
  panelFrame.userData.panel = true;
  clickable.push(panelFrame);
  const panelCells = cellOffsets.z.flatMap(z => cellOffsets.x.map(x => {
    const cell = box(0.492, 0.039, 0.381, cellLit, x, 0.006, z, panel);
    cell.userData.panel = true;
    clickable.push(cell);
    return cell;
  }));

  const inverter = {x: -0.25, z: 2.20};
  box(0.62, 0.64, 0.34, slate, inverter.x, 0.16, inverter.z);
  box(0.47, 0.43, 0.02, edge, inverter.x, 0.20, inverter.z + 0.18);
  box(0.25, 0.105, 0.028, flat(0x5ce3c4), inverter.x, 0.25, inverter.z + 0.2);
  const house = {x: 2.44, z: 2.15};
  box(1.03, 0.71, 0.79, concrete, house.x, 0.18, house.z);
  for (const direction of [-1, 1]) {
    const slope = box(0.70, 0.10, 0.98, slateRoof, house.x + direction * 0.28, 0.69, house.z);
    slope.rotation.z = -direction * 0.51;
  }
  box(0.37, 0.30, 0.028, windowFrame, house.x, 0.25, house.z + 0.406);
  box(0.27, 0.21, 0.043, windowLight, house.x, 0.25, house.z + 0.42);
  const sun = new THREE.Mesh(new THREE.SphereGeometry(0.29, 20, 12), sunMaterial);
  sun.userData.sun = true;
  scene.add(sun);
  clickable.push(sun);

  const dcPoints = Array.from({length: 4}, () => new THREE.Vector3());
  const acPoints = [new THREE.Vector3(inverter.x + 0.25, 0.05, inverter.z), new THREE.Vector3(1.68, 0.05, inverter.z), new THREE.Vector3(house.x - 0.53, 0.29, house.z)];

  function line(points, surface) {
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const wire = new THREE.Line(geometry, surface);
    wire.frustumCulled = false;
    scene.add(wire);
    return wire;
  }

  function signal(surface) {
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 7), flat(surface));
    scene.add(dot);
    return dot;
  }

  const dc = line(dcPoints, dcLight);
  line(acPoints, acLight);
  const dcSignal = signal(0xffdc8e);
  const acSignal = signal(0x83edfa);
  let frame = 0;
  let previousState;
  let drag;

  function draw(phase = 0) {
    dcPoints[0].set(panel.position.x, panelY - 0.11, panel.position.z + 0.60);
    dcPoints[1].set(panel.position.x, 0.05, panel.position.z + 0.82);
    dcPoints[2].set(panel.position.x, 0.05, inverter.z - 0.29);
    dcPoints[3].set(inverter.x - 0.27, 0.05, inverter.z);
    const position = dc.geometry.getAttribute('position');
    dcPoints.forEach(({x, y, z}, index) => position.setXYZ(index, x, y, z));
    position.needsUpdate = true;
    function advance(dot, points, offset) {
      const pointIndex = Math.min(points.length - 2, Math.floor(offset * (points.length - 1)));
      dot.position.lerpVectors(points[pointIndex], points[pointIndex + 1], offset * (points.length - 1) - pointIndex);
    }
    advance(dcSignal, dcPoints, Math.min(1, phase * 2));
    advance(acSignal, acPoints, Math.max(0, phase * 2 - 1));
    if (phase > 0) {
      dcSignal.visible = phase < 0.5;
      acSignal.visible = phase >= 0.5;
    }
    stage.renderer.render(scene, camera);
  }

  function render(state, {reducedMotion}) {
    const startX = panel.position.x;
    const startZ = panel.position.z;
    const startAngle = panel.rotation.x;
    const {x, z} = sites[state.site];
    const targetAngle = state.angle * Math.PI / 180;
    const played = Boolean(previousState && state.trace && state.trace !== previousState.trace);
    const moved = Boolean(previousState && (startX !== x || startZ !== z || startAngle !== targetAngle));
    const {shade, output} = panelOutput(state.site, state.angle, state.period);
    previousState = state;
    cancelAnimationFrame(frame);
    updateShadow(state.period);
    const direction = solarModel.periods[state.period].sun;
    sunlight.position.set(...direction).multiplyScalar(7);
    sun.position.set(direction[0] * 4.6, 1.87, -1.43);
    for (const [id, pad] of roofMarkers) pad.material = id === state.site ? markerActive : marker;
    panelCells.forEach((cell, index) => { cell.material = shade[index] ? cellShaded : cellLit; });
    windowLight.color.setHex(0xffcf76).multiplyScalar(0.37 + output / 118);
    dcLight.color.setHex(0xffd078).multiplyScalar(0.40 + output / 120);
    acLight.color.setHex(0x70e3f2).multiplyScalar(0.40 + output / 120);
    const setPanel = (nextX, nextZ, nextAngle) => {
      panel.position.set(nextX, panelY, nextZ);
      panel.rotation.x = nextAngle;
    };
    dcSignal.visible = false;
    acSignal.visible = false;
    if (reducedMotion || (!moved && !played)) {
      setPanel(x, z, targetAngle);
      if (played) {
        dcSignal.visible = output > 0;
        acSignal.visible = output > 0;
      }
      draw();
      return;
    }
    const start = performance.now();
    function animate(now) {
      const elapsed = now - start;
      const ease = 1 - (1 - Math.min(1, elapsed / 360)) ** 3;
      setPanel(THREE.MathUtils.lerp(startX, x, ease), THREE.MathUtils.lerp(startZ, z, ease), THREE.MathUtils.lerp(startAngle, targetAngle, ease));
      const phase = played && output ? Math.min(1, elapsed / 1500) : 0;
      draw(phase);
      if (elapsed < (played ? 1500 : 360)) frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
  }

  const ray = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const roof = new THREE.Plane(new THREE.Vector3(0, 1, 0), -panelY);
  const intersection = new THREE.Vector3();

  function aim(event) {
    const bounds = canvas.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    pointer.set(2 * (event.clientX - bounds.left) / bounds.width - 1, 1 - 2 * (event.clientY - bounds.top) / bounds.height);
    ray.setFromCamera(pointer, camera);
  }

  stage.listen('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || !previousState) return;
    aim(event);
    const hit = ray.intersectObjects(clickable, false)[0]?.object.userData;
    if (!hit) return;
    drag = {id: event.pointerId, x: event.clientX, y: event.clientY, hit, moved: false};
    if (hit.panel) canvas.setPointerCapture?.(event.pointerId);
  });

  stage.listen('pointermove', event => {
    if (drag?.id !== event.pointerId) return;
    drag.moved ||= Math.hypot(event.clientX - drag.x, event.clientY - drag.y) >= 8;
    if (!drag.moved || !drag.hit.panel) return;
    aim(event);
    if (ray.ray.intersectPlane(roof, intersection)) {
      cancelAnimationFrame(frame);
      panel.position.set(THREE.MathUtils.clamp(intersection.x, -3.35, 3.35), panelY, THREE.MathUtils.clamp(intersection.z, -1.55, 1.2));
      draw();
    }
  });

  stage.listen('pointerup', event => {
    if (drag?.id !== event.pointerId) return;
    const {hit, x, y} = drag;
    const moved = drag.moved || Math.hypot(event.clientX - x, event.clientY - y) >= 8;
    drag = undefined;
    if (!hit.panel) {
      if (!moved && hit.sun) dispatch({type: 'period', value: previousState.period === 'am' ? 'pm' : 'am'});
      if (!moved && hit.site) dispatch({type: 'site', value: hit.site});
      return;
    }
    if (moved) {
      const closest = Object.entries(sites).find(([, {x, z}]) => Math.hypot(panel.position.x - x, panel.position.z - z) < 1.03)?.[0];
      if (closest && closest !== previousState.site) dispatch({type: 'site', value: closest});
      else render(previousState, {reducedMotion: true});
      return;
    }
    const nextAngle = angles[(angles.indexOf(previousState.angle) + 1) % angles.length];
    dispatch({type: 'angle', value: String(nextAngle)});
  });

  function cancelDrag(event) {
    if (drag?.id !== event.pointerId) return;
    drag = undefined;
    render(previousState, {reducedMotion: true});
  }
  stage.listen('pointercancel', cancelDrag);
  stage.listen('lostpointercapture', cancelDrag);

  stage.observeResize((width, height) => {
    const aspect = width / height;
    const viewHeight = Math.max(6.6, 10.4 / aspect);
    camera.left = -viewHeight * aspect / 2;
    camera.right = viewHeight * aspect / 2;
    camera.top = viewHeight / 2;
    camera.bottom = -viewHeight / 2;
    camera.updateProjectionMatrix();
    draw();
  });

  return {render, dispose() {
    cancelAnimationFrame(frame);
    for (const surface of [cellLit, cellShaded]) {
      if (panelCells.every(cell => cell.material !== surface)) surface.dispose();
    }
    stage.dispose(scene);
  }};
}

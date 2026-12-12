import * as THREE from '../vendor/three-r183/three.module.min.js';
import {createGameStage} from './mini-game-stage.mjs';
import {initialTransferPose, transferHeights, travelPoints, workcell} from './robotics-transfer-game.mjs';

export function createScene(canvas, {dispatch, onContextLoss}) {
  const stage = createGameStage(canvas, onContextLoss, {background: 0x12243b});
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-4.4, 4.4, 3, -3, 0.1, 40);
  camera.position.set(4.05, 5.4, 11);
  camera.lookAt(0, 1.35, 0);
  const {pickup, dropoff, crate, obstacle} = workcell;

  scene.add(new THREE.HemisphereLight(0xe3f3ff, 0x425263, 2.35));
  const key = new THREE.DirectionalLight(0xfff1d7, 2);
  key.position.set(-3, 6, 2);
  scene.add(key);
  const textures = [];
  const hits = [];

  function material(color, extra = {}) {
    return new THREE.MeshStandardMaterial({color, roughness: 0.58, ...extra});
  }

  function object(container, geometry, surface, x, y, z) {
    const mesh = new THREE.Mesh(geometry, surface);
    mesh.position.set(x, y, z);
    container.add(mesh);
    return mesh;
  }

  function box(container, surface, width, height, depth, x, y, z) {
    return object(container, new THREE.BoxGeometry(width, height, depth), surface, x, y, z);
  }

  function cylinder(container, surface, radius, height, x, y, z) {
    return object(container, new THREE.CylinderGeometry(radius, radius, height, 22), surface, x, y, z);
  }

  function label(value, x, y, z, width) {
    const sheet = document.createElement('canvas');
    sheet.width = 192;
    sheet.height = 64;
    const context = sheet.getContext('2d');
    context.fillStyle = '#142943';
    context.fillRect(4, 4, 184, 56);
    context.strokeStyle = '#6a9bbb';
    context.lineWidth = 3;
    context.strokeRect(4, 4, 184, 56);
    context.fillStyle = '#eef8ff';
    context.font = '700 33px system-ui,sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(value, 96, 34);
    const texture = new THREE.CanvasTexture(sheet);
    texture.colorSpace = THREE.SRGBColorSpace;
    textures.push(texture);
    const badge = new THREE.Sprite(new THREE.SpriteMaterial({map: texture, depthTest: false}));
    badge.position.set(x, y, z);
    badge.scale.set(width, width / 3, 1);
    badge.renderOrder = 4;
    scene.add(badge);
    return badge;
  }

  const steel = material(0x304c67, {metalness: .18});
  const railing = material(0x5a86aa, {metalness: .35});
  const floor = material(0x294057);
  const rubber = material(0x172d46);
  box(scene, floor, 7.25, .2, 4.6, 0, -.11, .1);
  for (const x of [-3.57, 3.57]) box(scene, railing, .09, .09, 4.58, x, -.005, .1);
  for (const z of [-2.16, 2.36]) box(scene, railing, 7.2, .09, .09, 0, -.005, z);
  const grid = new THREE.GridHelper(7.1, 14, 0x5a7895, 0x4c6a84);
  grid.position.set(0, .003, .08);
  grid.scale.z = .62;
  scene.add(grid);

  const pallet = material(0xa77748);
  const dock = material(0x348573, {emissive: 0x123b33});
  for (const [surface, placement, name] of [[pallet, pickup, '取貨台'], [dock, dropoff, '放貨台']]) {
    const [x, , z] = placement;
    box(scene, rubber, 1.13, .16, .9, x, .08, z);
    for (const rib of [-.32, 0, .32]) box(scene, surface, 1.12, .11, .25, x, .195, z + rib);
    label(name, x, .12, z + .72, .83);
  }

  const barrier = material(0x966039, {metalness: .24, emissive: 0x21151a});
  const amber = material(0xe9a853);
  const {halfWidth, halfDepth, height} = obstacle;
  box(scene, steel, 1.38, .15, 1.23, 0, .07, 0);
  box(scene, barrier, halfWidth * 2, height, halfDepth * 2, 0, height / 2, 0);
  box(scene, amber, halfWidth * 2 + .03, .12, halfDepth * 2 + .03, 0, height - .01, 0);
  for (const x of [-.34, 0, .34]) box(scene, amber, .13, 1.13, .04, x, .76, halfDepth + .015);
  label('擋板', 0, .79, .7, .68);

  const parcel = new THREE.Group();
  scene.add(parcel);
  const kraft = material(0xb88851);
  const tape = material(0xf0c37c);
  const darkTape = material(0x976838);
  const [halfX, halfY, halfZ] = crate.halfSize;
  box(parcel, kraft, halfX * 2, halfY * 2, halfZ * 2, 0, 0, 0);
  box(parcel, tape, .145, .012, halfZ * 2, 0, halfY + .005, 0);
  for (const z of [-halfZ, halfZ]) box(parcel, tape, .145, halfY * 2, .012, 0, 0, z);
  box(parcel, darkTape, .022, .009, halfZ * 1.98, .005, halfY + .014, 0);

  const shoulder = new THREE.Vector3(0, 1.04, -1.62);
  cylinder(scene, steel, .62, .16, shoulder.x, .08, shoulder.z);
  cylinder(scene, railing, .47, .17, shoulder.x, .24, shoulder.z);
  cylinder(scene, steel, .34, .66, shoulder.x, .61, shoulder.z);
  const upper = object(scene, new THREE.CapsuleGeometry(.19, .65, 5, 14), railing, 0, 0, 0);
  const forearm = object(scene, new THREE.CapsuleGeometry(.14, .74, 5, 14), material(0x6da6cf), 0, 0, 0);
  const jointSurface = material(0x425d7b, {metalness: .35});
  object(scene, new THREE.SphereGeometry(.27, 20, 14), jointSurface, shoulder.x, shoulder.y, shoulder.z);
  const elbow = object(scene, new THREE.SphereGeometry(.21, 18, 12), jointSurface, 0, 0, 0);
  const wrist = object(scene, new THREE.SphereGeometry(.17, 18, 12), jointSurface, 0, 0, 0);
  const claw = new THREE.Group();
  scene.add(claw);
  const jawMetal = material(0xabc6dc, {metalness: .43});
  box(claw, steel, .58, .16, .33, 0, .33, 0);
  const jaws = [-1, 1].map(side => {
    const finger = new THREE.Group();
    box(finger, jawMetal, .075, .31, .15, 0, .13, 0);
    box(finger, jawMetal, .12, .08, .15, -.035 * side, .015, 0);
    claw.add(finger);
    return finger;
  });
  const up = new THREE.Vector3(0, 1, 0);
  const linkA = 2.25;
  const linkB = 2.20;

  function connect(mesh, from, to, baseLength) {
    const axis = to.clone().sub(from);
    mesh.position.copy(from).addScaledVector(axis, .5);
    mesh.scale.y = axis.length() / baseLength;
    mesh.quaternion.setFromUnitVectors(up, axis.normalize());
  }

  function applyPose(pose, grip = Number(pose.closed)) {
    parcel.position.set(...pose.crate);
    claw.position.set(...pose.tool);
    claw.rotation.y = pose.turn ?? 0;
    wrist.position.copy(claw.position).addScaledVector(up, .48);
    const offset = wrist.position.clone().sub(shoulder);
    const horizontalReach = Math.hypot(offset.x, offset.z);
    const distance = Math.min(offset.length(), linkA + linkB - .01);
    const shoulderAngle = Math.atan2(offset.y, horizontalReach) + Math.acos(
      THREE.MathUtils.clamp((linkA ** 2 + distance ** 2 - linkB ** 2) / (2 * linkA * distance), -1, 1)
    );
    const radius = linkA * Math.cos(shoulderAngle);
    const radial = horizontalReach || 1;
    elbow.position.set(
      shoulder.x + offset.x * radius / radial,
      shoulder.y + linkA * Math.sin(shoulderAngle),
      shoulder.z + offset.z * radius / radial
    );
    connect(upper, shoulder, elbow.position, 1.03);
    connect(forearm, elbow.position, wrist.position, 1.02);
    jaws[0].position.x = -.43 + grip * .10;
    jaws[1].position.x = .43 - grip * .10;
    parcel.rotation.y = pose.crateTurn ?? 0;
  }

  const markerColors = {
    off: material(0x4e7892, {emissive: 0x223a53}),
    on: material(0x45b8ab, {emissive: 0x307469})
  };
  const choices = [
    ['straight', -1.64, 1.76, 'A · 直行'],
    ['around', -.54, 1.76, 'B · 繞行'],
    ['height', 1.02, 1.92, '換高度']
  ].map(([key, x, z, title]) => {
    const circle = cylinder(scene, markerColors.off, .34, .11, x, .08, z);
    circle.userData.choice = key;
    hits.push(circle);
    const badge = label(title, x, .22, z + .12, .94);
    badge.userData.choice = key;
    hits.push(badge);
    return {key, circle};
  });

  const routes = new Map();
  for (const route of ['straight', 'around']) {
    for (const height of Object.keys(transferHeights)) {
      const vectorPath = travelPoints(route, height).map(point => new THREE.Vector3(...point));
      const dotted = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(vectorPath),
        new THREE.LineDashedMaterial({color: 0x72e6da, dashSize: .16, gapSize: .09, transparent: true, opacity: .73})
      );
      dotted.computeLineDistances();
      scene.add(dotted);
      routes.set(`${route}-${height}`, dotted);
    }
  }

  const raycaster = new THREE.Raycaster();
  let current;
  let frame = 0;
  let pointer;

  function draw() {
    stage.renderer.render(scene, camera);
  }

  function flags(result) {
    barrier.emissive.setHex(result === 'blocked' ? 0xa13626 : 0x21151a);
    dock.emissive.setHex(result === 'delivered' ? 0x2bba79 : 0x123b33);
  }

  function play(phases, result) {
    let phaseIndex = 1;
    let began = performance.now();
    function animate(now) {
      const before = phases[phaseIndex - 1];
      const after = phases[phaseIndex];
      const distance = Math.hypot(...after.tool.map((value, index) => value - before.tool[index]));
      const duration = Math.max(170, distance * 210);
      const ratio = Math.min(Math.max(0, now - began) / duration, 1);
      const t = ratio * ratio * (3 - 2 * ratio);
      const mix = (from, to) => from.map((value, index) => THREE.MathUtils.lerp(value, to[index], t));
      const transit = before.closed && after.closed && distance > .3 && Math.abs(after.crate[2] - before.crate[2]) > 0;
      const turn = transit ? Math.sin(Math.PI * t) * .36 : 0;
      applyPose({
        tool: mix(before.tool, after.tool),
        crate: mix(before.crate, after.crate),
        turn,
        crateTurn: turn
      }, THREE.MathUtils.lerp(Number(before.closed), Number(after.closed), t));
      if (ratio === 1) {
        phaseIndex++;
        began = now;
      }
      if (phaseIndex >= phases.length) {
        flags(result);
        draw();
        return;
      }
      draw();
      frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
  }

  function render(state, {reducedMotion}) {
    cancelAnimationFrame(frame);
    const newRun = current && state.run > current.run;
    current = state;
    const selectedRoute = `${state.route}-${state.height}`;
    for (const [key, path] of routes) path.visible = key === selectedRoute;
    for (const {key, circle} of choices) circle.material = key === state.route || (key === 'height' && state.height === 'high')
      ? markerColors.on : markerColors.off;
    const preview = initialTransferPose();
    if (newRun && state.result && !reducedMotion) {
      flags();
      applyPose(preview);
      draw();
      play(state.result.phases, state.result.status);
      return;
    }
    flags(state.result?.status);
    applyPose(state.result?.phases.at(-1) || preview);
    draw();
  }

  stage.listen('pointerdown', event => {
    if (event.isPrimary && event.button === 0) pointer = {id: event.pointerId, x: event.clientX, y: event.clientY};
  });
  stage.listen('pointercancel', () => { pointer = undefined; });
  stage.listen('pointerup', event => {
    const start = pointer;
    pointer = undefined;
    if (!current || !start || start.id !== event.pointerId || Math.hypot(event.clientX - start.x, event.clientY - start.y) > 9) return;
    const bounds = canvas.getBoundingClientRect();
    raycaster.setFromCamera(new THREE.Vector2(
      (event.clientX - bounds.left) / bounds.width * 2 - 1,
      1 - (event.clientY - bounds.top) / bounds.height * 2
    ), camera);
    const choice = raycaster.intersectObjects(hits, false)[0]?.object.userData.choice;
    if (choice === 'height') dispatch({type: 'height', value: current.height === 'low' ? 'high' : 'low'});
    else if (choice) dispatch({type: 'route', value: choice});
  });

  stage.observeResize((width, height) => {
    const aspect = width / height;
    const halfHeight = Math.max(2.45, 4.02 / aspect);
    camera.left = -halfHeight * aspect;
    camera.right = halfHeight * aspect;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
    draw();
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

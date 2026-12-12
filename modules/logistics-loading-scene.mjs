import * as THREE from '../vendor/three-r183/three.module.min.js';
import {createGameStage} from './mini-game-stage.mjs';
import {parcels, slots} from './logistics-loading-game.mjs';

const stagedX = -2.77;
const stagedZ = [-0.99, 0.14, 1.27];
const deliveredX = [-0.52, 0.56, 1.64];
const deliveryTime = 545;
const dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.63);

export function createScene(canvas, {dispatch, onContextLoss}) {
  const stage = createGameStage(canvas, onContextLoss, {background: 0x111f33});
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-5, 5, 3.4, -3.4, 0.1, 40);
  camera.position.set(4.45, 9.3, 11);
  camera.lookAt(-0.42, 0.38, 0.1);

  const truck = new THREE.Group();
  scene.add(truck);
  scene.add(new THREE.HemisphereLight(0xdff5ff, 0x4c5e7a, 2.2));
  const light = new THREE.DirectionalLight(0xffefd4, 2.3);
  light.position.set(-4.5, 7, 4.2);
  scene.add(light);

  const matte = (color, values = {}) => new THREE.MeshStandardMaterial({color, roughness: 0.72, ...values});
  const road = matte(0x213d58);
  const rail = matte(0x6a88a5);
  const shell = matte(0x3b6f98);
  const cabinGlass = matte(0x98cce1, {roughness: 0.35});
  const tire = matte(0x182335);
  const hub = matte(0xa8bccc);
  const rack = matte(0x335b70);
  const accent = matte(0x6cd7d2, {emissive: 0x143c43});
  const shelfLine = matte(0x5887a1);
  const stopLight = matte(0xd75b69, {emissive: 0x6e1829});
  const targets = [];
  const textures = [];

  function mesh(host, geometry, material, x, y, z) {
    const item = new THREE.Mesh(geometry, material);
    item.position.set(x, y, z);
    host.add(item);
    return item;
  }

  function box(host, material, width, height, depth, x, y, z) {
    return mesh(host, new THREE.BoxGeometry(width, height, depth), material, x, y, z);
  }

  function label(host, wording, x, y, z, width) {
    const image = document.createElement('canvas');
    image.width = 128;
    image.height = 52;
    const words = image.getContext('2d');
    words.fillStyle = '#182b42';
    words.fillRect(1, 1, 126, 50);
    words.strokeStyle = '#9bc2de';
    words.lineWidth = 3;
    words.strokeRect(2.5, 2.5, 123, 47);
    words.fillStyle = '#f2f9ff';
    words.font = 'bold 25px sans-serif';
    words.textAlign = 'center';
    words.textBaseline = 'middle';
    words.fillText(wording, 64, 27);
    const texture = new THREE.CanvasTexture(image);
    texture.colorSpace = THREE.SRGBColorSpace;
    textures.push(texture);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({map: texture, depthWrite: false}));
    sprite.position.set(x, y, z);
    sprite.scale.set(width, width * 52 / 128, 1);
    host.add(sprite);
  }

  box(scene, road, 7.52, 0.13, 6.37, -0.41, -0.24, 0.16);
  box(scene, rack, 1.44, 0.18, 3.23, stagedX, -0.08, 0.14);
  for (const z of stagedZ) {
    box(scene, shelfLine, 1.07, 0.03, 0.78, stagedX, 0.023, z);
    box(scene, rack, 1.01, 0.032, 0.71, stagedX, 0.025, z);
  }
  label(scene, '等候區', -2.72, 0.33, -1.77, 0.99);

  const deliveredPads = new THREE.Group();
  scene.add(deliveredPads);
  for (const x of deliveredX) {
    box(deliveredPads, shelfLine, 0.99, 0.04, 0.77, x, -0.125, 2.71);
    box(deliveredPads, road, 0.9, 0.042, 0.68, x, -0.125, 2.71);
  }
  label(scene, '已卸貨', 2.46, 0.26, 2.96, 0.92);

  box(truck, shell, 3.18, 0.22, 3.46, 0, 0.22, 0);
  box(truck, rail, 3.06, 0.06, 3.33, 0, 0.35, 0);
  box(truck, shell, 3.07, 0.66, 0.12, 0, 0.7, -1.67);
  box(truck, shell, 2.7, 0.77, 1.34, 0, 0.6, -2.38);
  box(truck, cabinGlass, 2.26, 0.31, 0.66, 0, 1.08, -2.15);
  box(truck, shell, 2.52, 0.11, 0.87, 0, 1.29, -2.15);
  box(truck, rail, 2.77, 0.07, 0.29, 0, 0.29, 1.73);

  for (const side of [-1, 1]) {
    box(truck, rail, 0.11, 0.39, 3.36, side * 1.51, 0.46, 0);
    const door = box(truck, shell, 0.12, 0.69, 0.61, side * 1.51, 0.59, 1.97);
    door.rotation.y = side * Math.PI / 8;
    box(truck, stopLight, 0.13, 0.28, 0.08, side * 1.42, 0.33, 1.76);
    for (const z of [-2.22, 1.08]) {
      const wheel = mesh(scene, new THREE.CylinderGeometry(0.34, 0.34, 0.21, 18), tire, side * 1.45, 0.06, z);
      wheel.rotation.z = Math.PI / 2;
      const cap = mesh(scene, new THREE.CylinderGeometry(0.17, 0.17, 0.05, 14), hub, side * 1.58, 0.06, z);
      cap.rotation.z = Math.PI / 2;
    }
  }
  const ramp = box(scene, rail, 1.28, 0.047, 0.71, 0, 0.045, 2.1);
  ramp.rotation.x = -0.32;
  box(scene, accent, 0.038, 0.026, 0.6, 0, 0.04, 2.14);
  label(scene, '車門', -1.55, 0.37, 2.32, 0.82);

  const tiles = {};
  for (const [id, {x,z}] of Object.entries(slots)) {
    const material = matte(0x41728b, {emissive: 0x122b43});
    const tile = box(truck, material, 1.43, 0.071, 1.42, x, 0.42, z);
    tile.userData.slot = id;
    targets.push(tile);
    tiles[id] = tile;
    for (const end of [-1, 1]) box(truck, shelfLine, 1.21, 0.019, 0.029, x, 0.464, z + end * 0.62);
  }
  box(truck, accent, 0.028, 0.018, 3.01, 0, 0.463, 0);

  const cargo = {};
  for (const [index, {id, weight, color}] of parcels.entries()) {
    const group = new THREE.Group();
    const height = 0.42 + weight * 0.09;
    const body = matte(color);
    const strap = matte(0x8b674f, {roughness: 0.86});
    const width = 0.82 + weight * 0.047;
    const cuboid = box(group, body, width, height, 0.83, 0, height / 2, 0);
    cuboid.userData.parcel = id;
    targets.push(cuboid);
    box(group, strap, 0.15, 0.018, 0.84, 0.14, height + 0.009, 0);
    const ribbon = box(group, strap, 0.15, height * 0.61, 0.021, 0.14, height * 0.69, 0.421);
    ribbon.userData.parcel = id;
    targets.push(ribbon);
    label(group, `${id} · ${weight}`, 0, height + 0.11, 0.09, 0.66);
    group.position.set(stagedX, 0.051, stagedZ[index]);
    scene.add(group);
    cargo[id] = {group, body, index};
  }

  const raycast = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const rayHit = new THREE.Vector3();
  let state;
  let frame = 0;
  let gesture;

  function draw() {
    stage.renderer.render(scene, camera);
  }

  function initialPosition(id, placements) {
    const slot = slots[placements[id]];
    if (slot) return truck.localToWorld(new THREE.Vector3(slot.x, 0.454, slot.z));
    return new THREE.Vector3(stagedX, 0.051, stagedZ[cargo[id].index]);
  }

  function pose(current, elapsed = Infinity) {
    const result = current.result;
    const tilt = result?.status === 'unbalanced'
      ? Math.sign(result.weights.left - result.weights.right) * 0.13 * Math.min(1, elapsed / 420)
      : 0;
    truck.rotation.z = tilt;
    truck.updateMatrixWorld();

    for (const [slot, tile] of Object.entries(tiles)) {
      const blockedPosition = result?.blocked && current.placements[result.blocked] === slot;
      tile.material.emissive.setHex(blockedPosition ? 0x7c3a31 : current.selected ? 0x175058 : 0x122b43);
    }

    const delivered = result?.delivered ?? [];
    for (const [id, {group,body,index}] of Object.entries(cargo)) {
      const highlighted = result?.blocked === id || result?.blocker === id;
      body.emissive.setHex(highlighted ? 0x693222 : current.selected === id ? 0x415b62 : 0x000000);
      group.position.copy(initialPosition(id, current.placements));
      group.rotation.z = current.placements[id] ? tilt : 0;

      const order = delivered.indexOf(id);
      if (order >= 0) {
        const fraction = THREE.MathUtils.clamp((elapsed - deliveryTime * order) / deliveryTime, 0, 1);
        const destination = new THREE.Vector3(deliveredX[index], -0.1, 2.71);
        const doorway = new THREE.Vector3(group.position.x, 0.35, 1.82);
        if (fraction < 0.55) group.position.lerp(doorway, fraction / 0.55);
        else group.position.copy(doorway).lerp(destination, (fraction - 0.55) / 0.45);
        group.position.y += 0.17 * Math.sin(fraction * Math.PI);
      } else if (result?.blocked === id) {
        const fraction = THREE.MathUtils.clamp((elapsed - deliveryTime * delivered.length) / deliveryTime, 0, 1);
        group.position.z += Math.sin(fraction * Math.PI) * 0.62;
      }
    }
  }

  function render(next, {reducedMotion}) {
    cancelAnimationFrame(frame);
    const previous = state;
    state = next;
    const freshTest = previous && next.attempt > previous.attempt && next.result?.status !== 'incomplete';
    const moved = previous
      ? parcels.filter(({id}) => next.placements[id] !== previous.placements[id])
      : [];
    const origins = new Map(moved.map(({id}) => [id, cargo[id].group.position.clone()]));
    const duration = freshTest ? deliveryTime * Math.max(1, next.result.delivered.length + Number(next.result.status === 'blocked'))
      : moved.length ? 380 : 0;
    if (reducedMotion || !duration) {
      pose(next);
      draw();
      return;
    }
    pose(next, freshTest ? 0 : Infinity);
    draw();
    const started = performance.now();
    function animate(now) {
      const elapsed = Math.max(0, now - started);
      const fraction = Math.min(1, elapsed / duration);
      pose(next, freshTest ? elapsed : Infinity);
      for (const [id,start] of origins) {
        const position = cargo[id].group.position;
        position.lerp(start, (1 - fraction) ** 2);
        position.y += 0.3 * Math.sin(Math.PI * fraction);
      }
      draw();
      if (fraction < 1) frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
  }

  function aim(event) {
    const bounds = canvas.getBoundingClientRect();
    pointer.set(2 * (event.clientX - bounds.left) / bounds.width - 1, 1 - 2 * (event.clientY - bounds.top) / bounds.height);
    raycast.setFromCamera(pointer, camera);
  }

  stage.listen('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || !state) return;
    aim(event);
    const hit = raycast.intersectObjects(targets, false)[0]?.object.userData;
    if (!hit) return;
    gesture = {id: event.pointerId, x: event.clientX, y: event.clientY, hit};
    if (hit.parcel) canvas.setPointerCapture?.(event.pointerId);
  });

  stage.listen('pointermove', event => {
    if (gesture?.id !== event.pointerId || !gesture.hit.parcel) return;
    gesture.moved ||= Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) > 6;
    if (!gesture.moved) return;
    aim(event);
    if (!raycast.ray.intersectPlane(dragPlane, rayHit)) return;
    cancelAnimationFrame(frame);
    cargo[gesture.hit.parcel].group.position.copy(rayHit);
    draw();
  });

  stage.listen('pointerup', event => {
    if (gesture?.id !== event.pointerId) return;
    const {hit, moved, x, y} = gesture;
    gesture = undefined;
    if (hit.parcel && moved) {
      aim(event);
      const tile = raycast.intersectObjects(Object.values(tiles), false)[0]?.object.userData.slot;
      if (tile) {
        dispatch({type: 'place-cargo', value: tile, parcel: hit.parcel});
      } else {
        pose(state);
        draw();
      }
      return;
    }
    if (Math.hypot(event.clientX - x, event.clientY - y) > 8) return;
    dispatch(hit.parcel ? {type: 'cargo', value: hit.parcel} : {type: 'slot', value: hit.slot});
  });

  function cancel(event) {
    if (gesture?.id !== event.pointerId) return;
    gesture = undefined;
    pose(state);
    draw();
  }
  stage.listen('pointercancel', cancel);
  stage.listen('lostpointercapture', cancel);
  stage.observeResize((width, height) => {
    const aspect = width / height;
    const halfHeight = Math.max(3.35, 4.25 / aspect);
    camera.left = -halfHeight * aspect;
    camera.right = halfHeight * aspect;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
    draw();
  });

  return {render, dispose() {
    cancelAnimationFrame(frame);
    for (const texture of textures) texture.dispose();
    stage.dispose(scene);
  }};
}

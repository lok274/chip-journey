import * as THREE from '../vendor/three-r183/three.module.min.js';
import { createGameStage } from './mini-game-stage.mjs';

export function createScene(canvas, { dispatch, onContextLoss }) {
  const stage = createGameStage(canvas, onContextLoss, { background: 0x142238 });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
  const die = new THREE.Group();
  const lid = new THREE.Group();
  const wireGroup = new THREE.Group();
  const tray = new THREE.Vector3(-2.55, 0, 0.15);
  const lidTray = new THREE.Vector3(2.72, 0, -0.08);
  const home = new THREE.Vector3(0, 0, 0);
  const defaultElevation = 0.79;
  const markerColor = new THREE.Color(0xffc25c);
  const raycaster = new THREE.Raycaster();
  const table = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  let azimuth = 0.15;
  let elevation = defaultElevation;
  let gesture;
  let releasedPart;
  let animation = 0;
  let state;

  const material = (color, options = {}) => new THREE.MeshStandardMaterial({ color, ...options });
  const desk = material(0x203550);
  const traySurface = material(0x304562);
  const trayEdge = material(0x5c7894);
  const board = material(0x32678d);
  const recess = material(0x203e64);
  const targetEdge = material(0x78b4e0);
  const notch = material(0xffc25c);
  const silicon = material(0x5069be, { metalness: 0.16 });
  const dieLines = material(0xb1c0fb);
  const shell = material(0x78e1f0, { transparent: true, opacity: 0.27, depthWrite: false });
  const shellEdge = material(0x96d9e7, { metalness: 0.12 });
  const terminalGold = () => material(0xffbd68, { emissive: 0x5a3410, metalness: 0.16 });
  function box(group, surface, width, height, depth, x, y, z) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), surface);
    mesh.position.set(x, y, z);
    group.add(mesh);
    return mesh;
  }

  function triangle(group, x, y, z) {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(0.25, 0);
    shape.lineTo(0, -0.25);
    shape.closePath();
    const mesh = new THREE.Mesh(new THREE.ShapeGeometry(shape), notch);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(x, y, z);
    group.add(mesh);
  }

  scene.add(new THREE.HemisphereLight(0xe8f4ff, 0x6a7489, 2.3));
  const light = new THREE.DirectionalLight(0xffffff, 1.8);
  light.position.set(-3, 7, 3);
  scene.add(light, die, lid, wireGroup);
  box(scene, desk, 8.1, 0.16, 4.1, 0.15, -0.18, 0);
  for (const slot of [tray, lidTray]) {
    box(scene, trayEdge, 1.92, 0.105, 1.72, slot.x, -0.02, slot.z);
    box(scene, traySurface, 1.81, 0.045, 1.61, slot.x, 0.047, slot.z);
  }
  box(scene, board, 3.08, 0.27, 2.32, 0, 0.037, 0);
  box(scene, targetEdge, 1.58, 0.031, 1.33, 0, 0.179, 0);
  box(scene, recess, 1.48, 0.02, 1.23, 0, 0.193, 0);
  triangle(scene, -0.87, 0.203, -0.74);

  box(die, silicon, 1.34, 0.19, 1.13, 0, 0.201, 0);
  triangle(die, -0.62, 0.302, -0.50);
  for (const z of [-0.29, -0.07, 0.15, 0.37]) {
    box(die, dieLines, 0.8, 0.012, 0.027, 0, 0.302, z);
  }
  box(die, dieLines, 0.027, 0.012, 0.76, 0, 0.302, 0.04);

  const diePads = [-0.52, 0.52].map(x => box(die, terminalGold(), 0.18, 0.021, 0.19, x, 0.312, 0));
  const outerPads = [-1.19, 1.19].map(x => box(scene, terminalGold(), 0.25, 0.033, 0.23, x, 0.192, 0));
  const letterPaint = new THREE.MeshBasicMaterial({ color: 0xd6ecff });
  function drawLetter(group, letter, x, y, z) {
    const shapes = {
      A: [[-.052,-.070,0,.070],[0,.070,.052,-.070],[-.033,-.019,.033,-.019]],
      B: [[-.045,-.070,-.045,.070],[-.045,.070,.029,.070],[.029,.070,.050,.046],[.050,.046,.048,.015],
        [.048,.015,.024,0],[.024,0,-.045,0],[.024,0,.054,-.019],[.054,-.019,.052,-.048],
        [.052,-.048,.028,-.070],[.028,-.070,-.045,-.070]]
    };
    for (const [x1,z1,x2,z2] of shapes[letter]) {
      const length = Math.hypot(x2 - x1, z2 - z1);
      const mark = box(group, letterPaint, length, 0.003, 0.021, x + (x1 + x2) / 2, y, z - (z1 + z2) / 2);
      mark.rotation.y = Math.atan2(z2 - z1, x2 - x1);
    }
  }
  for (const [index, letter] of ['A', 'B'].entries()) {
    drawLetter(die, letter, diePads[index].position.x, 0.302, 0.23);
    drawLetter(scene, letter, outerPads[index].position.x, 0.176, 0.26);
  }
  const outerEdge = material(0xb29262, { metalness: 0.2 });
  for (const side of [-1, 1]) {
    box(scene, outerEdge, 0.42, 0.074, 0.26, side * 1.58, 0.006, 0);
  }

  box(lid, shell, 2.84, 0.13, 2.17, 0, 0.68, 0);
  for (const side of [-1, 1]) {
    box(lid, shellEdge, 2.87, 0.055, 0.06, 0, 0.67, side * 1.07);
    box(lid, shellEdge, 0.06, 0.55, 0.06, side * 1.39, 0.39, -1.04);
    box(lid, shellEdge, 0.06, 0.55, 0.06, side * 1.39, 0.39, 1.04);
    box(lid, shellEdge, 0.059, 0.055, 2.15, side * 1.39, 0.67, 0);
  }
  lid.renderOrder = 1;

  const wires = diePads.map((from, index) => outerPads.map(to => {
    const a = from.position.clone();
    const b = to.position.clone();
    const midpoint = a.clone().lerp(b, 0.5).setY(index === 0 ? 0.71 : 0.88);
    const curve = new THREE.QuadraticBezierCurve3(a, midpoint, b);
    const wire = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.023, 8, false), terminalGold());
    wire.visible = false;
    wireGroup.add(wire);
    return wire;
  }));

  function draw() {
    const distance = Math.max(9.7, 12 / camera.aspect);
    camera.position.set(
      distance * Math.sin(azimuth) * Math.cos(elevation),
      0.20 + distance * Math.sin(elevation),
      distance * Math.cos(azimuth) * Math.cos(elevation)
    );
    camera.lookAt(0.08, 0.12, 0);
    stage.renderer.render(scene, camera);
  }

  function render(next, { reducedMotion = false } = {}) {
    cancelAnimationFrame(animation);
    animation = 0;
    const previous = state;
    state = next;
    die.rotation.y = state.turned ? 0 : Math.PI;
    die.position.copy(state.die ? home : tray);
    lid.position.copy(state.lid ? home : lidTray);
    lid.scale.setScalar(state.lid ? 1 : 0.63);
    for (const [index, options] of wires.entries()) {
      diePads[index].material.emissive.setHex(state.selected === index ? 0x76bafa : 0x5a3410);
      outerPads[index].material.emissive.setHex(state.selected !== null ? 0x715125 : 0x5a3410);
      for (const [target, wire] of options.entries()) {
        wire.visible = state.die && state.wires[index] === target;
        wire.material.color.copy(markerColor);
        if (state.checked) wire.material.color.setHex(target === index ? 0x7defb1 : 0xff8c70);
        wire.geometry.setDrawRange(0, wire.geometry.index.count);
      }
    }

    const drop = releasedPart;
    releasedPart = undefined;
    if (previous && !reducedMotion) animateChange(previous, drop);
    draw();
  }

  function animateChange(previous, drop) {
    const moving = state.die && !previous.die ? die : state.lid !== previous.lid ? lid : null;
    const turn = !state.die && state.turned !== previous.turned;
    const joined = state.wires.findIndex((end, index) => end !== null && previous.wires[index] !== end);
    const newWire = joined < 0 ? null : wires[joined][state.wires[joined]];
    if (!moving && !turn && !newWire) return;
    const end = moving?.position.clone();
    const start = drop || (moving === die ? tray : state.lid ? lidTray : home);
    const angle = state.turned ? 0 : Math.PI;
    const started = performance.now();
    function frame(now) {
      const progress = Math.min(Math.max(0, now - started) / 350, 1);
      if (moving) moving.position.lerpVectors(start, end, progress).y += Math.sin(Math.PI * progress) * 0.46;
      if (turn) die.rotation.y = angle + (Math.PI - 2 * angle) * (1 - progress);
      if (newWire) newWire.geometry.setDrawRange(0, Math.floor(newWire.geometry.index.count * progress / 3) * 3);
      draw();
      animation = progress < 1 ? requestAnimationFrame(frame) : 0;
    }
    frame(started);
  }

  function pointerWorld(event) {
    const bounds = canvas.getBoundingClientRect();
    raycaster.setFromCamera({
      x: (event.clientX - bounds.left) / bounds.width * 2 - 1,
      y: 1 - (event.clientY - bounds.top) / bounds.height * 2
    }, camera);
    return raycaster.ray.intersectPlane(table, new THREE.Vector3());
  }

  function pointerTarget(event) {
    if (!state.die && raycaster.intersectObjects(die.children).length) return { kind: 'die' };
    if (state.lid && raycaster.intersectObjects(lid.children).length) return { kind: 'open-lid' };
    if (!state.lid && raycaster.intersectObjects(lid.children).length) return { kind: 'lid' };
    if (!state.die || state.lid) return { kind: 'view' };
    const bounds = canvas.getBoundingClientRect();
    let closest = { distance: 20, kind: 'view' };
    for (const [group, pads] of [['wire-from', diePads], ['wire-to', outerPads]]) {
      for (const [index, pad] of pads.entries()) {
        const projection = pad.getWorldPosition(new THREE.Vector3()).project(camera);
        const dx = (projection.x + 1) * bounds.width / 2 + bounds.left - event.clientX;
        const dy = (1 - projection.y) * bounds.height / 2 + bounds.top - event.clientY;
        const distance = Math.hypot(dx, dy);
        if (distance < closest.distance) closest = { kind: group, index, distance };
      }
    }
    return closest;
  }

  function down(event) {
    if (!state || !event.isPrimary || event.button !== 0) return;
    if (animation) render(state, { reducedMotion: true });
    const world = pointerWorld(event);
    if (!world) return;
    const hit = pointerTarget(event);
    const object = hit.kind === 'die' ? die : hit.kind === 'lid' ? lid : null;
    gesture = {
      ...hit, pointer: event.pointerId, x: event.clientX, y: event.clientY, azimuth, object,
      offset: object?.position.clone().sub(world)
    };
    canvas.setPointerCapture?.(event.pointerId);
  }

  function move(event) {
    if (gesture?.pointer !== event.pointerId) return;
    if (gesture.object) {
      const position = pointerWorld(event);
      if (!position) return;
      position.add(gesture.offset).setY(0.37);
      gesture.object.position.copy(position);
    } else if (gesture.kind === 'view') {
      azimuth = gesture.azimuth - (event.clientX - gesture.x) / 105;
    }
    draw();
  }

  function dropHint(position) {
    if (Math.abs(position.x) <= 0.52 && Math.abs(position.z) <= 0.52) return '';
    const destination = home.clone().project(camera);
    const drop = new THREE.Vector3(position.x, 0, position.z).project(camera);
    const dx = destination.x - drop.x;
    const dy = destination.y - drop.y;
    if (Math.abs(dx) >= Math.abs(dy)) return dx < 0 ? '左' : '右';
    return dy > 0 ? '上' : '下';
  }

  function up(event) {
    if (gesture?.pointer !== event.pointerId) return;
    const { kind, x, y, index, object } = gesture;
    gesture = undefined;
    const tap = Math.hypot(event.clientX - x, event.clientY - y) < 6;
    if (object && !tap) releasedPart = object.position.clone();
    if (kind === 'die') {
      dispatch(tap ? { type: 'turn-die' } : { type: 'place-die', value: dropHint(object.position) });
    } else if (kind === 'lid' && !tap) {
      dispatch({ type: 'toggle-lid', value: dropHint(object.position) });
    } else if (kind === 'open-lid' && tap) {
      dispatch({ type: 'toggle-lid' });
    } else if (tap && (kind === 'wire-from' || kind === 'wire-to')) {
      dispatch({ type: kind, value: String(index) });
    } else {
      render(state, { reducedMotion: true });
    }
  }

  function cancel(event) {
    if (gesture?.pointer !== event.pointerId) return;
    gesture = undefined;
    render(state, { reducedMotion: true });
  }

  stage.listen('pointerdown', down);
  stage.listen('pointermove', move);
  stage.listen('pointerup', up);
  stage.listen('pointercancel', cancel);
  stage.listen('lostpointercapture', cancel);
  stage.observeResize((width, height) => {
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    draw();
  });

  return {
    render,
    changeView(direction) {
      if (direction) azimuth += direction * Math.PI / 5;
      else elevation = elevation > 1.1 ? defaultElevation : 1.53;
      draw();
    },
    dispose() {
      cancelAnimationFrame(animation);
      stage.dispose(scene);
    }
  };
}

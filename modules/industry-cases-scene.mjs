import * as THREE from '../vendor/three-r183/three.module.min.js';
import {createGameStage} from './mini-game-stage.mjs';

const sceneColors = {
  ledger: 0x709bc8, poster: 0x996bc5, archive: 0x569ba0, bank: 0x549db8,
  pool: 0x606dbb, casework: 0xa78165, hotel: 0xaa6e5d
};

export function createCaseScene(canvas, {dispatch, onContextLoss}, game) {
  const stage = createGameStage(canvas, onContextLoss, {background: 0x101f32});
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-5, 5, 3, -3, .1, 50);
  camera.position.set(3.7, 7.8, 11.5);
  camera.lookAt(0, .35, -.15);
  scene.add(new THREE.HemisphereLight(0xcfeeff, 0x454e73, 2.1));
  const lamp = new THREE.DirectionalLight(0xffedd3, 2.6);
  lamp.position.set(-5, 7, 5);
  scene.add(lamp);

  const textures = [];
  const targets = [];
  const tokenBodies = [];
  const stationPads = [];
  const stationLights = [];
  const theme = sceneColors[game.style];
  const material = (color, roughness = .72) => new THREE.MeshStandardMaterial({color, roughness});
  const edge = material(0x354f6c);
  const board = material(0x273f59);
  const trim = material(theme);
  const paper = material(0xe8edf5);
  const detail = material(0x395d7b);
  const dark = material(0x192f45);
  const warm = material(0xf0cb87);

  function box(parent, surface, width, height, depth, x, y, z) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), surface);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }

  function cylinder(parent, surface, radius, height, x, y, z, segments = 24) {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, segments), surface);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }

  function textLabel(text, x, y, z, width) {
    const labelCanvas = document.createElement('canvas');
    labelCanvas.width = 256;
    labelCanvas.height = 74;
    const context = labelCanvas.getContext('2d');
    context.fillStyle = '#193651';
    context.fillRect(2, 2, 252, 70);
    context.strokeStyle = '#90b4d0';
    context.lineWidth = 3;
    context.strokeRect(3, 3, 250, 68);
    context.fillStyle = '#f2f8ff';
    context.font = 'bold 33px system-ui, sans-serif';
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.fillText(text, 128, 38, 239);
    const texture = new THREE.CanvasTexture(labelCanvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    textures.push(texture);
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({map: texture, transparent: true, depthTest: false}));
    sprite.position.set(x, y, z);
    sprite.scale.set(width, width * .289, 1);
    sprite.renderOrder = 5;
    return sprite;
  }

  function addStationProp(index, x) {
    const z = -1.49;
    switch (game.style) {
      case 'ledger':
        box(scene, edge, 1.35, .64, .42, x, .42, z);
        for (const offset of [-.38, 0, .38]) {
          box(scene, offset ? trim : paper, .27, .64, .33, x + offset, .49, z + .1);
          box(scene, dark, .15, .08, .02, x + offset, .57, z + .27);
        }
        break;
      case 'poster':
        box(scene, detail, .12, .8, .1, x - .49, .51, z);
        box(scene, detail, .12, .8, .1, x + .49, .51, z);
        box(scene, trim, 1.36, .61, .13, x, .76, z + .04);
        box(scene, paper, .94, .09, .015, x, .88, z + .12);
        box(scene, paper, .64, .09, .015, x - .1, .68, z + .12);
        break;
      case 'archive':
        box(scene, dark, 1.2, .7, .45, x, .42, z);
        for (const y of [.24, .46, .68]) {
          box(scene, trim, 1.11, .13, .36, x, y, z + .07);
          box(scene, paper, .28, .045, .035, x, y, z + .26);
        }
        break;
      case 'bank': {
        box(scene, trim, 1.23, .7, .48, x, .42, z);
        box(scene, dark, 1.02, .51, .07, x, .45, z + .25);
        const lock = cylinder(scene, warm, .17, .06, x, .45, z + .31);
        lock.rotation.x = Math.PI / 2;
        break;
      }
      case 'pool':
        cylinder(scene, trim, .43, .38 + index * .11, x, .34, z, 8);
        cylinder(scene, paper, .33, .07, x, .58 + index * .055, z, 8);
        cylinder(scene, warm, .19, .08, x, .63 + index * .055, z, 8);
        break;
      case 'casework':
        box(scene, trim, .94, .62, .46, x, .41, z);
        box(scene, warm, .27, .15, .07, x, .43, z + .23);
        box(scene, dark, .39, .08, .16, x, .76, z);
        break;
      case 'hotel':
        box(scene, trim, index ? 1.37 : .89, .58, .5, x, .41, z);
        box(scene, warm, index ? 1.45 : .94, .09, .62, x, .73, z);
        box(scene, dark, .4, .29, .2, x - .2, .9, z);
        box(scene, paper, .24, .16, .024, x - .2, .92, z + .11);
        break;
    }
  }

  box(scene, edge, 8.12, .29, 4.92, 0, -.17, 0);
  box(scene, board, 7.98, .09, 4.75, 0, .012, 0);
  for (const x of [-3.76, 3.76]) box(scene, trim, .028, .024, 4.14, x, .065, .05);
  box(scene, detail, 7.45, .1, .95, 0, .1, 1.46);

  for (const [index, label] of game.stations.entries()) {
    const x = game.locations[index];
    const surface = material(0x365977);
    surface.emissive.setHex(0x173552);
    const plate = box(scene, surface, 2.02, .15, 1.49, x, .13, -.45);
    const action = {type: 'place', value: String(index)};
    plate.userData.action = action;
    targets.push(plate);
    stationPads.push(surface);
    const marker = material(theme);
    cylinder(scene, marker, .11, .14, x + .87, .29, .29, 12);
    stationLights.push(marker);
    addStationProp(index, x);
    const markerLabel = textLabel(label, x, 1.29, -1.41, 1.45);
    markerLabel.userData.action = action;
    scene.add(markerLabel);
    targets.push(markerLabel);
  }

  for (const [index, letter] of game.icons.entries()) {
    const token = new THREE.Group();
    const body = material(game.colors[index], .48);
    const coinToken = game.style === 'bank' || game.style === 'pool';
    if (coinToken) {
      for (let tier = 0; tier < 3; tier++) {
        cylinder(token, body, .29, .075, 0, .075 * tier + .08, 0);
        cylinder(token, edge, .28, .018, 0, .075 * tier + .12, 0);
      }
    } else if (game.style === 'hotel') {
      box(token, body, .52, .39, .3, 0, .23, 0);
      box(token, edge, .3, .065, .13, 0, .46, 0);
      for (const side of [-.15, .15]) cylinder(token, dark, .065, .04, side, .04, .09, 12);
    } else {
      box(token, body, .59, .12, .46, 0, .09, 0);
      box(token, paper, .44, .021, .31, 0, .16, 0);
      for (const z of [-.07, .02, .1]) box(token, detail, .27, .01, .026, 0, .176, z);
    }
    const action = {type: 'select', value: String(index)};
    for (const child of token.children) {
      child.userData.action = action;
      targets.push(child);
    }
    const label = textLabel(letter, 0, .48, .075, .39);
    label.userData.action = action;
    targets.push(label);
    token.add(label);
    scene.add(token);
    tokenBodies.push({token, body});
  }

  function position(state, index) {
    const destination = state.placements[index];
    const selectedOffset = state.selected === index ? .17 : 0;
    if (destination < 0) return new THREE.Vector3(-2.52 + 1.68 * index, .15 + selectedOffset, 1.46);
    const order = state.placements.slice(0, index).filter(value => value === destination).length;
    return new THREE.Vector3(game.locations[destination] - .41 + .82 * (order % 2),
      .2 + selectedOffset, -.75 + .55 * Math.floor(order / 2));
  }

  const ray = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let down;
  let rendered = false;
  let frame = 0;

  function draw() {
    stage.renderer.render(scene, camera);
  }

  function render(state, {reducedMotion}) {
    cancelAnimationFrame(frame);
    stationPads.forEach((surface, index) => {
      const success = state.result === 'pass';
      const warning = index === state.station && state.result === 'fail';
      surface.emissive.setHex(success ? 0x267b64 : warning ? 0x9c4032 : 0x173552);
      stationLights[index].color.setHex(success ? 0x9df0b8 : warning ? 0xff9a75 : theme);
    });
    const from = tokenBodies.map(({token}) => token.position.clone());
    const to = tokenBodies.map((_, index) => position(state, index));
    tokenBodies.forEach(({body}, index) => body.emissive.setHex(state.selected === index ? 0x294659 : 0));
    if (!rendered || reducedMotion || from.every((point, index) => point.distanceToSquared(to[index]) < .001)) {
      tokenBodies.forEach(({token}, index) => token.position.copy(to[index]));
      rendered = true;
      draw();
      return;
    }
    const start = performance.now();
    function animate(now) {
      const time = Math.min(1, (now - start) / 320);
      const eased = 1 - (1 - time) ** 3;
      tokenBodies.forEach(({token}, index) => {
        token.position.lerpVectors(from[index], to[index], eased);
        if (from[index].distanceToSquared(to[index]) > .05) token.position.y += .36 * Math.sin(Math.PI * time);
      });
      draw();
      if (time < 1) frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
  }

  stage.listen('pointerdown', event => {
    if (event.isPrimary && event.button === 0) down = {id: event.pointerId, x: event.clientX, y: event.clientY};
  });
  stage.listen('pointercancel', () => { down = undefined; });
  stage.listen('pointerup', event => {
    const pressed = down;
    down = undefined;
    if (!pressed || pressed.id !== event.pointerId || Math.hypot(pressed.x - event.clientX, pressed.y - event.clientY) > 9) return;
    const bounds = canvas.getBoundingClientRect();
    pointer.set(2 * (event.clientX - bounds.left) / bounds.width - 1, 1 - 2 * (event.clientY - bounds.top) / bounds.height);
    ray.setFromCamera(pointer, camera);
    const hit = ray.intersectObjects(targets, false)[0]?.object.userData.action;
    if (hit) dispatch(hit);
  });

  stage.observeResize((width, height) => {
    const aspect = width / height;
    const halfHeight = Math.max(2.72, 4.47 / aspect);
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.left = -halfHeight * aspect;
    camera.right = halfHeight * aspect;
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

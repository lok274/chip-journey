import * as THREE from '../vendor/three-r183/three.module.min.js';
import {createGameStage} from './mini-game-stage.mjs';
import {cameraAim, cameraPositions, frameAspect, interviewSet, lenses} from './media-framing-game.mjs';

export function createScene(canvas, {dispatch, onContextLoss}) {
  const background = 0x102237;
  const stage = createGameStage(canvas, onContextLoss, {background});
  const {renderer} = stage;
  const scene = new THREE.Scene();
  const overview = new THREE.OrthographicCamera(-4.5, 4.5, 3.25, -3.25, .1, 45);
  const camera = new THREE.PerspectiveCamera(lenses.wide.fov, frameAspect, .1, 35);
  const target = new THREE.Vector3(...cameraAim);
  overview.position.set(6.5, 7.4, 11.4);
  overview.lookAt(.4, .70, 1.65);
  overview.layers.enable(1);
  camera.position.set(...cameraPositions.front.point);
  camera.lookAt(target);
  canvas.style.cursor = 'pointer';

  scene.add(new THREE.HemisphereLight(0xe3f9ff, 0x374a55, 2.4));
  const key = new THREE.DirectionalLight(0xffe7ca, 2);
  key.position.set(-2.4, 6.3, 3.2);
  scene.add(key);

  function surface(color, options = {}) {
    return new THREE.MeshStandardMaterial({color, roughness:.62, ...options});
  }
  function mesh(parent, shape, material, x, y, z) {
    const part = new THREE.Mesh(shape, material);
    part.position.set(x, y, z);
    parent.add(part);
    return part;
  }
  function box(parent, material, width, height, depth, x, y, z) {
    return mesh(parent, new THREE.BoxGeometry(width, height, depth), material, x, y, z);
  }
  function ball(parent, material, width, height, depth, x, y, z) {
    const part = mesh(parent, new THREE.SphereGeometry(1, 24, 16), material, x, y, z);
    part.scale.set(width, height, depth);
    return part;
  }
  function strut(parent, material, radius, from, to) {
    const start = new THREE.Vector3(...from);
    const end = new THREE.Vector3(...to);
    const length = start.distanceTo(end);
    const mid = start.clone().lerp(end, .5);
    const part = mesh(parent, new THREE.CylinderGeometry(radius, radius, length, 10), material, mid.x, mid.y, mid.z);
    part.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), end.sub(start).normalize());
    return part;
  }

  box(scene, surface(0x34546a), 6.65, .20, 7.70, .40, -.13, 1.7);
  const stageWall = surface(0x466a83);
  const trims = surface(0x8bbfcd);
  box(scene, stageWall, 5.60, 2.66, .19, .37, 1.29, -1.33);
  box(scene, trims, 5.60, .10, .045, .37, .70, -1.22);
  box(scene, trims, 5.60, .10, .045, .37, 2.18, -1.22);
  for (const x of [-2.2, -.82, .56, 1.94, 3.05]) {
    box(scene, surface(0x648ba0), .043, 2.56, .045, x, 1.28, -1.21);
  }
  box(scene, surface(0x284b56), 2.0, .20, 1.78, -.52, .05, -.11);
  box(scene, surface(0x426c72), 1.91, .035, 1.65, -.52, .166, -.11);

  const {actor, panel, sign} = interviewSet;
  const jade = surface(0x48c6b4);
  const sea = surface(0x399490);
  const pale = surface(0xa5e9d1);
  const ink = surface(0x203745);
  ball(scene, sea, .34, .44, .26, actor.x, .97, actor.z);
  ball(scene, jade, .44, .43, .34, actor.x, 1.65, actor.z);
  for (const side of [-1, 1]) {
    ball(scene, jade, .115, .17, .105, actor.x + side * .38, 1.66, actor.z);
    ball(scene, ink, .05, .06, .034, actor.x + side * .145, 1.71, actor.z + .31);
    ball(scene, pale, .095, .045, .023, actor.x + side * .21, 1.55, actor.z + .277);
    ball(scene, sea, .11, .23, .12, actor.x + side * .31, .93, actor.z + .06).rotation.z = side * .42;
  }
  ball(scene, pale, .066, .041, .036, actor.x, 1.59, actor.z + .344);

  const textures = [];
  function printTexture(text, {foreground, background}) {
    const page = document.createElement('canvas');
    page.width = 192;
    page.height = 84;
    const context = page.getContext('2d');
    context.fillStyle = background;
    context.fillRect(0, 0, 192, 84);
    context.strokeStyle = foreground;
    context.lineWidth = 3;
    context.strokeRect(7, 7, 178, 70);
    context.fillStyle = foreground;
    context.textAlign = 'center';
    context.textBaseline = 'middle';
    context.font = '700 37px system-ui, sans-serif';
    context.fillText(text, 96, 43);
    const texture = new THREE.CanvasTexture(page);
    texture.colorSpace = THREE.SRGBColorSpace;
    textures.push(texture);
    return texture;
  }

  const mark = (sign.bottom + sign.top) / 2;
  const signBack = surface(0xe4ab4f);
  box(scene, signBack, .05, .98, .06, sign.x, .505, sign.z);
  box(scene, signBack, sign.width, sign.top - sign.bottom, .09, sign.x, mark, sign.z);
  const title = new THREE.MeshBasicMaterial({map:printTexture('訪問區', {foreground:'#3d301e',background:'#f7cc68'})});
  mesh(scene, new THREE.PlaneGeometry(sign.width - .03, sign.top - sign.bottom - .03), title, sign.x, mark, sign.z + .049);

  const wood = surface(0xb36e55);
  const trim = surface(0xde9b74);
  box(scene, wood, panel.width, panel.top - panel.bottom, .17, panel.x, (panel.top + panel.bottom) / 2, panel.z);
  for (const side of [-1,1]) {
    box(scene, trim, .067, panel.top - panel.bottom, .20, panel.x + side * .46, (panel.top + panel.bottom) / 2, panel.z);
    box(scene, wood, .18, .09, .52, panel.x + side * .45, .05, panel.z);
  }
  box(scene, trim, panel.width, .085, .20, panel.x, panel.top - .12, panel.z);

  const rail = new THREE.GridHelper(6.25, 13, 0x578094, 0x578094);
  rail.position.set(.35, -.022, 1.7);
  rail.material.transparent = true;
  rail.material.opacity = .38;
  rail.layers.set(1);
  scene.add(rail);

  const stops = {};
  const rayTargets = [];
  for (const [id, {point}] of Object.entries(cameraPositions)) {
    const [x,,z] = point;
    const tint = id === 'front' ? 0xf4b264 : 0x98adff;
    const pad = mesh(scene, new THREE.CylinderGeometry(.49,.49,.055,32), surface(tint), x,.025,z);
    pad.layers.set(1);
    pad.userData.position = id;
    rayTargets.push(pad);
    const letter = new THREE.Sprite(new THREE.SpriteMaterial({
      map: printTexture(id === 'front' ? 'A' : 'B', {
        foreground:'#eff8ff', background:id === 'front' ? '#504132' : '#41486e'
      }),
      depthTest:false
    }));
    letter.position.set(x, .24, z + .51);
    letter.scale.set(.72, .36, 1);
    letter.layers.set(1);
    letter.renderOrder = 5;
    letter.userData.position = id;
    scene.add(letter);
    rayTargets.push(letter);
    stops[id] = pad;
  }

  const rig = new THREE.Group();
  const cameraBody = surface(0x7e9db2, {metalness:.25});
  const lensBody = surface(0x2a4157, {metalness:.30});
  const glass = surface(0x3fc6d6, {metalness:.38, roughness:.23});
  box(rig, cameraBody, .47, .30, .36, 0,1.26,0);
  box(rig, ink, .21, .11, .25, 0,1.46,-.02);
  mesh(rig, new THREE.CylinderGeometry(.128,.128,.25,20), lensBody, 0,1.26,.23).rotation.x = Math.PI / 2;
  mesh(rig, new THREE.CylinderGeometry(.098,.098,.017,20), glass, 0,1.26,.36).rotation.x = Math.PI / 2;
  for (const foot of [[-.29,.06,-.17],[.29,.06,-.17],[0,.06,.32]]) {
    strut(rig, lensBody, .035, [0,1.11,0], foot);
  }
  rig.traverse(node => node.layers.set(1));
  scene.add(rig);

  const sightGeometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), target]);
  const sightDistances = new THREE.Float32BufferAttribute([0, 0], 1);
  sightGeometry.setAttribute('lineDistance', sightDistances);
  const sightline = new THREE.Line(sightGeometry, new THREE.LineDashedMaterial({color:0x8ee6e9, dashSize:.14, gapSize:.09}));
  sightline.layers.set(1);
  sightline.frustumCulled = false;
  scene.add(sightline);

  let width = 0, height = 0;
  let frame = 0, state, down;
  const ray = new THREE.Raycaster();
  ray.layers.set(1);

  function previewRectangle() {
    const expanded = state?.view === 'shot';
    const w = expanded ? Math.min(width - 14, (height - 14) * frameAspect) : Math.min(width * .48, height * .72);
    const h = w / frameAspect;
    return {
      x: expanded ? (width - w) / 2 : width - w - 8,
      y: expanded ? (height - h) / 2 : height - h - 8,
      w, h
    };
  }
  function draw() {
    if (!width || !height) return;
    rig.position.set(camera.position.x, 0, camera.position.z);
    rig.rotation.y = Math.atan2(target.x - camera.position.x, target.z - camera.position.z);
    const sight = sightGeometry.attributes.position;
    sight.setXYZ(0, camera.position.x, camera.position.y, camera.position.z);
    sight.needsUpdate = true;
    sightDistances.setX(1, camera.position.distanceTo(target));
    sightDistances.needsUpdate = true;
    for (const [id, pad] of Object.entries(stops)) {
      const active = id === (state?.position ?? 'front');
      pad.material.emissive.set(active ? pad.material.color : 0x000000);
      pad.material.emissiveIntensity = active ? .32 : 0;
    }
    renderer.setScissorTest(false);
    renderer.setViewport(0, 0, width, height);
    renderer.setClearColor(background);
    if (state?.view === 'shot') renderer.clear();
    else renderer.render(scene, overview);
    const {x,y,w,h} = previewRectangle();
    renderer.setScissorTest(true);
    renderer.setScissor(x - 2, y - 2, w + 4, h + 4);
    renderer.setClearColor(0xbbdeef);
    renderer.clear();
    renderer.setScissor(x,y,w,h);
    renderer.setViewport(x,y,w,h);
    renderer.setClearColor(0x233f55);
    renderer.render(scene, camera);
    renderer.setScissorTest(false);
  }

  function updateCamera(point, fov) {
    camera.position.copy(point);
    camera.fov = fov;
    camera.updateProjectionMatrix();
    camera.lookAt(target);
    draw();
  }

  function render(next, {reducedMotion}) {
    const changed = next.position !== state?.position || next.lens !== state?.lens;
    state = next;
    if (!changed) {
      if (reducedMotion) {
        cancelAnimationFrame(frame);
        updateCamera(new THREE.Vector3(...cameraPositions[next.position].point), lenses[next.lens].fov);
      } else draw();
      return;
    }
    cancelAnimationFrame(frame);
    const to = new THREE.Vector3(...cameraPositions[next.position].point);
    const endFov = lenses[next.lens].fov;
    if (reducedMotion) {
      updateCamera(to, endFov);
      return;
    }
    const from = camera.position.clone();
    const startFov = camera.fov;
    const start = performance.now();
    const point = new THREE.Vector3();
    function slide(now) {
      const time = Math.min(1, (now - start) / 325);
      const ease = 1 - (1 - time) ** 3;
      updateCamera(point.lerpVectors(from, to, ease), THREE.MathUtils.lerp(startFov, endFov, ease));
      if (time < 1) frame = requestAnimationFrame(slide);
    }
    frame = requestAnimationFrame(slide);
  }

  stage.listen('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    down = {id:event.pointerId, x:event.clientX, y:event.clientY};
  });
  stage.listen('pointercancel', () => { down = undefined; });
  stage.listen('pointerup', event => {
    const tap = down;
    down = undefined;
    if (!state || !tap || tap.id !== event.pointerId || Math.hypot(tap.x - event.clientX, tap.y - event.clientY) > 9) return;
    const bounds = canvas.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = height - event.clientY + bounds.top;
    const preview = previewRectangle();
    if (x >= preview.x && x <= preview.x + preview.w && y >= preview.y && y <= preview.y + preview.h) {
      dispatch({type:'view', value:state.view === 'shot' ? 'set' : 'shot'});
      return;
    }
    if (state.view === 'shot') return;
    ray.setFromCamera(new THREE.Vector2(x / width * 2 - 1, y / height * 2 - 1), overview);
    const position = ray.intersectObjects(rayTargets, false)[0]?.object.userData.position;
    if (position) dispatch({type:'position', value:position});
  });

  stage.observeResize((w,h) => {
    width = w;
    height = h;
    const aspect = w / h;
    const halfHeight = Math.max(3.1, 4.50 / aspect);
    overview.left = -halfHeight * aspect;
    overview.right = halfHeight * aspect;
    overview.top = halfHeight;
    overview.bottom = -halfHeight;
    overview.updateProjectionMatrix();
    draw();
  });

  return {render, dispose() {
    cancelAnimationFrame(frame);
    for (const texture of textures) texture.dispose();
    stage.dispose(scene);
  }};
}

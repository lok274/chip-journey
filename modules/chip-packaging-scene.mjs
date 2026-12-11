import * as THREE from '../vendor/three-r183/three.module.min.js';

export function createPackagingScene(canvas, onContextLoss) {
  const context = canvas.getContext('webgl2', { antialias: true, alpha: false });
  if (!context) throw new Error('WebGL 2 unavailable');

  const renderer = new THREE.WebGLRenderer({ canvas, context, antialias: true });
  renderer.setClearColor(0x111f33);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
  const substrate = new THREE.Group();
  const die = new THREE.Group();
  const connections = new THREE.Group();
  const cover = new THREE.Group();
  const parts = [die, connections, cover];
  let azimuth = Math.PI / 4;
  const defaultElevation = 0.57;
  let elevation = defaultElevation;
  let drag;
  let animation = 0;
  let shown = 0;

  scene.add(substrate, ...parts);
  scene.add(new THREE.HemisphereLight(0xeaf7ff, 0x526273, 2));
  const light = new THREE.DirectionalLight(0xffffff, 2);
  light.position.set(-3, 6, 5);
  scene.add(light);

  const material = (color, extra = {}) => new THREE.MeshStandardMaterial({ color, ...extra });
  const boardMaterial = material(0x36597b, { roughness: 0.75 });
  const trimMaterial = material(0x5891b6);
  const contactMaterial = material(0xe3aa53, { metalness: 0.38, roughness: 0.42 });
  const dieMaterial = material(0x547aeb, { metalness: 0.29, roughness: 0.42 });
  const dieInk = material(0xadc5ff);
  const shellMaterial = material(0x5dd5e2, { transparent: true, opacity: 0.28, depthWrite: false });

  function box(group, surface, width, height, depth, x, y, z) {
    const item = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), surface);
    item.position.set(x, y, z);
    group.add(item);
  }

  box(substrate, boardMaterial, 3.45, 0.28, 2.65, 0, 0, 0);
  box(substrate, trimMaterial, 3.48, 0.034, 2.68, 0, 0.13, 0);

  for (const side of [-1, 1]) {
    for (const z of [-0.87, -0.43, 0, 0.43, 0.87]) {
      box(substrate, contactMaterial, 0.62, 0.105, 0.16, side * 1.79, -0.085, z);
      box(substrate, contactMaterial, 0.22, 0.037, 0.13, side * 1.39, 0.17, z);
      const wire = new THREE.QuadraticBezierCurve3(
        new THREE.Vector3(side * 0.69, 0.404, z * 0.67),
        new THREE.Vector3(side * 1.06, 0.81, z * 0.72),
        new THREE.Vector3(side * 1.39, 0.199, z)
      );
      connections.add(new THREE.Mesh(new THREE.TubeGeometry(wire, 10, 0.03, 7, false), contactMaterial));
    }
  }

  box(die, dieMaterial, 1.49, 0.22, 1.34, 0, 0.265, 0);
  for (let i = -1; i <= 1; i++) {
    box(die, dieInk, 1.08, 0.014, 0.035, 0, 0.38, i * 0.27);
    box(die, dieInk, 0.035, 0.014, 0.95, i * 0.25, 0.38, 0);
  }

  box(cover, shellMaterial, 3.15, 0.14, 2.38, 0, 0.83, 0);
  for (const side of [-1, 1]) {
    box(cover, shellMaterial, 0.10, 0.63, 2.38, side * 1.53, 0.45, 0);
    box(cover, shellMaterial, 3.06, 0.63, 0.10, 0, 0.45, side * 1.14);
  }
  cover.renderOrder = 1;

  function draw() {
    const radius = 9;
    camera.position.set(
      radius * Math.sin(azimuth) * Math.cos(elevation),
      0.37 + radius * Math.sin(elevation),
      radius * Math.cos(azimuth) * Math.cos(elevation)
    );
    camera.lookAt(0, 0.37, 0);
    renderer.render(scene, camera);
  }

  function resize() {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    draw();
  }

  function setParts(count, animate) {
    cancelAnimationFrame(animation);
    const partMoving = parts[count - 1];
    const play = animate && count > shown;
    shown = count;
    parts.forEach((part, index) => {
      part.visible = index < count;
      part.position.y = play && part === partMoving ? 0.9 : 0;
    });
    draw();
    if (!play) return;
    const started = performance.now();
    function lower(time) {
      const remaining = Math.max(0, 1 - (time - started) / 390);
      partMoving.position.y = 0.9 * remaining ** 3;
      draw();
      if (remaining) animation = requestAnimationFrame(lower);
    }
    animation = requestAnimationFrame(lower);
  }

  function changeView(direction) {
    if (direction) azimuth += direction * Math.PI / 5;
    else elevation = elevation > 1.1 ? defaultElevation : 1.45;
    draw();
  }

  function pointerDown(event) {
    if (!event.isPrimary || event.button !== 0) return;
    drag = { pointerId: event.pointerId, x: event.clientX, azimuth };
    canvas.setPointerCapture?.(event.pointerId);
  }

  function pointerMove(event) {
    if (drag?.pointerId !== event.pointerId) return;
    azimuth = drag.azimuth - (event.clientX - drag.x) / 100;
    draw();
  }

  function pointerEnd(event) {
    if (drag?.pointerId === event.pointerId) drag = undefined;
  }

  const life = new AbortController();
  const options = { signal: life.signal };
  canvas.addEventListener('pointerdown', pointerDown, options);
  canvas.addEventListener('pointermove', pointerMove, options);
  canvas.addEventListener('lostpointercapture', pointerEnd, options);
  canvas.addEventListener('pointerup', pointerEnd, options);
  canvas.addEventListener('pointercancel', pointerEnd, options);
  canvas.addEventListener('webglcontextlost', onContextLoss, options);
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  parts.forEach(part => { part.visible = false; });
  resize();

  function dispose() {
    life.abort();
    observer.disconnect();
    cancelAnimationFrame(animation);
    scene.traverse(node => node.geometry?.dispose());
    for (const surface of [boardMaterial, trimMaterial, contactMaterial, dieMaterial, dieInk, shellMaterial]) surface.dispose();
    renderer.dispose();
  }

  return { setParts, changeView, dispose };
}

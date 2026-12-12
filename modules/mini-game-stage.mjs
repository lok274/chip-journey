import * as THREE from '../vendor/three-r183/three.module.min.js';

export function createGameStage(canvas, onContextLoss, {background = 0x111f33} = {}) {
  const context = canvas.getContext('webgl2', {antialias: true, alpha: false});
  if (!context || context.isContextLost()) throw new Error('WebGL 2 unavailable');
  const renderer = new THREE.WebGLRenderer({canvas, context, antialias: true});
  renderer.setClearColor(background);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

  const life = new AbortController();
  let observer;
  function listen(type, callback) {
    canvas.addEventListener(type, callback, {signal: life.signal});
  }
  listen('webglcontextlost', onContextLoss);

  function observeResize(callback) {
    function resize() {
      const {width, height} = canvas.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      callback(width, height);
    }
    observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
  }

  function dispose(scene) {
    life.abort();
    observer?.disconnect();
    const geometries = new Set();
    const materials = new Set();
    scene.traverse(node => {
      if (node.geometry) geometries.add(node.geometry);
      if (node.material) {
        const surfaces = Array.isArray(node.material) ? node.material : [node.material];
        for (const surface of surfaces) materials.add(surface);
      }
    });
    for (const geometry of geometries) geometry.dispose();
    for (const material of materials) material.dispose();
    renderer.dispose();
    if (!context.isContextLost()) renderer.forceContextLoss();
  }

  return {renderer, observeResize, listen, dispose};
}

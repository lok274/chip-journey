import * as THREE from '../vendor/three-r183/three.module.min.js';
import {createGameStage} from './mini-game-stage.mjs';
import {tracedFlow} from './industry-flow-games.mjs';

const inactive = '#5a7992';
const amber = '#ffc883';
const coral = '#ff8b83';

function mesh(parent, geometry, material, x, y, z) {
  const part = new THREE.Mesh(geometry, material);
  part.position.set(x,y,z);
  parent.add(part);
  return part;
}

function box(parent, material, width, height, depth, x = 0, y = 0, z = 0) {
  return mesh(parent,new THREE.BoxGeometry(width,height,depth),material,x,y,z);
}

function cylinder(parent, material, radius, height, x = 0, y = 0, z = 0, sides = 20) {
  return mesh(parent,new THREE.CylinderGeometry(radius,radius,height,sides),material,x,y,z);
}

function pole(parent, material, start, end, radius) {
  const a = new THREE.Vector3(...start);
  const b = new THREE.Vector3(...end);
  const middle = a.clone().add(b).multiplyScalar(.5);
  const segment = cylinder(parent,material,radius,a.distanceTo(b),middle.x,middle.y,middle.z,9);
  segment.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),b.sub(a).normalize());
  return segment;
}

function stand(scene, node, materials) {
  const group = new THREE.Group();
  const {dark, light, featured, screen, warm} = materials;
  group.position.set(node.x,.12,node.z);
  scene.add(group);
  cylinder(group,dark,.48,.12,0,0,0,24);

  switch(node.type) {
    case 'panels': {
      box(group,dark,.06,.38,.11,0,.20);
      const deck = new THREE.Group();
      deck.position.y = .40;
      deck.rotation.x = -.40;
      group.add(deck);
      box(deck,light,.88,.11,.56);
      box(deck,screen,.80,.03,.48,0,.065);
      for (const x of [-.26,0,.26]) box(deck,dark,.014,.015,.48,x,.085);
      for (const z of [-.08,.08]) box(deck,dark,.80,.015,.014,0,.085,z);
      break;
    }
    case 'turbine': {
      cylinder(group,light,.068,.91,0,.52);
      const hub = new THREE.Group();
      hub.position.set(0,.99,.09);
      group.add(hub);
      mesh(hub,new THREE.SphereGeometry(.085,12,9),warm,0,0,.035);
      for (let arm = 0; arm < 3; arm++) {
        const mount = new THREE.Group();
        mount.rotation.z = arm * Math.PI * 2/3;
        hub.add(mount);
        box(mount,light,.083,.37,.045,0,.22);
      }
      return {group, rotor:hub};
    }
    case 'battery':
      box(group,featured,.57,.62,.38,0,.36);
      box(group,dark,.19,.08,.23,0,.71);
      for(let i=0;i<3;i++) box(group,screen,.31,.053,.025,0,.22+i*.115,.20);
      break;
    case 'pylon':
      for(const direction of [-1,1]) {
        pole(group,light,[.35 * direction,.07,0],[.07*direction,.94,0],.027);
        pole(group,light,[.28 * direction,.21,0],[.15*-direction,.60,0],.020);
      }
      for(const [width,height] of [[.64,.67],[.81,.51]]) box(group,light,width,.046,.05,0,height);
      break;
    case 'houses': {
      for(const [x,height] of [[-.23,.38],[.23,.53]]) {
        box(group,light,.35,height,.36,x,height*.5);
        const roof = mesh(group,new THREE.ConeGeometry(.28,.22,4),featured,x,height+.095,0);
        roof.rotation.y = Math.PI/4;
        box(group,warm,.055,.09,.015,x+.05,.26,.187);
      }
      break;
    }
    case 'plant':
      box(group,dark,.70,.34,.51,0,.21);
      for(const x of [-.16,.13]) {
        const roof = mesh(group,new THREE.ConeGeometry(.26,.17,4),light,x,.45,0);
        roof.rotation.y = Math.PI/4;
      }
      cylinder(group,featured,.09,.46,.28,.55,0,12);
      box(group,warm,.55,.047,.012,0,.27,.27);
      break;
    case 'bank':
      box(group,featured,.80,.10,.58,0,.11);
      for(const [x,z] of [[-.26,-.22],[.23,.19],[.31,-.18]]) {
        mesh(group,new THREE.IcosahedronGeometry(.15,0),light,x,.21,z);
      }
      break;
    case 'flag': {
      const mast = new THREE.Group();
      group.add(mast);
      cylinder(mast,light,.024,.75,0,.43);
      box(mast,featured,.42,.22,.045,.19,.66);
      return {group, flag:mast};
    }
    case 'racks':
      box(group,dark,.67,.65,.36,0,.39);
      for(const y of [.20,.35,.50,.65]) {
        box(group,light,.60,.08,.40,0,y);
        box(group,warm,.068,.045,.012,.21,y,.207);
        box(group,screen,.32,.047,.012,-.09,y,.207);
      }
      break;
    case 'flask':
      cylinder(group,screen,.30,.14,0,.13);
      mesh(group,new THREE.SphereGeometry(.29,22,16),featured,0,.36,0);
      cylinder(group,light,.105,.39,0,.62);
      cylinder(group,screen,.129,.06,0,.83);
      break;
    case 'display':
      box(group,dark,.11,.24,.14,0,.22);
      box(group,light,.69,.44,.11,0,.55);
      box(group,screen,.61,.36,.017,0,.55,.065);
      for(const [x,z] of [[-.19,.20],[0,.14],[.19,.08]]) box(group,featured,.085,z,.018,x,.44+z*.5,.077);
      break;
    case 'paper':
      for(const i of [0,1,2]) {
        const sheet = box(group,light,.56,.034,.42,0,.135+i*.05);
        sheet.rotation.y = (i-1)*.12;
        box(group,screen,.32,.011,.026,0,.154+i*.05,.04);
      }
      break;
    case 'can':
      cylinder(group,light,.24,.5,0,.34);
      cylinder(group,featured,.247,.19,0,.32);
      cylinder(group,dark,.095,.018,0,.60);
      break;
    case 'basket':
      box(group,dark,.72,.12,.63,0,.14);
      for(const side of [-1,1]) {
        box(group,featured,.067,.38,.66,.37*side,.31);
        box(group,light,.73,.38,.067,0,.31,.33*side);
      }
      break;
    case 'belt':
      box(group,light,.85,.20,.54,0,.17);
      for(const x of [-.32,-.16,0,.16,.32]) box(group,dark,.098,.04,.48,x,.29);
      break;
    case 'router':
      box(group,dark,.70,.23,.45,0,.24);
      box(group,screen,.59,.043,.016,0,.24,.234);
      for(const x of [-.24,.24]) cylinder(group,light,.028,.34,x,.43,-.13);
      break;
    case 'album':
      box(group,featured,.57,.53,.12,0,.36);
      box(group,light,.42,.38,.025,0,.38,.073);
      mesh(group,new THREE.ConeGeometry(.14,.18,3),screen,0,.32,.10).rotation.x = Math.PI/2;
      break;
    case 'spanner': {
      box(group,dark,.71,.38,.50,0,.24);
      const handle = box(group,light,.49,.08,.08,0,.51);
      handle.rotation.y = .5;
      const head = mesh(group,new THREE.TorusGeometry(.12,.034,8,15,Math.PI*1.6),warm,.19,.52,-.12);
      head.rotation.x = Math.PI/2;
      break;
    }
    case 'person':
      mesh(group,new THREE.SphereGeometry(.137,16,12),light,0,.65,0);
      cylinder(group,featured,.19,.31,0,.39);
      box(group,dark,.23,.12,.24,0,.17);
      break;
    case 'shield': {
      const outline = new THREE.Shape();
      outline.moveTo(-.27,.70);
      outline.lineTo(.27,.70);
      outline.lineTo(.25,.34);
      outline.quadraticCurveTo(.18,.18,0,.09);
      outline.quadraticCurveTo(-.18,.18,-.25,.34);
      outline.closePath();
      mesh(group,new THREE.ExtrudeGeometry(outline,{depth:.067,bevelEnabled:false}),featured,0,0,0);
      pole(group,light,[-.12,.39,.078],[-.03,.30,.078],.025);
      pole(group,light,[-.03,.30,.078],[.13,.52,.078],.025);
      break;
    }
    case 'lockbox': {
      box(group,featured,.65,.42,.46,0,.28);
      box(group,dark,.55,.32,.021,0,.30,.245);
      mesh(group,new THREE.TorusGeometry(.102,.026,7,15,Math.PI),light,0,.39,.27);
      box(group,light,.23,.13,.055,0,.33,.269);
      break;
    }
    case 'receipt':
      box(group,light,.46,.53,.06,0,.38);
      for(const y of [.23,.32,.43,.51]) box(group,screen,.24,.022,.025,0,y,.039);
      break;
    case 'phone':
      box(group,dark,.45,.62,.13,0,.39);
      box(group,featured,.37,.45,.02,0,.40,.075);
      box(group,light,.24,.090,.021,0,.44,.09);
      break;
  }
  return {group};
}

function textFace(text, width, color, textures) {
  const plate = document.createElement('canvas');
  plate.width = 256;
  plate.height = 80;
  const ink = plate.getContext('2d');
  ink.fillStyle = '#153146';
  ink.fillRect(3,4,250,72);
  ink.strokeStyle = color;
  ink.lineWidth = 4;
  ink.strokeRect(4,5,248,70);
  ink.fillStyle = '#eff8ff';
  ink.font = 'bold 46px system-ui, sans-serif';
  ink.textAlign = 'center';
  ink.textBaseline = 'middle';
  ink.fillText(text,128,42,233);
  const texture = new THREE.CanvasTexture(plate);
  textures.push(texture);
  texture.colorSpace = THREE.SRGBColorSpace;
  const face = new THREE.Sprite(new THREE.SpriteMaterial({map:texture,depthWrite:false}));
  face.scale.set(width,width * .31,1);
  return face;
}

function crate(parent, token, path, material, dark) {
  const object = new THREE.Group();
  parent.add(object);
  if (token === 'energy') mesh(object,new THREE.OctahedronGeometry(.11),material,0,0,0);
  if (token === 'sample') {
    cylinder(object,material,.066,.19,0,0,0,12);
    cylinder(object,dark,.075,.04,0,.105,0,12);
  }
  if (token === 'material' && path[0] === 'canIn') cylinder(object,material,.078,.20,0,0,0,12);
  if (token === 'material' && path[0] === 'paperIn') box(object,material,.20,.038,.16);
  if (token === 'packet') {
    box(object,material,.19,.09,.135);
    box(object,dark,.11,.018,.066,0,.052);
  }
  if (token === 'build') {
    box(object,material,.17,.075,.18);
    box(object,dark,.12,.028,.13,0,.050);
  }
  if (token === 'alert') mesh(object,new THREE.ConeGeometry(.11,.21,3),material,0,0,0);
  if (token === 'receipt') {
    box(object,material,.17,.024,.21);
    for (const z of [-.04,0,.04]) box(object,dark,.085,.014,.010,0,.019,z);
  }
  return object;
}

export function createFlowScene(canvas, {dispatch,onContextLoss}, game) {
  const stage = createGameStage(canvas,onContextLoss,{background:0x112439});
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-5,5,3,-3,.1,48);
  let angle = .24;
  let overhead = false;
  const aim = new THREE.Vector3(0,.21,0);
  function placeCamera() {
    camera.position.set(13*Math.sin(angle),overhead?20:7.9,overhead?.65:13*Math.cos(angle));
    camera.lookAt(aim);
    camera.updateMatrixWorld();
  }
  placeCamera();
  scene.add(new THREE.HemisphereLight(0xdff6ff,0x566078,1.95));
  const light = new THREE.DirectionalLight(0xfff3db,2.12);
  light.position.set(-3,7,5);
  scene.add(light);

  const matte = color => new THREE.MeshStandardMaterial({color,roughness:.63});
  const base = matte('#233e58');
  const border = matte('#52758c');
  const stripe = matte('#345871');
  const dark = matte('#234660');
  const lightPart = matte('#a4bcc8');
  const featured = matte(game.color);
  const screen = matte('#407d9f');
  const warm = matte('#f7bb75');
  const hitMaterial = new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false});
  const textures = [];

  box(scene,base,8.42,.20,4.15,0,-.13,0);
  box(scene,border,8.44,.04,4.18,0,-.023,0);
  box(scene,stripe,8.24,.025,3.98,0,-.001,0);
  for (const x of [-3.78,-2.52,-1.26,0,1.26,2.52,3.78]) box(scene,base,.013,.01,3.95,x,.016,0);
  for (const z of [-1.88,-.94,0,.94,1.88]) box(scene,base,8.20,.01,.013,0,.016,z);

  const nodes = new Map(game.stations.map(node => [node.id,node]));
  const segments = game.links.map(([from,to]) => {
    const a = nodes.get(from);
    const b = nodes.get(to);
    const material = matte(inactive);
    const key = from + ':' + to;
    pole(scene,base,[a.x,.050,a.z],[b.x,.050,b.z],.067);
    pole(scene,material,[a.x,.084,a.z],[b.x,.084,b.z],.027);
    return {key,material};
  });

  const clickParts = [];
  const models = new Map();
  for (const node of game.stations) {
    const model = stand(scene,node,{dark,light:lightPart,featured,screen,warm});
    models.set(node.id,model);
    const control = game.controls.find(item => item.station === node.id);
    const label = textFace(node.label,1.05,control ? game.color : '#a4bdc9',textures);
    label.position.set(node.x,node.type==='turbine'?1.54:.94,node.z+.34);
    scene.add(label);
    if (!control) continue;
    const ring = mesh(scene,new THREE.RingGeometry(.49,.54,32),new THREE.MeshBasicMaterial({color:game.color,side:THREE.DoubleSide}),node.x,.019,node.z);
    ring.rotation.x = -Math.PI/2;
    const proxy = cylinder(scene,hitMaterial,.52,.83,node.x,.44,node.z,16);
    proxy.userData.control = control.id;
    label.userData.control = control.id;
    clickParts.push(proxy,label);
  }

  const signals = new THREE.Group();
  scene.add(signals);
  const packetColors = {
    good:new THREE.MeshBasicMaterial({color:game.color}),
    hold:new THREE.MeshBasicMaterial({color:amber}),
    error:new THREE.MeshBasicMaterial({color:coral})
  };
  let traffic = [];
  let motion = 0;
  let previous;
  let pointerDown;

  function draw() {
    stage.renderer.render(scene,camera);
  }

  function track(signal,t) {
    const path = signal.nodes;
    const spread = t * (path.length-1);
    const index = Math.min(path.length-2,Math.floor(spread));
    const a = path[index];
    const b = path[index+1];
    const ratio = spread - index;
    const height = .33 + .12 * Math.sin(ratio * Math.PI);
    signal.object.position.set(THREE.MathUtils.lerp(a.x,b.x,ratio),height,THREE.MathUtils.lerp(a.z,b.z,ratio) + signal.lane);
    signal.object.rotation.y = .25 + t * 1.1;
  }

  function clearTraffic() {
    for(const signal of traffic) {
      signal.object.traverse(part => part.geometry?.dispose());
      signals.remove(signal.object);
    }
    traffic = [];
  }

  function transfer(deliveries, state) {
    const spacing = state.settings.pace === 'paced' ? 320 : 125;
    for(const [deliveryIndex,delivery] of deliveries.entries()) {
      for(let index=0;index<delivery.amount;index++) {
        const object = crate(signals,game.token,delivery.nodes,packetColors[delivery.type],dark);
        traffic.push({object,nodes:delivery.nodes.map(id=>nodes.get(id)),delay:deliveryIndex*130+index*spacing,lane:(index-(delivery.amount-1)/2)*.115});
      }
    }
  }

  function render(state, {reducedMotion}) {
    cancelAnimationFrame(motion);
    const changed = state !== previous;
    const newRun = changed && state.outcome && (!previous || state.attempt !== previous.attempt);
    const visible = tracedFlow(state);
    for(const {key,material} of segments) {
      const type = visible.get(key);
      material.color.set(type === 'error' ? coral : type === 'hold' ? amber : type ? game.color : inactive);
      material.emissive.copy(material.color);
      material.emissiveIntensity = type ? .45 : 0;
    }
    if (changed) {
      clearTraffic();
      if(state.outcome) transfer(state.outcome.deliveries,state);
    }
    previous = state;
    const wind = models.get('wind')?.rotor;
    if (wind) wind.rotation.z = {low:.15,normal:.77,high:1.42}[state.settings.wind];
    for(const [id,model] of models) {
      if (model.flag) model.flag.rotation.y = state.outcome?.pass && (id==='report'||id==='released') ? .63 : 0;
    }
    if(!newRun || reducedMotion) {
      for (const item of traffic) {
        track(item,1);
        item.object.visible = true;
      }
      draw();
      return;
    }

    const start = performance.now();
    const duration = 1150;
    const total = duration + Math.max(...traffic.map(item=>item.delay),0);
    function animate(now) {
      const elapsed = now - start;
      for (const item of traffic) {
        item.object.visible = elapsed >= item.delay;
        track(item,Math.min(1,Math.max(0,(elapsed-item.delay)/duration)));
      }
      if (wind) wind.rotation.z += .06 + ({low:.01,normal:.035,high:.08}[state.settings.wind]);
      draw();
      if (elapsed < total) motion = requestAnimationFrame(animate);
    }
    for(const item of traffic)item.object.visible = false;
    motion = requestAnimationFrame(animate);
  }

  const ray = new THREE.Raycaster();
  stage.listen('pointerdown',event => {
    if (event.isPrimary && event.button===0) pointerDown = {id:event.pointerId,x:event.clientX,y:event.clientY};
  });
  stage.listen('pointerup',event => {
    const start = pointerDown;
    pointerDown = null;
    if (!start || start.id!==event.pointerId || Math.hypot(event.clientX-start.x,event.clientY-start.y)>7) return;
    const bounds = canvas.getBoundingClientRect();
    const point = new THREE.Vector2((event.clientX - bounds.left) / bounds.width * 2 - 1,1 - (event.clientY - bounds.top) / bounds.height * 2);
    ray.setFromCamera(point,camera);
    const hit = ray.intersectObjects(clickParts,false)[0];
    if (hit) dispatch({type:'cycle',value:hit.object.userData.control});
  });
  stage.listen('pointercancel',()=>{pointerDown=null;});
  stage.observeResize((width,height) => {
    const aspect = width/height;
    const pad = Math.max(2.61,4.61/aspect);
    camera.left = -pad*aspect;
    camera.right = pad*aspect;
    camera.top = pad;
    camera.bottom = -pad;
    camera.updateProjectionMatrix();
    draw();
  });

  return {
    render,
    changeView(value) {
      if (value) angle += value*.33;
      else overhead = !overhead;
      placeCamera();
      draw();
    },
    dispose() {
      cancelAnimationFrame(motion);
      const used = new Set(traffic.map(item => item.object.children[0].material));
      for(const material of Object.values(packetColors)) if(!used.has(material)) material.dispose();
      for(const texture of textures) texture.dispose();
      stage.dispose(scene);
    }
  };
}

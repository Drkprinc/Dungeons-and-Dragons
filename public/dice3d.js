import * as THREE from '/vendor/three/three.module.js';

const D20_SPIN_DURATION_MS = 1650;
const D20_SETTLE_DURATION_MS = 850;
const D20_SPIN_RATES = { x: 10.5, y: 12.5, z: 7.5 };
export const D20_ROLL_DURATION_MS = D20_SPIN_DURATION_MS + D20_SETTLE_DURATION_MS;

function createFaceTexture(vertices, number, right, up) {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');
  const center = vertices[0].clone().add(vertices[1]).add(vertices[2]).multiplyScalar(1 / 3);
  const extent = Math.max(...vertices.map((vertex) => {
    const offset = vertex.clone().sub(center);
    return Math.max(Math.abs(offset.dot(right)), Math.abs(offset.dot(up)));
  }));
  const uv = vertices.map((vertex) => {
    const offset = vertex.clone().sub(center);
    return [
      0.5 + offset.dot(right) / (extent * 2),
      0.5 - offset.dot(up) / (extent * 2)
    ];
  });
  const points = uv.map(([u, v]) => [u * size, v * size]);

  context.beginPath();
  context.moveTo(points[0][0], points[0][1]);
  context.lineTo(points[1][0], points[1][1]);
  context.lineTo(points[2][0], points[2][1]);
  context.closePath();
  const bronze = context.createLinearGradient(24, 20, 230, 238);
  bronze.addColorStop(0, '#fff0df');
  bronze.addColorStop(0.35, '#d18a60');
  bronze.addColorStop(0.72, '#71351f');
  bronze.addColorStop(1, '#eab28c');
  context.fillStyle = bronze;
  context.fill();
  context.strokeStyle = '#4c2118';
  context.lineWidth = 3;
  context.stroke();

  const inset = points.map(([x, y]) => [
    x * 0.88 + size * 0.5 * 0.12,
    y * 0.88 + size * 0.5 * 0.12
  ]);
  context.beginPath();
  context.moveTo(inset[0][0], inset[0][1]);
  context.lineTo(inset[1][0], inset[1][1]);
  context.lineTo(inset[2][0], inset[2][1]);
  context.closePath();
  const enamel = context.createLinearGradient(70, 38, 190, 218);
  enamel.addColorStop(0, '#7540e3');
  enamel.addColorStop(0.45, '#41198c');
  enamel.addColorStop(1, '#15062e');
  context.fillStyle = enamel;
  context.fill();
  context.strokeStyle = '#ecb28f';
  context.lineWidth = 2;
  context.stroke();

  const badgeRadius = 45;
  const badge = context.createRadialGradient(112, 106, 4, 128, 128, badgeRadius);
  badge.addColorStop(0, '#7540e3');
  badge.addColorStop(0.55, '#35116f');
  badge.addColorStop(1, '#110429');
  context.beginPath();
  context.arc(size / 2, size / 2, badgeRadius, 0, Math.PI * 2);
  context.fillStyle = badge;
  context.fill();
  context.strokeStyle = '#f0c29e';
  context.lineWidth = 5;
  context.stroke();
  context.beginPath();
  context.arc(size / 2, size / 2, badgeRadius - 8, 0, Math.PI * 2);
  context.strokeStyle = 'rgba(177, 130, 255, .72)';
  context.lineWidth = 2;
  context.stroke();
  context.fillStyle = '#fff0df';
  context.font = `bold ${number > 9 ? 42 : 50}px Georgia, serif`;
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  context.shadowColor = 'rgba(0, 0, 0, .8)';
  context.shadowBlur = 5;
  context.fillText(String(number), size / 2, size / 2 + 2);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return { texture, uv };
}

function faceOrientation(normal, up) {
  const right = new THREE.Vector3().crossVectors(up, normal).normalize();
  const localBasis = new THREE.Matrix4().makeBasis(right, up, normal);
  const cameraBasis = new THREE.Matrix4();
  return new THREE.Quaternion().setFromRotationMatrix(
    cameraBasis.multiply(localBasis.invert())
  );
}

export function initializeD20(canvas) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch (error) {
    console.error('Unable to initialize the 3D d20 renderer.', error);
    const fallback = document.createElement('span');
    fallback.className = 'd20-unavailable';
    fallback.textContent = '3D die unavailable';
    canvas.replaceWith(fallback);
    return {
      startRoll() {},
      showResult() {}
    };
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 20);
  camera.position.set(0, 0, 4.2);

  scene.add(new THREE.AmbientLight(0xffdfc4, 2.1));
  const keyLight = new THREE.DirectionalLight(0xffe6ce, 4.5);
  keyLight.position.set(-3, 4, 5);
  scene.add(keyLight);
  const violetLight = new THREE.PointLight(0x8e54f6, 12, 8);
  violetLight.position.set(3, -1, 3);
  scene.add(violetLight);

  const die = new THREE.Group();
  scene.add(die);
  const sourceGeometry = new THREE.IcosahedronGeometry(1.12, 0);
  const positions = sourceGeometry.getAttribute('position');
  const faces = [];
  const faceNormals = [];
  const faceNumbers = Array(positions.count / 3).fill(0);

  for (let index = 0; index < positions.count; index += 3) {
    const first = new THREE.Vector3().fromBufferAttribute(positions, index);
    const second = new THREE.Vector3().fromBufferAttribute(positions, index + 1);
    const third = new THREE.Vector3().fromBufferAttribute(positions, index + 2);
    const normal = new THREE.Vector3()
      .crossVectors(second.clone().sub(first), third.clone().sub(first))
      .normalize();
    const center = first.clone().add(second).add(third);
    if (normal.dot(center) < 0) normal.negate();
    faceNormals.push(normal);
  }

  const pairedFaces = new Set();
  let nextFaceNumber = 1;
  for (let index = 0; index < faceNormals.length; index += 1) {
    if (pairedFaces.has(index)) continue;
    let oppositeIndex = -1;
    let mostOpposed = Infinity;
    for (let candidate = 0; candidate < faceNormals.length; candidate += 1) {
      if (candidate === index || pairedFaces.has(candidate)) continue;
      const alignment = faceNormals[index].dot(faceNormals[candidate]);
      if (alignment < mostOpposed) {
        mostOpposed = alignment;
        oppositeIndex = candidate;
      }
    }
    faceNumbers[index] = nextFaceNumber;
    faceNumbers[oppositeIndex] = 21 - nextFaceNumber;
    pairedFaces.add(index);
    pairedFaces.add(oppositeIndex);
    nextFaceNumber += 1;
  }

  for (let index = 0; index < positions.count; index += 3) {
    const vertices = [
      new THREE.Vector3().fromBufferAttribute(positions, index),
      new THREE.Vector3().fromBufferAttribute(positions, index + 1),
      new THREE.Vector3().fromBufferAttribute(positions, index + 2)
    ];
    const center = vertices[0].clone().add(vertices[1]).add(vertices[2]).multiplyScalar(1 / 3);
    const normal = new THREE.Vector3()
      .crossVectors(vertices[1].clone().sub(vertices[0]), vertices[2].clone().sub(vertices[0]))
      .normalize();
    if (normal.dot(center) < 0) {
      [vertices[1], vertices[2]] = [vertices[2], vertices[1]];
      normal.negate();
    }

    const up = new THREE.Vector3(0, 1, 0);
    up.addScaledVector(normal, -up.dot(normal));
    if (up.lengthSq() < 0.01) up.set(1, 0, 0).addScaledVector(normal, -normal.x);
    up.normalize();
    const right = new THREE.Vector3().crossVectors(up, normal).normalize();
    const number = faceNumbers[index / 3];
    const { texture, uv } = createFaceTexture(vertices, number, right, up);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices.flatMap((vertex) => vertex.toArray()), 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv.flat(), 2));
    geometry.computeVertexNormals();
    const material = new THREE.MeshStandardMaterial({
      map: texture,
      metalness: 0.58,
      roughness: 0.3,
      side: THREE.DoubleSide
    });
    die.add(new THREE.Mesh(geometry, material));
    faces.push({
      number,
      normal,
      up,
      target: faceOrientation(normal, up)
    });
  }

  const edgeGeometry = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.125, 0), 1);
  const edges = new THREE.LineSegments(
    edgeGeometry,
    new THREE.LineBasicMaterial({ color: 0xf0b58d, transparent: true, opacity: 0.9 })
  );
  die.add(edges);
  sourceGeometry.dispose();
  die.quaternion.copy(faces.find((face) => face.number === 20).target);

  let rolling = false;
  let targetTurn = null;
  let pendingFace = null;
  let rollStartedAt = 0;
  let lastFrameTime = 0;

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    const width = Math.max(1, Math.round(bounds.width));
    const height = Math.max(1, Math.round(bounds.height));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  function animate(now) {
    const delta = Math.min((now - (lastFrameTime || now)) / 1000, 0.05);
    lastFrameTime = now;
    if (rolling && pendingFace && now - rollStartedAt >= D20_SPIN_DURATION_MS) {
      targetTurn = {
        start: die.quaternion.clone(),
        end: pendingFace.target,
        startedAt: now
      };
      pendingFace = null;
      rolling = false;
    }

    if (rolling) {
      die.rotation.x += delta * D20_SPIN_RATES.x;
      die.rotation.y += delta * D20_SPIN_RATES.y;
      die.rotation.z += delta * D20_SPIN_RATES.z;
    } else if (targetTurn) {
      const progress = Math.min((now - targetTurn.startedAt) / D20_SETTLE_DURATION_MS, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      die.quaternion.slerpQuaternions(targetTurn.start, targetTurn.end, eased);
      if (progress === 1) {
        targetTurn = null;
        rolling = false;
      }
    } else {
      die.position.y = Math.sin(now * 0.0016) * 0.025;
    }

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  function showResult(value) {
    const face = faces.find((item) => item.number === Number(value));
    if (!face) {
      console.error(`Cannot display invalid d20 result: ${value}`);
      return;
    }
    if (rolling) {
      pendingFace = face;
      return;
    }
    targetTurn = {
      start: die.quaternion.clone(),
      end: face.target,
      startedAt: performance.now()
    };
    rolling = true;
  }

  window.addEventListener('resize', resize);
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  resize();
  requestAnimationFrame(animate);
  return {
    startRoll() {
      targetTurn = null;
      pendingFace = null;
      rollStartedAt = performance.now();
      rolling = true;
    },
    showResult
  };
}

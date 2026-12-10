const container = document.getElementById('three-container');
const darkOverlay = document.getElementById('dark-overlay');
const logoContainer = document.getElementById('logo-container');
const preloader = document.getElementById('virexo-preloader');
const bgMusic = document.getElementById('bg-music');
const soundToggle = document.getElementById('sound-toggle');

// ==========================================
// 1. CONFIGURACIÓ DE L'ESCENA 3D (MICROXIPS)
// ==========================================
const scene = new THREE.Scene();
const bgColor = new THREE.Color(0x02060f);
scene.background = bgColor;
scene.fog = new THREE.FogExp2(0x02060f, 0.017);

const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 220);
camera.position.set(0, 34, 34);
camera.lookAt(0, 0, -10);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.appendChild(renderer.domElement);

// ==========================================
// 2. IL·LUMINACIÓ D'AGÈNCIA TECNOLÒGICA
// ==========================================
const ambientLight = new THREE.AmbientLight(0x0d2142, 1.8);
scene.add(ambientLight);

const keyLight = new THREE.DirectionalLight(0x5ce1e6, 1.7);
keyLight.position.set(-20, 45, 25);
scene.add(keyLight);

const rimLight = new THREE.DirectionalLight(0x2563eb, 1.4);
rimLight.position.set(25, 25, -25);
scene.add(rimLight);

// ==========================================
// 3. TEXTURA PROCEDURAL DE SILICI / MICROXIP
// ==========================================
function createChipTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  // Base fosca de silici mat
  ctx.fillStyle = '#050d1a';
  ctx.fillRect(0, 0, 256, 256);

  // Marc interior del xip
  ctx.strokeStyle = 'rgba(0, 210, 255, 0.35)';
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, 220, 220);

  // Nucli central del processador
  ctx.fillStyle = '#08182e';
  ctx.fillRect(54, 54, 148, 148);
  ctx.strokeStyle = 'rgba(0, 229, 255, 0.6)';
  ctx.lineWidth = 2;
  ctx.strokeRect(54, 54, 148, 148);

  // Micro-línies internes del circuit
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
  ctx.lineWidth = 1.5;
  for (let i = 70; i <= 186; i += 16) {
    ctx.beginPath();
    ctx.moveTo(54, i);
    ctx.lineTo(202, i);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(i, 54);
    ctx.lineTo(i, 202);
    ctx.stroke();
  }

  // Pins metàl·lics a les 4 vores
  ctx.fillStyle = '#00d8ff';
  for (let p = 28; p <= 220; p += 14) {
    ctx.fillRect(p, 4, 6, 10);
    ctx.fillRect(p, 242, 6, 10);
    ctx.fillRect(4, p, 10, 6);
    ctx.fillRect(242, p, 10, 6);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 4;
  return texture;
}

const chipTopTexture = createChipTexture();

const siliconSideMaterial = new THREE.MeshPhongMaterial({
  color: 0x040b16,
  specular: 0x38bdf8,
  shininess: 80
});

const siliconTopMaterial = new THREE.MeshPhongMaterial({
  map: chipTopTexture,
  specular: 0x7dd3fc,
  shininess: 90
});

const chipMaterials = [
  siliconSideMaterial,
  siliconSideMaterial,
  siliconTopMaterial,
  siliconSideMaterial,
  siliconSideMaterial,
  siliconSideMaterial
];

const edgeLineMat = new THREE.LineBasicMaterial({
  color: 0x00d8ff,
  transparent: true,
  opacity: 0.35
});

// ==========================================
// 4. PLACA BASE I CONSTRUCCIÓ DELS XIPS
// ==========================================
const boardGroup = new THREE.Group();
scene.add(boardGroup);

const gridHelper = new THREE.GridHelper(240, 60, 0x0c3559, 0x051326);
gridHelper.position.y = 0;
boardGroup.add(gridHelper);

const chips = [];
const chipPositions = [];
const sectionLength = 140;

for (let i = 0; i < 65; i++) {
  const isProcessor = Math.random() > 0.45;
  const w = isProcessor ? 3.5 + Math.random() * 4.5 : 1.4 + Math.random() * 2.0;
  const d = isProcessor ? 3.5 + Math.random() * 4.5 : 1.4 + Math.random() * 2.0;
  const h = isProcessor ? 0.8 + Math.random() * 1.4 : 2.2 + Math.random() * 4.5;

  const geo = new THREE.BoxGeometry(w, h, d);
  const mesh = new THREE.Mesh(geo, chipMaterials);

  const edges = new THREE.EdgesGeometry(geo);
  mesh.add(new THREE.LineSegments(edges, edgeLineMat));

  const x = (Math.random() - 0.5) * 95;
  const z = -90 + Math.random() * sectionLength;

  mesh.position.set(x, h / 2, z);
  boardGroup.add(mesh);
  chips.push(mesh);
  chipPositions.push({ x, z, w, d });
}

// ==========================================
// 5. PISTES DE CIRCUIT I IMPULSOS DE DADES
// ==========================================
const dataPulses = [];

const traceMaterial = new THREE.LineBasicMaterial({
  color: 0x0284c7,
  transparent: true,
  opacity: 0.42
});

const pulseGeo = new THREE.BoxGeometry(0.32, 0.16, 0.32);
const pulseMat = new THREE.MeshBasicMaterial({ color: 0x7ce8ff });

for (let i = 0; i < chipPositions.length; i++) {
  for (let j = i + 1; j < chipPositions.length; j++) {
    const a = chipPositions[i];
    const b = chipPositions[j];
    const dist = Math.hypot(a.x - b.x, a.z - b.z);

    if (dist > 6 && dist < 24 && Math.random() > 0.35) {
      const midX = b.x;
      const midZ = a.z;

      const points = [
        new THREE.Vector3(a.x, 0.08, a.z),
        new THREE.Vector3(midX, 0.08, midZ),
        new THREE.Vector3(b.x, 0.08, b.z)
      ];

      const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
      const line = new THREE.Line(lineGeo, traceMaterial);
      boardGroup.add(line);

      const nodeGeo = new THREE.RingGeometry(0.18, 0.34, 16);
      nodeGeo.rotateX(-Math.PI / 2);
      const nodeMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff, side: THREE.DoubleSide });
      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.set(midX, 0.09, midZ);
      boardGroup.add(nodeMesh);

      if (Math.random() > 0.3) {
        const pulse = new THREE.Mesh(pulseGeo, pulseMat);
        boardGroup.add(pulse);
        dataPulses.push({
          mesh: pulse,
          p0: points[0],
          p1: points[1],
          p2: points[2],
          progress: Math.random(),
          speed: 0.25 + Math.random() * 0.45
        });
      }
    }
  }
}

// ==========================================
// 6. PARTÍCULES D'ENERGIA SUBTILS
// ==========================================
const dustCount = 400;
const dustGeo = new THREE.BufferGeometry();
const dustPos = new Float32Array(dustCount * 3);
for (let i = 0; i < dustCount * 3; i += 3) {
  dustPos[i] = (Math.random() - 0.5) * 95;
  dustPos[i + 1] = 1 + Math.random() * 22;
  dustPos[i + 2] = -90 + Math.random() * sectionLength;
}
dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
const dustMat = new THREE.PointsMaterial({
  color: 0x38bdf8,
  size: 0.24,
  transparent: true,
  opacity: 0.65
});
const dustSystem = new THREE.Points(dustGeo, dustMat);
scene.add(dustSystem);

// ==========================================
// 7. CONTROL AMB RATOLÍ I REDIMENSIÓ
// ==========================================
let mouseX = 0;
let mouseY = 0;
window.addEventListener('mousemove', (e) => {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
  mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ==========================================
// 8. GESTIÓ DE LA MÚSICA DE FONS
// ==========================================
function setupAudio() {
  if (!bgMusic) return;
  bgMusic.volume = 0.5;

  bgMusic.play().then(() => {
    soundToggle.textContent = 'SO: ON';
  }).catch(() => {
    soundToggle.textContent = 'ACTIVAR SO';
  });

  soundToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    if (bgMusic.paused) {
      bgMusic.play();
      soundToggle.textContent = 'SO: ON';
    } else {
      bgMusic.pause();
      soundToggle.textContent = 'SO: OFF';
    }
  });

  preloader.addEventListener('click', () => {
    if (bgMusic.paused && soundToggle.textContent === 'ACTIVAR SO') {
      bgMusic.play();
      soundToggle.textContent = 'SO: ON';
    }
  }, { once: true });
}

// ==========================================
// 9. BUCLE D'ANIMACIÓ I SEQÜÈNCIA LENTA
// ==========================================
const clock = new THREE.Clock();
let isRunning = true;
let scrollSpeed = 2.8;

function animate() {
  if (!isRunning) return;
  requestAnimationFrame(animate);

  const delta = clock.getDelta();
  const elapsed = clock.getElapsedTime();

  boardGroup.position.z += scrollSpeed * delta;
  if (boardGroup.position.z > 35) {
    boardGroup.position.z -= 35;
  }

  dataPulses.forEach((pulse) => {
    pulse.progress += pulse.speed * delta;
    if (pulse.progress > 1) pulse.progress = 0;

    if (pulse.progress < 0.5) {
      const t = pulse.progress * 2;
      pulse.mesh.position.lerpVectors(pulse.p0, pulse.p1, t);
    } else {
      const t = (pulse.progress - 0.5) * 2;
      pulse.mesh.position.lerpVectors(pulse.p1, pulse.p2, t);
    }
  });

  const positions = dustSystem.geometry.attributes.position.array;
  for (let i = 2; i < positions.length; i += 3) {
    positions[i] += scrollSpeed * 0.7 * delta;
    if (positions[i] > 45) {
      positions[i] -= sectionLength;
    }
  }
  dustSystem.geometry.attributes.position.needsUpdate = true;

  const targetX = Math.sin(elapsed * 0.3) * 3.5 + mouseX * 4;
  const targetY = 32 + Math.cos(elapsed * 0.35) * 1.5 - mouseY * 2.5;

  camera.position.x += (targetX - camera.position.x) * 0.03;
  camera.position.y += (targetY - camera.position.y) * 0.03;
  camera.lookAt(camera.position.x * 0.3, 0, -12);

  renderer.render(scene, camera);
}

function startPreloader() {
  setupAudio();
  animate();

  // 1. Als 5.2s comença a enfosquir-se lentament
  setTimeout(() => {
    darkOverlay.classList.add('active');
    scrollSpeed = 1.1;
  }, 5200);

  // 2. Als 7.6s apareix el teu logo (assets/logo-transparent.png)
  setTimeout(() => {
    logoContainer.classList.add('reveal');
  }, 7600);

  // 3. Als 10.5s baixa el volum de la música suaument (fade out)
  setTimeout(() => {
    if (bgMusic && !bgMusic.paused) {
      const fadeOutInterval = setInterval(() => {
        if (bgMusic.volume > 0.04) {
          bgMusic.volume = Math.max(0, bgMusic.volume - 0.04);
        } else {
          bgMusic.pause();
          clearInterval(fadeOutInterval);
        }
      }, 100);
    }
  }, 10500);

  // 4. Als 12.0s desapareix el preloader i mostra la web
  setTimeout(() => {
    preloader.classList.add('fade-out');
    document.body.style.overflow = 'auto';
  }, 12000);

  // 5. Als 14.5s neteja de recursos 3D
  setTimeout(() => {
    isRunning = false;
    renderer.dispose();
    preloader.remove();
  }, 14500);
}

window.addEventListener('load', startPreloader);
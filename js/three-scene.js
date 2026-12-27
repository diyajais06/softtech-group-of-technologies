
(() => {
  if (!window.THREE) {
    console.error("Three.js library is not loaded.");
    return;
  }

  const THREE = window.THREE;

  // Create 3D scene
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    65,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );

  camera.position.z = 12;

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true
  });

  renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 1.75)
  );

  renderer.setSize(
    window.innerWidth,
    window.innerHeight
  );

  renderer.domElement.id = "softtech-3d-canvas";

  document.body.prepend(renderer.domElement);

  // Lighting
  scene.add(new THREE.AmbientLight(0xffffff, 1.2));

  const blueLight = new THREE.PointLight(0x087cff, 3, 40);
  blueLight.position.set(5, 5, 8);
  scene.add(blueLight);

  const cyanLight = new THREE.PointLight(0x00d9ff, 2, 35);
  cyanLight.position.set(-6, -3, 5);
  scene.add(cyanLight);

  // Main 3D geometric object
  const coreGroup = new THREE.Group();
  scene.add(coreGroup);

  const coreGeometry = new THREE.IcosahedronGeometry(2.5, 1);

  const coreMaterial = new THREE.MeshStandardMaterial({
    color: 0x087cff,
    emissive: 0x003cff,
    emissiveIntensity: 0.6,
    metalness: 0.8,
    roughness: 0.25,
    wireframe: true
  });

  const core = new THREE.Mesh(coreGeometry, coreMaterial);
  coreGroup.add(core);

  // Outer rings
  const ringMaterial = new THREE.MeshBasicMaterial({
    color: 0x00baff,
    wireframe: true,
    transparent: true,
    opacity: 0.45
  });

  const ring1 = new THREE.Mesh(
    new THREE.TorusGeometry(3.5, 0.025, 12, 100),
    ringMaterial
  );

  ring1.rotation.x = 1.1;
  coreGroup.add(ring1);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(4.1, 0.018, 12, 100),
    ringMaterial
  );

  ring2.rotation.y = 1.1;
  coreGroup.add(ring2);

  // Floating particles
  const particleCount = 450;
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 35;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 24;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 18;
  }

  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3)
  );

  const particleMaterial = new THREE.PointsMaterial({
    color: 0x00aaff,
    size: 0.045,
    transparent: true,
    opacity: 0.8
  });

  const particles = new THREE.Points(
    particleGeometry,
    particleMaterial
  );

  scene.add(particles);

  // Mouse interaction
  let mouseX = 0;
  let mouseY = 0;

  window.addEventListener("pointermove", (event) => {
    mouseX = (event.clientX / window.innerWidth - 0.5) * 0.6;
    mouseY = (event.clientY / window.innerHeight - 0.5) * 0.6;
  });

  // Animation
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const time = clock.getElapsedTime();

    core.rotation.x = time * 0.12;
    core.rotation.y = time * 0.2;

    ring1.rotation.z = time * 0.12;
    ring2.rotation.x = time * 0.1;

    particles.rotation.y = time * 0.012;

    camera.position.x +=
      (mouseX - camera.position.x) * 0.025;

    camera.position.y +=
      (-mouseY - camera.position.y) * 0.025;

    renderer.render(scene, camera);
  }

  animate();

  // Responsive resizing
  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(
      window.innerWidth,
      window.innerHeight
    );

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 1.75)
    );
  });
})();

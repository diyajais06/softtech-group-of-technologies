document.addEventListener("DOMContentLoaded", () => {
  // 3D Logo Opening Preloader
  const preloader = document.getElementById("preloader3d");
  const skipBtn = document.getElementById("skipPreloader");
  const closePreloader = () => {
    if (preloader) preloader.classList.add("hide");
  };
  if (preloader) {
    setTimeout(closePreloader, 2100);
    if (skipBtn) skipBtn.addEventListener("click", closePreloader);
  }

  const hamburger = document.getElementById("hamburgerBtn");
  const navMenu = document.getElementById("navMenu");
  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      hamburger.setAttribute("aria-expanded", String(isOpen));
      hamburger.textContent = isOpen ? "✕" : "☰";
    });
  }

  document.querySelectorAll(".nav-item-dropdown > .dropdown-toggle").forEach((toggle) => {
    toggle.addEventListener("click", (e) => {
      if (window.innerWidth <= 960) {
        e.preventDefault();
        toggle.parentElement.classList.toggle("open");
      }
    });
  });

  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      const isActive = item.classList.contains("active");
      document.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("active"));
      if (!isActive) item.classList.add("active");
    });
  });

  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    window.addEventListener("scroll", () => backToTop.classList.toggle("show", window.scrollY > 360));
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  const stage = document.querySelector(".stage-3d");
  if (stage && window.matchMedia("(pointer: fine)").matches) {
    stage.addEventListener("mousemove", (e) => {
      const r = stage.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      stage.style.transform = `rotateY(${px * 12}deg) rotateX(${-py * 12}deg)`;
    });
    stage.addEventListener("mouseleave", () => {
      stage.style.transform = "rotateY(0deg) rotateX(0deg)";
    });
  }
});


/* =========================================
   SOFTTECH GROUP - 3D EXPERIENCE
========================================= */

if (typeof THREE !== "undefined") {

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        65,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );

    const renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    renderer.domElement.id = "three-background";
    document.body.prepend(renderer.domElement);

    camera.position.z = 12;

    // Lighting
    scene.add(new THREE.AmbientLight(0xffffff, 1));

    const light = new THREE.PointLight(0x008cff, 3);
    light.position.set(5, 5, 10);
    scene.add(light);

    // Floating particles
    const particles = new THREE.Group();
    scene.add(particles);

    for (let i = 0; i < 180; i++) {

        const geometry = new THREE.SphereGeometry(
            Math.random() * 0.035 + 0.01,
            8,
            8
        );

        const material = new THREE.MeshBasicMaterial({
            color: i % 2 ? 0x008cff : 0x00d5ff
        });

        const particle = new THREE.Mesh(geometry, material);

        particle.position.set(
            (Math.random() - 0.5) * 30,
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 15
        );

        particles.add(particle);
    }

    // Rotating 3D Core
    const geometry = new THREE.IcosahedronGeometry(2.5, 1);

    const material = new THREE.MeshStandardMaterial({
        color: 0x087cff,
        wireframe: true,
        emissive: 0x003bff,
        emissiveIntensity: 0.8
    });

    const core = new THREE.Mesh(geometry, material);
    scene.add(core);

    // Animation
    function animate() {

        requestAnimationFrame(animate);

        core.rotation.x += 0.002;
        core.rotation.y += 0.004;

        particles.rotation.y += 0.0005;

        renderer.render(scene, camera);
    }

    animate();

    // Responsive resize
    window.addEventListener("resize", () => {

        camera.aspect = window.innerWidth / window.innerHeight;

        camera.updateProjectionMatrix();

        renderer.setSize(
            window.innerWidth,
            window.innerHeight
        );

        renderer.setPixelRatio(
            Math.min(window.devicePixelRatio, 2)
        );

    });

}



const GITHUB_USERNAME = "Samsanap45";
const GH_BASE = ["https:/", "github.com", GITHUB_USERNAME].join("/");
const GH_API = ["https:/", "https://github.com", "users", GITHUB_USERNAME, "repos?per_page=30"].join("/");
const LINKEDIN_URL = "https://www.linkedin.com/in/samadhan-sanap-171070274/";

document.querySelectorAll('[data-platform="github"]').forEach((a) => (a.href = GH_BASE));
document.querySelectorAll('[data-platform="linkedin"]').forEach((a) => (a.href = LINKEDIN_URL));
document.querySelectorAll('[data-platform="leetcode"]').forEach((a) => (a.href = ["https:/", "leetcode.com", "u", "Sam_Sanap"].join("/")));
document.querySelectorAll('[data-platform="hackerrank"]').forEach((a) => (a.href = ["https:/", "www" + ".hackerrank.com", "profile", "samsanap45"].join("/")));


// Automatically wire up all GitHub & LinkedIn links in index.html so no URLs break
document.querySelectorAll('a[href="https://github.com"]').forEach((a) => (a.href = GH_BASE));
document.querySelectorAll('a[href="https://linkedin.com"]').forEach((a) => (a.href = LINKEDIN_URL));

/* ========================================================
   1. FULL-SCREEN CINEMATIC ENTRY COVER (BUG-FREE)
   ======================================================== */
const entryGate = document.getElementById("entryGate");
const entryShield = document.getElementById("entryShield");
const enterPortfolioBtn = document.getElementById("enterPortfolioBtn");
const skipIntroBtn = document.getElementById("skipIntroBtn");

function dismissCover(mode, scrollToProjects) {
  if (!entryGate || entryGate.dataset.closing === "true") return;
  entryGate.dataset.closing = "true";

  // Remove the black shield immediately so the portfolio underneath is visible
  if (entryShield) entryShield.classList.add("hidden");

  entryGate.classList.add(mode);
  document.body.classList.remove("gate-locked");

  // Completely hide after transition finishes so nothing blocks or lags
  setTimeout(() => {
    entryGate.style.display = "none";
    if (entryShield) entryShield.style.display = "none";
  }, mode === "entered" ? 900 : 350);

  if (scrollToProjects) {
    const projectsSection = document.getElementById("projects");
    if (projectsSection) {
      setTimeout(() => {
        projectsSection.scrollIntoView({ behavior: "smooth" });
      }, 150);
    }
  }
}

if (entryGate) {
  document.body.classList.add("gate-locked");
}

if (enterPortfolioBtn) {
  enterPortfolioBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    dismissCover("entered", false);
  });
}

if (skipIntroBtn) {
  skipIntroBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    dismissCover("skipped", true);
  });
}

window.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && entryGate && entryGate.dataset.closing !== "true") {
    dismissCover("entered", false);
  }
});

/* ========================================================
   2. REFINED OBSIDIAN & LASER-CONTOUR 3D CORE
   ======================================================== */
let shaderUniforms = null;
let ringMatRef = null;

function sync3DThemeColors() {
  const isLight = document.documentElement.getAttribute("data-theme") === "light";
  if (shaderUniforms) {
    shaderUniforms.uBaseColor.value.setHex(isLight ? 0xebe9e4 : 0x09090d);
    shaderUniforms.uLineColor.value.setHex(isLight ? 0x22222a : 0xb8b8c4);
    shaderUniforms.uAccentColor.value.setHex(isLight ? 0xd62839 : 0xe63946);
  }
  if (ringMatRef) {
    ringMatRef.color.setHex(isLight ? 0xd62839 : 0xe63946);
    ringMatRef.opacity = isLight ? 0.25 : 0.32;
  }
}

function initHero3D() {
  const canvas = document.getElementById("heroCanvas");
  if (!canvas || typeof THREE === "undefined") return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 6.4;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const group = new THREE.Group();
  scene.add(group);

  shaderUniforms = {
    uTime: { value: 0 },
    uMouse: { value: new THREE.Vector2(0, 0) },
    uBaseColor: { value: new THREE.Color(0x09090d) },
    uLineColor: { value: new THREE.Color(0xb8b8c4) },
    uAccentColor: { value: new THREE.Color(0xe63946) }
  };

  const vertexShader = [
    "uniform float uTime;",
    "uniform vec2 uMouse;",
    "varying vec3 vNormal;",
    "varying vec3 vPosition;",
    "varying float vWave;",
    "void main() {",
    "  vNormal = normalize(normalMatrix * normal);",
    "  vec3 pos = position;",
    "  float w1 = sin(pos.x * 2.6 + uTime * 0.85) * cos(pos.y * 2.3 + uTime * 0.7);",
    "  float w2 = sin(pos.z * 3.2 - uTime * 1.0 + uMouse.x * 1.5) * 0.45;",
    "  float displacement = (w1 + w2) * 0.08;",
    "  pos += normal * displacement;",
    "  vWave = displacement;",
    "  vPosition = (modelViewMatrix * vec4(pos, 1.0)).xyz;",
    "  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);",
    "}"
  ].join("\n");

  const fragmentShader = [
    "uniform float uTime;",
    "uniform vec3 uBaseColor;",
    "uniform vec3 uLineColor;",
    "uniform vec3 uAccentColor;",
    "varying vec3 vNormal;",
    "varying vec3 vPosition;",
    "varying float vWave;",
    "void main() {",
    "  vec3 viewDir = normalize(-vPosition);",
    "  vec3 norm = normalize(vNormal);",
    "  vec3 lightDir = normalize(vec3(-0.6, 0.8, 1.0));",
    "  float diff = max(dot(norm, lightDir), 0.0) * 0.45 + 0.25;",
    "  float pattern = sin((vPosition.y * 7.5 + vWave * 18.0) - uTime * 0.6);",
    "  float contour = smoothstep(0.955, 0.992, abs(pattern));",
    "  float crimsonVein = smoothstep(0.975, 0.998, sin(vPosition.x * 5.5 + vWave * 14.0 + uTime * 0.8));",
    "  float fresnel = pow(1.0 - max(dot(viewDir, norm), 0.0), 3.4);",
    "  vec3 color = uBaseColor * diff;",
    "  color = mix(color, uLineColor, contour * 0.34);",
    "  color = mix(color, uAccentColor, crimsonVein * 0.55);",
    "  color += uAccentColor * fresnel * 0.45;",
    "  gl_FragColor = vec4(color, 0.88);",
    "}"
  ].join("\n");

  // Sleek, compact sphere that sits cleanly inside the HUD frame
  const sphereGeo = new THREE.SphereGeometry(1.28, 96, 96);
  const sphereMat = new THREE.ShaderMaterial({
    uniforms: shaderUniforms,
    vertexShader: vertexShader,
    fragmentShader: fragmentShader,
    transparent: true
  });
  const liquidCore = new THREE.Mesh(sphereGeo, sphereMat);
  group.add(liquidCore);

  // Subtle hairline orbital ring
  const ringGeo = new THREE.RingGeometry(1.62, 1.635, 128);
  ringMatRef = new THREE.MeshBasicMaterial({
    color: 0xe63946,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.32
  });
  const gyroRing = new THREE.Mesh(ringGeo, ringMatRef);
  gyroRing.rotation.x = Math.PI * 0.38;
  gyroRing.rotation.y = Math.PI * 0.15;
  group.add(gyroRing);

  // Minimal floating dust points
  const dustCount = 140;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount * 3; i += 3) {
    const r = 1.8 + Math.random() * 1.8;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    dustPos[i] = r * Math.sin(phi) * Math.cos(theta);
    dustPos[i + 1] = r * Math.sin(phi) * Math.sin(theta);
    dustPos[i + 2] = r * Math.cos(phi);
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({
    color: 0xe63946,
    size: 0.02,
    transparent: true,
    opacity: 0.38
  });
  const dustField = new THREE.Points(dustGeo, dustMat);
  group.add(dustField);

  sync3DThemeColors();

  let mouseX = 0;
  let mouseY = 0;
  let scrollRatio = 0;

  window.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 1.0;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 1.0;
    shaderUniforms.uMouse.value.set(mouseX, mouseY);
  }, { passive: true });

  window.addEventListener("scroll", () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollRatio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
  }, { passive: true });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();
    shaderUniforms.uTime.value = elapsed;

    const isDesktop = window.innerWidth > 900;

    liquidCore.rotation.y = elapsed * 0.14;
    gyroRing.rotation.z = elapsed * 0.18;
    dustField.rotation.y = -elapsed * 0.04;

    // Positioned further right (2.25) so it never touches your name or CTA buttons
    const targetX = isDesktop ? Math.cos(scrollRatio * Math.PI * 1.5) * 2.25 : 0;
    const targetScale = 1.0 - Math.sin(scrollRatio * Math.PI) * 0.25;

    group.position.x += (targetX - group.position.x) * 0.04;
    group.scale.setScalar(group.scale.x + (targetScale - group.scale.x) * 0.05);

    group.rotation.y += (mouseX * 0.4 - group.rotation.y) * 0.05;
    group.rotation.x += (mouseY * 0.4 - group.rotation.x) * 0.05;

    renderer.render(scene, camera);
  }

  animate();
}

/* Safely load Three.js r128 and launch the 3D Liquid Shader Core */
(function loadThreeAndStart() {
  if (typeof THREE !== "undefined") {
    initHero3D();
    return;
  }
  const host = ["cdnjs", "cloudflare", "com"].join(".");
  const scheme = window.location.protocol.startsWith("http") ? window.location.protocol : "https:";
  const script = document.createElement("script");
  script.src = scheme + "//" + host + "/ajax/libs/three.js/r128/three.min.js";
  script.onload = () => initHero3D();
  document.head.appendChild(script);
})();





/* ========================================================
   3. CUSTOM DESKTOP CURSOR & MAGNETIC BUTTONS
   ======================================================== */
const cursorDot = document.getElementById("cursorDot");
const cursorRing = document.getElementById("cursorRing");

if (cursorDot && cursorRing) {
  window.addEventListener("mousemove", (e) => {
    cursorDot.style.left = `${e.clientX}px`;
    cursorDot.style.top = `${e.clientY}px`;
    cursorRing.style.left = `${e.clientX}px`;
    cursorRing.style.top = `${e.clientY}px`;
  }, { passive: true });

  document.addEventListener("mouseover", (e) => {
    if (e.target.closest("a, button, .project-card")) {
      cursorRing.classList.add("hovered");
    } else {
      cursorRing.classList.remove("hovered");
    }
  });
}

// Magnetic button pull effect
document.querySelectorAll(".magnetic").forEach((el) => {
  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.25;
    el.style.transform = `translate(${x}px, ${y}px)`;
  });

  el.addEventListener("mouseleave", () => {
    el.style.transform = "translate(0px, 0px)";
  });
});

/* ========================================================
   4. SPOTLIGHT TRACKING & 3D CARD TILT
   ======================================================== */
function attachInteractiveCardEffects() {
  document.querySelectorAll(".spotlight-card, .project-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);

      // Subtle 3D tilt on project cards
      if (card.classList.contains("project-card") && window.innerWidth > 900) {
        const rotateX = ((y / rect.height) - 0.5) * -6;
        const rotateY = ((x / rect.width) - 0.5) * 6;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      }
    });

    card.addEventListener("mouseleave", () => {
      if (card.classList.contains("project-card")) {
        card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)";
      }
    });
  });
}

attachInteractiveCardEffects();

/* ========================================================
   5. LIGHT / DARK THEME TOGGLE & COPY EMAIL
   ======================================================== */
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("sam_portfolio_theme") || "dark";
document.documentElement.setAttribute("data-theme", savedTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("sam_portfolio_theme", next);
    sync3DThemeColors();
  });
}

const copyEmailBtn = document.getElementById("copyEmailBtn");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", () => {
    const email = copyEmailBtn.getAttribute("data-email");
    navigator.clipboard.writeText(email).then(() => {
      const original = copyEmailBtn.innerText;
      copyEmailBtn.innerText = "Copied ✓";
      setTimeout(() => (copyEmailBtn.innerText = original), 2000);
    });
  });
}

/* ========================================================
   FOOLPROOF ONE-CLICK EMAIL COPY + TOAST FEEDBACK
   ======================================================== */
const MY_EMAIL = "samsanap45@gmail.com";

document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(MY_EMAIL).then(() => {
      const originalText = link.textContent;
      link.textContent = "✔ Copied: " + MY_EMAIL;
      setTimeout(() => {
        link.textContent = originalText;
      }, 2200);
    });
  });
});





/* /* ========================================================
   6. SAMADHAN'S REAL PROJECTS (PREVIEWS + CASE STUDY MODAL)
   ======================================================== */
const projectsContainer = document.getElementById("projectsContainer");
const repoCount = document.getElementById("repoCount");

const MY_PROJECTS = [
  {
    slug: "ai-code-analyzer",
    title: "AI Code Analyzer",
    badge: "AI & DEVELOPER TOOL",
    previewLabel: "flask://analyzer — 5 languages",
    previewLines: [
      { cls: "hl-white", text: "POST /analyze [1,800 lines · Python/JS/C++/Java]" },
      { cls: "hl-green", text: "✔ Parsed classes, methods & docstrings in 0.42s" },
      { cls: "hl-red", text: "✦ Gemini Docs ready · 34/34 automated tests passed" }
    ],
    description: "Modular Flask web app combining multi-language pattern-based static analysis, code quality checks, and Google Gemini automated documentation.",
    tech: ["Python", "Flask", "JavaScript", "Gemini API", "Static Analysis"],
    url: `${GH_BASE}/ai-code-analyzer`,
    problem: "Understanding unfamiliar code and writing documentation for it by hand is slow and often skipped.",
    architecture: "A Flask web app with a modular Python backend. A pattern-based analyzer extracts structure, a quality checker flags issues, and Google Gemini writes the documentation, with an automatic fallback to template documentation when the AI is unavailable.",
    highlights: [
      "Analyzes Python, Java, C, C++ and JavaScript: finds functions, classes, methods and variables, with exact line numbers.",
      "Handles tricky cases like multi-line statements, docstrings, and JavaScript template strings and regex literals.",
      "Quality checks for long lines, TODO/FIXME comments and print statements, with line numbers.",
      "Handles large inputs (5 MB limit, about 1,800 lines in under a second) with clear error messages.",
      "Exports documentation as .txt or Markdown. 34 automated tests. Published on GitHub."
    ]
  },
  {
    slug: "student-management-system",
    title: "Student Management System",
    badge: "FULL-STACK ACADEMIC PORTAL",
    previewLabel: "mysql://academic_db — live",
    previewLines: [
      { cls: "hl-green", text: "● CONNECTED: student_records (MySQL 8.0)" },
      { cls: "hl-white", text: "SELECT id, name, branch FROM students WHERE sem=5;" },
      { cls: "hl-red", text: "-> 142 rows fetched in 0.004s [CRUD READY]" }
    ],
    description: "Database-driven academic administration system built to simplify student enrollment, course mapping, attendance, and institutional records.",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap", "HTML5/CSS3"],
    url: `${GH_BASE}/Student-Management-System`,
    problem: "Managing student admissions, course enrollments, and academic records manually across spreadsheets caused data duplication and slow retrieval.",
    architecture: "Engineered a relational MySQL schema backed by server-side PHP controllers and a responsive Bootstrap frontend for instant CRUD operations.",
    highlights: [
      "Normalized relational tables separating student profiles, courses, and semester records.",
      "Implemented server-side input validation and prepared SQL queries to protect data integrity.",
      "Built an intuitive admin dashboard for rapid record search, updates, and reporting."
    ]
  },
  {
    slug: "mood-quotes",
    title: "Mood Quotes",
    badge: "PYTHON WEB APPLICATION",
    previewLabel: "flask://embeddings — 5,400 vectors",
    previewLines: [
      { cls: "hl-white", text: "Query: 'feeling overwhelmed before placements'" },
      { cls: "hl-green", text: "✔ Gemini Cosine Search: 86% eval accuracy (5.4k DB)" },
      { cls: "hl-red", text: "● Privacy-first: 0 server logs · ~200 tests passing" }
    ],
    description: "Semantic quote discovery web app powered by Flask, SQLite, and Gemini vector embeddings—matching user feelings to 5,400 verified, licensed quotes.",
    tech: ["Python", "Flask", "SQLite", "Gemini embeddings", "JavaScript", "Git"],
    url: `${GH_BASE}/mood-quotes`,
    problem: "Quote sites show random text, and chatbots often invent quotes or credit the wrong author. I wanted a tool where you describe how you feel and get real, sourced quotes that fit.",
    architecture: "A Flask app searches by meaning. Gemini embeddings turn the typed feeling and about 5,400 quotes into vectors, and cosine similarity finds the closest ones. A ranking step removes duplicates, caps quotes per author and drops weak matches. If the embedding service is down, the app falls back to keyword search. Quotes live in SQLite, and the front end calls a JSON API.",
    highlights: [
      "Measured search quality instead of guessing: Gemini scored 86% against 65% for a local model on my test set, so I kept Gemini.",
      "Imported quotes only from licensed sources (Wikiquote, Project Gutenberg, a CC BY dataset), with quality filters and credits.",
      "Safety and privacy: a safety card for crisis wording, no typed text stored on the server, and history and saved quotes kept only in the browser.",
      "Extras: daily quote email with double opt-in, ratings that nudge the ranking, a share-as-image card, and a private mood history page.",
      "About 200 automated tests, plus caching and rate limiting."
    ]
  },
  {
    slug: "portfolio-website",
    title: "Editorial 3D Developer Portfolio",
    badge: "CREATIVE ENGINEERING",
    previewLabel: "webgl://renderer — 60fps",
    previewLines: [
      { cls: "hl-white", text: "THREE.WebGLRenderer: 450 particles active" },
      { cls: "hl-green", text: "GitHub API Sync: @Samsanap45 [200 OK]" },
      { cls: "hl-red", text: "Theme: Obsidian & Crimson Editorial" }
    ],
    description: "Cinematic dark-mode portfolio built with a Three.js particle nebula, cursor spotlight physics, magnetic UI controls, and live GitHub API sync.",
    tech: ["HTML5", "CSS3", "JavaScript", "Three.js", "WebGL"],
    url: `${GH_BASE}/Portfolio-Website`,
    problem: "Standard developer templates look identical and fail to demonstrate frontend craft or interactive engineering skills.",
    architecture: "Built with zero heavy frameworks—combining semantic HTML5, CSS custom properties, a custom Three.js WebGL particle scene, and IntersectionObserver animations.",
    highlights: [
      "Interactive 3D TorusKnot and 450-particle nebula responding to cursor velocity and scroll depth.",
      "Mouse-tracking radial spotlight borders, 3D card tilt physics, and magnetic buttons.",
      "Live GitHub REST API integration paired with instant offline fallbacks."
    ]
  }
];


/* ========================================================
   CASE STUDY POP-UP MODAL LOGIC
   ======================================================== */
const modalBackdrop = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
const modalBadge = document.getElementById("modalBadge");
const modalTitle = document.getElementById("modalTitle");
const modalStack = document.getElementById("modalStack");
const modalProblem = document.getElementById("modalProblem");
const modalArchitecture = document.getElementById("modalArchitecture");
const modalHighlights = document.getElementById("modalHighlights");
const modalRepoLink = document.getElementById("modalRepoLink");
const modalDemoLink = document.getElementById("modalDemoLink");

function openCaseStudy(proj, index) {
  if (!modalBackdrop) return;

  modalBadge.textContent = `0${index + 1} // ${proj.badge}`;
  modalTitle.textContent = proj.title;
  modalProblem.textContent = proj.problem;
  modalArchitecture.textContent = proj.architecture;

  modalStack.innerHTML = "";
  proj.tech.forEach((t) => {
    const span = document.createElement("span");
    span.textContent = t;
    modalStack.appendChild(span);
  });

  modalHighlights.innerHTML = "";
  proj.highlights.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    modalHighlights.appendChild(li);
  });

  modalRepoLink.href = proj.url;
  if (proj.homepage) {
    modalDemoLink.href = proj.homepage;
    modalDemoLink.style.display = "inline-block";
  } else {
    modalDemoLink.style.display = "none";
  }

  modalBackdrop.classList.add("open");
  modalBackdrop.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeCaseStudy() {
  if (!modalBackdrop) return;
  modalBackdrop.classList.remove("open");
  modalBackdrop.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

if (modalClose) modalClose.addEventListener("click", closeCaseStudy);
if (modalBackdrop) {
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeCaseStudy();
  });
}
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeCaseStudy();
});

/* ========================================================
   RENDER BENTO CARDS WITH MINI SCREEN PREVIEWS
   ======================================================== */
function renderProjects(projectsList) {
  if (!projectsContainer) return;
  projectsContainer.innerHTML = "";

  projectsList.forEach((proj, index) => {
    const card = document.createElement("article");
    card.className = "project-card spotlight-card";

    // Top section
    const topDiv = document.createElement("div");

    const topRow = document.createElement("div");
    topRow.className = "project-top";
    const badgeSpan = document.createElement("span");
    badgeSpan.className = "project-badge";
    badgeSpan.textContent = `0${index + 1} // ${proj.badge}`;
    const arrowSpan = document.createElement("span");
    arrowSpan.className = "project-arrow";
    arrowSpan.textContent = "↗";
    topRow.append(badgeSpan, arrowSpan);

    // Mini screen preview box
    const previewBox = document.createElement("div");
    previewBox.className = "project-preview";

    const dotsRow = document.createElement("div");
    dotsRow.className = "preview-dots";
    dotsRow.append(
      document.createElement("span"),
      document.createElement("span"),
      document.createElement("span")
    );
    const labelSmall = document.createElement("small");
    labelSmall.textContent = proj.previewLabel;
    dotsRow.appendChild(labelSmall);

    const codeBlock = document.createElement("code");
    codeBlock.className = "preview-code";
    proj.previewLines.forEach((line, i) => {
      const lineSpan = document.createElement("span");
      lineSpan.className = line.cls;
      lineSpan.textContent = line.text + (i < proj.previewLines.length - 1 ? "\n" : "");
      codeBlock.appendChild(lineSpan);
    });

    previewBox.append(dotsRow, codeBlock);

    const h3 = document.createElement("h3");
    h3.textContent = proj.title;

    const p = document.createElement("p");
    p.textContent = proj.description;

    topDiv.append(topRow, previewBox, h3, p);

    // Bottom section
    const bottomDiv = document.createElement("div");
    const stackDiv = document.createElement("div");
    stackDiv.className = "project-stack";

     proj.tech.forEach((t) => {
      const span = document.createElement("span");
      span.textContent = t;
      stackDiv.appendChild(span);
    });

    const footerDiv = document.createElement("div");
    footerDiv.className = "project-footer";

    const caseBtn = document.createElement("button");
    caseBtn.type = "button";
    caseBtn.className = "case-study-btn";
    caseBtn.textContent = "Case Study ↗";
    caseBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openCaseStudy(proj, index);
    });

    const codeLink = document.createElement("a");
    codeLink.href = proj.url;
    codeLink.target = "_blank";
    codeLink.rel = "noopener noreferrer";
    codeLink.textContent = "Source Code ↗";
    codeLink.addEventListener("click", (e) => e.stopPropagation());

    footerDiv.append(caseBtn, codeLink);

    if (proj.homepage) {
      const demoLink = document.createElement("a");
      demoLink.href = proj.homepage;
      demoLink.target = "_blank";
      demoLink.rel = "noopener noreferrer";
      demoLink.textContent = "Live Demo ↗";
      demoLink.addEventListener("click", (e) => e.stopPropagation());
      footerDiv.appendChild(demoLink);
    }

    bottomDiv.append(stackDiv, footerDiv);
    card.append(topDiv, bottomDiv);

    card.addEventListener("click", () => openCaseStudy(proj, index));
    projectsContainer.appendChild(card);
  });

  attachInteractiveCardEffects();
}

async function loadProjects() {
  renderProjects(MY_PROJECTS);

  try {
    const response = await fetch(GH_API);
    if (!response.ok) return;

    const repos = await response.json();
    const ownRepos = repos.filter((r) => !r.fork);
    if (repoCount && ownRepos.length > 0) {
      repoCount.innerText = String(ownRepos.length);
    }

    const enriched = MY_PROJECTS.map((proj) => {
      const match = ownRepos.find((r) => r.name.toLowerCase() === proj.slug);
      return match ? { ...proj, url: match.html_url, homepage: match.homepage } : proj;
    });

    renderProjects(enriched);
  } catch (err) {
    // Keep curated projects if offline
  }
}

loadProjects();

/* ========================================================
   7. MOBILE MENU, SCROLL PROGRESS & REVEAL OBSERVERS
   ======================================================== */
const menuBtn = document.getElementById("menu");
const nav = document.getElementById("nav");

if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
  document.querySelectorAll("#nav a").forEach((link) => {
    link.addEventListener("click", () => nav.classList.remove("open"));
  });
}

const progressBar = document.getElementById("scrollProgressBar");
window.addEventListener("scroll", () => {
  if (!progressBar) return;
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  progressBar.style.width = `${(scrollTop / height) * 100}%`;
}, { passive: true });

const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries, obs) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealElements.forEach((el) => revealObserver.observe(el));

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("#nav a");
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute("id");
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
      });
    }
  });
}, { rootMargin: "-25% 0px -60% 0px" });

sections.forEach((sec) => navObserver.observe(sec));

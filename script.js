/* ============ EDIT YOUR CONTENT HERE ============ */
// Add `github` and `live` links when you have them. Empty = link is hidden.
const projects = [
  {
    type: "Flutter app",
    title: "MBanking",
    desc: "A mobile banking app prototype focused on real-time currency conversion using Flutter.",
    points: [
      "Built the app in Flutter for a banking-related UI and transaction flow",
      "Implemented live currency conversion features with real-time rate updates",
    ],
    stack: ["Flutter", "Dart", "API Integration"],
    github: "",
    live: "",
    mock: `
      <div class="m-bar"></div>
      <div class="m-row"><i class="g"></i><div>USD<small>1 USD = 15,800 IDR</small></div></div>
      <div class="m-row"><i class="y"></i><div>EUR<small>1 EUR = 17,200 IDR</small></div></div>
      <div class="m-row"><i class="b"></i><div>JPY<small>1 JPY = 110 IDR</small></div></div>
      <div class="m-btn">Convert now</div>`,
  },
  {
    type: "Android app",
    title: "Kos App",
    desc: "A boarding house management app that digitizes property services and daily operations.",
    points: [
      "Built the Android app in Java",
      "Connected it to a Supabase cloud database",
    ],
    stack: ["Java", "Android SDK", "Supabase"],
    github: "",
    live: "",
    mock: `
      <div class="m-bar"></div>
      <div class="m-row"><i></i><div>Room A1<small>Occupied · Paid</small></div></div>
      <div class="m-row"><i class="g"></i><div>Room A2<small>Available</small></div></div>
      <div class="m-row"><i class="y"></i><div>Room B1<small>Payment due</small></div></div>
      <div class="m-btn">Add tenant</div>`,
  },
  {
    type: "Website",
    title: "SMA Kartini 1 Jakarta",
    desc: "A school profile website that gives the school a public information hub and a digital presence.",
    points: [
      "Designed and developed the full site",
      "Structured content for students, parents, and visitors",
    ],
    stack: ["HTML", "CSS", "JavaScript"],
    github: "",
    live: "",
    mock: `
      <div class="m-bar"></div>
      <div class="m-hero">Welcome to SMA Kartini 1</div>
      <div class="m-line"></div><div class="m-line s"></div>
      <div class="m-row"><i class="g"></i><div>News<small>Latest updates</small></div></div>
      <div class="m-btn">About the school</div>`,
  },
  {
    type: "Platform design",
    title: "Lelang Kuy",
    desc: "The complete system design for an online auction platform, from requirements to wireframes.",
    points: [
      "Wrote the Product Requirements Document (PRD)",
      "Drew use case, activity, and entity-relationship diagrams",
      "Designed the UI/UX wireframes in Figma",
    ],
    stack: ["PRD", "UML", "ERD", "Figma"],
    github: "",
    live: "",
    mock: `
      <div class="m-bar"></div>
      <div class="m-img"></div>
      <div class="m-price">Rp 1.250.000</div>
      <div class="m-timer">Ends in 02:14:09</div>
      <div class="m-btn">Place bid</div>`,
  },
];

/* ============ PROJECT CARDS ============ */
const grid = document.getElementById("project-grid");
grid.innerHTML = projects
  .map((p) => {
    const links = [
      p.github && `<a href="${p.github}" target="_blank" rel="noopener">GitHub</a>`,
      p.live && `<a href="${p.live}" target="_blank" rel="noopener">Live demo</a>`,
    ].filter(Boolean).join("");
    return `
    <article class="pcard">
      <div class="preview" aria-hidden="true">${p.mock}</div>
      <div class="pbody">
        <span class="ptype">${p.type}</span>
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <ul class="points">${p.points.map((x) => `<li>${x}</li>`).join("")}</ul>
        <ul class="chips">${p.stack.map((s) => `<li>${s}</li>`).join("")}</ul>
        ${links ? `<div class="links">${links}</div>` : ""}
      </div>
    </article>`;
  })
  .join("");

/* ============ HERO PHONE (cycles through projects) ============ */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const screen = document.getElementById("phone-screen");
const dotsBox = document.getElementById("phone-dots");
const label = document.getElementById("phone-label");
let current = 0, timer;

dotsBox.innerHTML = projects
  .map((p, i) => `<button type="button" aria-label="Preview ${p.title}" data-i="${i}"></button>`)
  .join("");

function showPhone(i) {
  current = i;
  screen.innerHTML = projects[i].mock;
  screen.classList.remove("swap");
  void screen.offsetWidth;
  screen.classList.add("swap");
  label.textContent = projects[i].title;
  dotsBox.querySelectorAll("button").forEach((b, idx) => b.classList.toggle("on", idx === i));
}
function autoplay() {
  if (reduceMotion) return;
  clearInterval(timer);
  timer = setInterval(() => showPhone((current + 1) % projects.length), 3500);
}
dotsBox.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  showPhone(Number(b.dataset.i));
  autoplay();
});
showPhone(0);
autoplay();

/* ============ PROJECT CAROUSEL ============ */
const projectGrid = document.getElementById("project-grid");
const scrollLeftBtn = document.getElementById("scroll-left");
const scrollRightBtn = document.getElementById("scroll-right");

const scrollProject = (direction) => {
  const amount = projectGrid.clientWidth * 0.8;
  projectGrid.scrollBy({ left: direction * amount, behavior: "smooth" });
};

scrollLeftBtn.addEventListener("click", () => scrollProject(-1));
scrollRightBtn.addEventListener("click", () => scrollProject(1));

/* ============ ROLE TYPEWRITER ============ */
const roles = ["Android developer", "Web developer", "UI/UX designer", "Software Engineering intern"];
const roleEl = document.getElementById("role");
if (reduceMotion) {
  roleEl.textContent = roles[roles.length - 1];
} else {
  let r = 0, c = 0, deleting = false;
  (function tick() {
    const word = roles[r];
    roleEl.textContent = word.slice(0, c);
    if (!deleting && c === word.length) { deleting = true; return setTimeout(tick, 1600); }
    if (deleting && c === 0) { deleting = false; r = (r + 1) % roles.length; }
    c += deleting ? -1 : 1;
    setTimeout(tick, deleting ? 40 : 80);
  })();
}

/* ============ STATS COUNT-UP ============ */
const startYear = 2018; // started helping in the family business
document.querySelector('[data-count="8"]').dataset.count = new Date().getFullYear() - startYear;

const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target, end = Number(el.dataset.count);
    if (reduceMotion) { el.textContent = end; }
    else {
      const t0 = performance.now();
      (function step(t) {
        const k = Math.min((t - t0) / 900, 1);
        el.textContent = Math.round(end * k);
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    }
    io.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll("[data-count]").forEach((el) => io.observe(el));

/* ============ THEME TOGGLE ============ */
const root = document.documentElement;
const saved = (() => { try { return localStorage.getItem("theme"); } catch { return null; } })();
const prefersDark = matchMedia("(prefers-color-scheme: dark)").matches;
root.dataset.theme = saved || (prefersDark ? "dark" : "light");
document.getElementById("theme").addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch {}
});

/* ============ SCROLL PROGRESS ============ */
const bar = document.getElementById("progress");
addEventListener("scroll", () => {
  const h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100 + "%";
}, { passive: true });

/* ============ COPY EMAIL + YEAR ============ */
const copyBtn = document.getElementById("copy");
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("putradelfin22@gmail.com");
    copyBtn.textContent = "Copied";
  } catch {
    copyBtn.textContent = "Copy failed";
  }
  setTimeout(() => (copyBtn.textContent = "Copy email"), 1800);
});
document.getElementById("year").textContent = new Date().getFullYear();

const introOverlay = document.getElementById("introOverlay");
if (introOverlay) {
  window.addEventListener("load", () => {
    setTimeout(() => {
      introOverlay.classList.add("hidden");
      document.body.classList.add("loaded");
    }, 1200);
  });
}
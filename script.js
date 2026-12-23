const DOWNLOAD_URL = "https://github.com/lerxmahdi/allay-privacy/releases/download/v1.0.0/AllaySetup_1_0_0.exe";
document.documentElement.classList.add("js");
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
const menu = $("#menu"), links = $("#links");
const setMenu = o => { links.classList.toggle("open", o); menu.setAttribute("aria-expanded", o); };
menu.onclick = () => setMenu(!links.classList.contains("open"));
links.onclick = e => { if (e.target.tagName === "A") setMenu(false); };
$$("[data-download]").forEach(a => a.href = DOWNLOAD_URL);
$("#year").textContent = new Date().getFullYear();

const bar = document.createElement("div"); bar.id = "progress"; document.body.append(bar);
const onScroll = () => bar.style.transform = `scaleX(${scrollY / Math.max(1, document.body.scrollHeight - innerHeight)})`;
addEventListener("scroll", onScroll, {passive:true}); onScroll();

const see = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); see.unobserve(e.target); } }), {threshold:.1});
$$(".feature, .games, .panel").forEach(el => { el.classList.add("rise"); see.observe(el); });
const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$("#links a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id)); }), {rootMargin:"-40% 0px -55%"});
$$("main section[id]").forEach(s => spy.observe(s));

if (!calm) {
  $$(".feature").forEach(c => c.onpointermove = e => { const r = c.getBoundingClientRect(); c.style.setProperty("--x", e.clientX - r.left + "px"); c.style.setProperty("--y", e.clientY - r.top + "px"); });
  $$(".shot").forEach(s => {
    s.onpointermove = e => { const r = s.getBoundingClientRect(); s.style.setProperty("--ry", ((e.clientX - r.left) / r.width - .5) * 12 + "deg"); s.style.setProperty("--rx", (.5 - (e.clientY - r.top) / r.height) * 12 + "deg"); };
    s.onpointerleave = () => { s.style.setProperty("--rx", "0deg"); s.style.setProperty("--ry", "0deg"); };
  });
  const c = document.createElement("canvas"); c.id = "sky"; document.body.prepend(c);
  const g = c.getContext("2d"), mouse = {x:-999, y:-999};
  const size = () => { c.width = innerWidth; c.height = innerHeight; }; size(); addEventListener("resize", size);
  addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });
  const stars = Array.from({length:70}, () => ({x:Math.random(), y:Math.random(), s:2 + Math.random() * 3, v:.0001 + Math.random() * .0004}));
  (function draw() {
    g.clearRect(0, 0, c.width, c.height);
    for (const p of stars) {
      p.y = (p.y - p.v + 1) % 1;
      let x = p.x * c.width, y = p.y * c.height;
      const dx = x - mouse.x, dy = y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 130) { x += dx / d * (130 - d) * .4; y += dy / d * (130 - d) * .4; }
      g.fillStyle = p.s > 3.5 ? "#6fe3ff66" : "#a46bff66"; g.fillRect(x, y, p.s, p.s);
    }
    requestAnimationFrame(draw);
  })();
}

const box = $("#box");
if (box) {
  const shots = $$(".shot"), big = box.querySelector("img"); let at = 0;
  const show = i => { at = (i + shots.length) % shots.length; const f = shots[at].querySelector("img"); big.src = f.src; big.alt = f.alt; };
  shots.forEach((b, i) => b.onclick = () => { show(i); box.showModal(); });
  box.onkeydown = e => { if (e.key === "ArrowRight") show(at + 1); if (e.key === "ArrowLeft") show(at - 1); };
  big.onclick = () => show(at + 1);
  box.addEventListener("click", e => { if (e.target === box) box.close(); });
}

$$(".dots button").forEach(b => b.onclick = () => {
  document.documentElement.style.setProperty("--a", b.style.getPropertyValue("--c"));
  $$(".dots button").forEach(x => x.setAttribute("aria-pressed", x === b));
});

if ($(".timer")) {
  const ring = $("#ring"), time = $("#time"), go = $("#go"), len = 2 * Math.PI * 54;
  let total = 1500, left = 1500, end = 0, id = 0, xp = 0, focus = true, demo = false;
  ring.style.strokeDasharray = len;
  const paint = () => {
    time.textContent = String(Math.floor(left / 60)).padStart(2, "0") + ":" + String(Math.floor(left % 60)).padStart(2, "0");
    ring.style.strokeDashoffset = len * (1 - left / total);
  };
  const stop = () => { clearInterval(id); id = 0; go.textContent = "Start"; };
  const set = f => { stop(); focus = f; demo = false; total = left = f ? 1500 : 300; $$(".modes button").forEach((b, i) => b.setAttribute("aria-pressed", (i === 0) === f)); paint(); };
  const reward = () => {
    xp += 25; $("#coins").textContent = xp; $(".xp i").style.width = Math.min(100, xp) + "%";
    if (calm) return;
    const r = $(".dial").getBoundingClientRect();
    for (let i = 0; i < 24; i++) {
      const el = document.body.appendChild(document.createElement("i")); el.className = "coin";
      el.style.left = r.left + r.width / 2 + "px"; el.style.top = r.top + r.height / 2 + "px";
      el.animate([{transform:"none"}, {transform:`translate(${(Math.random() - .5) * 420}px,${(Math.random() - .7) * 380}px) rotate(540deg)`, opacity:0}], {duration:900 + Math.random() * 600, easing:"cubic-bezier(.2,.7,.4,1)"}).onfinish = () => el.remove();
    }
  };
  const tick = () => {
    left = Math.max(0, (end - Date.now()) / 1000 * (demo ? total / 5 : 1)); paint();
    if (!left) { const was = focus, preview = demo; set(!focus); if (was) reward(); $("#msg").textContent = was ? (preview ? "Preview done: +25 XP and 25 coins" : "Session done: +25 XP and 25 coins") : "Break over. Ready to focus?"; }
  };
  const start = fast => {
    demo = fast; go.textContent = "Pause"; $("#msg").textContent = fast ? "Fast preview running" : "Stay with it";
    end = Date.now() + left / (fast ? total / 5 : 1) * 1000; id = setInterval(tick, 50);
  };
  go.onclick = () => id ? stop() : start(demo);
  $("#reset").onclick = () => set(focus);
  $("#fast").onclick = () => { set(focus); start(true); };
  $$(".modes button").forEach((b, i) => b.onclick = () => set(i === 0));
  paint();
}

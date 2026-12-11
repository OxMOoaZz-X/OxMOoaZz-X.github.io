/* Moaz Alaa El-Deen X — page scripts
   1 header   2 role rotator   3 field map   4 reveals   5 findings   6 XSS lab
   7 agent demo   8 network topology   9 route + packet   10 write-ups   11 CTF   12 fault trace (network.html)
   Every block checks its elements exist, so this one file serves both pages. */

(() => {
  "use strict";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const t = k => (window.I18N ? window.I18N.t(k) : k);
  const onLang = fn => document.addEventListener("langchange", fn);
  const esc = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const whenVisible = (el, fn, threshold = 0.3) => {
    if (!("IntersectionObserver" in window)) return fn();
    const io = new IntersectionObserver(([en]) => { if (en.isIntersecting) { io.disconnect(); fn(); } }, { threshold });
    io.observe(el);
  };

  /* ---------- 1. Header ---------- */
  const header = $(".site-header");
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- 2. Role rotator ---------- */
  const rot = $("#rotator");
  if (rot) {
    let timer = null, wi = 0;
    const words = () => t("rotator");
    const start = () => {
      clearTimeout(timer);
      const list = words();
      if (reduceMotion) { rot.textContent = list.slice(0, 4).join(" · ") + " …"; return; }
      wi = 0;
      const type = (w, i) => {
        rot.textContent = w.slice(0, i);
        if (i < w.length) timer = setTimeout(() => type(w, i + 1), 65);
        else timer = setTimeout(() => erase(w, w.length), wi === list.length - 1 ? 2600 : 1500);
      };
      const erase = (w, i) => {
        rot.textContent = w.slice(0, i);
        if (i > 0) timer = setTimeout(() => erase(w, i - 1), 30);
        else { wi = (wi + 1) % list.length; timer = setTimeout(() => type(list[wi], 1), 250); }
      };
      type(list[0], 1);
    };
    start();
    onLang(start);
  }

  /* ---------- 3. Field map ----------
     To add a field: add an entry here and its text keys (fd_<id>_l / _t / _a) in i18n.js.
     x / y place the node inside the map (0 to 1). */
  const FIELDS = [
    { id: "pentest", state: "focus",  x: 0.50, y: 0.44, href: "#pentest" },
    { id: "network", state: "worked", x: 0.20, y: 0.20, href: "#field" },
    { id: "web",     state: "built",  x: 0.82, y: 0.18, href: "#agent" },
    { id: "linux",   state: "using",  x: 0.28, y: 0.72 },
    { id: "python",  state: "built",  x: 0.64, y: 0.82, href: "#agent" },
    { id: "agents",  state: "built",  x: 0.88, y: 0.52, href: "#agent" },
    { id: "soc",     state: "paused", x: 0.08, y: 0.48 },
    { id: "ml",      state: "next",   x: 0.84, y: 0.90 }
  ];
  const LINKS = [
    ["pentest", "web"], ["pentest", "network"], ["pentest", "linux"], ["pentest", "python"],
    ["network", "linux"], ["network", "soc"], ["soc", "pentest"], ["web", "python"],
    ["python", "agents"], ["web", "agents"], ["agents", "ml"], ["python", "ml"]
  ];
  const canvas = $("#field-map");
  if (canvas) initMap(canvas);

  function initMap(canvas) {
    const stage = $("#map-stage"), ctx = canvas.getContext("2d"), card = $("#node-card"), list = $("#scan-list");
    const C = { night: "#0B0C0E", ink: "#14181F", violet: "#5B3FA6", glow: "#9C84EC", paper: "#F5F5F5", grey: "#8A8F98", dim: "#6E737C" };
    let W = 0, H = 0, dpr = 1, hovered = null, pinned = null, hoverSrc = null;
    const mouse = { x: -9999, y: -9999, inside: false };
    let running = false, introDone = false, last = performance.now();
    const t0 = last, packets = [];
    const nodes = FIELDS.map((f, i) => ({ ...f, nx: f.x, ny: f.y, i, px: 0, py: 0, x: 0, y: 0, vx: 0, vy: 0, placed: false,
      r: { focus: 15, worked: 9, built: 9, using: 7, paused: 7, next: 6 }[f.state],
      shown: reduceMotion ? 1 : 0, target: reduceMotion ? 1 : 0, phase: i * 1.7, amp: 7 + (i % 3) * 4 }));
    const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
    const edges = LINKS.map(([a, b]) => ({ a: byId[a], b: byId[b] }));
    const label = n => t("fd_" + n.id + "_l");

    function buildList() {
      list.innerHTML = "";
      nodes.forEach(n => {
        const li = document.createElement("li");
        if (introDone || reduceMotion) li.classList.add("is-in");
        const btn = document.createElement("button");
        btn.type = "button";
        btn.innerHTML = `<span>${esc(label(n))}</span><span class="state" data-state="${n.state}">${esc(t("st_" + n.state))}</span>`;
        btn.addEventListener("mouseenter", () => { hovered = n; hoverSrc = "list"; showCard(n); });
        btn.addEventListener("mouseleave", () => { hovered = null; hoverSrc = null; pinned ? showCard(pinned) : hideCard(); });
        btn.addEventListener("focus", () => { hovered = n; hoverSrc = "list"; showCard(n); });
        btn.addEventListener("blur", () => { hovered = null; if (!pinned) hideCard(); });
        btn.addEventListener("click", () => { pinned = pinned === n ? null : n; pinned ? showCard(n) : hideCard(); sync(); });
        li.appendChild(btn); list.appendChild(li);
        n.li = li; n.btn = btn;
      });
      sync();
    }
    const sync = () => nodes.forEach(n => n.btn && n.btn.classList.toggle("is-active", n === pinned));

    function layout() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth; H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const rx = W * 0.10, ry = H * 0.12, rw = W * 0.74, rh = H * 0.74;
      nodes.forEach(n => {
        n.px = rx + n.nx * rw; n.py = ry + n.ny * rh;
        if (!n.placed) { n.x = n.px; n.y = n.py; n.placed = true; }
      });
      render(performance.now());
    }

    function intro() {
      if (reduceMotion) { introDone = true; nodes.forEach(n => n.li.classList.add("is-in")); render(performance.now()); return; }
      running = true; requestAnimationFrame(loop);
      nodes.forEach((n, k) => setTimeout(() => { n.li.classList.add("is-in"); n.target = 1; if (k === nodes.length - 1) introDone = true; }, 200 + k * 230));
    }

    function step(now) {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const time = (now - t0) / 1000;
      nodes.forEach(n => {
        n.shown += (n.target - n.shown) * Math.min(1, dt * 5);
        let tx = n.px + Math.sin(time * 0.5 + n.phase) * n.amp;
        let ty = n.py + Math.cos(time * 0.42 + n.phase * 1.3) * n.amp * 0.8;
        if (mouse.inside) {
          const dx = mouse.x - n.px, dy = mouse.y - n.py, d = Math.hypot(dx, dy);
          if (d < 170) { const k = (1 - d / 170) * 16; tx += dx / (d || 1) * k; ty += dy / (d || 1) * k; }
        }
        n.vx += (tx - n.x) * 0.05; n.vy += (ty - n.y) * 0.05; n.vx *= 0.84; n.vy *= 0.84;
        n.x += n.vx; n.y += n.vy;
      });
      if (Math.random() < dt * 3.2 && packets.length < 16) {
        const live = edges.filter(e => e.a.shown > 0.9 && e.b.shown > 0.9);
        if (live.length) packets.push({ e: live[Math.floor(Math.random() * live.length)], t: 0, dir: Math.random() < 0.5 ? 1 : -1, speed: 0.25 + Math.random() * 0.3 });
      }
      for (let i = packets.length - 1; i >= 0; i--) { packets[i].t += packets[i].speed * dt; if (packets[i].t >= 1) packets.splice(i, 1); }
    }

    const isLit = n => { const f = pinned || hovered; return f && (f === n || edges.some(e => (e.a === f && e.b === n) || (e.b === f && e.a === n))); };

    function render(now) {
      const time = (now - t0) / 1000, focus = pinned || hovered;
      ctx.clearRect(0, 0, W, H);
      edges.forEach(e => {
        const vis = Math.min(e.a.shown, e.b.shown); if (vis < 0.02) return;
        const hot = focus && (e.a === focus || e.b === focus);
        ctx.strokeStyle = hot ? `rgba(156,132,236,${0.7 * vis})` : `rgba(245,245,245,${0.12 * vis})`;
        ctx.lineWidth = hot ? 1.4 : 1;
        ctx.setLineDash([e.a, e.b].some(n => n.state === "next" || n.state === "paused") ? [3, 5] : []);
        ctx.beginPath(); ctx.moveTo(e.a.x, e.a.y); ctx.lineTo(e.b.x, e.b.y); ctx.stroke();
      });
      ctx.setLineDash([]);
      packets.forEach(p => {
        const { a, b } = p.e, tt = p.dir > 0 ? p.t : 1 - p.t, t2 = Math.max(0, Math.min(1, tt - 0.06 * p.dir));
        const x = a.x + (b.x - a.x) * tt, y = a.y + (b.y - a.y) * tt, x2 = a.x + (b.x - a.x) * t2, y2 = a.y + (b.y - a.y) * t2;
        const f = Math.sin(Math.PI * p.t);
        ctx.strokeStyle = `rgba(156,132,236,${0.55 * f})`; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x, y); ctx.stroke();
        ctx.fillStyle = `rgba(245,245,245,${0.95 * f})`; ctx.beginPath(); ctx.arc(x, y, 1.8, 0, Math.PI * 2); ctx.fill();
      });
      ctx.font = "13px Inter, 'IBM Plex Sans Arabic', system-ui, sans-serif";
      nodes.forEach(n => {
        if (n.shown < 0.02) return;
        const s = n.shown, lit = isLit(n), dimmed = focus && !lit;
        const r = n.r * (0.6 + 0.4 * s) * (n === focus ? 1.15 : 1);
        ctx.globalAlpha = s * (dimmed ? 0.45 : 1);
        if (n.state === "focus") {
          ctx.save(); ctx.shadowColor = "rgba(156,132,236,0.8)"; ctx.shadowBlur = 24; ctx.fillStyle = C.violet;
          ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
          const rotA = reduceMotion ? -1.1 : time * 0.6;
          ctx.strokeStyle = C.glow; ctx.lineWidth = 2; ctx.lineCap = "round";
          ctx.beginPath(); ctx.arc(n.x, n.y, r + 9, rotA, rotA + Math.PI * 1.72); ctx.stroke();
        } else {
          ctx.fillStyle = C.ink; ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2); ctx.fill();
          ctx.lineWidth = 1.5;
          if (n.state === "worked") ctx.strokeStyle = C.paper;
          else if (n.state === "built") ctx.strokeStyle = C.glow;
          else if (n.state === "using") ctx.strokeStyle = C.grey;
          else if (n.state === "paused") { ctx.strokeStyle = C.grey; ctx.setLineDash([3, 3]); }
          else { ctx.strokeStyle = C.dim; ctx.setLineDash([1.5, 3.5]); if (!reduceMotion) ctx.globalAlpha *= 0.6 + 0.4 * Math.sin(time * 2 + n.phase); }
          ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
          if (n.state === "worked" || n.state === "built") { ctx.fillStyle = n.state === "worked" ? C.paper : C.glow; ctx.beginPath(); ctx.arc(n.x, n.y, 2.6, 0, Math.PI * 2); ctx.fill(); }
        }
        ctx.globalAlpha = s * (dimmed ? 0.4 : 1);
        ctx.font = `${n.state === "focus" ? 600 : 400} ${n.state === "focus" ? 14 : 12.5}px Inter, 'IBM Plex Sans Arabic', system-ui, sans-serif`;
        ctx.fillStyle = lit || n.state === "focus" ? C.paper : C.grey;
        const txt = label(n), tw = ctx.measureText(txt).width, off = n.state === "focus" ? r + 18 : r + 9;
        const right = n.x + off + tw < W - 8;
        ctx.textAlign = right ? "left" : "right"; ctx.textBaseline = "middle";
        ctx.fillText(txt, n.x + (right ? off : -off), n.y);
        ctx.globalAlpha = 1;
      });
    }

    function loop(now) { if (running) { step(now); render(now); requestAnimationFrame(loop); } }
    function wake() { if (!running && !reduceMotion && visible && !document.hidden) { running = true; last = performance.now(); requestAnimationFrame(loop); } }

    function showCard(n) {
      const a = t("fd_" + n.id + "_a");
      card.innerHTML = `<h3>${esc(label(n))}</h3><div class="node-state">${esc(t("st_" + n.state))}</div><p>${esc(t("fd_" + n.id + "_t"))}</p>` +
        (n.href && a && !a.startsWith("fd_") ? `<a class="text-link" href="${n.href}">${esc(a)}</a>` : "");
      card.classList.add("is-open");
      const cw = card.offsetWidth, ch = card.offsetHeight;
      let x = n.px - 28, y = n.py + n.r + 22;
      if (y + ch > H - 8) y = n.py - ch - n.r - 22;
      if (x + cw > W - 10) x = n.px - cw + 28;
      card.style.left = Math.max(10, Math.min(x, W - cw - 10)) + "px";
      card.style.top = Math.max(8, Math.min(y, H - ch - 8)) + "px";
      if (!running) render(performance.now());
    }
    function hideCard() { card.classList.remove("is-open"); if (!running) render(performance.now()); }

    const pick = (x, y) => { let best = null, bd = Infinity; nodes.forEach(n => { const d = Math.hypot(x - n.x, y - n.y); if (d < n.r + 22 && d < bd && n.shown > 0.5) { bd = d; best = n; } }); return best; };
    stage.addEventListener("pointermove", e => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.inside = true;
      if (e.target.closest(".node-card")) return;
      const n = pick(mouse.x, mouse.y);
      if (n !== hovered || hoverSrc !== "map") { hovered = n; hoverSrc = n ? "map" : null; n ? showCard(n) : (pinned ? showCard(pinned) : hideCard()); }
      stage.style.cursor = n ? "pointer" : "";
    });
    stage.addEventListener("pointerleave", () => { mouse.inside = false; hovered = null; stage.style.cursor = ""; pinned ? showCard(pinned) : hideCard(); });
    canvas.addEventListener("click", e => {
      const r = canvas.getBoundingClientRect();
      const n = pick(e.clientX - r.left, e.clientY - r.top);
      pinned = n && pinned !== n ? n : null; pinned ? showCard(pinned) : hideCard(); sync();
    });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && pinned) { pinned = null; hideCard(); sync(); } });

    let visible = false;
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) wake(); else running = false; }).observe(stage);
    document.addEventListener("visibilitychange", () => { if (document.hidden) running = false; else wake(); });
    window.addEventListener("resize", layout);
    onLang(() => { buildList(); const f = pinned || hovered; f ? showCard(f) : render(performance.now()); });

    buildList(); layout();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => render(performance.now()));
    whenVisible(stage, intro, 0.25);
  }

  /* ---------- 4. Reveals ---------- */
  const revealEls = $$(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) revealEls.forEach(el => el.classList.add("is-in"));
  else {
    const io = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    revealEls.forEach(el => io.observe(el));
  }

  /* ---------- 5. Findings ---------- */
  const findings = $("#findings");
  if (findings) {
    $$(".finding-btn", findings).forEach(btn => btn.addEventListener("click", () => {
      const item = btn.closest(".finding"), open = !item.classList.contains("is-open");
      item.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", String(open));
    }));
    whenVisible(findings, () => findings.classList.add("is-armed"));
  }

  /* ---------- 6. XSS lab ----------
     A single-pass blacklist, like the one in NileCare. Input is only ever handled as text. */
  const lab = $("#lab");
  if (lab) {
    const BLACKLIST = ["<script", "<img", "onerror", "javascript:"];
    const ANSWER = "<im<imgg src=x oneonerrorrror=alert(1)>";
    const input = $("#lab-input"), out = $("#lab-out"), status = $("#lab-status"), popup = $("#lab-popup"), hintText = $("#lab-hint-text");
    const filter = s => {
      let res = "", i = 0;
      while (i < s.length) {
        const hit = BLACKLIST.find(w => s.substr(i, w.length).toLowerCase() === w);
        if (hit) { i += hit.length; continue; }
        res += s[i]; i++;
      }
      return res;
    };
    let lastKey = null;
    const run = () => {
      const raw = input.value;
      popup.classList.remove("is-on");
      if (!raw.trim()) { out.textContent = ""; status.textContent = t("lab_empty"); status.className = "lab-status is-blocked"; lastKey = "lab_empty"; return; }
      const res = filter(raw);
      const tagWithHandler = /<[a-z][^>]*?\bon[a-z]+\s*=/i.exec(res);
      const imgTag = /<img\b/i.test(res), handler = /\bon[a-z]+\s*=/i.test(res);
      let html = esc(res);
      if (tagWithHandler) {
        const m = esc(tagWithHandler[0]);
        html = html.replace(m, `<mark>${m}</mark>`);
      }
      out.innerHTML = html || "&nbsp;";
      let key;
      if (tagWithHandler && /^<img\b/i.test(tagWithHandler[0])) key = "lab_pwned";
      else if (tagWithHandler) key = "lab_other";
      else if (imgTag) key = "lab_partial";
      else if (handler) key = "lab_handler";
      else key = "lab_blocked";
      lastKey = key;
      status.textContent = t(key);
      status.className = "lab-status " + (tagWithHandler ? "is-pwned" : "is-blocked");
      if (tagWithHandler) popup.classList.add("is-on");
    };
    $("#lab-run").addEventListener("click", run);
    input.addEventListener("keydown", e => { if (e.key === "Enter") run(); });
    $("#lab-hint").addEventListener("click", () => { hintText.hidden = false; });
    $("#lab-answer").addEventListener("click", () => { input.value = ANSWER; run(); });
    onLang(() => { if (lastKey) status.textContent = t(lastKey); });
  }

  /* ---------- 7. Agent demo ---------- */
  const demo = $("#agent-demo");
  if (demo) {
    const customer = $(".bubble-customer", demo), note = $(".bubble-note", demo), typing = $("#demo-typing"), tools = $$("#demo-tools li");
    let timers = [];
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    const play = () => {
      timers.forEach(clearTimeout); timers = [];
      [customer, note].forEach(b => b.classList.remove("is-in"));
      tools.forEach(li => li.classList.remove("is-in", "is-done")); typing.classList.remove("is-on");
      if (reduceMotion) { customer.classList.add("is-in"); tools.forEach(li => li.classList.add("is-in", "is-done")); note.classList.add("is-in"); return; }
      at(200, () => customer.classList.add("is-in"));
      at(1100, () => typing.classList.add("is-on"));
      tools.forEach((li, i) => { at(1700 + i * 650, () => li.classList.add("is-in")); at(2050 + i * 650, () => li.classList.add("is-done")); });
      const end = 1700 + tools.length * 650 + 300;
      at(end, () => typing.classList.remove("is-on")); at(end + 150, () => note.classList.add("is-in"));
    };
    $("#demo-replay").addEventListener("click", play);
    whenVisible(demo, play, 0.45);
  }

  /* ---------- 8. Network topology ---------- */
  const topo = $("#topo");
  if (topo) {
    const NS = "http://www.w3.org/2000/svg";
    const LAYOUTS = {
      wide: { box: "0 0 820 440", w: 132, pos: { isp: [80, 210], router: [245, 210], switch: [415, 210], server: [640, 60], pos: [690, 160], printer: [690, 260], finger: [640, 365], dvr: [415, 365], cam1: [235, 325], cam2: [235, 405] } },
      tall: { box: "0 0 400 580", w: 118, pos: { isp: [200, 40], router: [200, 125], switch: [200, 215], server: [68, 315], pos: [200, 315], printer: [332, 315], finger: [332, 425], dvr: [68, 425], cam1: [68, 530], cam2: [200, 530] } }
    };
    const IDS = ["isp", "router", "switch", "server", "pos", "printer", "finger", "dvr", "cam1", "cam2"];
    const info = { cam1: "tpi_cam", cam2: "tpi_cam" };
    const LNK = [["isp", "router"], ["router", "switch"], ["switch", "server"], ["switch", "pos"], ["switch", "printer"], ["switch", "finger"], ["switch", "dvr"], ["dvr", "cam1"], ["dvr", "cam2"]];
    const gL = $("#topo-links"), gP = $("#topo-pkts"), gD = $("#topo-devs"), panel = $("#topo-info"), btn = $("#topo-outage");
    let active = null, mode = "normal", running = false, visible = false, last = 0, panelKey = null, layoutName = null;
    let DEV = [], byId = {}, links = [];

    function build() {
      const name = topo.parentElement.clientWidth < 560 ? "tall" : "wide";
      if (name === layoutName) return;
      layoutName = name;
      const L = LAYOUTS[name];
      topo.setAttribute("viewBox", L.box);
      gL.innerHTML = ""; gP.innerHTML = ""; gD.innerHTML = "";
      DEV = IDS.map(id => ({ id, x: L.pos[id][0], y: L.pos[id][1] }));
      byId = Object.fromEntries(DEV.map(d => [d.id, d]));
      links = LNK.map(([a, b]) => {
        const el = document.createElementNS(NS, "line");
        el.setAttribute("x1", byId[a].x); el.setAttribute("y1", byId[a].y); el.setAttribute("x2", byId[b].x); el.setAttribute("y2", byId[b].y);
        el.setAttribute("class", "link"); gL.appendChild(el);
        const pk = document.createElementNS(NS, "circle"); pk.setAttribute("r", 3.2); pk.setAttribute("class", "pkt"); gP.appendChild(pk);
        if (reduceMotion) { pk.setAttribute("cx", (byId[a].x + byId[b].x) / 2); pk.setAttribute("cy", (byId[a].y + byId[b].y) / 2); }
        return { a: byId[a], b: byId[b], el, pk, t: Math.random(), speed: 0.35 + Math.random() * 0.25, dir: Math.random() < 0.5 ? 1 : -1 };
      });
      DEV.forEach(d => {
        const g = document.createElementNS(NS, "g");
        g.setAttribute("class", "dev"); g.setAttribute("tabindex", "0"); g.setAttribute("role", "button");
        g.innerHTML = `<rect x="${d.x - L.w / 2}" y="${d.y - 21}" width="${L.w}" height="42" rx="10"></rect><text x="${d.x}" y="${d.y}"></text>`;
        g.addEventListener("click", () => select(d.id));
        g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(d.id); } });
        gD.appendChild(g); d.g = g;
      });
      labelAll();
      mode = "normal"; btn.disabled = false; timers.forEach(clearTimeout); timers = [];
      if (active) select(active); else intro();
    }
    const labelAll = () => DEV.forEach(d => { const txt = t("tp_" + d.id); d.g.querySelector("text").textContent = txt; d.g.setAttribute("aria-label", txt); });

    function showPanel(title, body, tag, fault) {
      panel.innerHTML = `<h3>${esc(title)}</h3>${tag ? `<span class="tag${fault ? " is-fault" : ""}">${esc(tag)}</span>` : ""}<p>${esc(body)}</p>`;
    }
    function select(id) {
      if (mode === "outage") return;
      active = id; panelKey = { type: "dev", id };
      DEV.forEach(d => d.g.classList.toggle("is-active", d.id === id));
      links.forEach(l => l.el.classList.toggle("is-hot", l.a.id === id || l.b.id === id));
      const d = byId[id];
      showPanel(t("tp_" + id), t(info[id] || "tpi_" + id), id === "finger" ? t("tp_fault") : "", id === "finger");
    }
    function intro() { panelKey = { type: "intro" }; showPanel(t("tp_intro_t"), t("tp_intro_p"), t("tp_tag")); }

    function frame(now) {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      links.forEach(l => {
        const dead = mode === "outage" && l.lost;
        l.t += l.speed * dt * (dead ? 1.2 : 1);
        if (l.t > 1) { l.t = 0; l.dir = Math.random() < 0.5 ? 1 : -1; }
        let tt = l.dir > 0 ? l.t : 1 - l.t;
        if (dead) tt = Math.min(tt, 0.55);
        l.pk.setAttribute("cx", l.a.x + (l.b.x - l.a.x) * tt); l.pk.setAttribute("cy", l.a.y + (l.b.y - l.a.y) * tt);
        l.pk.setAttribute("class", "pkt" + (dead ? " is-lost" : ""));
        l.pk.setAttribute("opacity", dead ? String(Math.max(0, 1 - l.t * 1.4)) : "1");
      });
      requestAnimationFrame(frame);
    }
    const wake = () => { if (!running && visible && !document.hidden && !reduceMotion) { running = true; last = performance.now(); requestAnimationFrame(frame); } };
    new IntersectionObserver(([en]) => { visible = en.isIntersecting; visible ? wake() : (running = false); }).observe(topo);
    document.addEventListener("visibilitychange", () => { if (document.hidden) running = false; else wake(); });
    if (reduceMotion) links.forEach(l => { l.pk.setAttribute("cx", (l.a.x + l.b.x) / 2); l.pk.setAttribute("cy", (l.a.y + l.b.y) / 2); });

    let timers = [];
    btn.addEventListener("click", () => {
      timers.forEach(clearTimeout); timers = [];
      const at = (ms, fn) => timers.push(setTimeout(fn, reduceMotion ? ms / 4 : ms));
      mode = "outage"; btn.disabled = true; active = null;
      DEV.forEach(d => { d.g.classList.remove("is-active", "is-fault"); d.g.style.opacity = ""; });
      links.forEach(l => { l.el.classList.remove("is-hot"); l.lost = true; });
      const fault = links.find(l => l.b.id === "finger");
      fault.el.classList.add("is-fault");
      byId.pos.g.classList.add("is-active");
      panelKey = { type: "step", k: "tp_outage_1" }; showPanel(t("tp_replay_title"), t("tp_outage_1"));
      at(1900, () => { byId.pos.g.classList.remove("is-active"); panelKey = { type: "step", k: "tp_outage_2" }; showPanel(t("tp_replay_title"), t("tp_outage_2")); });
      ["isp", "router", "server"].forEach((id, i) => {
        at(2400 + i * 800, () => byId[id].g.classList.add("is-active"));
        at(2400 + i * 800 + 650, () => { byId[id].g.classList.remove("is-active"); byId[id].g.style.opacity = ".45"; });
      });
      at(5000, () => { byId.finger.g.classList.add("is-fault"); panelKey = { type: "step", k: "tp_outage_3" }; showPanel(t("tp_finger"), t("tp_outage_3"), t("tp_fault"), true); });
      at(7600, () => {
        fault.el.classList.remove("is-fault"); links.forEach(l => { l.lost = false; });
        DEV.forEach(d => { d.g.style.opacity = ""; });
        mode = "normal"; btn.disabled = false;
        panelKey = { type: "step", k: "tp_outage_4" }; showPanel(t("tp_replay_title"), t("tp_outage_4"));
      });
    });

    onLang(() => {
      labelAll();
      if (!panelKey || panelKey.type === "intro") intro();
      else if (panelKey.type === "dev") { const id = panelKey.id; showPanel(t("tp_" + id), t(info[id] || "tpi_" + id), id === "finger" ? t("tp_fault") : "", id === "finger"); }
      else showPanel(t("tp_replay_title"), t(panelKey.k));
    });
    build();
    window.addEventListener("resize", build);
  }

  /* ---------- 9. Route line + packet (desktop) ---------- */
  const routeSvg = $("#route-svg");
  if (routeSvg) {
    const NS = "http://www.w3.org/2000/svg", mainEl = $("main"), stops = $$("[data-route]");
    let ys = [], live, dots = [], packet, len = 0;
    const build = () => {
      routeSvg.innerHTML = "";
      const top = mainEl.getBoundingClientRect().top + window.scrollY;
      ys = stops.map(s => { const h = s.querySelector("h2") || s; const r = h.getBoundingClientRect(); return r.top + window.scrollY - top + Math.min(r.height / 2, 24); });
      routeSvg.setAttribute("viewBox", `0 0 40 ${mainEl.offsetHeight}`);
      routeSvg.style.height = mainEl.offsetHeight + "px";
      len = ys[ys.length - 1];
      const d = `M20 0 L20 ${len}`;
      const base = document.createElementNS(NS, "path"); base.setAttribute("d", d); base.setAttribute("class", "route-base"); base.setAttribute("fill", "none");
      live = document.createElementNS(NS, "path"); live.setAttribute("d", d); live.setAttribute("class", "route-live"); live.setAttribute("fill", "none"); live.setAttribute("stroke-width", "1.5");
      live.style.strokeDasharray = `${len}`;
      routeSvg.append(base, live);
      dots = ys.map(y => { const c = document.createElementNS(NS, "circle"); c.setAttribute("cx", 20); c.setAttribute("cy", y); c.setAttribute("r", 5); c.setAttribute("class", "hop-dot"); routeSvg.appendChild(c); return c; });
      packet = document.createElementNS(NS, "circle"); packet.setAttribute("cx", 20); packet.setAttribute("r", 4.5); packet.setAttribute("class", "packet"); routeSvg.appendChild(packet);
      update();
    };
    const update = () => {
      if (!live) return;
      const probe = window.innerHeight * 0.55 - mainEl.getBoundingClientRect().top;
      const p = Math.max(0, Math.min(len, probe));
      live.style.strokeDashoffset = `${len - p}`;
      packet.setAttribute("cy", p); packet.style.opacity = probe > 0 ? 1 : 0;
      dots.forEach((c, i) => c.classList.toggle("is-reached", ys[i] <= probe));
    };
    let ticking = false;
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { update(); ticking = false; }); } }, { passive: true });
    window.addEventListener("resize", build); window.addEventListener("load", build);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
    onLang(() => setTimeout(build, 50));
    build();
  }
  const hops = $$(".hop");
  if (hops.length) {
    if (reduceMotion) hops.forEach(h => h.classList.add("is-reached"));
    else { const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("is-reached"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -40% 0px" }); hops.forEach(h => io.observe(h)); }
  }

  /* ---------- 10. Write-ups ----------
     Posts are Markdown files in _posts/. GitHub Pages builds them and lists them in posts.json,
     which fills the lists on the home page and the blog page. Opened from your computer, the list stays empty. */
  const ROOT = (document.body && document.body.dataset.root) || "";
  const postList = $("#post-list");
  window.XPOSTS = [];
  if (postList || $("#term")) {
    let posts = [];
    const limit = postList ? parseInt(postList.dataset.limit || "0", 10) : 0;
    const fmt = d => {
      const ar = window.I18N && window.I18N.lang === "ar";
      try { return new Date(d + "T00:00:00").toLocaleDateString(ar ? "ar-EG" : "en-GB", { day: "numeric", month: "short", year: "numeric" }); } catch (e) { return d; }
    };
    const draw = () => {
      if (!postList) return;
      const list = limit ? posts.slice(0, limit) : posts;
      postList.innerHTML = list.map(p => `<li><a class="case-link" href="${esc(p.url)}"${p.lang === "ar" ? ' lang="ar"' : ""}><div><h3${p.lang === "ar" ? ' dir="rtl"' : ""}>${esc(p.title)}</h3><p>${esc(fmt(p.date))}${p.tags && p.tags.length ? " · " + esc(p.tags.join(", ")) : ""} · ${esc(t(p.lang === "ar" ? "post_ar" : "post_en"))}</p>${p.summary ? `<p class="post-summary"${p.lang === "ar" ? ' dir="rtl"' : ""}>${esc(p.summary)}</p>` : ""}</div><svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></li>`).join("");
      const empty = $("#writeups-empty"); if (empty) empty.hidden = posts.length > 0;
    };
    if (location.protocol !== "file:") {
      fetch(ROOT + "posts.json", { cache: "no-cache" })
        .then(r => r.ok ? r.json() : [])
        .then(data => { posts = Array.isArray(data) ? data : []; window.XPOSTS = posts; draw(); })
        .catch(() => {});
    }
    onLang(draw);
  }

  /* ---------- 11. CTF ---------- */
  const FLAG_SHA256 = "29b8f40710255d4e5fc404ff708e1b93c293c845da219d65b57063cae6be93cf";
  window.CTF = {
    async check(value) {
      const v = (value || "").trim();
      if (!/^X\{.+\}$/.test(v)) return "format";
      if (!(window.crypto && crypto.subtle)) return "nocrypto";
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(v));
      const hex = [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
      return hex === FLAG_SHA256 ? "ok" : "no";
    }
  };
  const ctfForm = $("#ctf-form");
  if (ctfForm) {
    const msg = $("#ctf-msg"); let lastRes = null;
    const show = r => { lastRes = r; msg.className = "ctf-msg " + (r === "ok" ? "ok" : "no"); msg.textContent = r === "ok" ? t("ctf_ok") : r === "format" ? t("ctf_format") : r === "nocrypto" ? "Open the site over https to check flags." : t("ctf_no"); };
    ctfForm.addEventListener("submit", async e => { e.preventDefault(); show(await window.CTF.check($("#ctf-input").value)); });
    onLang(() => { if (lastRes) show(lastRes); });
  }
  if (!window.__xHint) {
    window.__xHint = true;
    console.log("%cX.%c  Curious? Good. There's a flag hidden on this site.\nFormat: X{...}   Try the terminal: press ` or click the >_ button.", "color:#9C84EC;font:800 22px Inter,sans-serif", "color:#C9CCD2;font:13px Inter,sans-serif");
  }

  /* ---------- 12. Fault trace (network.html) ---------- */
  const trace = $("#trace");
  if (trace) {
    const suspects = $$(".suspect", trace), result = $("#trace-result"), btn = $("#trace-run");
    let timers = [], state = "idle";
    const label = () => { btn.textContent = state === "done" ? t("trace_again") : t("trace_run"); };
    const run = () => {
      timers.forEach(clearTimeout); timers = [];
      suspects.forEach(s => { s.classList.remove("is-checking", "is-cleared", "is-found"); $("small", s).textContent = ""; });
      result.textContent = ""; btn.disabled = true; state = "running";
      const gap = reduceMotion ? 0 : 750;
      suspects.forEach((s, i) => {
        timers.push(setTimeout(() => s.classList.add("is-checking"), i * gap));
        timers.push(setTimeout(() => {
          s.classList.remove("is-checking");
          const found = s.hasAttribute("data-cause");
          s.classList.add(found ? "is-found" : "is-cleared");
          $("small", s).textContent = found ? t("trace_cause") : t("trace_checked");
          if (found) { result.textContent = t("trace_found"); btn.disabled = false; state = "done"; label(); }
        }, i * gap + (reduceMotion ? 0 : 600)));
      });
    };
    btn.addEventListener("click", run);
    onLang(() => {
      label();
      suspects.forEach(s => { const sm = $("small", s); if (sm.textContent) sm.textContent = s.classList.contains("is-found") ? t("trace_cause") : t("trace_checked"); });
      if (result.textContent) result.textContent = t("trace_found");
    });
    whenVisible(trace, run, 0.5);
  }
})();

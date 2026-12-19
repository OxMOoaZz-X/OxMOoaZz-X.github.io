/* X's terminal. Open with the >_ button or the ` key; Esc closes.
   Commands live in COMMANDS below. Output is always built as text, never from user input as HTML. */

(() => {
  "use strict";
  const term = document.getElementById("term");
  if (!term) return;
  const out = document.getElementById("term-out"), input = document.getElementById("term-input"), chips = document.getElementById("term-chips");
  const lang = () => (window.I18N ? window.I18N.lang : "en");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const onHome = !!document.getElementById("pentest");
  const ROOT = (document.body && document.body.dataset.root) || "";
  const home = (hash) => onHome ? hash : ROOT + "index.html" + hash;

  const L = {
    en: {
      welcome: "Welcome to X's terminal. Type <b>help</b> to see what you can do.\nThere's a flag hidden somewhere on this site.",
      help: [
        ["whoami", "who's behind this site"], ["ls [dir]", "list files: projects, certificates, writeups"],
        ["cat <file>", "read a file: about.txt, contact.txt, robots.txt"], ["cd <dir>", "jump to a section, e.g. cd projects/whatsapp-agent"],
        ["open <name>", "report, nilecare, agent, video, cases, github, linkedin"], ["skills", "the fields I've stepped into"],
        ["lang ar|en", "switch language"], ["hint", "a nudge toward the flag"], ["submit X{...}", "check a flag"],
        ["clear", "clear the screen"], ["exit", "close the terminal"]
      ],
      whoami: "Moaz Alaa El-Deen, aka X\nPenetration tester. CS student at Arab Open University, Cairo.\nJack of all trades, master of one.",
      about: "Curious about how things work, and how they fail.\nPentesting is the main direction. Networking is where I started.\nAI agents, Linux, machine learning: still exploring.",
      contact: "email     moazalaax@gmail.com\nlinkedin  linkedin.com/in/moazalaa-el-deen\ngithub    github.com/OxMOoaZz-X\ndiscord   discord.com/users/1034763845450858558\nhackerone hackerone.com/oxmoaaz-x",
      notFound: c => `command not found: ${c}. Type help.`,
      noFile: f => `cat: ${f}: No such file. Try: ls`,
      denied: "cat: x-files.txt: Permission denied.\nSome files you have to open yourself.",
      noDir: d => `cd: ${d}: No such directory. Try: ls`,
      jumping: d => `Jumping to ${d} ...`,
      opening: n => `Opening ${n} in a new tab ...`,
      openWhat: "open what? report, nilecare, agent, video, cases, github, linkedin",
      emptyWu: "total 0\nNothing yet. Write-ups land here once bugs are fixed and disclosed.",
      hints: ["Hint 1: View the page source. Developers leave notes.", "Hint 2: Robots know more than they should. Try: cat robots.txt", "Hint 3: Some paths in robots.txt are meant to be opened in the browser. Then decode what you find (base64)."],
      hintsDone: "That's all the hints. You've got this.",
      submitUsage: "usage: submit X{...}",
      ok: "Correct. You found the flag. Email me a screenshot: moazalaax@gmail.com",
      no: "Wrong flag. Keep digging.",
      format: "Flags look like X{...}",
      nocrypto: "Open the site over https to check flags.",
      sudo: "Nice try. You're not in the sudoers file.\nThis incident will be reported... to me. Hi.",
      langSet: l => l === "ar" ? "Language: العربية" : "Language: English",
      skills: "skills"
    },
    ar: {
      welcome: "أهلًا بك في terminal الـ X. اكتب <b>help</b> لترى ما يمكنك فعله.\nفيه flag مخبّأ في مكان ما على الموقع.",
      help: [
        ["whoami", "من وراء هذا الموقع"], ["ls [dir]", "عرض الملفات: projects و certificates و writeups"],
        ["cat <file>", "قراءة ملف: about.txt و contact.txt و robots.txt"], ["cd <dir>", "الانتقال لقسم، مثل cd projects/whatsapp-agent"],
        ["open <name>", "report و nilecare و agent و video و cases و github و linkedin"], ["skills", "المجالات التي خطوت فيها"],
        ["lang ar|en", "تغيير اللغة"], ["hint", "تلميح يقرّبك من الـ flag"], ["submit X{...}", "تحقّق من flag"],
        ["clear", "مسح الشاشة"], ["exit", "إغلاق الـ terminal"]
      ],
      whoami: "معاذ علاء الدين، وشهرته X\nمختبِر اختراق، وطالب علوم حاسب في الجامعة العربية المفتوحة، القاهرة.\n\u2066Jack of all trades, master of one.\u2069",
      about: "فضوليّ لأعرف كيف تعمل الأشياء، وكيف تتعطّل.\nاختبار الاختراق هو الاتجاه الأساسي، والشبكات هي البداية.\nوالـ AI agents و Linux وتعلّم الآلة: ما زلت أستكشفها.",
      contact: "email     moazalaax@gmail.com\nlinkedin  linkedin.com/in/moazalaa-el-deen\ngithub    github.com/OxMOoaZz-X\ndiscord   discord.com/users/1034763845450858558\nhackerone hackerone.com/oxmoaaz-x",
      notFound: c => `الأمر غير موجود: ${c}. اكتب help.`,
      noFile: f => `cat: ${f}: الملف غير موجود. جرّب: ls`,
      denied: "cat: x-files.txt: غير مسموح.\nبعض الملفات عليك أن تفتحها بنفسك.",
      noDir: d => `cd: ${d}: المسار غير موجود. جرّب: ls`,
      jumping: d => `الانتقال إلى ${d} ...`,
      opening: n => `فتح ${n} في تبويب جديد ...`,
      openWhat: "تفتح ماذا؟ report و nilecare و agent و video و cases و github و linkedin",
      emptyWu: "total 0\nلا يوجد شيء بعد. الشروحات تُنشر هنا بعد إصلاح الثغرات والإفصاح عنها.",
      hints: ["تلميح 1: افتح الـ source الخاص بالصفحة. المطوّرون يتركون ملاحظات.", "تلميح 2: الروبوتات تعرف أكثر مما ينبغي. جرّب: cat robots.txt", "تلميح 3: بعض المسارات في robots.txt تُفتح في المتصفح. ثم فُك ما تجده (base64)."],
      hintsDone: "انتهت التلميحات. تستطيع.",
      submitUsage: "الاستخدام: submit X{...}",
      ok: "صحيح! وجدت الـ flag. أرسل لي لقطة شاشة على moazalaax@gmail.com",
      no: "flag خاطئ. واصل البحث.",
      format: "الـ flag يكون بالشكل X{...}",
      nocrypto: "افتح الموقع عبر https للتحقق من الـ flag.",
      sudo: "محاولة جيدة. أنت لست ضمن sudoers.\nسيتم الإبلاغ عن هذه الحادثة... لي أنا. أهلًا.",
      langSet: l => l === "ar" ? "اللغة: العربية" : "Language: English",
      skills: "skills"
    }
  };
  const T = () => L[lang()];

  const ROBOTS = "User-agent: *\nAllow: /\n\n# Note to self: keep the X files out of search results.\nDisallow: /x-files.txt";
  const FS = {
    "": ["about.txt", "contact.txt", "robots.txt", "projects/", "certificates/", "writeups/"],
    projects: ["nilecare-pentest/", "whatsapp-agent/", "network-field-work/"],
    certificates: ["ccna-introduction-to-networks", "ccna-switching-routing-wireless", "ccna-enterprise-networking", "cyber-threat-management", "cybersecurity-for-beginners", "pentest-internship-edrak", "grc-fundamentals-hunters404", "python-ai-agents-codemz", "llm-engineering-bootcamp", "in-progress/"],
    "certificates/in-progress": ["ceh", "cyber3rb-web-pentesting-bug-bounty", "pts-penetration-testing-student", "red-teaming-ethical-hacking-bug-hunting"],
    writeups: []
  };
  const SECTIONS = {
    "projects": "#pentest", "projects/nilecare-pentest": "#pentest", "projects/whatsapp-agent": "#agent", "projects/network-field-work": "#field",
    "certificates": "#certificates", "certificates/in-progress": "#certificates", "writeups": "#writeups", "blog": "#writeups", "contact": "#contact", "skills": "#fields", "fields": "#fields", "~": "#top", "": "#top"
  };
  const OPEN = {
    report: "https://github.com/OxMOoaZz-X/nilecare-pentest-report/blob/main/NileCare-Patient-Portal-Pentest-Report.pdf",
    nilecare: "https://github.com/OxMOoaZz-X/nilecare-pentest-report",
    agent: "https://github.com/OxMOoaZz-X/Autonomous-WhatsApp-AI-Agent-for-E-Commerce",
    video: "https://drive.google.com/file/d/1Atw0T73XvtHRigPsknRHNdmlAwBtqwrn/view?usp=drive_link",
    cases: ROOT + "network.html", github: "https://github.com/OxMOoaZz-X", linkedin: "https://www.linkedin.com/in/moazalaa-el-deen"
  };

  const history = []; let hIdx = 0, hintN = 0, greeted = false, lastFocus = null;

  function print(html, cls) {
    const div = document.createElement("div");
    if (cls) div.className = cls;
    if (lang() === "ar" && cls !== "cmdline" && cls !== "raw") div.classList.add("rtl");
    div.innerHTML = html;
    out.appendChild(div);
    out.scrollTop = out.scrollHeight;
  }
  const printText = (s, cls) => print(esc(s), cls);

  const norm = p => p.replace(/^\.\//, "").replace(/^~\/?/, "").replace(/\/+$/, "");

  const COMMANDS = {
    help() {
      const rows = T().help.map(([c, d]) => `<span class="cmd">${esc(c.padEnd(15))}</span><span class="dim">${esc(d)}</span>`).join("\n");
      print(rows, "raw");
    },
    whoami() { printText(T().whoami); },
    ls(args) {
      const p = norm(args[0] || "");
      if (!(p in FS)) return printText(T().noDir(args[0]), "err");
      if (p === "writeups") {
        const posts = window.XPOSTS || [];
        if (!posts.length) return printText(T().emptyWu);
        return print(posts.map(x => `${esc(x.date)}  <a href="${esc(x.url)}">${esc(x.title)}</a>`).join("\n"), "raw");
      }
      print(FS[p].map(f => f.endsWith("/") ? `<span class="dir">${esc(f)}</span>` : esc(f)).join("   "), "raw");
    },
    cat(args) {
      const f = norm(args[0] || "");
      if (!f) return printText("usage: cat <file>", "err");
      if (f === "about.txt") return printText(T().about);
      if (f === "contact.txt") return printText(T().contact, "raw");
      if (f === "robots.txt") return printText(ROBOTS, "raw");
      if (f === "x-files.txt") return printText(T().denied, "err");
      printText(T().noFile(f), "err");
    },
    cd(args) {
      const d = norm(args[0] || "");
      if (!(d in SECTIONS)) return printText(T().noDir(args[0]), "err");
      printText(T().jumping(d || "~"), "dim");
      setTimeout(() => { close(); const h = SECTIONS[d]; if (h === "#top") window.scrollTo({ top: 0, behavior: "smooth" }); else location.href = home(h); }, 350);
    },
    open(args) {
      const n = (args[0] || "").toLowerCase();
      if (!OPEN[n]) return printText(T().openWhat, "err");
      printText(T().opening(n), "dim");
      if (n === "cases") location.href = OPEN[n]; else window.open(OPEN[n], "_blank", "noopener");
    },
    skills() {
      const ids = ["pentest", "network", "web", "linux", "python", "agents", "soc", "ml"];
      const st = { pentest: "focus", network: "worked", web: "built", linux: "using", python: "built", agents: "built", soc: "paused", ml: "next" };
      const t = window.I18N ? window.I18N.t : k => k;
      print(ids.map(id => `${esc(t("fd_" + id + "_l").padEnd(18))}<span class="${st[id] === "paused" || st[id] === "next" ? "dim" : "ok"}">${esc(t("st_" + st[id]))}</span>`).join("\n"), lang() === "ar" ? "" : "raw");
    },
    fields() { COMMANDS.skills(); },
    lang(args) {
      const l = (args[0] || "").toLowerCase();
      if (l !== "ar" && l !== "en") return printText("usage: lang ar | lang en", "err");
      window.I18N && window.I18N.setLang(l);
      printText(T().langSet(l), "ok");
    },
    hint() { const h = T().hints; printText(hintN < h.length ? h[hintN++] : T().hintsDone); },
    async submit(args) {
      const v = args.join(" ");
      if (!v) return printText(T().submitUsage, "err");
      const r = await window.CTF.check(v);
      printText(T()[r] || T().no, r === "ok" ? "ok" : "err");
    },
    sudo() { printText(T().sudo, "err"); },
    echo(args) { printText(args.join(" "), "raw"); },
    date() { printText(new Date().toString(), "raw"); },
    history() { printText(history.map((h, i) => `${String(i + 1).padStart(3)}  ${h}`).join("\n") || "", "raw"); },
    clear() { out.innerHTML = ""; },
    exit() { close(); }
  };
  const NAMES = Object.keys(COMMANDS);

  function run(line) {
    const raw = line.trim();
    print(`<span class="p">x@moaz:~$</span> <span class="cmd">${esc(raw)}</span>`, "cmdline");
    if (!raw) return;
    history.push(raw); hIdx = history.length;
    const [cmd, ...args] = raw.split(/\s+/);
    const fn = COMMANDS[cmd.toLowerCase()];
    if (fn) fn(args); else printText(T().notFound(cmd), "err");
  }

  function open() {
    if (term.classList.contains("is-open")) return;
    lastFocus = document.activeElement;
    term.classList.add("is-open");
    if (!greeted) { print(T().welcome); greeted = true; }
    setTimeout(() => input.focus(), 30);
  }
  function close() {
    term.classList.remove("is-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  ["help", "whoami", "ls projects", "skills", "hint", "clear"].forEach(c => {
    const b = document.createElement("button"); b.type = "button"; b.textContent = c;
    b.addEventListener("click", () => { run(c); input.focus(); });
    chips.appendChild(b);
  });

  input.addEventListener("keydown", e => {
    if (e.key === "Enter") { run(input.value); input.value = ""; }
    else if (e.key === "ArrowUp") { if (hIdx > 0) { hIdx--; input.value = history[hIdx]; } e.preventDefault(); }
    else if (e.key === "ArrowDown") { if (hIdx < history.length - 1) { hIdx++; input.value = history[hIdx]; } else { hIdx = history.length; input.value = ""; } e.preventDefault(); }
    else if (e.key === "Tab") {
      e.preventDefault();
      const v = input.value; const parts = v.split(/\s+/);
      if (parts.length === 1) { const m = NAMES.filter(n => n.startsWith(parts[0])); if (m.length === 1) input.value = m[0] + " "; else if (m.length) printText(m.join("   "), "raw"); }
      else { const last = parts.pop(); const pool = [...FS[""], ...FS.projects.map(p => "projects/" + p), "about.txt", ...Object.keys(OPEN)]; const m = pool.filter(n => n.startsWith(last)); if (m.length === 1) input.value = [...parts, m[0]].join(" "); else if (m.length) printText(m.join("   "), "raw"); }
    }
    else if (e.key === "Escape") close();
  });
  document.querySelectorAll("[data-open-terminal]").forEach(b => b.addEventListener("click", open));
  document.getElementById("term-close").addEventListener("click", close);
  document.addEventListener("keydown", e => {
    const tag = (e.target.tagName || "").toLowerCase();
    const typing = tag === "input" || tag === "textarea" || e.target.isContentEditable;
    if (e.key === "`" && (!typing || e.target === input)) { e.preventDefault(); term.classList.contains("is-open") ? close() : open(); }
    else if (e.key === "Escape" && term.classList.contains("is-open")) close();
  });
})();

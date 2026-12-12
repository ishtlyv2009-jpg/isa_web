(() => {
  const page = document.body.dataset.page || "home";
  // Resolve console destinations from script.js at the site root.
  const siteRoot = new URL(".", document.currentScript.src);

  const PATHS = {
    home: "~",
    about: "~/about",
    projects: "~/projects",
    project_1: "~/project_1",
    project_2: "~/project_2",
    project_3: "~/project_3",
  };

  const HREFS = {
    home: "classic.html",
    about: "html/about.html",
    projects: "html/projects.html",
    project_1: "html/project_1.html",
    project_2: "html/project_2.html",
    project_3: "html/project_3.html",
  };

  // EDIT TEXT: Page descriptions shown by the console's ls command.
  const LABELS = {
    home: "landing page",
    about: "who I am",
    projects: "project index",
    project_1: "Building Logic Gates",
    project_2: "Hour of AI",
    project_3: "Robotics",
  };

  const PARENT = {
    home: "home",
    about: "home",
    projects: "home",
    project_1: "projects",
    project_2: "projects",
    project_3: "projects",
  };

  const ALIAS = {
    home: "home",
    index: "home",
    "index.html": "home",
    about: "about",
    "about.html": "about",
    projects: "projects",
    "projects.html": "projects",
    project_1: "project_1",
    "project_1.html": "project_1",
    "project-1": "project_1",
    project1: "project_1",
    logic: "project_1",
    gates: "project_1",
    "logic-gates": "project_1",
    logic_gates: "project_1",
    project_2: "project_2",
    "project_2.html": "project_2",
    "project-2": "project_2",
    project2: "project_2",
    hour: "project_2",
    ai: "project_2",
    "hour-of-ai": "project_2",
    hour_of_ai: "project_2",
    project_3: "project_3",
    "project_3.html": "project_3",
    "project-3": "project_3",
    project3: "project_3",
    robot: "project_3",
    robotics: "project_3",
  };

  // EDIT TEXT: Resume command names and descriptions shown in help.
  const RESUME_COMMANDS = {
    help: "show available commands",
    whoami: "meet Isa",
    education: "view education",
    skills: "view technical skills",
    achievements: "view academic results and exploration badges",
    experience: "view club leadership",
    projects: "open SITE 1101 project links",
    contact: "find Isa on GitHub",
  };
  const SHELL_COMMANDS = {
    ls: "list pages",
    pwd: "show the current path",
    "cd <page>": "open a page (also open <page>)",
    clear: "clear the screen",
    secret: "look for an Easter egg",
    reset: "show how to reset exploration",
    "reset confirm": "reset XP and badges",
    exit: "close the console (also quit or close)",
  };
  const MAIN_COMMANDS = Object.keys(RESUME_COMMANDS);
  const COMMANDS = [...MAIN_COMMANDS, "ls", "pwd", "cd", "open", "clear", "secret", "reset", "exit", "quit", "close"];
  const PROJECTS = ["project_1", "project_2", "project_3"];
  const PROGRESS_KEY = "isa-portfolio-progress-v1";
  const XP_PER_COMMAND = 10;
  const BADGES = [
    ["ADA Student", (progress) => ["education", "skills"].every((name) => progress.commands.includes(name))],
    ["Beyond the Classroom", (progress) => ["achievements", "experience"].every((name) => progress.commands.includes(name))],
    ["SITE 1101 Field Notes", (progress) => PROJECTS.every((name) => progress.visits.includes(name))],
    ["Bonus Gate", (progress) => progress.secret],
    ["Portfolio Explorer", (progress) => MAIN_COMMANDS.every((name) => progress.commands.includes(name))],
  ];

  function readProgress() {
    let saved;
    try {
      saved = JSON.parse(localStorage.getItem(PROGRESS_KEY));
    } catch {
      // Keep the terminal usable if storage is unavailable.
    }
    return {
      commands: MAIN_COMMANDS.filter((name) => Array.isArray(saved?.commands) && saved.commands.includes(name)),
      visits: PROJECTS.filter((name) => Array.isArray(saved?.visits) && saved.visits.includes(name)),
      secret: saved?.secret === true,
    };
  }

  let progress = readProgress();
  function saveProgress() {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // Progress remains available in memory on this page.
    }
    renderProgress();
  }

  function unlockedBadges() {
    return BADGES.filter(([, unlocked]) => unlocked(progress)).map(([name]) => name);
  }

  function updateProgress(change) {
    const previous = unlockedBadges();
    change();
    saveProgress();
    return unlockedBadges().filter((name) => !previous.includes(name));
  }

  function recordProjectVisit() {
    if (PROJECTS.includes(page) && !progress.visits.includes(page)) {
      progress.visits.push(page);
      saveProgress();
    }
  }
  const PAGES = Object.keys(PATHS);

  const launcherWrap = document.createElement("div");
  launcherWrap.className = "console-launcher-wrap";

  const launcher = document.createElement("button");
  launcher.className = "console-launcher";
  launcher.type = "button";
  launcher.setAttribute("aria-haspopup", "dialog");
  launcher.setAttribute("aria-expanded", "false");
  // EDIT TEXT: Console button, first-use hint, and dialog labels.
  launcher.innerHTML = `&gt;_ console <kbd>\`</kbd>`;

  const consoleHint = document.createElement("span");
  consoleHint.className = "console-hint";
  consoleHint.setAttribute("aria-hidden", "true");
  consoleHint.innerHTML = 'try it :) <span>↑</span>';
  launcherWrap.append(launcher, consoleHint);

  const overlay = document.createElement("div");
  overlay.className = "console-overlay";
  overlay.hidden = true;
  overlay.innerHTML = `
    <div class="console-window" role="dialog" aria-modal="true" aria-labelledby="console-title">
      <div class="console-bar">
        <span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>
        <span id="console-title">isa@portfolio · interactive resume</span>
        <button class="console-close" type="button">esc</button>
      </div>
      <div class="console-progress">
        <label for="portfolio-progress">Resume explored</label>
        <progress id="portfolio-progress" value="0"></progress>
        <span class="console-score" role="status"></span>
      </div>
      <div class="console-suggestions" role="group" aria-label="Suggested commands"></div>
      <div class="console-log" role="log" aria-label="Console output" tabindex="0"></div>
      <form class="console-form">
        <label class="prompt" for="console-input"></label>
        <span class="console-entry">
          <input id="console-input" name="command" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder=" " aria-label="Console command">
          <span class="console-cursor" aria-hidden="true"></span>
        </span>
        <button class="console-run" type="submit">Run</button>
      </form>
    </div>
  `;

  const nav = document.querySelector(".site-nav");
  if (nav) nav.append(launcherWrap);
  else document.body.append(launcherWrap);
  document.body.append(overlay);

  const hintStorageKey = "portfolio-console-opened";
  function hideSeenConsoleHint() {
    try {
      if (sessionStorage.getItem(hintStorageKey)) consoleHint.hidden = true;
    } catch {
      // Storage can be unavailable when opening pages directly from disk.
    }
  }
  hideSeenConsoleHint();
  window.addEventListener("pageshow", hideSeenConsoleHint);

  const dialog = overlay.querySelector(".console-window");
  const log = overlay.querySelector(".console-log");
  const form = overlay.querySelector("form");
  const input = overlay.querySelector("input");
  const promptLabel = overlay.querySelector(".prompt");
  const closeBtn = overlay.querySelector(".console-close");
  const meter = overlay.querySelector("progress");
  const score = overlay.querySelector(".console-score");
  const suggestions = overlay.querySelector(".console-suggestions");
  for (const command of [...MAIN_COMMANDS, "reset"]) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = command;
    button.addEventListener("click", () => {
      if (!navigating) run(command);
    });
    suggestions.append(button);
  }

  function renderProgress() {
    meter.max = MAIN_COMMANDS.length;
    meter.value = progress.commands.length;
    score.textContent = `${progress.commands.length}/${MAIN_COMMANDS.length} · ${progress.commands.length * XP_PER_COMMAND} XP`;
  }

  renderProgress();
  recordProjectVisit();
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    progress = readProgress();
    recordProjectVisit();
    renderProgress();
    navigating = false;
    input.disabled = false;
    if (!overlay.hidden) closeConsole();
  });
  window.addEventListener("storage", (event) => {
    if (event.key !== PROGRESS_KEY && event.key !== null) return;
    progress = readProgress();
    renderProgress();
  });
  const chrome = () => document.querySelectorAll(".skip-link, .status-bar, .bar, main, .site-footer");

  let history = [];
  let histIndex = -1;
  let booted = false;
  let navigating = false;
  let lastFocus = null;

  function promptText() {
    // EDIT TEXT: Console prompt prefix.
    return `isa@portfolio:${PATHS[page]}$`;
  }

  function setPrompt() {
    promptLabel.textContent = promptText();
  }

  function line(parts) {
    const row = document.createElement("div");
    row.className = "console-line";
    parts.forEach((part) => {
      const span = document.createElement("span");
      if (part.cls) span.className = part.cls;
      span.textContent = part.text;
      row.append(span);
    });
    log.append(row);
    log.scrollTop = log.scrollHeight;
  }

  function print(text, cls) {
    String(text).split("\n").forEach((textLine) => {
      line([{ text: textLine, cls }]);
    });
  }

  function echo(command) {
    line([
      { text: promptText() + " ", cls: "prompt" },
      { text: command, cls: "console-typed" },
    ]);
  }

  function openConsole() {
    consoleHint.hidden = true;
    try {
      sessionStorage.setItem(hintStorageKey, "true");
    } catch {
      // The hint stays hidden on this page even without storage.
    }
    lastFocus = document.activeElement;
    overlay.hidden = false;
    launcher.setAttribute("aria-expanded", "true");
    document.body.classList.add("console-open");
    chrome().forEach((el) => {
      el.inert = true;
    });
    if (!booted) {
      booted = true;
      // EDIT TEXT: Console welcome messages.
      print("isa portfolio shell", "amber");
      print("Run a suggestion or type help. Each new resume command earns 10 XP.", "info");
      print("");
    }
    setPrompt();
    if (window.matchMedia("(pointer: coarse)").matches) closeBtn.focus();
    else input.focus();
  }

  function closeConsole() {
    overlay.hidden = true;
    launcher.setAttribute("aria-expanded", "false");
    document.body.classList.remove("console-open");
    chrome().forEach((el) => {
      el.inert = false;
    });
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  function go(key) {
    // EDIT TEXT: Console navigation messages.
    if (!key || !HREFS[key]) {
      print("cd: no such page", "err");
      print("try: home, about, projects, project_1, project_2, project_3", "info");
      return;
    }
    if (key === page) {
      print(`${tr("already in")} ${PATHS[key]}`, "info");
      return;
    }
    print(`${tr("opening")} ${PATHS[key]} …`, "ok");
    navigating = true;
    input.disabled = true;
    window.setTimeout(() => {
      window.location.href = new URL(HREFS[key], siteRoot).href;
    }, window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 280);
  }

  function resolve(raw) {
    let path = raw.trim();
    if (!path || path === "~" || path === "/" || path === "home") return "home";
    const projectMatch = path.match(/^project\s+([123])$/i);
    if (projectMatch) path = `project_${projectMatch[1]}`;

    let start = page;
    let parts;
    if (path.startsWith("~/")) {
      start = "home";
      parts = path.slice(2).split("/");
    } else if (path.startsWith("/")) {
      start = "home";
      parts = path.slice(1).split("/");
    } else {
      parts = path.split("/");
    }

    let current = start;
    for (const part of parts) {
      if (!part || part === ".") continue;
      if (part === "..") {
        current = PARENT[current] || "home";
        continue;
      }
      const name = part.toLowerCase();
      if (!Object.hasOwn(ALIAS, name)) return null;
      current = ALIAS[name];
    }
    return current;
  }

  function run(raw) {
    const cleaned = raw.trim().replace(/^\$\s*/, "");
    if (!cleaned) {
      echo("");
      return;
    }
    echo(cleaned);
    history.push(cleaned);
    histIndex = history.length;

    const pieces = cleaned.split(/\s+/);
    const cmd = pieces[0].toLowerCase();
    const args = pieces.slice(1);

    if (!COMMANDS.includes(cmd) && Object.hasOwn(ALIAS, cmd) && args.length === 0) {
      go(ALIAS[cmd]);
      return;
    }

    if (args.length && !["cd", "open", "reset"].includes(cmd) && COMMANDS.includes(cmd)) {
      print(`${tr("Try")} ${cmd} ${tr("without arguments.")}`, "err");
      return;
    }

    const discoveries = [];
    if (MAIN_COMMANDS.includes(cmd) && !progress.commands.includes(cmd)) {
      discoveries.push(...updateProgress(() => progress.commands.push(cmd)));
    }

    // EDIT TEXT: Console help, resume details, and command output.
    switch (cmd) {
      case "help":
        for (const [name, description] of Object.entries({ ...RESUME_COMMANDS, ...SHELL_COMMANDS })) {
          print(`${name.padEnd(15)} ${tr(description)}`, "info");
        }
        print("Try cd project_1 or type a page shortcut such as home or robotics.", "amber");
        break;
      case "ls":
        PAGES.forEach((key) => {
          print(`${key.padEnd(12, " ")} ${tr(LABELS[key])}`);
        });
        break;
      case "pwd":
        print(PATHS[page], "ok");
        break;
      case "whoami":
        print("Isa Hatamzade · first-year Information Technology student at ADA University.", "ok");
        print("I work on digital logic, coding outreach, and robotics.");
        break;
      case "education":
        print("ADA University · BS in Information Technology", "ok");
        break;
      case "skills":
        showSkills();
        break;
      case "achievements":
        print("SAT 1490 · TOEFL 100", "ok");
        print("Exploration badges", "amber");
        for (const [name, unlocked] of BADGES) {
          print(`${tr(unlocked(progress) ? "Unlocked" : "Locked")} · ${tr(name)}`);
        }
        break;
      case "experience":
        print("Co-founder and Vice President · ADA FinTech Club", "ok");
        break;
      case "projects":
        print("SITE 1101 projects", "amber");
        for (const key of PROJECTS) printLink(LABELS[key], new URL(HREFS[key], siteRoot));
        break;
      case "contact":
        printLink("GitHub · ishtlyv2009-jpg", "https://github.com/ishtlyv2009-jpg");
        break;
      case "secret":
        if (!progress.secret) discoveries.push(...updateProgress(() => { progress.secret = true; }));
        print("Bonus circuit found: 1 XOR 1 = 0. Even the Easter egg turns its LED off.", "amber");
        break;
      case "reset":
        if (args.join(" ") === "confirm") {
          progress = { commands: [], visits: [], secret: false };
          saveProgress();
          print("Exploration reset. Try help to start again.", "ok");
        } else {
          print("Type reset confirm to clear saved XP, project visits, and badges.", "info");
        }
        break;
      case "clear":
        log.replaceChildren();
        break;
      case "exit":
      case "quit":
      case "close":
        closeConsole();
        break;
      case "cd":
      case "open": {
        if (args.length > 1 && !/^project$/i.test(args[0])) {
          print("cd: too many arguments", "err");
          break;
        }
        const target = resolve(args.join(" "));
        if (!target) {
          print(`${tr("cd: no such page")}: ${args.join(" ")}`, "err");
          print("try: home, about, projects, project_1, project_2, project_3", "info");
          break;
        }
        go(target);
        break;
      }
      default:
        print(`${tr("command not found")}: ${cmd}`, "err");
        print("Type help or choose a suggested command.", "info");
    }
    discoveries.forEach((name) => print(`${tr("Badge unlocked")} · ${tr(name)}`, "amber"));
  }

  function printLink(label, href) {
    const row = document.createElement("div");
    const link = document.createElement("a");
    link.href = href;
    link.textContent = label;
    row.append(link);
    log.append(row);
    log.scrollTop = log.scrollHeight;
  }

  function showSkills() {
    // EDIT TEXT: Skill cards describe work shown on the portfolio.
    const skills = [
      ["Web development", "HTML, CSS, JavaScript, and Git"],
      ["Digital logic", "Transistor circuits and truth tables"],
      ["LEGO robotics", "Color sensing and proportional motor control"],
    ];
    const cards = document.createElement("ul");
    cards.className = "console-skills";
    for (const [name, detail] of skills) {
      const card = document.createElement("li");
      const heading = document.createElement("strong");
      heading.textContent = name;
      card.append(heading, detail);
      cards.append(card);
    }
    log.append(cards);
    log.scrollTop = log.scrollHeight;
  }

  function complete(value) {
    const endsWithSpace = value.endsWith(" ") && value.trim().length > 0;
    const tokens = value.trim().split(/\s+/);
    let pool;
    let token;

    if (!value.trim() || (!value.includes(" ") && !endsWithSpace)) {
      pool = [...new Set([...COMMANDS, ...PAGES])];
      token = value.trim();
    } else if (tokens[0].toLowerCase() === "cd" || tokens[0].toLowerCase() === "open") {
      pool = PAGES;
      token = endsWithSpace ? "" : tokens.slice(1).join(" ");
      if (tokens.length > 2 && !endsWithSpace) return value;
    } else {
      return value;
    }

    const hits = pool.filter((item) => item.startsWith(token));
    if (!hits.length) return value;
    const prefix = hits.reduce((shared, item) => {
      let next = shared;
      while (!item.startsWith(next)) next = next.slice(0, -1);
      return next;
    }, hits[0]);

    if (hits.length > 1 && prefix === token) {
      print(hits.join("   "), "info");
      return value;
    }

    const completed = prefix + (hits.length === 1 ? " " : "");
    if (!value.trim() || (!value.includes(" ") && !endsWithSpace)) return completed;
    return `${tokens[0]} ${completed}`;
  }

  launcher.addEventListener("click", () => {
    if (overlay.hidden) openConsole();
    else closeConsole();
  });

  closeBtn.addEventListener("click", closeConsole);

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeConsole();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (navigating) return;
    const value = input.value;
    input.value = "";
    run(value);
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "Tab" && !event.shiftKey && input.value.trim()) {
      const completed = complete(input.value);
      if (completed !== input.value) {
        event.preventDefault();
        input.value = completed;
      }
      return;
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (!history.length) return;
      histIndex = Math.max(0, histIndex - 1);
      input.value = history[histIndex] || "";
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (!history.length) return;
      histIndex = Math.min(history.length, histIndex + 1);
      input.value = history[histIndex] || "";
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Tab" && !overlay.hidden) {
      const focusable = [...dialog.querySelectorAll('button:not(:disabled), a[href], input:not(:disabled), [tabindex="0"]')];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if ((event.shiftKey && document.activeElement === first) || (!event.shiftKey && document.activeElement === last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    }
    if (event.key === "Escape" && !overlay.hidden) {
      event.preventDefault();
      closeConsole();
      return;
    }
    if (event.key === "`" && !event.metaKey && !event.ctrlKey && !event.altKey) {
      event.preventDefault();
      if (overlay.hidden) openConsole();
      else closeConsole();
    }
  });

  const gateLab = document.querySelector("#gate-lab");
  if (gateLab) {
    let a = 0;
    let b = 0;
    const buttonA = gateLab.querySelector('[data-bit="a"]');
    const buttonB = gateLab.querySelector('[data-bit="b"]');
    const outs = {
      not: gateLab.querySelector('[data-out="not"]'),
      and: gateLab.querySelector('[data-out="and"]'),
      or: gateLab.querySelector('[data-out="or"]'),
      xor: gateLab.querySelector('[data-out="xor"]'),
    };

    function renderGates() {
      const values = {
        not: a ? 0 : 1,
        and: a && b ? 1 : 0,
        or: a || b ? 1 : 0,
        xor: a ^ b,
      };
      // EDIT TEXT: Live labels on the gate lab buttons.
      buttonA.textContent = `A = ${a}`;
      buttonB.textContent = `B = ${b}`;
      buttonA.setAttribute("aria-pressed", a ? "true" : "false");
      buttonB.setAttribute("aria-pressed", b ? "true" : "false");
      Object.entries(values).forEach(([key, value]) => {
        outs[key].textContent = String(value);
        outs[key].classList.toggle("on", value === 1);
      });
    }

    buttonA.addEventListener("click", () => {
      a = a ? 0 : 1;
      renderGates();
    });
    buttonB.addEventListener("click", () => {
      b = b ? 0 : 1;
      renderGates();
    });
    renderGates();
  }

  const aiLab = document.querySelector("#ai-lab");
  if (aiLab) {
    const tech = new Set(["robot", "circuit", "sensor", "gate", "model"]);
    const out = aiLab.querySelector("[data-ai-out]");
    aiLab.querySelectorAll("[data-word]").forEach((button) => {
      button.addEventListener("click", () => {
        aiLab.querySelectorAll("[data-word]").forEach((item) => {
          item.setAttribute("aria-pressed", item === button ? "true" : "false");
        });
        const word = button.dataset.word;
        // EDIT TEXT: Labels shown after a word is clicked.
        const label = tech.has(word) ? "TECH" : "OTHER";
        out.textContent = `${tr(word)} → ${tr(label)}`;
      });
    });
  }

  const robotLab = document.querySelector("#robot-lab");
  if (robotLab) {
    const target = 35;
    const gain = 0.9;
    const baseSpeed = 10;
    const frames = [25, 35, 45].flatMap((light) => {
      const turn = (target - light) * gain;
      // EDIT TEXT: Messages shown as the robot lab steps through the loop.
      return [
        { step: "sense", text: `${tr("Port 3 measures reflected light at")} ${light}.` },
        { step: "decide", text: `${tr("Turn correction")} = (${target} − ${light}) × ${gain} = ${turn}.` },
        { step: "act", text: `${tr("Motor B speed")} ${baseSpeed - turn}. ${tr("Motor C speed")} ${baseSpeed + turn}.` },
      ];
    });
    let index = 0;
    const steps = robotLab.querySelectorAll("[data-step]");
    const logLine = robotLab.querySelector("[data-robot-log]");
    robotLab.querySelector("#robot-tick").addEventListener("click", () => {
      const frame = frames[index % frames.length];
      steps.forEach((step) => {
        step.classList.toggle("active", step.dataset.step === frame.step);
      });
      logLine.textContent = `${tr(frame.step)}: ${frame.text}`;
      index += 1;
    });
  }

  document.getElementById("open-console-hero")?.addEventListener("click", openConsole);

  setPrompt();
})();

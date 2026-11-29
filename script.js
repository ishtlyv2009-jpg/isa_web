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
    home: "index.html",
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

  const COMMANDS = ["help", "ls", "pwd", "whoami", "cd", "clear", "exit"];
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
        <span id="console-title">bash — isa@portfolio</span>
        <button class="console-close" type="button">esc</button>
      </div>
      <div class="console-log" aria-live="polite"></div>
      <form class="console-form">
        <label class="prompt" for="console-input"></label>
        <input id="console-input" name="command" autocomplete="off" spellcheck="false" aria-label="Console command">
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
  const chrome = () => document.querySelectorAll(".status-bar, .site-header, main, .site-footer");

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
      { text: command },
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
      print("isa portfolio shell 1.0", "amber");
      print("type help, or try:  cd project_1", "info");
      print("");
    }
    setPrompt();
    input.focus();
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
      print(`already in ${PATHS[key]}`, "info");
      return;
    }
    print(`opening ${PATHS[key]} …`, "ok");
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
      const next = ALIAS[part.toLowerCase()];
      if (!next) return null;
      current = next;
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

    if (ALIAS[cmd] && args.length === 0) {
      go(ALIAS[cmd]);
      return;
    }

    // EDIT TEXT: Console help, command output, and error messages.
    switch (cmd) {
      case "help":
        print("help          show this list", "info");
        print("ls            list pages", "info");
        print("pwd           print the current path", "info");
        print("whoami        print the name on the header", "info");
        print("cd <page>     open a page", "info");
        print("clear         clear the screen", "info");
        print("exit          close the console", "info");
        print("", "info");
        print("pages: home  about  projects  project_1  project_2  project_3", "amber");
        break;
      case "ls":
        PAGES.forEach((key) => {
          print(`${key.padEnd(12, " ")} ${LABELS[key]}`);
        });
        break;
      case "pwd":
        print(PATHS[page], "ok");
        break;
      case "whoami":
        print("Isa Hatamzade", "ok");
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
          print(`cd: no such page: ${args.join(" ")}`, "err");
          print("try: home, about, projects, project_1, project_2, project_3", "info");
          break;
        }
        go(target);
        break;
      }
      default:
        print(`command not found: ${cmd}`, "err");
        print("type help", "info");
    }
  }

  function complete(value) {
    const endsWithSpace = value.endsWith(" ") && value.trim().length > 0;
    const tokens = value.trim().split(/\s+/);
    let pool;
    let token;

    if (!value.trim() || (!value.includes(" ") && !endsWithSpace)) {
      pool = [...COMMANDS, ...PAGES];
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
    if (event.key === "Tab") {
      event.preventDefault();
      input.value = complete(input.value);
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
        // EDIT TEXT: Prediction labels and explanation shown after a word is clicked.
        const label = tech.has(word) ? "TECH" : "OTHER";
        out.textContent = `${word}  →  ${label}. This toy model only checks a word list. A real Hour of AI model learns patterns from many examples, then gets tested on new ones.`;
      });
    });
  }

  const robotLab = document.querySelector("#robot-lab");
  if (robotLab) {
    // EDIT TEXT: Messages shown as the robot lab steps through the loop.
    const script = [
      { step: "sense", text: "range finder reads 28 cm. the path is clear." },
      { step: "decide", text: "rule: if distance > 15 cm, drive forward." },
      { step: "act", text: "both motors set to forward." },
      { step: "sense", text: "range finder reads 9 cm. something is close." },
      { step: "decide", text: "rule: if distance < 15 cm, pivot right." },
      { step: "act", text: "left motor forward, right motor stopped." },
    ];
    let index = 0;
    const steps = robotLab.querySelectorAll("[data-step]");
    const logLine = robotLab.querySelector("[data-robot-log]");
    robotLab.querySelector("#robot-tick").addEventListener("click", () => {
      const frame = script[index % script.length];
      steps.forEach((step) => {
        step.classList.toggle("active", step.dataset.step === frame.step);
      });
      logLine.textContent = `${frame.step}: ${frame.text}`;
      index += 1;
    });
  }

  document.getElementById("open-console-hero")?.addEventListener("click", openConsole);

  setPrompt();
})();

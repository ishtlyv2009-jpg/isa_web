const $ = (s) => document.querySelector(s),
  main = $("main"),
  foot = $("footer"),
  modal = $("dialog");
const titles = [
  "System Boot",
  "Meet Isa",
  "Academic Journey",
  "Skill Laboratory",
  "Building Logic Gates",
  "Hour of AI",
  "Robotics",
  "Future Vision",
  "The System Glitch",
  "Mission Complete",
];
const objectives = [
  "Welcome to ISA OS. Let's explore the person behind the code.",
  "Welcome, explorer. Inspect all four objects at Isa’s desk.",
  "Walk me to stop 04. Use ← →, A/D or tap the next stop.",
  "Connect all eight skills to open the lab elevator.",
  "We built gates with transistors and LEDs. Solve three switch puzzles to power the classroom.",
  "Open all four laptops from our Ramani school visit, then teach a classifier.",
  "One LEGO program, two routes. Start a lap and keep reflected light near 35.",
  "Explore three interests on the skyline. The future is still compiling.",
  "Collect three mint fragments, dodge red blocks and reach the switch.",
  "Thanks for exploring Isa’s world. You can revisit any chapter on the map.",
];
const key = "isa-os-v1",
  num = (i) => String(i).padStart(2, "0");
let state,
  n,
  frame,
  audio,
  timer,
  stash = () => {};
function fresh() {
  return {
    at: 0,
    max: 0,
    seen: {},
    done: {},
  };
}
function restore() {
  try {
    state = JSON.parse(localStorage.getItem(key));
  } catch {}
  state ??= fresh();
  // Older saves could reach Mission Complete via Skip.
  if (!state.done[8]) {
    delete state.done[9];
    state.max = Math.min(state.max, 8);
    state.at = Math.min(state.at, 8);
  }
}
restore();
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {}
}
function beep(hz = 550) {
  if (!state.sound || !window.AudioContext) return;
  audio ??= new AudioContext();
  const osc = audio.createOscillator(),
    gain = audio.createGain();
  osc.frequency.value = hz;
  gain.gain.value = 0.045;
  gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.16);
  osc.connect(gain).connect(audio.destination);
  osc.start();
  osc.stop(audio.currentTime + 0.17);
}
function sound() {
  $("#sound span").textContent = tr(state.sound ? "Sound on" : "Sound off");
  $("#sound").ariaLabel = tr($("#sound span").textContent);
  $("#waves").setAttribute(
    "d",
    state.sound ? "M14 6q4 4 0 8M17 3q5 7 0 14" : "M14 8l5 5m0-5-5 5",
  );
}
$("#sound").onclick = () => {
  state.sound = !state.sound;
  sound();
  save();
  beep();
};
const byte = '<img class="byte" src="images/byte.svg" alt="BYTE">';
const classic = '<a href="classic.html">Standard portfolio</a>';
window.addEventListener("pagehide", () => stash());
let stream;
function stop() {
  stream?.dispose();
  stream = null;
  main.classList.remove("reading");
  stash();
  stash = () => {};
  cancelAnimationFrame(frame);
  clearInterval(timer);
  $("#boot")?.remove();
  window.scrollTo(0, 0);
}
function landing() {
  history.replaceState(null, "", location.pathname + location.search);
  $("#standard").href = "classic.html";
  stop();
  n = -1;
  document.body.className = "";
  skyline(false);
  sound();
  main.innerHTML = `<section class="hero"><div class="tag">The digital journey</div>
 <svg class="logo" viewBox="0 0 49 9" role="img" aria-label="ISA OS" shape-rendering="crispEdges">
 <defs><path id="S" d="M1 0H8V2H2V3.5H7V4.5H8V8H7V9H0V7H6V5.5H1V4.5H0V1H1Z"/></defs>
 <g fill="#f0faff"><path d="M0 0H6V2H4V7H6V9H0V7H2V2H0Z"/><use href="#S" x="7.5"/><path fill-rule="evenodd" d="M17 9V1H18V0H24V1H25V9H23V6H19V9ZM19 2V4H23V2Z"/></g>
 <g fill="#50ffdc"><path fill-rule="evenodd" d="M31 1H32V0H38V1H39V8H38V9H32V8H31ZM33 2V7H37V2Z"/><use href="#S" x="40.5"/></g></svg>
 <h1>ISA HATAMZADE</h1><p>Information Technology Student<br>ADA University · Baku, Azerbaijan</p>
 <div class="row"><button id="start" class="primary">▶ &nbsp;${state.max ? "Resume journey" : "Start your journey"}</button>${classic}</div>
 ${state.max ? '<button class="plain" id="restart">↻ Restart journey</button>' : ""}</section>
 <div class="pilot"><div>BYTE</div>${byte}</div>`;
  foot.innerHTML =
    '<span>ISA OS &nbsp; v1.0</span><span class="extra">✦ &nbsp; Baku, AZ &nbsp; / &nbsp; 40.41° N &nbsp; 49.87° E</span><span>00 — 09 &nbsp; / &nbsp; 10 chapters</span>';
  $("#start").onclick = () => (state.max ? go(state.at) : boot());
  if ($("#restart")) $("#restart").onclick = restart;
}
function restart() {
  if (confirm(tr("Restart from chapter 00 and clear Journey progress?"))) {
    stash = () => {};
    stream?.dispose();
    stream = null;
    clearLabs();
    state = { ...fresh(), sound: state.sound };
    save();
    modal.close();
    boot();
  }
}
function boot() {
  go(0);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const lines = [
    "Initializing ISA OS...",
    "Loading personal database...",
    "Connecting to ADA University...",
    "Loading engineering projects...",
    "Establishing connection...",
    "Access granted.",
  ];
  document.body.insertAdjacentHTML(
    "beforeend",
    '<div id="boot"><div></div><button>Skip intro →</button></div>',
  );
  const finish = () => {
    clearInterval(timer);
    $("#boot").remove();
  };
  $("#boot button").onclick = finish;
  timer = setInterval(() => {
    if (!lines.length) return finish();
    $("#boot div").textContent += "> " + tr(lines.shift()) + "\n";
    beep();
  }, 260);
}
$("#home").onclick = (e) => {
  e.preventDefault();
  landing();
};
document.querySelector(".modes a").onclick = (e) => {
  e.preventDefault();
  if (n < 0) $("#start").click();
};
function popup(content) {
  modal.innerHTML =
    '<button onclick="this.parentElement.close()">Close ×</button>' + content;
  modal.showModal();
}
modal.onclose = () => {
  if (!modal.open) modal.replaceChildren();
};
$("#map").onclick = () =>
  popup(
    titles
      .map(
        (t, i) =>
          `<button ${i > state.max ? "disabled" : ""} onclick="modal.close();go(${i})">${num(i)} · ${tr(t)}<b>${i > state.max ? "Locked" : state.done[i] ? "✓" : i === n ? "Here" : i < state.max ? "Skipped" : "Open"}</b></button>`,
      )
      .join("") + '<button onclick="restart()">Restart journey</button>',
  );
const awards = {
  4: "Logic Engineer · 100 XP",
  5: "AI Explorer · 150 XP",
  6: "Robotics Engineer · 200 XP",
};
function complete() {
  if (!state.done[n]) {
    state.done[n] = true;
    save();
    beep(880);
    document.body.className = "play happy";
  }
  navigation();
}
function points() {
  return [4, 5, 6].reduce(
    (sum, i) => sum + (state.done[i] ? (i - 2) * 50 : 0),
    0,
  );
}
function navigation() {
  const next = [
    "Enter the system",
    "Continue to my journey",
    "Continue",
    "Take elevator",
    "Continue",
    "Continue",
    "Continue",
    "Final challenge",
    "Continue",
    "Title screen",
  ][n];
  foot.innerHTML = `<button onclick="n?go(n-1):landing()">← Previous</button>
 <span>${num(n)} / 09 &nbsp; <progress max="10" value="${Object.keys(state.done).length}" aria-label="Journey progress"></progress> &nbsp; ${Object.keys(state.done).length} ✓ · ${points()} XP</span>
 ${!state.done[n] && n && n !== 8 ? '<button onclick="go(n+1)">Skip challenge →</button>' : ""}
 <button class="primary" ${n && !state.done[n] ? "disabled" : ""} onclick="advance()">${next} →</button>`;
  $(".reward").textContent = state.done[n]
    ? awards[n] || "✓ Checkpoint complete"
    : "";
}
function advance() {
  if (n === 9) return landing();
  if (n === 3 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    if (document.startViewTransition) {
      $("footer .primary").disabled = true;
      document.startViewTransition(() => go(4));
      return;
    }
  }
  if (!n) complete();
  go(n + 1);
}
function showProjects(start) {
  main.classList.add("reading");
  main.innerHTML = '<div id="projects"></div>';

  stream = mountProjects($("#projects"), {
    start: start - 4,
    awards,
    earned: state.done,
    onStage(index) {
      n = index + 4;
      state.max = Math.max(state.max, n);
      document.body.dataset.chapter = n;
      $("#standard").href = "classic.html#" + projectIds[index];
      state.at = n;
      save();
      projectFooter();
    },
    onWin(index) {
      if (!state.done[index + 4]) {
        state.done[index + 4] = true;
        save();
        beep(880);
      }
      projectFooter();
    },
  });
}
function projectFooter() {
  foot.innerHTML = `<button onclick="go(n-1)">← Previous</button>
 <span>${num(n)} / 09 &nbsp; <progress max="10" value="${Object.keys(state.done).length}" aria-label="Journey progress"></progress> · ${points()} XP</span>
 <button class="primary" onclick="go(n+1)">${n === 6 ? tr("Future Vision") : tr("Continue")} →</button>`;
}
function go(i) {
  if (i === 9 && !state.done[8]) i = 8;
  if (stream && i >= 4 && i <= 6) {
    stream.jump(i - 4);
    return;
  }
  stop();
  n = i;
  sound();
  history.replaceState(null, "", "#resume");
  $("#standard").href = i >= 1 && i <= 7 ? "html/about.html" : "classic.html";
  state.at = n;
  state.max = Math.max(n, state.max);
  state.seen[n] ??= [];
  save();
  beep(660);
  document.body.className = "play";
  document.body.dataset.chapter = n;
  skyline(n === 7);
  if (n >= 4 && n <= 6) return showProjects(n);
  main.innerHTML = `<div class="split"><section><div class="tag">${tr("Chapter")} ${num(n)}</div>
 <h1>${titles[n]}</h1><div class="speech">${byte}<p><b>BYTE</b><br>${objectives[n]}</p></div>
 <p class="reward ok" role="status"></p></section><section><div class="stage"><canvas width="400" height="200"></canvas></div>
 <div class="controls"></div><div class="read" aria-live="polite"></div></section></div>`;
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    main.animate(
      [
        { opacity: 0, transform: "translateY(12px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 320 },
    );
    $(".byte").animate([{ translate: "-80px 0" }, { translate: "0 0" }], {
      duration: 650,
    });
  }
  navigation();
  if (n === 0) {
    $(".stage").outerHTML =
      '<section class="hero"><div class="tag">Access granted</div><h1>ISA HATAMZADE</h1><p>Information Technology Student<br>ADA University · Baku, Azerbaijan</p></section>';
  } else if (n === 9) {
    illustrate(n, []);
    complete();
    $(".stage").insertAdjacentHTML(
      "beforeend",
      '<div class="salute">' + byte + "</div>",
    );
    $(".controls").innerHTML = `<h2>Isa Hatamzade · ADA University</h2><p>${[
      4, 5, 6,
    ]
      .filter((k) => state.done[k])
      .map((k) => tr(awards[k]))
      .join(
        " / ",
      )}</p><b>${points()} / 450 XP</b><a class="primary" href="https://github.com/ishtlyv2009-jpg">Connect on GitHub ↗</a><button onclick="restart()">Restart journey</button>`;
  } else if (n === 8) arcade();
  else explore();
}
const info = {
  1: [
    [
      31,
      47,
      "Computer",
      "I’m Isa, a first-year Information Technology student at ADA University. This portfolio brings together three team projects.",
    ],
    [
      73,
      68,
      "ADA ID",
      "I study for a BS in Information Technology. SITE 1101 brought us from circuits to classroom outreach.",
    ],
    [
      18,
      17,
      "Books",
      "I like taking an idea apart until I can build a smaller version of it.",
    ],
    [
      89,
      44,
      "Robot",
      "I’m interested in how simple rules drive a machine. Our LEGO robot steers by measuring reflected light.",
    ],
  ],
  2: [
    "Academic results|SAT 1490 · TOEFL 100",
    "ADA University|First-year BS student in Information Technology.",
    "SITE 1101|Our team built logic gates, visited a school in Ramani and programmed a robot.",
    "FinTech Club|I’m a co-founder and Vice President of the ADA FinTech Club.",
  ].map((s, i) => [14 + i * 24, 80, "0" + (i + 1), s.replace("|", " — ")]),
  3: [
    "〈/〉 Web|I built this portfolio with HTML, CSS and JavaScript and use Git to track changes.",
    "⊕ Logic|Our transistor circuits implement truth tables, including XOR with another team.",
    "⚙ Robotics|Our LEGO color sensor reads light to adjust motor speeds.",
    "λ Code|Our robotics program repeats a sense, decide and act loop every 10 ms.",
    "◇ AI|In the Hour of AI project we introduced pupils to coding. Try an example-based classifier next.",
    "↻ Solving|We tuned gain and speed together to help the robot take turns.",
    "⇄ Team|When the projectors failed in Ramani, we split the class into four laptop groups.",
    "))) Speaking|We presented ADA University and explained the code step by step.",
  ].map((s, i) => [14 + (i % 4) * 24, i < 4 ? 24 : 76, ...s.split("|")]),
  7: [
    [
      24,
      57,
      "Software",
      "What could I build next? This portfolio pairs my interest in working prototypes with web development.",
    ],
    [
      54,
      40,
      "Robotics",
      "How could a robot handle tighter turns? Our LEGO controller gives me a starting point for exploring feedback.",
    ],
    [
      81,
      60,
      "FinTech",
      "How might software change finance? My role as co-founder and Vice President of the ADA FinTech Club connects those interests.",
    ],
  ],
};
function explore() {
  const seen = state.seen[n],
    items = info[n],
    stage = $(".stage");
  illustrate(n, seen);
  if (n === 3) {
    const paths = [
      "M5 4L1 8L5 12M11 4L15 8L11 12M10 1L6 15",
      "M1 3H8Q16 8 8 13H1ZM4 3V13M12 8H16",
      "M2 5H14V14H2ZM8 5V1M5 8V11M11 8V11",
      "M1 2L7 8L1 14M8 14H15",
      "M8 1L1 5L8 9L15 5ZM1 9L8 13L15 9",
      "M2 7L8 1L14 7L8 14ZM5 7H11",
      "M4 1V5M12 1V5M4 5Q1 5 1 12H7Q7 5 4 5M12 5Q9 5 9 12H15Q15 5 12 5",
      "M1 2H15V11H8L4 15V11H1ZM4 6H12",
    ];
    stage.icons = paths;
  }
  let stopIndex = seen.at(-1) ?? 0;
  if (n === 2) {
    if (!seen.length) {
      seen.push(0);
      save();
    }
    $(".controls").innerHTML = '<button data-step="-1">←</button><b></b><button data-step="1">→</button>';
    $(".controls").querySelectorAll("button").forEach(button => {
      button.onclick = () => stage.querySelectorAll(".point")[stopIndex + Number(button.dataset.step)]?.click();
    });
    stage.insertAdjacentHTML(
      "beforeend",
      '<span class="walker"><img src="images/byte.svg" alt=""></span>',
    );
    const walker = $(".walker");
    walker.ontransitionstart = () => walker.classList.add("moving");
    walker.ontransitionend = () => walker.classList.remove("moving");
  }
  items.forEach(([x, y, label, story], i) => {
    const el = document.createElement("button");
    el.className = "node point";
    el.style.cssText = "--x:" + x + "%;--y:" + y + "%";
    el.textContent = label;
    if (n === 3)
      el.innerHTML =
        '<svg viewBox="0 0 16 16" stroke="currentColor" fill="none" stroke-width="1.5"><path d="' +
        stage.icons[i] +
        '"/></svg>' +
        label.split(" ")[1];
    el.onclick = () => {
      beep();
      if (!seen.includes(i)) seen.push(i);
      save();
      $(".read").textContent = story;
      update(i);
    };
    stage.append(el);
  });
  function update(i) {
    stage.querySelectorAll(".point").forEach((el, j) => {
      el.classList.toggle("on", seen.includes(j));
      el.disabled = n === 2 && j > seen.length;
    });
    if (n === 2) {
      const walker = $(".walker");
      walker.classList.toggle("backward", i < stopIndex);
      walker.style.left = items[i][0] + "%";
      stopIndex = i;
      $(".controls b").textContent = items[i][2] + " / 04";
      for (const button of $(".controls").querySelectorAll("button")) {
        const target = items[i + Number(button.dataset.step)];
        button.disabled = !target;
        if (target) button.ariaLabel = button.textContent + " " + target[2];
      }
    }
    illustrate(n, seen);
    if (seen.length === items.length) {
      complete();
    }
  }
  update(seen.at(-1) ?? 0);
  if (n === 1)
    $(".byte").onload = () => {
      if (n === 1) illustrate(1, seen);
    };
  if ([1, 7].includes(n)) {
    let pulse = 0;
    timer = setInterval(() => {
      const c = $(".stage canvas").getContext("2d");
      pulse = (pulse + 1) % 6;
      if (n === 7) {
        illustrate(7, seen);
        for (const [x, y] of items) {
          c.fillStyle = "#47ffef";
          c.fillRect(x * 4, y * 2 + 10, 1, 35);
          c.fillRect(x * 4 - 2, y * 2 + 12 + pulse * 5, 5, 3);
        }
      } else {
        const x = n === 1 ? 82 : 130,
          y = n === 1 ? 108 : 66;
        c.fillStyle = "#071029";
        c.fillRect(x, y, 37, 5);
        c.fillStyle = "#58ffde";
        c.fillRect(x + pulse * 5, y, 4, 4);
      }
    }, 230);
  }
  if (seen.length) $(".read").textContent = items[seen.at(-1)][3];
}
function arcade() {
  illustrate(8, []);
  const ctx = $(".stage canvas").getContext("2d"),
    sprite = $(".byte");
  let lastHit = -1000;
  let x = 0,
    y = 2,
    time = 0,
    last = 0,
    started = false;
  let chips = [
      [2, 0],
      [5, 4],
      [7, 1],
    ],
    blocks = [
      [3, 3],
      [6, 1],
      [8, 4],
    ];
  if (state.done[8]) {
    chips = [];
    x = 9;
  } else if (state.game) ({ chips, x, y, time, blocks } = state.game);
  const won = () => chips.length === 0 && x === 9 && y === 2;
  stash = () => {
    state.game = won() ? null : { chips, x, y, time, blocks };
    save();
  };
  $(".controls").innerHTML =
    ["←", "↑", "↓", "→"]
      .map((k, i) => `<button data-move="${i}">${k}</button>`)
      .join("") +
    '<span>Arrow keys or WASD</span><button id="retryArcade">Reset</button>';
  $("#retryArcade").onclick = () => {
    cancelAnimationFrame(frame);
    state.game = null;
    delete state.done[8];
    delete state.done[9];
    state.max = 8;
    document.body.classList.remove("happy");
    save();
    navigation();
    arcade();
  };
  function draw() {
    illustrate(8, []);
    ctx.fillStyle = chips.length ? "#566285" : "#42ffd7";
    ctx.fillRect(365, 85, 30, 30);
    ctx.fillStyle = "#021326";
    ctx.font = "bold 12px monospace";
    if (x !== 9 || y !== 2) ctx.fillText("ON", 373, 104);
    for (const [a, b] of chips) {
      ctx.fillStyle = "#46ffd8";
      ctx.fillRect(a * 40 + 13, b * 40 + 13, 14, 14);
    }
    blocks.forEach(([a, b], i) => {
      ctx.fillStyle = "#ff4769";
      ctx.fillRect(a * 40 + 4, b * 40 + 4, 32, 32);
      ctx.fillStyle = "#311435";
      ctx.fillRect(a * 40 + 9, b * 40 + 12, 7, 6);
      ctx.fillRect(a * 40 + 24, b * 40 + 12, 7, 6);
      ctx.fillRect(
        a * 40 + 10 + Math.round(Math.sin(time / 65 + i) * 5),
        b * 40 + 24,
        21,
        4,
      );
    });
    ctx.drawImage(sprite, x * 40, y * 40, 40, 40);
    if (x === 9 && y === 2) {
      ctx.fillStyle = chips.length ? "#a6b9d1" : "#42ffd7";
      ctx.fillText("ON", 373, 85);
    }
  }
  function check() {
    let msg = "";
    if (blocks.some(([a, b]) => x === a && y === b)) {
      x = 0;
      y = 2;
      beep(130);
      lastHit = time;
    }
    if (time - lastHit < 850) msg = tr("Hit! Fragments retained.") + " ";
    const i = chips.findIndex(([a, b]) => x === a && y === b);
    if (i >= 0) {
      chips.splice(i, 1);
      beep(750);
    }
    const message =
      msg +
      (3 - chips.length) +
      "/3 " +
      tr("fragments") +
      " · " +
      (chips.length
        ? tr("Collect the mint squares.")
        : tr("Reach ON to repair ISA OS."));
    if (!won() && $(".read").textContent !== message) $(".read").textContent = message;
    if (won()) {
      state.game = null;
      complete();
      $(".read").textContent = "3/3 " + tr("fragments") + " · " + tr("System restored. Access granted.");
      document
        .querySelectorAll("[data-move]")
        .forEach((button) => (button.disabled = true));
      started = false;
    }
    draw();
  }
  function tick(now) {
    if (!started) return;
    if (!modal.open) time += Math.min(60, now - last);
    last = now;
    blocks.forEach(
      (v, i) =>
        (v[1] = Math.abs(((Math.floor(time / 560) + [1, 3, 0][i]) % 8) - 4)),
    );
    check();
    if (started) frame = requestAnimationFrame(tick);
  }
  window.moveByte = (i) => {
    if (n !== 8 || modal.open || won()) return;
    if (!started) {
      started = true;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
    x = Math.max(0, Math.min(9, x + [-1, 0, 0, 1][i]));
    y = Math.max(0, Math.min(4, y + [0, -1, 1, 0][i]));
    check();
    stash();
  };
  document
    .querySelectorAll("[data-move]")
    .forEach((el, i) => (el.onclick = () => moveByte(i)));
  check();
  sprite.onload = () => {
    if (n === 8) draw();
  };
}
window.addEventListener("keydown", (e) => {
  if (
    (n !== 8 && n !== 2) ||
    modal.open ||
    e.target.matches?.("select,input") ||
    e.metaKey ||
    e.ctrlKey ||
    e.altKey
  )
    return;
  const i = [
    "ArrowLeft",
    "ArrowUp",
    "ArrowDown",
    "ArrowRight",
    "a",
    "w",
    "s",
    "d",
  ].indexOf({ KeyW: "w", KeyA: "a", KeyS: "s", KeyD: "d" }[e.code] || (e.key.length === 1 ? e.key.toLowerCase() : e.key));
  if (n === 2) {
    if (i % 4 === 0 || i % 4 === 3) {
      e.preventDefault();
      if (!e.repeat) $(i % 4 === 0 ? '[data-step="-1"]' : '[data-step="1"]').click();
    }
    return;
  }
  if (i >= 0) {
    e.preventDefault();
    moveByte(i % 4);
  }
});
window.addEventListener("pageshow", (e) => {
  if (e.persisted) {
    stash = () => {};
    stream?.dispose();
    stream = null;
    restore();
    resumePage();
  }
});
function resumePage() {
  const stage = projectIds.indexOf(location.hash.slice(1));
  if (stage >= 0) go(stage + 4);
  else if (location.hash === "#resume") go(state.at);
  else landing();
}
resumePage();

document.addEventListener("pointermove", (e) => {
  if (
    e.pointerType === "mouse" &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    $("#city").style.transform =
      "scale(1.015) translate(" +
      (0.5 - e.clientX / innerWidth) * 0.9 +
      "%, " +
      (0.5 - e.clientY / innerHeight) * 0.8 +
      "%)";
  }
});

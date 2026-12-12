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
  "Follow the four stops from left to right. I’ll walk with you.",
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
    bits: [0, 0],
    samples: [],
    route: 0,
    speed: 18,
    kp: 1.2,
  };
}
function restore() {
  try {
    state = JSON.parse(localStorage.getItem(key));
  } catch {}
  state ??= fresh();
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
function stop() {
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
 ${!state.done[n] && n ? '<button onclick="go(n+1)">Skip challenge →</button>' : ""}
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
function go(i) {
  stop();
  n = i;
  sound();
  history.replaceState(null, "", "#resume");
  $("#standard").href =
    i >= 4 && i <= 6
      ? "html/project_" + (i - 3) + ".html"
      : i >= 1 && i <= 7
        ? "html/about.html"
        : "classic.html";
  state.at = n;
  state.max = Math.max(n, state.max);
  state.seen[n] ??= [];
  save();
  beep(660);
  document.body.className = "play";
  document.body.dataset.chapter = n;
  skyline(n === 7);
  main.innerHTML = `<div class="split"><section><div class="tag">${tr("Chapter")} ${num(n)}</div>
 <h1>${titles[n]}</h1><div class="speech">${byte}<p><b>BYTE</b><br>${objectives[n]}</p></div>
 <p class="reward ok" role="status"></p><div class="row">
 ${n >= 4 && n <= 6 ? `<button onclick="popup('<iframe class=report title=Report src=html/project_${n - 3}.html></iframe>')">Project report & media ↗</button>` : ""}
 </div></section><section><div class="stage"><canvas width="400" height="200"></canvas></div>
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
  } else if (n === 4) logic();
  else if (n === 6) race(true);
  else if (n === 8) arcade();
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
  5: [
    "We visited the F.I. Mehdiyev Garalar Village Secondary School in Ramani, serving displaced families from Qubadli.",
    "Neither projector connected. We switched to four small groups with one laptop each.",
    "We presented ADA University, then wrote code step by step. Pupils asked about programming and university life.",
    "We handed out certificates, sweets and stickers. The projector problem showed us how small groups could keep everyone involved.",
  ].map((s, i) => [13 + i * 24, 65, "PC 0" + (i + 1), s]),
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
  if (n === 2)
    stage.insertAdjacentHTML(
      "beforeend",
      '<img class="walker" alt="" src="images/byte.svg">',
    );
  if (n === 5)
    stage.insertAdjacentHTML(
      "beforeend",
      '<button class="node" style="--x:50%;--y:20%" onclick="train()">AI board</button><button class="node" style="--x:14%;--y:37%" onclick="popup(\'<img width=100% src=images/class.png alt=Classroom>\')">Photos</button>',
    );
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
    if (n === 2) $(".walker").style.left = items[i][0] + "%";
    illustrate(n, seen);
    if (seen.length === items.length) {
      if (n === 5) train();
      else complete();
    }
  }
  update(seen.at(-1) ?? 0);
  if (n === 1)
    $(".byte").onload = () => {
      if (n === 1) illustrate(1, seen);
    };
  if ([1, 5, 7].includes(n)) {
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
function train() {
  const a = state.samples;
  const examples = [[2, "Apple"], [9, "Melon"], ...a];
  const nearest = examples.reduce((p, q) =>
    Math.abs(q[0] - 5) < Math.abs(p[0] - 5) ? q : p,
  );
  $(".controls").innerHTML =
    `<p>Demo · Nearest neighbor by weight. Apple 200 g, melon 900 g. A 500 g fruit is classified as <b>${nearest[1]}</b> · ${tr("because the closest example weighs")} ${nearest[0] * 100} ${tr("g. Add a labeled example to change the prediction.")}</p>
 <button onclick="sample(6,'Melon')">600 g melon</button><button onclick="sample(4,'Apple')">400 g apple</button>`;
  if (a.length && state.seen[5].length === 4) {
    document.body.classList.remove("think");
    complete();
  } else document.body.classList.add("think");
}
function sample(w, label) {
  state.samples = [[w, label]];
  save();
  beep();
  train();
}
function logic() {
  const [a, b] = state.bits,
    outputs = [a & b, a | b, a ^ b, 1 - a],
    seen = state.seen[4];
  const tests = [a && b, !a && b, a && !b];
  if (tests[seen.length]) {
    seen.push(seen.length);
    save();
  }
  illustrate(4, seen, outputs);
  clearInterval(timer);
  let phase = 0;
  timer = setInterval(() => {
    phase = (phase + 1) % 8;
    const c = $(".stage canvas").getContext("2d");
    outputs.forEach((v, i) => {
      if (!v) return;
      c.fillStyle = "#58ffde";
      c.fillRect(40 + i * 96, 71, 3, 18);
      c.fillStyle = "white";
      c.fillRect(40 + i * 96, 85 - phase * 2, 3, 3);
    });
  }, 100);
  $(".controls").innerHTML =
    `<p>${["1 / 3 · Light AND by pressing both switches.", "2 / 3 · Light OR using B alone.", "3 / 3 · Light XOR using A alone.", "Logic module activated. Try any combination."][seen.length]}</p>` +
    [a, b]
      .map(
        (v, i) =>
          `<button class="${v ? "on" : ""}" onclick="state.bits[${i}]^=1;save();beep();logic()">${i ? "B" : "A"} = ${v}</button>`,
      )
      .join("") +
    outputs
      .map(
        (v, i) =>
          `<span class="${v ? "ok" : ""}">${["AND", "OR", "XOR", "NOT A"][i]} ${v}</span>`,
      )
      .join("");
  if (seen.length === 3) complete();
}
function race(resume = false) {
  cancelAnimationFrame(frame);
  const stage = $(".stage");
  const ctx = $(".stage canvas").getContext("2d");
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute(
    "d",
    state.route
      ? "M90 42 H140 C185 42 160 97 207 97 S242 42 300 42 C390 42 390 158 300 158 H90 C12 158 12 42 90 42Z"
      : "M90 38 H310 A52 52 0 0 1 362 90 V110 A52 52 0 0 1 310 162 H90 A52 52 0 0 1 38 110 V90 A52 52 0 0 1 90 38Z",
  );
  const length = path.getTotalLength(),
    track = new Path2D(path.getAttribute("d"));
  const points = Array.from({ length: Math.ceil(length) }, (_, i) =>
    path.getPointAtLength(i),
  );
  let x = 90,
    y = 38,
    angle = 0,
    at = 0,
    running = false,
    last = 0,
    light = 35,
    turn = 0;
  if (resume === true && state.car)
    ({ x, y, angle, at, light, turn } = state.car);
  if (resume !== true) {
    state.car = null;
    save();
  }
  stash = () => {
    state.car =
      at < points.length - 1 ? { x, y, angle, at, light, turn } : null;
    save();
  };
  $(".controls").innerHTML =
    `<select aria-label="Track"><option>Rectangle</option><option>Complex</option></select>
 <button id="run">Start</button><button id="reset">Reset</button>
 <label>Speed <input type="range" min="8" max="30" value="${state.speed}"><output>${state.speed}</output></label>
 <label>Kp <input type="range" min=".1" max="2" step=".1" value="${state.kp}"><output>${state.kp}</output></label>
 <button id="preset">Report settings · 10 / 0.9</button><p>Target 35 · Illustrative routes</p>`;
  $(".controls select").selectedIndex = state.route;
  $(".controls select").onchange = (e) => {
    state.route = e.target.selectedIndex;
    state.car = null;
    save();
    race();
  };
  $("#reset").onclick = race;
  $("#preset").onclick = () => {
    state.speed = 10;
    state.kp = 0.9;
    save();
    race();
  };
  document.querySelectorAll("input").forEach(
    (el, i) =>
      (el.oninput = () => {
        state[i ? "kp" : "speed"] = +el.value;
        el.nextElementSibling.textContent = el.value;
        save();
      }),
  );
  $("#run").onclick = () => {
    cancelAnimationFrame(frame);
    running = !running;
    $("#run").textContent = running ? "Pause" : "Start";
    last = performance.now();
    if (running) tick(last);
  };
  function draw() {
    ctx.fillStyle = "#aec7da";
    ctx.fillRect(0, 0, 400, 200);
    for (let j = 0; j < 400; j += 10)
      for (let k = 0; k < 200; k += 10) {
        ctx.fillStyle = "#829fc0";
        ctx.fillRect(j, k, 2, 2);
      }
    ctx.strokeStyle = "#ecffff";
    ctx.lineWidth = 22;
    ctx.stroke(track);
    ctx.strokeStyle = "#030a15";
    ctx.lineWidth = 11;
    ctx.stroke(track);
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 ? "white" : "black";
      ctx.fillRect(88, 24 + i * 4, 5, 4);
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const box = (x, y, w, h, col) => {
      ctx.fillStyle = col;
      ctx.fillRect(x, y, w, h);
    };
    for (let j of [-14, 8]) {
      box(-10, j, 19, 6, "#10152a");
      for (let i = 0; i < 4; i++)
        box(-10 + i * 5 + (at % 5), j, 2, 6, "#556485");
    }
    box(-16, -9, 29, 18, "#0e2242");
    box(-14, -8, 26, 16, "#ffb619");
    for (let i of [-12, 5]) for (let j of [-6, 2]) box(i, j, 4, 4, "#ffea7c");
    box(-7, -7, 11, 14, "white");
    box(-5, -4, 7, 8, "#16417a");
    box(12, -3, 6, 6, "#0d2540");
    box(15, -2, 3, 4, "#00ffca");
    ctx.restore();
    $(".read").textContent =
      tr("Route") +
      " " +
      Math.min(100, Math.floor((100 * at) / points.length)) +
      "% · " +
      tr("Light") +
      " " +
      light.toFixed(1) +
      " · " +
      tr("Turn") +
      " " +
      turn.toFixed(1) +
      " · B " +
      (state.speed - turn).toFixed(1) +
      " / C " +
      (state.speed + turn).toFixed(1);
  }
  // Sample a signed light gradient across the edge ahead of the axle.
  function step(dt) {
    const sx = x + 16 * Math.cos(angle),
      sy = y + 16 * Math.sin(angle);
    let best = Infinity,
      error = 0,
      index = at;
    for (let j = at - 4; j <= at + 38; j++) {
      const p = points[(j + points.length) % points.length],
        dx = p.x - sx,
        dy = p.y - sy;
      const dist = dx * dx + dy * dy;
      if (dist < best) {
        best = dist;
        index = j;
        error = dy * Math.cos(angle) - dx * Math.sin(angle);
      }
    }
    at = Math.max(at, index - 16);
    light = Math.max(0, Math.min(70, 35 - error * 3));
    turn = (35 - light) * state.kp;
    angle += turn * 0.23 * dt;
    x += state.speed * 4 * Math.cos(angle) * dt;
    y += state.speed * 4 * Math.sin(angle) * dt;
    if (best > 225 || at >= points.length - 1) {
      running = false;
      $("#run").disabled = true;
      $("#run").textContent = "Start";
      draw();
      if (best > 225)
        $(".read").textContent =
          "Line lost. Reduce speed or raise gain, then reset.";
      else {
        complete();
        $(".read").textContent =
          "100% · Robotics module activated. Try the other route.";
      }
    }
  }
  function tick(now) {
    if (!running) return;
    let dt = modal.open ? 0 : Math.min(0.06, (now - last) / 1000);
    last = now;
    while (dt > 0 && running) {
      step(Math.min(0.01, dt));
      dt -= 0.01;
    }
    if (running) {
      draw();
      frame = requestAnimationFrame(tick);
    }
  }
  draw();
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
  if (state.game) ({ chips, x, y, time, blocks } = state.game);
  stash = () => {
    state.game =
      !chips.length && x === 9 && y === 2
        ? null
        : { chips, x, y, time, blocks };
    save();
  };
  $(".controls").innerHTML =
    ["←", "↑", "↓", "→"]
      .map((k, i) => `<button data-move="${i}">${k}</button>`)
      .join("") + " Arrow keys or WASD";
  function draw() {
    illustrate(8, []);
    ctx.fillStyle = chips.length ? "#566285" : "#42ffd7";
    ctx.fillRect(365, 85, 30, 30);
    ctx.fillStyle = "#021326";
    ctx.font = "bold 12px monospace";
    ctx.fillText("ON", 373, 104);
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
    if ($(".read").textContent !== message) $(".read").textContent = message;
    if (!chips.length && x === 9 && y === 2) {
      complete();
      $(".read").textContent = "System restored. Access granted.";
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
    frame = requestAnimationFrame(tick);
  }
  window.moveByte = (i) => {
    if (n !== 8 || modal.open || (!chips.length && x === 9 && y === 2)) return;
    if (!started) {
      started = true;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
    x = Math.max(0, Math.min(9, x + [-1, 0, 0, 1][i]));
    y = Math.max(0, Math.min(4, y + [0, -1, 1, 0][i]));
    check();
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
    n !== 8 ||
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
  ].indexOf({ KeyW: "w", KeyA: "a", KeyS: "s", KeyD: "d" }[e.code] || e.key);
  if (i >= 0) {
    e.preventDefault();
    moveByte(i % 4);
  }
});
window.addEventListener("pageshow", (e) => {
  if (e.persisted) {
    stash = () => {};
    restore();
    resumePage();
  }
});
function resumePage() {
  if (location.hash === "#resume") go(state.at);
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

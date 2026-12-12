const projectIds = ["logic", "ai", "robotics"];
const labKey = "isa-labs-v2";
function clearLabs() {
  try {
    localStorage.removeItem(labKey);
  } catch {}
}
function mountProjects(root, { start, onStage, onWin, awards, earned = {} }) {
  const journey = start !== undefined;
  const abort = new AbortController();
  const { signal } = abort;
  let state = { bits: [0, 0], logic: 0, ai: 0, route: 0, kp: 1.2, speed: 18 };
  try {
    Object.assign(state, JSON.parse(localStorage.getItem(labKey)));
  } catch {}
  function save() {
    try {
      localStorage.setItem(labKey, JSON.stringify(state));
    } catch {}
  }
  const labels = ["01 Logic gates", "02 Hour of AI", "03 Robotics"];
  root.innerHTML =
    `<nav class="trail" aria-label="${tr("Projects")}">
 <strong>01 / 03</strong>
 ${labels.map((label, i) => `<a href="#${projectIds[i]}">${tr(label)}</a>`).join("")}
 </nav>` +
    reports
      .map(
        (report, i) =>
          `<section id="${projectIds[i]}" class="report">${report}</section>`,
      )
      .join("");
  const sections = [...root.querySelectorAll(".report")];
  const tabs = [...root.querySelectorAll(".trail a")];
  const trail = root.querySelector(".trail");
  const back = document.createElement("button");
  back.className = "top";
  back.textContent = "↑";
  back.ariaLabel = tr("Home");
  back.disabled = window.scrollY < 2;
  back.onclick = () => window.scrollTo({ top: 0, behavior: "instant" });
  trail.append(back);
  let current = -1;
  function activate(i) {
    if (i === current) return;
    current = i;
    trail.querySelector("strong").textContent = "0" + (i + 1) + " / 03";
    tabs.forEach((tab, k) =>
      k === i
        ? tab.setAttribute("aria-current", "step")
        : tab.removeAttribute("aria-current"),
    );
    if (!journey) {
      if (location.hash !== "#" + projectIds[i])
        history.replaceState(null, "", "#" + projectIds[i]);
      document.querySelector(".modes a").href = "index.html#" + projectIds[i];
    }
    onStage(i);
    if (
      journey &&
      !earned[i + 4] &&
      [state.logic === 4, state.ai === 4, state.lap][i]
    )
      finish(i);
  }
  function measure() {
    back.disabled = window.scrollY < 2;
    if (!journey && root.getBoundingClientRect().top > innerHeight * 0.45) {
      if (current !== -1)
        history.replaceState(null, "", location.pathname + location.search);
      current = -1;
      document.querySelector(".modes a").href = "index.html#resume";
      return;
    }
    let i = 0;
    const line =
      trail.getBoundingClientRect().bottom + Math.min(80, innerHeight * 0.12);
    while (i < 2 && sections[i + 1].getBoundingClientRect().top <= line) i++;
    activate(i);
  }
  function jump(i) {
    activate(i);
    if (journey && i === 0) {
      window.scrollTo({ top: 0, behavior: "instant" });
      back.disabled = true;
    } else sections[i].scrollIntoView({ behavior: "instant", block: "start" });
  }
  tabs.forEach(
    (link, i) =>
      (link.onclick = (e) => {
        e.preventDefault();
        if (!journey) history.replaceState(null, "", "#" + projectIds[i]);
        jump(i);
      }),
  );
  window.addEventListener("scroll", measure, { signal, passive: true });
  window.addEventListener("resize", measure, { signal });
  const labs = sections.map((section) => section.querySelector(".experiment"));
  const goals = [
    [
      "Switch A and B to match each target. Check all four answers. A lit LED means 1.",
      "A və B-ni hədəfə uyğun dəyişin. Dörd cavabı yoxlayın. Yanan LED 1 deməkdir.",
      "Переключайте A и B по заданию и проверьте четыре ответа. Горящий светодиод означает 1.",
    ],
    [
      "Predict the model’s label for each fruit. Pick the class of the closest training weight. This model uses weight alone.",
      "Hər meyvə üçün modelin cavabını proqnozlaşdırın. Çəkisi ən yaxın nümunənin sinfini seçin. Model yalnız çəkiyə baxır.",
      "Предскажите ответ модели для каждого фрукта. Выберите класс ближайшего по весу примера. Модель учитывает только вес.",
    ],
    [
      "Finish one lap. Choose a track and press Start. Speed changes both motors. Kp controls how strongly the robot steers toward a light reading of 35.",
      "Bir dövrəni tamamlayın. Marşrutu seçib Başla düyməsinə basın. Sürət hər iki mühərrikə təsir edir. Kp işıq göstəricisini 35-ə qaytaran dönmənin gücünü dəyişir.",
      "Пройдите круг. Выберите трассу и нажмите «Старт». Скорость влияет на оба мотора. Kp задаёт силу поворота, возвращающего показание датчика к 35.",
    ],
  ];
  const text = (en, az, ru) => ({ en, az, ru })[language] || en;
  const hints = [
    [
      "AND needs two ones. OR needs at least one. XOR needs exactly one. NOT A flips A.",
      "AND üçün iki, OR üçün ən azı bir, XOR üçün yalnız bir 1 lazımdır. NOT A, A-nı tərsinə çevirir.",
      "AND требует две единицы, OR — хотя бы одну, XOR — ровно одну. NOT A меняет A на противоположное значение.",
    ],
    [
      "Subtract each training weight from the new weight. Compare the absolute differences.",
      "Yeni çəki ilə hər nümunənin çəkisi arasındakı fərqin modulunu müqayisə edin.",
      "Сравните абсолютные разности между новым весом и весом каждого примера.",
    ],
    [
      "Try speed 18 and Kp 1.2. If the sensor loses the line, slow down or increase Kp, then reset.",
      "Sürət 18, Kp 1,2 ilə sınayın. Xətt itərsə sürəti azaldın və ya Kp-ni artırın, sonra sıfırlayın.",
      "Попробуйте скорость 18 и Kp 1,2. Если линия потеряна, снизьте скорость или увеличьте Kp и нажмите «Сброс».",
    ],
  ];
  labs.forEach((lab, i) => {
    lab.innerHTML = `<div class="brief">${journey ? '<img src="images/byte.svg" width="50" alt="BYTE">' : ""}<p>${text(...goals[i])}</p><button class="hintBtn" aria-expanded="false">${text("Hint", "İpucu", "Подсказка")}</button></div>
 <p class="clue" hidden>${text(...hints[i])}</p>
 <div class="workbench"><canvas width="400" height="200" aria-hidden="true"></canvas>
 <div class="instruments"></div></div>
 <div class="result"><span role="status"></span><b class="earned"></b></div>`;
    lab.querySelector(".hintBtn").onclick = (e) => {
      const clue = lab.querySelector(".clue");
      clue.hidden = !clue.hidden;
      e.currentTarget.setAttribute("aria-expanded", !clue.hidden);
    };
  });
  function resetHint(i) {
    labs[i].querySelector(".clue").hidden = true;
    labs[i].querySelector(".hintBtn").setAttribute("aria-expanded", "false");
  }
  function finish(i) {
    if (journey) {
      onWin(i);
      labs[i].querySelector(".earned").textContent = "✓ " + tr(awards[i + 4]);
    }
    save();
  }
  function feedback(i, message, correct) {
    const out = labs[i].querySelector("[role=status]");
    out.className = correct === false ? "wrong" : correct ? "right" : "";
    out.textContent = message;
    if (message && !signal.aborted && current === i) {
      const bounds = out.parentElement.getBoundingClientRect();
      const bottom =
        innerHeight -
        (journey ? document.querySelector("footer").offsetHeight : 0) -
        12;
      if (
        bounds.top < innerHeight + 140 &&
        bounds.bottom > bottom &&
        labs[i].getBoundingClientRect().top < bottom
      )
        window.scrollBy({ top: bounds.bottom - bottom, behavior: "instant" });
    }
  }
  const targets = [
    ["AND = 1", ([a, b]) => a && b],
    ["NOT A = 1 · OR = 1", ([a, b]) => !a && (a || b)],
    ["XOR = 1 · NOT A = 0", ([a, b]) => a ^ b && a],
    ["OR = 0", ([a, b]) => !(a || b)],
  ];
  const weights = [340, 710, 580, 220];
  const training = [
    [150, "Apple"],
    [280, "Apple"],
    [620, "Melon"],
    [900, "Melon"],
  ];
  const done = text("Complete", "Tamamlandı", "Готово");
  const retry = text("Try again", "Yenidən sınayın", "Попробуйте ещё раз");
  const correct = text("Correct", "Düzdür", "Верно");
  const gate = labs[0];
  gate.querySelector(".instruments").innerHTML =
    `<h3></h3><div class="bits"><button data-bit="a"></button><button data-bit="b"></button></div>
 <div class="signals"></div><div class="actions"><button class="check">${text("Check", "Yoxla", "Проверить")}</button><button class="reset">${tr("Reset")}</button></div>`;
  const check = gate.querySelector(".check");
  function logic() {
    const [a, b] = state.bits;
    const values = [a & b, a | b, a ^ b, 1 - a];
    const step = state.logic;
    gate.querySelector("h3").textContent =
      step === 4 ? "4 / 4 · " + done : step + 1 + " / 4 · " + targets[step][0];
    gate.querySelectorAll("[data-bit]").forEach((el, i) => {
      el.textContent = (i ? "B" : "A") + " = " + state.bits[i];
      el.setAttribute("aria-pressed", !!state.bits[i]);
    });
    gate.querySelector(".signals").innerHTML = values
      .map(
        (v, i) =>
          `<span class="${v ? "lit" : ""}">${["AND", "OR", "XOR", "NOT A"][i]} <strong>${v}</strong></span>`,
      )
      .join("");
    check.disabled = step === 4;
    illustrate(4, [], values, gate.querySelector("canvas"));
    sections[0]
      .querySelectorAll("tbody tr")
      .forEach((row, i) => row.classList.toggle("selected", i === 2 * a + b));
    save();
  }
  gate.querySelectorAll("[data-bit]").forEach(
    (btn, i) =>
      (btn.onclick = () => {
        state.bits[i] ^= 1;
        feedback(0, "");
        logic();
      }),
  );
  check.onclick = () => {
    const [solved, matches] = targets[state.logic];
    if (!matches(state.bits)) {
      feedback(0, retry + " · " + solved + " · " + text(...hints[0]), false);
      return;
    }
    state.logic++;
    logic();
    if (state.logic === 4) finish(0);
    feedback(0, correct + " · " + solved + " ✓", true);
  };
  gate.querySelector(".reset").onclick = () => {
    state.bits = [0, 0];
    resetHint(0);
    state.logic = 0;
    feedback(0, "");
    logic();
  };
  logic();

  const ai = labs[1];
  const gram = text("g", "q", "г");
  ai.querySelector(".instruments").innerHTML =
    `<div class="examples">${training.map(([w, label]) => `<span>${tr(label)} · ${w} ${gram}</span>`).join("")}</div>
 <h3></h3><div class="actions"><button data-label="Apple">Apple</button><button data-label="Melon">Melon</button><button class="reset">Reset</button></div>`;
  function classify() {
    const step = state.ai;
    ai.querySelector("h3").textContent =
      step === 4
        ? "4 / 4 · " + done
        : step + 1 + " / 4 · " + weights[step] + " " + gram + " → ?";
    ai.querySelectorAll("[data-label]").forEach(
      (el) => (el.disabled = step === 4),
    );
    const canvas = ai.querySelector("canvas");
    illustrate(5, [], [], canvas);
    const c = canvas.getContext("2d");
    c.fillStyle = "#08122a";
    c.fillRect(118, 10, 164, 68);
    c.textAlign = "center";
    c.font = "bold 18px monospace";
    c.fillStyle = "#53ffdc";
    c.fillText(
      step === 4 ? "4 / 4" : weights[step] + " " + gram + " → ?",
      200,
      51,
    );
    training.forEach(([w], i) => {
      c.fillStyle = i < 2 ? "#90f7dc" : "#c4caff";
      c.fillRect(19 + i * 96, 108, 68, 35);
      c.fillStyle = "#09162c";
      c.font = "bold 13px monospace";
      c.fillText(w + " " + gram, 53 + i * 96, 130);
    });
    save();
  }
  ai.querySelectorAll("[data-label]").forEach(
    (el) =>
      (el.onclick = () => {
        const weight = weights[state.ai];
        const [near, label] = training.reduce((best, x) =>
          Math.abs(weight - x[0]) < Math.abs(weight - best[0]) ? x : best,
        );
        const ok = el.dataset.label === label;
        const distance = Math.abs(weight - near);
        if (ok) {
          state.ai++;
          classify();
          if (state.ai === 4) finish(1);
        }
        feedback(
          1,
          (ok ? correct : retry) +
            " · " +
            weight +
            " " +
            gram +
            " → " +
            tr(label) +
            " · " +
            text("closest", "ən yaxın", "ближайший") +
            " " +
            near +
            " " +
            gram +
            " (Δ " +
            distance +
            " " +
            gram +
            ")",
          ok,
        );
      }),
  );
  ai.querySelector(".reset").onclick = () => {
    resetHint(1);
    state.ai = 0;
    feedback(1, "");
    classify();
  };
  classify();

  const robot = labs[2];
  const $ = (selector) => robot.querySelector(selector);
  $(".instruments").innerHTML =
    '<div class="controls"></div><div class="read"></div>';
  let frame, stash;
  function race(resume = false) {
    cancelAnimationFrame(frame);
    const ctx = $("canvas").getContext("2d");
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
      y = state.route ? 42 : 38,
      angle = 0,
      at = 0,
      running = false,
      last = 0,
      light = 35,
      turn = 0;
    if (resume === true && state.car)
      ({ x, y, angle, at, light, turn } = state.car);
    if (resume !== true) {
      state.lap = false;
      state.car = null;
      save();
    }
    stash = () => {
      const car =
        !$("#run").disabled && at > 0 ? { x, y, angle, at, light, turn } : null;
      if (!car && !state.car) return;
      // A different page may have reset the lab while this document was cached.
      try {
        if (!localStorage.getItem(labKey)) return;
      } catch {}
      state.car = car;
      save();
    };
    feedback(2, "");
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
    $("#reset").onclick = () => { resetHint(2); race(); };
    $("#preset").onclick = () => {
      state.speed = 10;
      state.kp = 0.9;
      save();
      race();
    };
    robot.querySelectorAll("input").forEach(
      (el, i) =>
        (el.oninput = () => {
          state[i ? "kp" : "speed"] = +el.value;
          el.nextElementSibling.textContent = el.value;
          turn = (35 - light) * state.kp;
          if (!$("#run").disabled) draw();
          save();
        }),
    );
    $("#run").onclick = () => {
      cancelAnimationFrame(frame);
      running = !running;
      $("#run").setAttribute("aria-pressed", running);
      $("#run").textContent = running ? "Pause" : "Start";
      last = performance.now();
      if (running) tick(last);
      else stash();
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
        Math.min(state.lap ? 100 : 99, Math.floor((100 * at) / points.length)) +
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
        $("#run").setAttribute("aria-pressed", false);
        $("#run").textContent = "Start";
        draw();
        if (best > 225) {
          feedback(
            2,
            tr("Line lost. Reduce speed or raise gain, then reset."),
            false,
          );
        } else {
          state.lap = true;
          $(".read").textContent = "100% · " + done;
          finish(2);
          feedback(
            2,
            tr("100% · Robotics module activated. Try the other route."),
            true,
          );
        }
        stash();
      }
    }
    function tick(now) {
      if (!running || signal.aborted) return;
      let dt =
        document.querySelector("dialog[open]") ||
        document.body.classList.contains("console-open")
          ? 0
          : Math.min(0.06, (now - last) / 1000);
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
    if (state.lap) {
      $("#run").disabled = true;
      $(".read").textContent = "100% · " + done;
      robot.querySelector("[role=status]").textContent = tr(
        "100% · Robotics module activated. Try the other route.",
      );
    }
  }

  race(true);
  window.addEventListener(
    "pagehide",
    () => {
      stash();
      cancelAnimationFrame(frame);
    },
    { signal },
  );
  window.addEventListener(
    "pageshow",
    (e) => {
      if (e.persisted && !journey) location.reload();
    },
    { signal },
  );
  if (journey) {
    labs.forEach((lab, i) => {
      if (earned[i + 4])
        lab.querySelector(".earned").textContent = "✓ " + tr(awards[i + 4]);
    });
    jump(start);
  } else {
    const hashIndex = projectIds.indexOf(location.hash.slice(1));
    if (hashIndex >= 0) jump(hashIndex);
    else measure();
  }
  return {
    jump,
    dispose() {
      abort.abort();
      cancelAnimationFrame(frame);
      stash();
    },
  };
}

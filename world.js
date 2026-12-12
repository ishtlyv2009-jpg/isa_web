// Draw the waterfront at a fixed pixel resolution.
function skyline(night) {
  const c = document.querySelector("#city").getContext("2d");
  let seed = 145;
  const r = (n) =>
    Math.floor(((seed = (seed * 16807) % 2147483647) / 2147483647) * n);
  function box(x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(Math.floor(x), Math.floor(y), w, h);
  }
  function glow(x, y, size, color) {
    const g = c.createRadialGradient(x, y, 0, x, y, size);
    g.addColorStop(0, color);
    g.addColorStop(1, "transparent");
    box(x - size, y - size, size * 2, size * 2, g);
  }
  const g = c.createLinearGradient(0, 0, 0, 355);
  [
    "#03091b",
    "#0c1940",
    "#213775",
    night ? "#b35391" : "#7563ae",
    "#10295a",
    "#020919",
  ].forEach((v, i) => g.addColorStop([0, 0.32, 0.51, 0.61, 0.62, 1][i], v));
  box(0, 0, 600, 360, g);
  for (let i = 0; i < 460; i++) {
    let x = r(600),
      y = r(194);
    box(x, y, 1, 1, ["#8197cb", "#436198", "#abf4ff"][r(3)]);
    if (i % 28 === 0) {
      box(x - 1, y, 3, 1, "#9affff");
      box(x, y - 2, 1, 5, "#bdffff");
      glow(x, y, 6, "#38ffff60");
    }
  }
  glow(521, 72, 60, "#4cbfff55");
  for (let y = -13; y <= 13; y++)
    for (let x = -13; x <= 13; x++)
      if (x * x + y * y < 173 && (x - 5) ** 2 + (y + 5) ** 2 > 139)
        box(521 + x, 72 + y, 1, 1, "#cdfaff");
  for (let i = 0; i < 35; i++) {
    let x = r(600),
      y = 107 + r(95);
    for (let j = 0; j < 18; j++)
      box(x + r(52), y + r(7), 5 + r(29), 1 + r(4), "#6570c427");
  }
  for (let l = 0; l < 3; l++) {
    for (let x = 0; x < 600; ) {
      let w = 6 + r(17),
        h = 9 + r(25) + r(25) * (l === 1 ? 1 : 0),
        y = 218 - h + l * 3;
      let color = ["#344581", "#182957", "#081632"][l];
      box(x, y, w, h, color);
      box(x + 2, y - 3, w - 5, 4, color);
      if (r(3) === 0) {
        box(x + 3, y - 12, 1, 10, color);
        box(x + 3, y - 13, 1, 1, "#ff749e");
      }
      box(x, y, 2, h, "#599cff30");
      for (let j = x + 3; j < x + w - 1; j += 3)
        for (let k = y + 3; k < 218; k += 4)
          if (r(3))
            box(
              j,
              k,
              1 + r(2),
              1,
              ["#53cafa", "#956cf7", "#ffba9e", "#3872ad"][r(4)],
            );
      x += w + 1;
    }
    if (l === 1) {
      // Three curved glass towers
      for (const [x, h, d] of [
        [336, 77, 1],
        [363, 102, -1],
        [390, 69, -1],
      ]) {
        for (let i = 0; i < h; i++) {
          let t = i / h,
            w = Math.round(Math.sin(t * 2.1) * 12),
            a = x + d * 12 * (1 - t) ** 3 - w;
          box(a, 216 - h + i, 2 * w + 1, 1, "#102250");
          box(a, 216 - h + i, 1, 1, "#62eeff");
          box(a + 2 * w, 216 - h + i, 1, 1, "#b59aff");
          if (i % 3 === 0)
            box(
              a + 2,
              216 - h + i,
              Math.max(1, w * 2 - 3),
              1,
              i % 2 ? "#378dea" : "#7459d9",
            );
        }
      }
    }
  }
  for (let i = 0; i < 2300; i++) {
    let x = r(600),
      y = r(75);
    box(
      x,
      223 + y,
      1 + r(8),
      1,
      ["#488efd40", "#34dfff50", "#b692ff50", "#00082570"][r(4)],
    );
  }
  for (let x = 0; x < 600; x += 3)
    box(x, 222, 2, 1, r(2) ? "#ffe2ac" : "#8cfbff");
  // Roof, railing and power conduits
  for (let x = 0; x < 600; x += 38) {
    box(x, 248, 4, 39, "#06122b");
    box(x, 248, 1, 36, "#3565a1");
  }
  for (let y of [248, 261, 282]) {
    box(0, y, 600, 4, "#061028");
    box(0, y, 600, 1, "#3873aa");
  }
  box(0, 286, 600, 74, "#071126");
  for (let x = -300; x < 1000; x += 55)
    for (let y = 0; y < 75; y++)
      box(x + ((x - 450) * y) / 220, 286 + y, 1, 1, "#20355a");
  for (let y of [290, 301, 317, 343]) box(0, y, 600, 1, "#20355a");
  for (let x of [293, 551, 581]) {
    let y = 255 - r(30);
    box(x, y, 35, 292 - y, "#040d23");
    box(x, y, 35, 2, "#365880");
    box(x + 3, y + 5, 27, 285 - y, "#16294b");
    for (let j = 0; j < 6; j++) box(x + 6, y + 9 + j * 3, 20, 2, "#071127");
    box(x + 6, y + 30, 7, 1, "#45ffe7");
  }
  for (let j = 0; j < 13; j++) {
    let w = 80 - Math.max(0, j - 6) * 4;
    box(446 - w, 291 + j, 2 * w, 1, j === 7 ? "#24dadf" : "#030a20");
  }
  for (let y = -15; y <= 15; y++) {
    let w = 80 - Math.max(0, Math.abs(y) - 6) * 4;
    box(446 - w, 288 + y, 2 * w, 1, Math.abs(y) === 15 ? "#6087bc" : "#253860");
    box(448 - w, 288 + y, 2 * w - 4, 1, "#0b1938");
  }
  for (let a = 0; a < 6.284; a += 0.006)
    for (let w of [44, 62, 68])
      if (w !== 62 || Math.sin(a * 10) > 0.1)
        box(
          446 + w * Math.cos(a),
          288 + w * 0.18 * Math.sin(a),
          2,
          1,
          "#42ffed",
        );
  glow(446, 280, 82, "#00fff74a");
  const shade = c.createLinearGradient(0, 0, 600, 0);
  shade.addColorStop(0, "#040a1bf5");
  shade.addColorStop(0.36, "#040a1bd9");
  shade.addColorStop(0.68, "#040a1b00");
  box(0, 0, 600, 360, shade);
}

function illustrate(n, active, leds = [],canvas=document.querySelector(".stage canvas")) {
  const c = canvas.getContext("2d");
  const dark = "#071029",
    blue = "#304e87",
    mint = "#58ffde",
    light = "#acddff",
    pink = "#e586ff";
  const rect = (x, y, w, h, f) => {
    c.fillStyle = f;
    c.fillRect(x, y, w, h);
  };
  function screen(x, y, w, h) {
    rect(x - 3, y - 3, w + 6, h + 7, blue);
    rect(x, y, w, h, dark);
    for (let i = 0; i < h - 5; i += 5)
      rect(
        x + 4 + (i % 8),
        y + 3 + i,
        4 + ((i * 17 + 8) % (w - 16)),
        2,
        [mint, light, pink][i % 3],
      );
  }
  function books(x, y) {
    for (let i = 0; i < 9; i++)
      rect(
        x + i * 5,
        y + (i % 4),
        4,
        16 - (i % 4),
        [pink, light, mint, blue][i % 4],
      );
  }
  if ([1, 2, 7, 9].includes(n)) {
    c.drawImage(
      document.querySelector("#city"),
      250,
      40,
      350,
      210,
      0,
      0,
      400,
      200,
    );
  }
  if (n === 1) {
    rect(0, 0, 207, 200, "#172247");
    rect(305, 0, 5, 140, dark);
    rect(200, 92, 200, 8, blue);
    rect(0, 122, 400, 78, dark);
    rect(0, 119, 400, 33, "#46538c");
    rect(0, 152, 400, 3, pink);
    for (let i of [0, 1]) {
      books(21, 15 + i * 25);
      books(66, 15 + i * 25);
      rect(12, 31 + i * 25, 130, 4, blue);
    }
    rect(121, 102, 12, 25, dark);
    screen(75, 66, 102, 51);
    rect(87, 134, 80, 11, dark);
    for (let i = 0; i < 20; i++)
      rect(89 + i * 4, 136, 3, 6, i % 2 ? blue : mint);
    screen(202, 97, 52, 33);
    rect(197, 134, 62, 4, light);
    rect(273, 121, 36, 23, light);
    rect(275, 123, 10, 13, blue);
    rect(286, 126, 19, 2, dark);
    c.drawImage(document.querySelector(".byte"), 332, 84, 50, 50);
    rect(17, 128, 39, 17, "#f8c98b");
    rect(36, 128, 1, 17, dark);
  }
  if (n === 2) {
    rect(0, 130, 400, 70, "#14384a");
    for (let x of [50, 153, 256]) {
      rect(x, 60, 94, 76, "#a46868");
      rect(x - 3, 55, 100, 6, light);
      for (let i = 0; i < 7; i++)
        for (let j = 0; j < 4; j++)
          rect(x + 6 + i * 12, 65 + j * 17, 8, 12, j === 2 ? "#ffcf92" : dark);
    }
    rect(165, 42, 70, 95, blue);
    rect(175, 86, 50, 51, dark);
    c.fillStyle = "white";
    c.font = "bold 18px monospace";
    c.fillText("ADA", 183, 73);
    for (let x of [18, 95, 292, 369]) {
      rect(x, 102, 4, 44, dark);
      for (let j = 0; j < 5; j++)
        rect(
          x - 6 - j * 2,
          80 + j * 6,
          16 + j * 4,
          9,
          j % 2 ? "#197d78" : "#215e69",
        );
    }
    rect(0, 159, 400, 5, blue);
    rect(0, 159, active.length * 100, 5, mint);
  }
  if (n === 3 || n === 8) {
    for (let i = 0; i < 400; i += n === 8 ? 40 : 16) {
      rect(i, 0, 1, 200, "#142849");
      rect(0, i, 400, 1, "#142849");
    }
    if (n === 3) {
      for (let i = 0; i < 8; i++) {
        let x = 56 + (i % 4) * 96,
          y = i < 4 ? 48 : 152,
          f = active.includes(i) ? mint : blue;
        rect(Math.min(x, 200), 99, Math.abs(x - 200), 3, f);
        rect(x, y < 100 ? y : 100, 3, 52, f);
      }
      rect(177, 78, 46, 44, light);
      rect(180, 81, 40, 41, dark);
      if (active.length < 8) {
        rect(181, 82, 18, 40, blue);
        rect(201, 82, 18, 40, blue);
      } else rect(180, 118, 40, 4, mint);
    }
  }
  if (n === 4) {
    rect(15, 15, 370, 170, "#96afc9");
    for (let x = 24; x < 380; x += 6)
      for (let y = 24; y < 180; y += 6) rect(x, y, 2, 2, blue);
    for (let y of [31, 169]) rect(19, y, 362, 2, y === 31 ? "#d55762" : blue);
    leds.forEach((on, i) => {
      let x = 54 + i * 96;
      rect(x - 21, 144, 44, 16, dark);
      c.font = "bold 12px monospace";
      c.fillStyle = on ? mint : light;
      c.fillText(["AND", "OR", "XOR", "NOT A"][i], x - 16, 156);
      for (let j of [-14, 14]) {
        rect(x + j, 69, 3, 65, on ? mint : blue);
        rect(Math.min(x, x + j), 69, 17, 3, on ? mint : blue);
        rect(x + j - 2, 90, 8, 19, "#ffe19b");
        rect(x + j - 2, 97, 8, 4, "#b34522");
        rect(x + j - 6, 124, 16, 16, dark);
        rect(x + j - 3, 127, 10, 8, "#57afd6");
      }
      rect(x - 6, 57, 15, 24, dark);
      rect(x - 8, 45, 19, 15, on ? "#06c891" : blue);
      rect(x - 5, 41, 13, 15, on ? mint : dark);
    });
  }
  if (n === 5) {
    rect(0, 0, 400, 200, "#514674");
    rect(0, 110, 400, 90, "#252048");
    screen(118, 10, 164, 68);
    books(12, 66);
    rect(6, 82, 95, 4, light);
    for (let i = 0; i < 4; i++) {
      let x = i * 96 + 19;
      rect(x - 12, 141, 94, 24, "#ba816c");
      rect(x, 165, 5, 35, blue);
      screen(x, 108, 68, 35);
      rect(x - 5, 148, 78, 6, light);
    }
  }
}

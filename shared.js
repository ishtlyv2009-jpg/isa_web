const language = (() => {
  try {
    return localStorage.getItem("isa-language") || "en";
  } catch {
    return "en";
  }
})();
const tr = (text) => translations[text]?.[language] || text;
(() => {
  const root = document.documentElement,
    bar = document.querySelector(".bar"),
    page = document.body.dataset.page;
  const base = page && page !== "home" ? "../" : "";
  const standard = page ? "classic.html" : "index.html";
  root.lang = language;
  if (page) skyline(false);
  const tools = `<button id="sound">
        <svg
          width="19"
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
        >
          <path d="M2 7h4l5-4v14l-5-4H2Z" />
          <path id="waves" d="M14 8l5 5m0-5-5 5" /></svg
        ><span>Sound off</span>
      </button>
      <button id="map">
        <svg
          width="18"
          viewBox="0 0 18 18"
          stroke="currentColor"
          fill="none"
          stroke-width="1.5"
        >
          <path d="M1 4l5-2 6 2 5-2v12l-5 2-6-2-5 2zM6 2v12m6-10v12" /></svg
        >Journey map
      </button>
    `;
  bar.innerHTML = `<a id="home" href="${base + standard}"><svg viewBox="0 0 30 24" width="32" fill="currentColor">
          <path d="M0 0h30v24H0zm2 2v20h26V2z" fill-rule="evenodd" />
          <path
            d="M6 6l6 6-6 6M15 17h9"
            stroke="currentColor"
            stroke-width="3"
            fill="none"
          />
        </svg>
        ISA OS
      </a>
 <nav class="modes"><a href="${base}index.html#resume" target="_top" class="${!page ? "active" : ""}">Journey</a><a id="standard" class="${page ? "active" : ""}" href="${base}classic.html">Standard</a></nav>
 <nav class="links">${page ? `<a href="${base}html/about.html">About</a><a href="${base}html/projects.html">Projects</a><span class="site-nav"></span>` : tools}</nav>
 <div class="preferences"><button id="theme"></button><select id="language" aria-label="Language"><option value="en">EN</option><option value="az">AZ</option><option value="ru">RU</option></select></div>`;
  if (window.frameElement?.classList.contains("report")) bar.hidden = true;
  const theme = document.querySelector("#theme"),
    lang = document.querySelector("#language");
  lang.value = language;
  function put(key, value) {
    try {
      localStorage.setItem("isa-" + key, value);
    } catch {}
  }
  function apply(light) {
    root.dataset.theme = light ? "light" : "dark";
    theme.innerHTML = light ? "☾" : "☀";
    theme.title = theme.ariaLabel = tr(light ? "Dark mode" : "Light mode");
  }
  let light = false;
  try {
    light = localStorage.getItem("isa-theme") === "light";
  } catch {}
  apply(light);
  theme.onclick = () => {
    apply((light = !light));
    put("theme", root.dataset.theme);
  };
  lang.onchange = () => {
    put("language", lang.value);
    if (!page && document.body.classList.contains("play"))
      history.replaceState(null, "", "#resume");
    location.reload();
  };
  window.addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    try {
      if ((localStorage.getItem("isa-language") || "en") !== language)
        location.reload();
      apply((light = localStorage.getItem("isa-theme") === "light"));
    } catch {}
  });
  if (language === "en") return;
  function translate(node) {
    if (node.nodeType === 3) {
      const key = node.data.trim().replace(/\s+/g, " ");
      const value = tr(key);
      if (value !== key) node.data = node.data.replace(node.data.trim(), value);
      return;
    }
    if (node.nodeType !== 1 || node.matches("script,style,svg,code")) return;
    for (const name of ["aria-label", "alt", "title"])
      if (node.hasAttribute(name))
        node.setAttribute(name, tr(node.getAttribute(name)));
    node.childNodes.forEach(translate);
  }
  translate(document.body);
  document.title = document.title.split(" — ").map(tr).join(" — ");
  new MutationObserver((records) =>
    records.forEach((record) => record.addedNodes.forEach(translate)),
  ).observe(document.body, { childList: true, subtree: true });
})();

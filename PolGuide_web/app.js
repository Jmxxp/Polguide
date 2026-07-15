const app = document.querySelector("#app");
const img = (path) => `images/${path}`;
const homeDefaults = { colorA: "#071013", colorB: "#101a1f", zoom: 1, lensNames: {} };

const homeItems = [
  ["progressive", "Progressivas", 380, 300, "#dcba42"],
  ["single", "Monofocais", 380, 425, "#dcba42"],
  ["office", "Ocupacionais", 380, 550, "#dcba42"],
  ["sport", "Esporte", 270, 363, "#dcba42"],
  ["thickness", "Espessura", 490, 488, "#bdfaff"],
  ["coatings", "Tratamentos", 600, 550, "#8cf73f"],
  ["transitions", "Fotocromáticas", 710, 233, "#fff"],
  ["nu_polar", "Polarizadas", 710, 360, "#fff"],
  ["driverware", "Direção", 710, 488, "#fff"],
  ["color", "Cores", 820, 300, "#ff92ff"],
  ["mirror", "Espelhadas", 820, 425, "#29abe2"],
];

const navLabels = {
  progressive: "Lentes progressivas",
  single: "Lentes monofocais",
  office: "Lentes ocupacionais",
  sport: "Lentes esportivas",
  thickness: "Espessura",
  coatings: "Tratamentos",
  transitions: "Fotocromáticas",
  nu_polar: "Polarizadas",
  driverware: "Direção",
  color: "Cores",
  mirror: "Espelhadas",
};

const navShortLabels = {
  progressive: "Progressivas",
  single: "Monofocais",
  office: "Ocupacionais",
  sport: "Esporte",
  thickness: "Espessura",
  coatings: "Tratamentos",
  transitions: "Fotocromáticas",
  nu_polar: "Polarizadas",
  driverware: "Direção",
  color: "Cores",
  mirror: "Espelhadas",
};

const lensNameDefaults = {
  standard: "Padrão",
  matrix: "Matrix",
  sequel: "Sequel",
  varia: "Varia",
};

const navItems = [
  ["progressive", "progressive_nav.png"],
  ["single", "single_nav.png"],
  ["office", "office_nav.png"],
  ["sport", "sport_nav.png"],
  ["thickness", "thickness_nav.png"],
  ["coatings", "coatings_nav.png"],
  ["transitions", "transitions_nav.png"],
  ["nu_polar", "polarised_nav.png"],
  ["driverware", "drivewear_nav.png"],
  ["color", "colors_nav.png"],
  ["mirror", "mirror_nav.png"],
];

const productScreens = {
  progressive: {
    title: "Lentes progressivas",
    base: "background/progressive",
    products: ["standard", "matrix", "sequel", "varia"],
    images: ["image1", "image2", "image3"],
    initial: "standard",
  },
  single: {
    title: "Lentes monofocais",
    base: "background/single",
    products: ["standard", "matrix"],
    images: ["image1", "image2"],
    initial: "standard",
  },
  office: {
    title: "Lentes ocupacionais",
    base: "background/office",
    products: ["standard", "matrix", "sequel"],
    images: ["image1", "image2", "image3"],
    initial: "standard",
  },
  sport: {
    title: "Lentes esportivas",
    base: "background/sport",
    products: ["standard", "matrix"],
    images: ["image1", "image2", "image3"],
    initial: "standard",
  },
};

const compareScreens = {
  coatings: {
    title: "Tratamentos",
    base: "background/coatings",
    images: ["image1", "image2", "image3", "image4", "image5"],
    imageLabels: ["Reflexo", "Poeira", "Hidrofóbica", "Marcas", "Riscos"],
    before: "without.jpg",
    after: "with.jpg",
    note: "Compare lentes com e sem tratamento arrastando diretamente na imagem.",
  },
  driverware: {
    title: "Direção",
    base: "background/driverware",
    singleBefore: "drivewear_without.jpg",
    singleAfter: "drivewear_with.jpg",
    note: "Comparação Drivewear reconstruída a partir dos recursos originais.",
  },
};

const polarScenes = ["Água", "Sol", "Praia"];
const polarTintSwatches = {
  brown: ["#c28a4f", "#6b3d19"],
  grey: ["#d8dbdb", "#5f676b"],
  without: ["transparent", "transparent"],
};

const colorGroups = {
  classic: {
    title: "Tons clássicos",
    base: "background/color/classic",
    values: ["grey_5", "grey_15", "grey_35", "grey_50", "grey_75", "grey_90", "brown_5", "brown_15", "brown_35", "brown_50", "brown_75", "brown_90", "g15_5", "g15_15", "g15_35", "g15_50", "g15_75", "g15_90"],
  },
  royal: {
    title: "Tons Royal",
    base: "background/color/royal",
    values: ["royal_blue", "royal_green", "royal_lavander", "royal_orange", "royal_pink", "royal_red", "royal_rose", "royal_violet"],
  },
  sport: {
    title: "Tons esportivos",
    base: "background/color/sport",
    values: ["sport_tennis", "sport_golf", "sport_sailing", "sport_ski"],
  },
};

const mirrorValues = ["silver_light", "silver", "gold_light", "gold", "blue", "green", "red", "firered"];

const colorSwatches = {
  grey_5: ["#f3f3f1", "#d9d9d5"],
  grey_15: ["#e4e4e0", "#c9c9c4"],
  grey_35: ["#c6c6c1", "#969691"],
  grey_50: ["#aaa9a4", "#74736f"],
  grey_75: ["#777670", "#464541"],
  grey_90: ["#3d3d39", "#161614"],
  brown_5: ["#ead2cd", "#c7aaa4"],
  brown_15: ["#d6afa8", "#a77770"],
  brown_35: ["#b57c75", "#79423d"],
  brown_50: ["#8e4037", "#541b17"],
  brown_75: ["#5d211c", "#2b0c09"],
  brown_90: ["#32100d", "#120504"],
  g15_5: ["#e4f2ec", "#bfd7cc"],
  g15_15: ["#c7ded5", "#9bbbae"],
  g15_35: ["#9fc1b2", "#6f9484"],
  g15_50: ["#739b88", "#446b59"],
  g15_75: ["#3f765c", "#17462f"],
  g15_90: ["#0d5235", "#062617"],
  royal_blue: ["#5eb8f2", "#0c67a6"],
  royal_green: ["#63c682", "#176a3a"],
  royal_lavander: ["#c9b3ef", "#7657be"],
  royal_orange: ["#ffae4c", "#c7570c"],
  royal_pink: ["#ff9fca", "#c74882"],
  royal_red: ["#f15c5c", "#a31624"],
  royal_rose: ["#ed9cab", "#b84b65"],
  royal_violet: ["#a47af0", "#5529a2"],
  sport_tennis: ["#cf4844", "#6b1512"],
  sport_golf: ["#56a96a", "#1d5a30"],
  sport_sailing: ["#4b9bd8", "#174c83"],
  sport_ski: ["#b8d5ef", "#6b93b9"],
};

const mirrorSwatches = {
  silver_light: ["#f4f7f6", "#aeb7b8"],
  silver: ["#d5d8d8", "#70777a"],
  gold_light: ["#ffe8a4", "#d0a431"],
  gold: ["#ffc739", "#a66a08"],
  blue: ["#5fc5ff", "#0d5a9c"],
  green: ["#83d36c", "#276a2e"],
  red: ["#ef5a67", "#9d1322"],
  firered: ["#ff9a22", "#c6250b"],
};

const valueLabels = {
  standard: "Padrão",
  matrix: "Matrix",
  sequel: "Sequel",
  varia: "Varia",
  brown: "Marrom",
  grey: "Cinza",
  without: "Sem lente",
  silver_light: "Prata claro",
  silver: "Prata",
  gold_light: "Dourado claro",
  gold: "Dourado",
  blue: "Azul",
  green: "Verde",
  red: "Vermelho",
  firered: "Vermelho fogo",
  grey_5: "Cinza 5%",
  grey_15: "Cinza 15%",
  grey_35: "Cinza 35%",
  grey_50: "Cinza 50%",
  grey_75: "Cinza 75%",
  grey_90: "Cinza 90%",
  brown_5: "Marrom 5%",
  brown_15: "Marrom 15%",
  brown_35: "Marrom 35%",
  brown_50: "Marrom 50%",
  brown_75: "Marrom 75%",
  brown_90: "Marrom 90%",
  g15_5: "G15 5%",
  g15_15: "G15 15%",
  g15_35: "G15 35%",
  g15_50: "G15 50%",
  g15_75: "G15 75%",
  g15_90: "G15 90%",
  royal_blue: "Royal azul",
  royal_green: "Royal verde",
  royal_lavander: "Royal lavanda",
  royal_orange: "Royal laranja",
  royal_pink: "Royal rosa",
  royal_red: "Royal vermelho",
  royal_rose: "Royal rose",
  royal_violet: "Royal violeta",
  sport_tennis: "Tênis",
  sport_golf: "Golfe",
  sport_sailing: "Vela",
  sport_ski: "Esqui",
};

function clear() {
  applyGlobalSettings(getHomeSettings());
  app.replaceChildren();
}

function getHomeSettings() {
  try {
    const stored = JSON.parse(localStorage.getItem("polguideHome") || "{}");
    return {
      ...homeDefaults,
      ...stored,
      lensNames: { ...homeDefaults.lensNames, ...(stored.lensNames || {}) },
      zoom: Number(stored.zoom || homeDefaults.zoom),
    };
  } catch {
    return { ...homeDefaults };
  }
}

function saveHomeSettings(settings) {
  localStorage.setItem("polguideHome", JSON.stringify(settings));
}

function applyHomeSettings(scene, settings) {
  scene.style.setProperty("--home-color-a", settings.colorA);
  scene.style.setProperty("--home-color-b", settings.colorB);
}

function applyGlobalSettings(settings) {
  const zoom = Math.min(1.35, Math.max(0.75, Number(settings.zoom || 1)));
  document.documentElement.style.setProperty("--app-zoom", zoom.toFixed(2));
}

function lensName(value, settings = getHomeSettings()) {
  return settings.lensNames?.[value] || lensNameDefaults[value] || valueLabels[value] || labelizeFallback(value);
}

function el(tag, className, attrs = {}) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (tag === "img") node.draggable = false;
  Object.entries(attrs).forEach(([key, value]) => {
    if (key === "text") node.textContent = value;
    else if (key === "html") node.innerHTML = value;
    else node.setAttribute(key, value);
  });
  return node;
}

function renderHome() {
  clear();
  const settings = getHomeSettings();
  const scene = el("section", "scene home");
  applyHomeSettings(scene, settings);
  applyGlobalSettings(settings);

  const settingsButton = el("button", "settings-btn", { type: "button", "aria-label": "Configurações", text: "Config" });
  const settingsPanel = el("aside", "settings-panel");
  settingsPanel.hidden = new URLSearchParams(window.location.search).get("settings") !== "1";

  const colorA = el("input", "", { type: "color", value: settings.colorA, "aria-label": "Primeira cor do fundo" });
  const colorB = el("input", "", { type: "color", value: settings.colorB, "aria-label": "Segunda cor do fundo" });
  const zoom = el("input", "", { type: "range", min: "75", max: "135", value: String(Math.round((settings.zoom || 1) * 100)), "aria-label": "Zoom do app" });
  const zoomValue = el("span", "setting-value", { text: `${zoom.value}%` });
  const nameGrid = el("div", "name-grid");
  const resetNames = el("button", "option", { type: "button", text: "Nomes padrão" });
  const reset = el("button", "option", { type: "button", text: "Padrão" });

  function updateHomeSetting(key, value) {
    settings[key] = value;
    saveHomeSettings(settings);
    applyHomeSettings(scene, settings);
    applyGlobalSettings(settings);
  }

  colorA.oninput = () => updateHomeSetting("colorA", colorA.value);
  colorB.oninput = () => updateHomeSetting("colorB", colorB.value);
  zoom.oninput = () => {
    zoomValue.textContent = `${zoom.value}%`;
    updateHomeSetting("zoom", Number(zoom.value) / 100);
  };
  Object.keys(lensNameDefaults).forEach((id) => {
    const input = el("input", "name-input", { type: "text", value: lensName(id, settings), "aria-label": `Nome de ${lensNameDefaults[id]}` });
    input.onchange = () => {
      settings.lensNames[id] = input.value.trim() || lensNameDefaults[id];
      saveHomeSettings(settings);
      renderHome();
      document.querySelector(".settings-panel").hidden = false;
    };
    nameGrid.append(el("label", "", { text: lensNameDefaults[id] }), input);
  });
  resetNames.onclick = () => {
    settings.lensNames = {};
    saveHomeSettings(settings);
    renderHome();
  };
  reset.onclick = () => {
    localStorage.removeItem("polguideHome");
    renderHome();
  };

  settingsButton.onclick = () => {
    settingsPanel.hidden = !settingsPanel.hidden;
  };
  settingsPanel.append(
    el("label", "", { text: "Cor 1" }),
    colorA,
    el("label", "", { text: "Cor 2" }),
    colorB,
    el("label", "", { text: "Zoom" }),
    zoomValue,
    zoom,
    el("h3", "", { text: "Nomes das lentes" }),
    nameGrid,
    resetNames,
    reset,
  );

  const shell = el("div", "home-shell");

  const menu = el("div", "home-menu");

  homeItems.forEach(([id, label, x, y, color]) => {
    const button = el("button", "hex-btn", { type: "button", "aria-label": label });
    button.style.left = `${(x / 960) * 100}%`;
    button.style.top = `${(y / 640) * 100}%`;
    button.onclick = () => renderScene(id);
    button.append(el("img", "", { src: img(`pocetna/sextagons/${id}.png`), alt: "" }));
    const text = el("span", "hex-label", { text: label });
    text.style.color = color;
    button.append(text);
    menu.append(button);
  });

  shell.append(menu);
  scene.append(settingsButton, settingsPanel, shell);
  app.append(scene);
}

function chrome(scene, id, title) {
  const topbar = el("div", "topbar");
  const back = el("button", "back", { type: "button", text: "VOLTAR" });
  back.onclick = renderHome;
  topbar.append(back, el("h1", "title", { text: title }));
  scene.append(topbar);

  const nav = el("nav", "footer-nav");
  navItems.forEach(([navId, file]) => {
    const label = navShortLabels[navId];
    const button = el("button", `nav-btn${navId === id ? " active" : ""}`, { type: "button", "aria-label": label });
    button.onclick = () => renderScene(navId);
    button.append(el("img", "", { src: img(`footer/${file}`), alt: "" }));
    button.append(el("span", "", { text: label }));
    nav.append(button);
  });
  scene.append(nav);
}

function renderScene(id) {
  if (productScreens[id]) return renderProduct(id);
  if (compareScreens[id]) return renderCompare(id);
  if (id === "color") return renderColor();
  if (id === "mirror") return renderMirror();
  if (id === "nu_polar") return renderPolar();
  if (id === "transitions") return renderTransitions();
  if (id === "thickness") return renderThickness();
  renderHome();
}

function renderProduct(id) {
  clear();
  const data = productScreens[id];
  const state = { product: data.initial, image: data.images[0] };
  const scene = el("section", "scene");
  const preview = el("div", "preview");
  const bg = el("img", "", { alt: "" });
  preview.append(bg);
  scene.append(preview);
  chrome(scene, id, data.title);

  const panel = el("aside", "panel control-dock");
  panel.append(el("h2", "", { text: "Tipo de lente" }));
  const products = el("div", "option-grid");
  const imageChoices = el("div", "option-grid");

  function update() {
    bg.src = img(`${data.base}/${state.image}/${state.product}.jpg`);
    products.querySelectorAll("button").forEach((button) => button.classList.toggle("active", button.dataset.value === state.product));
    imageChoices.querySelectorAll("button").forEach((button) => button.classList.toggle("active", button.dataset.value === state.image));
  }

  data.products.forEach((product) => {
    const button = el("button", "option", { type: "button", text: lensName(product), "data-value": product });
    button.onclick = () => {
      state.product = product;
      update();
    };
    products.append(button);
  });
  data.images.forEach((imageName, index) => {
    const button = el("button", "option", { type: "button", text: `Cena ${index + 1}`, "data-value": imageName });
    button.onclick = () => {
      state.image = imageName;
      update();
    };
    imageChoices.append(button);
  });

  panel.append(products, el("h2", "", { text: "Cenário" }), imageChoices);
  scene.append(panel);
  app.append(scene);
  update();
}

function renderCompare(id) {
  clear();
  const data = compareScreens[id];
  const state = { image: data.images ? data.images[0] : null, split: 50 };
  const scene = el("section", "scene");
  const compare = el("div", "compare");
  const before = el("img", "", { alt: "" });
  const after = el("img", "top", { alt: "" });
  const handle = el("div", "compare-handle", { "aria-hidden": "true" });
  compare.append(before, after, handle);
  scene.append(compare);
  chrome(scene, id, data.title);

  const panel = el("aside", "panel control-dock compare-dock");

  function moveSplit(event) {
    const rect = compare.getBoundingClientRect();
    const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
    state.split = (x / rect.width) * 100;
    compare.style.setProperty("--split", `${state.split}%`);
  }

  compare.onpointerdown = (event) => {
    event.preventDefault();
    compare.classList.add("dragging");
    compare.setPointerCapture(event.pointerId);
    moveSplit(event);
  };
  compare.onpointermove = (event) => {
    if (compare.classList.contains("dragging")) moveSplit(event);
  };
  compare.onpointerup = (event) => {
    compare.classList.remove("dragging");
    compare.releasePointerCapture(event.pointerId);
  };
  compare.onpointercancel = () => compare.classList.remove("dragging");

  if (data.images) {
    panel.append(el("h2", "", { text: "Cenário" }));
    const choices = el("div", "option-grid");
    data.images.forEach((imageName, index) => {
      const button = el("button", "option", { type: "button", text: data.imageLabels?.[index] || `Cena ${index + 1}`, "data-value": imageName });
      button.onclick = () => {
        state.image = imageName;
        update();
      };
      choices.append(button);
    });
    panel.append(choices);
  }

  function update() {
    if (data.images) {
      before.src = img(`${data.base}/${state.image}/${data.before}`);
      after.src = img(`${data.base}/${state.image}/${data.after}`);
    } else {
      before.src = img(`${data.base}/${data.singleBefore}`);
      after.src = img(`${data.base}/${data.singleAfter}`);
    }
    compare.style.setProperty("--split", `${state.split}%`);
    panel.querySelectorAll("[data-value]").forEach((button) => button.classList.toggle("active", button.dataset.value === state.image));
  }

  if (data.images) scene.append(panel);
  app.append(scene);
  update();
}

function renderColor() {
  clear();
  const state = { group: "classic", value: "brown_5" };
  const scene = el("section", "scene");
  const bg = el("img", "bg", { alt: "" });
  scene.append(bg);
  chrome(scene, "color", "Lentes coloridas");
  const panel = el("aside", "panel control-dock swatch-dock color-dock");
  const groups = el("div", "option-grid");
  const swatches = el("div", "swatches");

  function update() {
    const group = colorGroups[state.group];
    bg.src = img(`${group.base}/${state.value}.jpg`);
    groups.querySelectorAll("button").forEach((button) => button.classList.toggle("active", button.dataset.value === state.group));
    swatches.replaceChildren();
    group.values.forEach((value) => {
      const button = el("button", "swatch", { type: "button", "aria-label": labelize(value) });
      const colors = colorSwatches[value] || ["#d7d7d7", "#777"];
      button.style.setProperty("--swatch-a", colors[0]);
      button.style.setProperty("--swatch-b", colors[1]);
      button.classList.toggle("active", value === state.value);
      button.onclick = () => {
        state.value = value;
        update();
      };
      swatches.append(button);
    });
  }

  Object.entries(colorGroups).forEach(([key, group]) => {
    const button = el("button", "option", { type: "button", text: group.title, "data-value": key });
    button.onclick = () => {
      state.group = key;
      state.value = group.values[0];
      update();
    };
    groups.append(button);
  });

  panel.append(el("h2", "", { text: "Tons" }), groups, el("h2", "", { text: "Cor" }), swatches);
  scene.append(panel);
  app.append(scene);
  update();
}

function renderMirror() {
  clear();
  const state = { value: "silver_light" };
  const scene = el("section", "scene");
  const bg = el("img", "bg", { alt: "" });
  scene.append(bg);
  chrome(scene, "mirror", "Lentes espelhadas");
  const panel = el("aside", "panel control-dock swatch-dock mirror-dock");
  const swatches = el("div", "swatches");

  function update() {
    bg.src = img(`background/mirror/${state.value}.jpg`);
    swatches.querySelectorAll("button").forEach((button) => button.classList.toggle("active", button.dataset.value === state.value));
  }

  mirrorValues.forEach((value) => {
    const button = el("button", "swatch", { type: "button", "aria-label": labelize(value), "data-value": value });
    const colors = mirrorSwatches[value] || ["#d7d7d7", "#777"];
    button.style.setProperty("--swatch-a", colors[0]);
    button.style.setProperty("--swatch-b", colors[1]);
    button.onclick = () => {
      state.value = value;
      update();
    };
    swatches.append(button);
  });

  panel.append(el("h2", "", { text: "Cor" }), swatches);
  scene.append(panel);
  app.append(scene);
  update();
}

function renderPolar() {
  clear();
  const state = { image: "image1", tint: "brown" };
  const scene = el("section", "scene");
  const bg = el("img", "bg", { alt: "" });
  scene.append(bg);
  chrome(scene, "nu_polar", "Polarizadas");
  const panel = el("aside", "panel control-dock");
  const scenes = el("div", "option-grid");
  const tints = el("div", "option-grid");

  function update() {
    bg.src = img(`background/nu_polar/${state.image}/${state.tint}.jpg`);
    scenes.querySelectorAll("button").forEach((button) => button.classList.toggle("active", button.dataset.value === state.image));
    tints.querySelectorAll("button").forEach((button) => button.classList.toggle("active", button.dataset.value === state.tint));
  }

  ["image1", "image2", "image3"].forEach((imageName, index) => {
    const button = el("button", "option", { type: "button", text: polarScenes[index], "data-value": imageName });
    button.onclick = () => {
      state.image = imageName;
      update();
    };
    scenes.append(button);
  });
  ["brown", "grey", "without"].forEach((tint) => {
    const button = el("button", `option visual-option${tint === "without" ? " no-lens" : ""}`, { type: "button", "aria-label": labelize(tint), "data-value": tint });
    if (tint === "without") {
      button.innerHTML = `<svg class="fa-ban-icon" viewBox="0 0 512 512" aria-hidden="true" focusable="false"><path d="M367.2 412.5 99.5 144.8C77.1 176.1 64 214.5 64 256c0 106 86 192 192 192 41.5 0 79.9-13.1 111.2-35.5zm45.3-45.3C434.9 335.9 448 297.5 448 256c0-106-86-192-192-192-41.5 0-79.9 13.1-111.2 35.5zM0 256a256 256 0 1 1 512 0A256 256 0 1 1 0 256z"/></svg>`;
    }
    const colors = polarTintSwatches[tint];
    if (colors) {
      button.style.setProperty("--swatch-a", colors[0]);
      button.style.setProperty("--swatch-b", colors[1]);
    }
    button.onclick = () => {
      state.tint = tint;
      update();
    };
    tints.append(button);
  });

  panel.append(el("h2", "", { text: "Cenário" }), scenes, el("h2", "", { text: "Tom" }), tints);
  scene.append(panel);
  app.append(scene);
  update();
}

function renderTransitions() {
  clear();
  const state = { tint: "brown" };
  const scene = el("section", "scene");
  const bg = el("img", "bg", { src: img("background/transitions/panorama.jpg"), alt: "" });
  const lens = el("img", "transition-lens", { alt: "" });
  scene.append(bg, lens);
  chrome(scene, "transitions", "Fotocromáticas");
  const panel = el("aside", "panel control-dock");
  const tints = el("div", "option-grid");
  function update() {
    lens.src = img(`background/transitions/${state.tint}.png`);
    tints.querySelectorAll("button").forEach((button) => button.classList.toggle("active", button.dataset.value === state.tint));
  }
  ["brown", "grey"].forEach((tint) => {
    const button = el("button", "option", { type: "button", text: labelize(tint), "data-value": tint });
    button.onclick = () => {
      state.tint = tint;
      update();
    };
    tints.append(button);
  });
  panel.append(el("h2", "", { text: "Tom" }), tints);
  scene.append(panel);
  app.append(scene);
  update();
}

function renderThickness() {
  clear();
  const state = { index: "1_50", power: "p4" };
  const scene = el("section", "scene");
  const stage = el("div", "thickness-stage");
  const face = el("img", "thickness-face", { src: img("background/thickness/face.jpg"), alt: "" });
  const lens = el("img", "thickness-lens", { alt: "" });
  stage.append(face, lens);
  scene.append(stage);
  chrome(scene, "thickness", "Espessura");
  const panel = el("aside", "panel control-dock");
  const indexSelect = el("div", "option-grid");
  const power = el("input", "", { type: "range", min: "-10", max: "10", value: "4" });
  const current = el("div", "thickness-readout");

  function update() {
    const value = Number(power.value);
    state.power = value < 0 ? `m${Math.abs(value)}` : `p${value}`;
    lens.src = img(`background/thickness/sizes/b${state.index}${state.power}.png`);
    indexSelect.querySelectorAll("button").forEach((button) => button.classList.toggle("active", button.dataset.value === state.index));
    current.textContent = `${state.index.replace("_", ".")} / ${value > 0 ? "+" : ""}${value}.00`;
  }

  ["1_50", "1_60", "1_67", "1_74"].forEach((value) => {
    const button = el("button", "option", { type: "button", text: value.replace("_", "."), "data-value": value });
    button.onclick = () => {
      state.index = value;
      if (Number(power.value) === 0) power.value = "4";
      update();
    };
    indexSelect.append(button);
  });
  power.oninput = update;
  const sliderWrap = el("div", "slider-wrap");
  sliderWrap.append(current, power);
  panel.append(el("h2", "", { text: "Índice" }), indexSelect, el("h2", "", { text: "Grau" }), sliderWrap);
  scene.append(panel);
  app.append(scene);
  update();
}

function labelize(value) {
  return valueLabels[value] || labelizeFallback(value);
}

function labelizeFallback(value) {
  return value.replace(/_/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

const initialScreen = new URLSearchParams(window.location.search).get("screen");
if (initialScreen) renderScene(initialScreen);
else renderHome();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

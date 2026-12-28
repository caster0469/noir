(() => {
  const REMOTE_REGISTRY_URL =
    "https://raw.githubusercontent.com/caster0469/noircraft/main/registry/registry.json";
  const FETCH_TIMEOUT_MS = 8000;

  const body = document.body;
  const rawBase = (body.getAttribute("data-base") || "../..").replace(/\/+$/, "") || ".";
  const FALLBACK_REGISTRY_URL = `${rawBase}/data/extensions-fallback.json`;

  const dict = {
    ja: {
      "meta.title": "NoirCraft 拡張機能ギャラリー — Noir",
      "meta.desc":
        "NoirCraft 向け宣言的ターゲット拡張（Forge / NeoForge / Fabric など）の一覧と検索ギャラリー。",
      "hero.title": "拡張機能ギャラリー",
      "hero.subtitle":
        "実行スクリプトを含まない宣言的ターゲット拡張（JSON + テンプレート）で、対応ローダーや Minecraft バージョンを追加できます。",
      "hero.backCraft": "NoirCraft に戻る",
      "hero.spec": "EXTENSION_SPEC.md",
      "source.loading": "取得元: 読み込み中...",
      "source.remote": "Source: Remote Registry",
      "source.fallback": "Source: Local Fallback",
      "source.unavailable": "Source: Unavailable",
      "search.label": "拡張機能を検索",
      "search.placeholder": "名前・ID・説明・MCバージョン・ローダーで検索...",
      "filter.all": "All",
      "filter.official": "Official",
      "filter.verified": "Verified",
      "count.format": "{shown} / {total} 件",
      "spec.mc": "MC Version",
      "spec.loader": "Loader",
      "spec.jdk": "Required JDK",
      "spec.version": "Version",
      "spec.author": "Author",
      "status.available": "利用可能",
      "status.coming_soon": "準備中",
      "card.github": "GitHub",
      "card.download": "ZIP を取得",
      "card.comingSoon": "準備中",
      "state.loading": "レジストリを読み込んでいます...",
      "state.empty": "条件に一致する拡張機能が見つかりませんでした。",
      "state.error": "レジストリを取得できませんでした。",
      "dev.title": "拡張機能を作成する",
      "dev.desc":
        "extension.json・paths.json・テンプレートの構成とレジストリ登録手順は EXTENSION_SPEC.md で確認できます。",
      "dev.spec": "EXTENSION_SPEC.md を読む",
      "dev.registry": "registry.json を見る",
    },
    en: {
      "meta.title": "NoirCraft Extensions Gallery — Noir",
      "meta.desc":
        "Browse and search declarative target extensions (Forge, NeoForge, Fabric, and more) for NoirCraft.",
      "hero.title": "Extensions Gallery",
      "hero.subtitle":
        "Extend supported loaders and Minecraft versions with declarative target extensions (JSON + templates, no executable scripts).",
      "hero.backCraft": "Back to NoirCraft",
      "hero.spec": "EXTENSION_SPEC.md",
      "source.loading": "Source: Loading...",
      "source.remote": "Source: Remote Registry",
      "source.fallback": "Source: Local Fallback",
      "source.unavailable": "Source: Unavailable",
      "search.label": "Search extensions",
      "search.placeholder": "Search by name, ID, description, MC version, or loader...",
      "filter.all": "All",
      "filter.official": "Official",
      "filter.verified": "Verified",
      "count.format": "{shown} / {total}",
      "spec.mc": "MC Version",
      "spec.loader": "Loader",
      "spec.jdk": "Required JDK",
      "spec.version": "Version",
      "spec.author": "Author",
      "status.available": "Available",
      "status.coming_soon": "Coming soon",
      "card.github": "GitHub",
      "card.download": "Download ZIP",
      "card.comingSoon": "Coming soon",
      "state.loading": "Loading registry...",
      "state.empty": "No extensions matched your filters.",
      "state.error": "Could not load the extension registry.",
      "dev.title": "Build an extension",
      "dev.desc":
        "See EXTENSION_SPEC.md for extension.json, paths.json, template conventions, and registry submission guidelines.",
      "dev.spec": "Read EXTENSION_SPEC.md",
      "dev.registry": "View registry.json",
    },
  };

  const LOADER_LABELS = {
    forge: "Forge",
    neoforge: "NeoForge",
    fabric: "Fabric",
    quilt: "Quilt",
  };

  const state = {
    extensions: [],
    source: "loading", // "loading" | "remote" | "fallback" | "unavailable"
    query: "",
    tier: "all", // "all" | "official" | "verified"
    lang: getCurrentLang(),
  };

  const els = {
    sourceBadge: document.getElementById("ext-source-badge"),
    searchInput: document.getElementById("ext-search"),
    filterBtns: Array.from(document.querySelectorAll("[data-tier-filter]")),
    countLabel: document.getElementById("ext-count"),
    grid: document.getElementById("ext-grid"),
  };

  function getCurrentLang() {
    const docLang = document.documentElement.lang;
    if (docLang === "en" || docLang === "ja") return docLang;
    try {
      return localStorage.getItem("noir-lang") === "en" ? "en" : "ja";
    } catch {
      return "ja";
    }
  }

  function t(key) {
    const table = dict[state.lang] || dict.ja;
    return table[key] || dict.ja[key] || key;
  }

  function sanitizeUrl(value) {
    if (typeof value !== "string") return "";
    const trimmed = value.trim();
    if (!trimmed) return "";
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        return parsed.href;
      }
    } catch {
      return "";
    }
    return "";
  }

  function normalizeEntry(raw) {
    if (!raw || typeof raw !== "object") return null;
    const id = typeof raw.id === "string" ? raw.id.trim() : "";
    const name = typeof raw.name === "string" ? raw.name.trim() : "";
    if (!id || !name) return null;

    const loaderRaw = typeof raw.loader === "string" ? raw.loader.trim().toLowerCase() : "";
    const tierRaw = typeof raw.tier === "string" ? raw.tier.trim().toLowerCase() : "community";
    const statusRaw = typeof raw.status === "string" ? raw.status.trim().toLowerCase() : "available";
    const javaNum = Number(raw.javaVersion);

    return {
      id,
      name,
      description: typeof raw.description === "string" ? raw.description.trim() : "",
      loader: loaderRaw,
      mcVersion: raw.mcVersion != null ? String(raw.mcVersion).trim() : "",
      javaVersion: Number.isFinite(javaNum) && javaNum > 0 ? javaNum : null,
      tier: tierRaw === "official" || tierRaw === "verified" ? tierRaw : "community",
      author: typeof raw.author === "string" ? raw.author.trim() : "",
      repoUrl: sanitizeUrl(raw.repoUrl),
      downloadUrl: sanitizeUrl(raw.downloadUrl),
      version: typeof raw.version === "string" ? raw.version.trim() : "",
      status: statusRaw === "coming_soon" ? "coming_soon" : "available",
    };
  }

  function parseRegistry(payload) {
    if (!Array.isArray(payload)) return [];
    return payload.map(normalizeEntry).filter(Boolean);
  }

  async function fetchJsonWithTimeout(url, timeoutMs) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(url, {
        signal: controller.signal,
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function loadRegistry() {
    state.source = "loading";
    render();

    try {
      const remoteData = await fetchJsonWithTimeout(REMOTE_REGISTRY_URL, FETCH_TIMEOUT_MS);
      const parsed = parseRegistry(remoteData);
      if (parsed.length > 0) {
        state.extensions = parsed;
        state.source = "remote";
        render();
        return;
      }
    } catch {
      // Fall back to local snapshot
    }

    try {
      const fallbackData = await fetchJsonWithTimeout(FALLBACK_REGISTRY_URL, FETCH_TIMEOUT_MS);
      const parsed = parseRegistry(fallbackData);
      if (parsed.length > 0) {
        state.extensions = parsed;
        state.source = "fallback";
        render();
        return;
      }
    } catch {
      // Both sources failed
    }

    state.extensions = [];
    state.source = "unavailable";
    render();
  }

  function formatLoader(loader) {
    if (!loader) return "—";
    if (LOADER_LABELS[loader]) return LOADER_LABELS[loader];
    return loader.charAt(0).toUpperCase() + loader.slice(1);
  }

  function getFilteredExtensions() {
    const q = state.query.trim().toLowerCase();
    return state.extensions.filter((item) => {
      if (state.tier !== "all" && item.tier !== state.tier) return false;
      if (!q) return true;
      const haystack = [item.name, item.id, item.description, item.mcVersion, item.loader]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }

  function applyTexts() {
    document.title = t("meta.title");
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t("meta.desc"));

    document.querySelectorAll("[data-ext-i18n]").forEach((el) => {
      const key = el.getAttribute("data-ext-i18n");
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll("[data-ext-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-ext-placeholder");
      if (key) el.setAttribute("placeholder", t(key));
    });
  }

  function renderSourceBadge() {
    if (!els.sourceBadge) return;
    const keyMap = {
      loading: "source.loading",
      remote: "source.remote",
      fallback: "source.fallback",
      unavailable: "source.unavailable",
    };
    els.sourceBadge.textContent = t(keyMap[state.source] || "source.loading");
    els.sourceBadge.setAttribute("data-source", state.source);
  }

  function createSpecItem(label, value) {
    const wrap = document.createElement("div");
    wrap.className = "ext-spec-item";

    const dt = document.createElement("dt");
    dt.textContent = label;

    const dd = document.createElement("dd");
    dd.textContent = value;

    wrap.append(dt, dd);
    return wrap;
  }

  function createExtensionCard(item) {
    const card = document.createElement("article");
    card.className = "card ext-card";

    // Header
    const top = document.createElement("div");
    top.className = "ext-card-top";

    const titleWrap = document.createElement("div");
    titleWrap.className = "ext-card-heading";

    const title = document.createElement("h3");
    title.className = "ext-card-title";
    title.textContent = item.name;

    const idCode = document.createElement("code");
    idCode.className = "ext-card-id";
    idCode.textContent = item.id;

    titleWrap.append(title, idCode);

    const badges = document.createElement("div");
    badges.className = "ext-card-badges";

    const tierBadge = document.createElement("span");
    tierBadge.className = `tier-badge tier-${item.tier}`;
    tierBadge.textContent = item.tier.toUpperCase();
    badges.appendChild(tierBadge);

    if (item.status === "coming_soon") {
      const statusBadge = document.createElement("span");
      statusBadge.className = "ext-status-badge";
      statusBadge.textContent = t("status.coming_soon");
      badges.appendChild(statusBadge);
    }

    top.append(titleWrap, badges);

    // Description
    const desc = document.createElement("p");
    desc.className = "ext-card-desc";
    desc.textContent = item.description || "—";

    // Specs
    const specs = document.createElement("dl");
    specs.className = "ext-specs";
    specs.append(
      createSpecItem(t("spec.mc"), item.mcVersion || "—"),
      createSpecItem(t("spec.loader"), formatLoader(item.loader)),
      createSpecItem(t("spec.jdk"), item.javaVersion ? `JDK ${item.javaVersion}` : "—"),
      createSpecItem(t("spec.version"), item.version ? `v${item.version}` : "—")
    );

    // Footer (author + actions)
    const footer = document.createElement("div");
    footer.className = "ext-card-footer";

    const author = document.createElement("span");
    author.className = "ext-author";
    author.textContent = item.author || "";

    const actions = document.createElement("div");
    actions.className = "ext-card-actions";

    if (item.downloadUrl && item.status !== "coming_soon") {
      const dlLink = document.createElement("a");
      dlLink.className = "btn btn-primary ext-action-btn";
      dlLink.href = item.downloadUrl;
      dlLink.target = "_blank";
      dlLink.rel = "noopener noreferrer";
      dlLink.textContent = t("card.download");
      actions.appendChild(dlLink);
    } else if (item.status === "coming_soon") {
      const soonBtn = document.createElement("span");
      soonBtn.className = "btn btn-ghost ext-action-btn is-disabled";
      soonBtn.setAttribute("aria-disabled", "true");
      soonBtn.textContent = t("card.comingSoon");
      actions.appendChild(soonBtn);
    }

    if (item.repoUrl) {
      const repoLink = document.createElement("a");
      repoLink.className = "btn btn-ghost ext-action-btn";
      repoLink.href = item.repoUrl;
      repoLink.target = "_blank";
      repoLink.rel = "noopener noreferrer";
      repoLink.textContent = t("card.github");
      actions.appendChild(repoLink);
    }

    footer.append(author, actions);
    card.append(top, desc, specs, footer);
    return card;
  }

  function renderStateCard(message) {
    const empty = document.createElement("div");
    empty.className = "card ext-state-card";
    empty.textContent = message;
    els.grid.appendChild(empty);
  }

  function render() {
    applyTexts();
    renderSourceBadge();

    els.filterBtns.forEach((btn) => {
      const active = btn.getAttribute("data-tier-filter") === state.tier;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    if (!els.grid) return;
    els.grid.replaceChildren();

    const total = state.extensions.length;
    const filtered = getFilteredExtensions();

    if (els.countLabel) {
      els.countLabel.textContent =
        state.source === "loading"
          ? ""
          : t("count.format")
              .replace("{shown}", String(filtered.length))
              .replace("{total}", String(total));
    }

    if (state.source === "loading") {
      renderStateCard(t("state.loading"));
      return;
    }

    if (state.source === "unavailable") {
      renderStateCard(t("state.error"));
      return;
    }

    if (filtered.length === 0) {
      renderStateCard(t("state.empty"));
      return;
    }

    const fragment = document.createDocumentFragment();
    filtered.forEach((item) => fragment.appendChild(createExtensionCard(item)));
    els.grid.appendChild(fragment);
  }

  function bindEvents() {
    if (els.searchInput) {
      els.searchInput.addEventListener("input", () => {
        state.query = els.searchInput.value;
        render();
      });
    }

    els.filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextTier = btn.getAttribute("data-tier-filter");
        if (nextTier && nextTier !== state.tier) {
          state.tier = nextTier;
          render();
        }
      });
    });

    // Keep gallery i18n synchronized with main.js language switcher
    const langObserver = new MutationObserver(() => {
      const nextLang = getCurrentLang();
      if (nextLang !== state.lang) {
        state.lang = nextLang;
        render();
      }
    });
    langObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
  }

  bindEvents();
  loadRegistry();
})();

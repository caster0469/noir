(() => {
  const RELEASE_API = "https://api.github.com/repos/caster0469/noir-editor/releases/latest";
  const FALLBACK_URL = "https://github.com/caster0469/noir-editor/releases/latest";

  const i18n = {
    ja: {
      pageTitle: "Noir — AI なし。作業を妨げるものもなし。コードだけ。",
      "nav.features": "特徴",
      "nav.downloads": "ダウンロード",
      "hero.badge": "最新リリースを確認中...",
      "hero.badgeLoaded": "最新リリース: {version}",
      "hero.badgeFallback": "GitHub Releases",
      "hero.title": "AI なし。作業を妨げるものもなし。コードだけ。",
      "hero.subtitle":
        "余計な機能やクラウド依存を排した、超軽量・ネイティブ動作のモノクロコードエディター。起動した瞬間から、あなたの思考と同じ速度でコードが書けます。",
      "hero.allPlatforms": "すべての OS 一覧",
      "features.heading": "主な機能",
      "features.subheading": "日々の開発に必要な機能だけを、妥協のないネイティブ品質で。",
      "features.f1.title": "超軽量ネイティブ",
      "features.f1.desc": "Electron や重いランタイムを使わないネイティブバイナリ。起動もファイル切替も瞬時に完了します。",
      "features.f2.title": "多言語 LSP＆ミニマップ",
      "features.f2.desc": "各種 Language Server Protocol に対応した補完・定義ジャンプ・診断と、見通しの良いミニマップを搭載。",
      "features.f3.title": "Run Manager＆ライブプレビュー",
      "features.f3.desc": "ビルド・テスト・開発サーバーをワンクリックで管理し、Web や成果物をそのままプレビューできます。",
      "features.f4.title": "統合ターミナル",
      "features.f4.desc": "エディター下部にシームレスに統合された高速ターミナル。作業コンテキストを離れずコマンドを実行できます。",
      "features.f5.title": "設定不要の GitHub 連携",
      "features.f5.desc": "リポジトリの状態把握、変更差分、ブランチ操作まで、複雑なプラグイン設定なしですぐに使えます。",
      "features.f6.title": "分割差分フォーマッター＆横断検索",
      "features.f6.desc": "Side-by-Side の差分確認と自動フォーマット、プロジェクト全体を対象とした高速な横断検索を提供します。",
      "downloads.heading": "ダウンロード",
      "downloads.subheading": "お使いのプラットフォーム向けパッケージを選択してください。",
      "downloads.subheadingVersion": "最新リリース {version} — お使いのプラットフォーム向けパッケージを選択してください。",
      "downloads.btn": "ダウンロード",
      "downloads.linuxDebTitle": "Ubuntu / Debian（推奨）",
      "downloads.linuxAppImageTitle": "その他 Linux / 上級者向け（自動更新対応）",
      "downloads.unsignedTitle": "未署名ビルドの初回起動手順（macOS / Windows / Linux）",
      "downloads.guideMac":
        "「“Noir”は壊れているため開けません」または「開発元を確認できないため開けません」と表示される場合は、Noir.app を「アプリケーション」フォルダーへ入れたあと、ターミナルで以下を実行するか「システム設定 > プライバシーとセキュリティ」から「このまま開く」を選択してください。",
      "downloads.guideWin":
        "SmartScreen の警告が表示された場合は、「詳細情報」をクリックしてから「実行」を選択してください。",
      "downloads.guideLinux":
        "ダウンロードした .deb パッケージを以下のコマンドでインストールできます。",
      "downloads.guideAppImage":
        "ダウンロードした AppImage に実行権限を付与して起動します。",
      "downloads.guideAppImageFuse":
        "FUSE が未導入の環境では、Ubuntu バージョンに応じて以下を実行してください。",
      "downloads.guideAppImageGpu":
        "GPU 描画で不具合が出る場合（任意）：",
      "cmd.copy": "コピー",
      "cmd.copied": "コピー済み ✓",
      "footer.copy": "余計なもののないネイティブコードエディター。",
      osCta: {
        mac: "{os}版をダウンロード{ver}",
        win: "{os}版をダウンロード{ver}",
        linux: "{os}版をダウンロード{ver}",
        other: "ダウンロード{ver}",
      },
      osNames: {
        mac: "macOS",
        win: "Windows",
        linux: "Linux",
      },
    },
    en: {
      pageTitle: "Noir — No AI. No distractions. Just code.",
      "nav.features": "Features",
      "nav.downloads": "Download",
      "hero.badge": "Checking latest release...",
      "hero.badgeLoaded": "Latest release: {version}",
      "hero.badgeFallback": "GitHub Releases",
      "hero.title": "No AI. No distractions. Just code.",
      "hero.subtitle":
        "An ultra-lightweight, native monochrome code editor free of bloat and cloud dependencies. Write code at the speed of thought from the moment it launches.",
      "hero.allPlatforms": "All platforms",
      "features.heading": "Features",
      "features.subheading": "Everything you need for daily development, built with uncompromising native quality.",
      "features.f1.title": "Ultra-lightweight Native",
      "features.f1.desc": "A native binary without Electron or heavy runtimes. Instant startup and instantaneous file switching.",
      "features.f2.title": "Multi-language LSP & Minimap",
      "features.f2.desc": "Completions, go-to-definition, and diagnostics via Language Server Protocol alongside a crisp minimap.",
      "features.f3.title": "Run Manager & Live Preview",
      "features.f3.desc": "Manage builds, tests, and dev servers in one click, and preview web outputs right inside the editor.",
      "features.f4.title": "Integrated Terminal",
      "features.f4.desc": "A fast terminal seamlessly integrated at the bottom so you can run commands without leaving context.",
      "features.f5.title": "Zero-config GitHub Integration",
      "features.f5.desc": "Inspect repository status, review diffs, and manage branches out of the box without plugin setup.",
      "features.f6.title": "Split Diff Formatter & Global Search",
      "features.f6.desc": "Side-by-side diff inspection with auto-formatting and fast project-wide search.",
      "downloads.heading": "Downloads",
      "downloads.subheading": "Select the package for your platform.",
      "downloads.subheadingVersion": "Latest release {version} — Select the package for your platform.",
      "downloads.btn": "Download",
      "downloads.linuxDebTitle": "Ubuntu / Debian (Recommended)",
      "downloads.linuxAppImageTitle": "Other Linux / Advanced (Auto-update)",
      "downloads.unsignedTitle": "First-launch guide for unsigned builds (macOS / Windows / Linux)",
      "downloads.guideMac":
        'If macOS says "Noir" is damaged and can\'t be opened or the developer cannot be verified, move Noir.app to the Applications folder and run the command below in Terminal, or choose "Open Anyway" in System Settings > Privacy & Security.',
      "downloads.guideWin":
        'If Windows SmartScreen appears, click "More info" and then select "Run anyway".',
      "downloads.guideLinux":
        "Install the downloaded .deb package using the following command:",
      "downloads.guideAppImage":
        "Grant execute permission to the downloaded AppImage and launch it:",
      "downloads.guideAppImageFuse":
        "If FUSE is not installed, run the command for your Ubuntu version:",
      "downloads.guideAppImageGpu":
        "If GPU rendering issues occur (optional):",
      "cmd.copy": "Copy",
      "cmd.copied": "Copied ✓",
      "footer.copy": "Minimalist native code editor.",
      osCta: {
        mac: "Download for {os}{ver}",
        win: "Download for {os}{ver}",
        linux: "Download for {os}{ver}",
        other: "Download{ver}",
      },
      osNames: {
        mac: "macOS",
        win: "Windows",
        linux: "Linux",
      },
    },
  };

  let currentLang = localStorage.getItem("noir-lang") === "en" ? "en" : "ja";
  let releaseState = {
    loaded: false,
    failed: false,
    version: "",
    assets: {
      "mac-arm": { suffix: "aarch64.dmg", url: FALLBACK_URL, size: "" },
      "mac-x64": { suffix: "x64.dmg", url: FALLBACK_URL, size: "" },
      "win-x64": { suffix: "x64-setup.exe", url: FALLBACK_URL, size: "" },
      "linux-deb": { suffix: "amd64.deb", url: FALLBACK_URL, size: "" },
      "linux-appimage": { suffix: ".AppImage", url: FALLBACK_URL, size: "" },
    },
  };

  function detectOS() {
    const platform = (
      (navigator.userAgentData && navigator.userAgentData.platform) ||
      navigator.platform ||
      navigator.userAgent ||
      ""
    ).toLowerCase();

    if (platform.includes("mac") || platform.includes("darwin")) return "mac";
    if (platform.includes("win")) return "win";
    if (platform.includes("linux") || platform.includes("x11")) return "linux";
    return "other";
  }

  function formatBytes(bytes) {
    if (!bytes || typeof bytes !== "number") return "—";
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  }

  function getPrimaryAssetKey(os) {
    if (os === "mac") return "mac-arm";
    if (os === "win") return "win-x64";
    if (os === "linux") return "linux-deb";
    return null;
  }

  function renderUI() {
    const dict = i18n[currentLang];
    document.documentElement.lang = currentLang;
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Release pill & downloads subheading
    const pillText = document.getElementById("release-pill-text");
    const dlNote = document.getElementById("downloads-version-note");
    if (releaseState.loaded && releaseState.version) {
      pillText.textContent = dict["hero.badgeLoaded"].replace("{version}", releaseState.version);
      dlNote.textContent = dict["downloads.subheadingVersion"].replace("{version}", releaseState.version);
    } else if (releaseState.failed) {
      pillText.textContent = dict["hero.badgeFallback"];
      dlNote.textContent = dict["downloads.subheading"];
    } else {
      pillText.textContent = dict["hero.badge"];
      dlNote.textContent = dict["downloads.subheading"];
    }

    // Download cards
    Object.entries(releaseState.assets).forEach(([key, asset]) => {
      const linkEl = document.getElementById(`link-${key}`);
      const sizeEl = document.getElementById(`size-${key}`);
      if (linkEl) linkEl.href = asset.url || FALLBACK_URL;
      if (sizeEl) sizeEl.textContent = asset.size || "—";
    });

    // Primary OS CTA
    const os = detectOS();
    const ctaBtn = document.getElementById("primary-download-btn");
    const ctaLabel = document.getElementById("primary-download-label");
    const assetKey = getPrimaryAssetKey(os);

    const verSuffix = releaseState.version
      ? currentLang === "ja"
        ? `（${releaseState.version}）`
        : ` (${releaseState.version})`
      : "";

    const template = dict.osCta[os] || dict.osCta.other;
    const osName = dict.osNames[os] || "";
    ctaLabel.textContent = template.replace("{os}", osName).replace("{ver}", verSuffix);

    if (assetKey && releaseState.assets[assetKey]) {
      ctaBtn.href = releaseState.assets[assetKey].url || FALLBACK_URL;
    } else {
      ctaBtn.href = FALLBACK_URL;
    }
  }

  async function fetchLatestRelease() {
    try {
      const res = await fetch(RELEASE_API, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      releaseState.version = data.tag_name || data.name || "";
      const assets = Array.isArray(data.assets) ? data.assets : [];

      Object.keys(releaseState.assets).forEach((key) => {
        const target = releaseState.assets[key];
        const match = assets.find(
          (a) => typeof a.name === "string" && a.name.endsWith(target.suffix)
        );
        if (match) {
          target.url = match.browser_download_url || FALLBACK_URL;
          target.size = formatBytes(match.size);
        } else {
          target.url = data.html_url || FALLBACK_URL;
        }
      });

      releaseState.loaded = true;
    } catch {
      releaseState.failed = true;
    }
    renderUI();
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-lang");
      if (lang && lang !== currentLang) {
        currentLang = lang;
        localStorage.setItem("noir-lang", currentLang);
        renderUI();
        document.querySelectorAll(".copy-btn.is-copied").forEach((copyBtn) => {
          copyBtn.textContent = i18n[currentLang]["cmd.copied"];
        });
      }
    });
  });

  document.querySelectorAll(".copy-btn").forEach((btn) => {
    let resetTimer = null;
    btn.addEventListener("click", async () => {
      const block = btn.closest(".cmd-block");
      const codeEl = block && block.querySelector("code");
      const text = codeEl ? codeEl.textContent.trim() : "";
      if (!text) return;

      try {
        await navigator.clipboard.writeText(text);
      } catch {
        return;
      }

      if (resetTimer) clearTimeout(resetTimer);
      btn.classList.add("is-copied");
      btn.textContent = i18n[currentLang]["cmd.copied"];

      resetTimer = setTimeout(() => {
        btn.classList.remove("is-copied");
        btn.textContent = i18n[currentLang]["cmd.copy"];
        resetTimer = null;
      }, 1500);
    });
  });

  renderUI();
  fetchLatestRelease();
})();

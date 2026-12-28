(() => {
  const REPOS = {
    editor: "caster0469/noir-editor",
    craft: "caster0469/noircraft",
  };

  const GITHUB_PROFILE_URL = "https://github.com/caster0469";

  const i18n = {
    ja: {
      // Meta / titles
      "meta.home.title": "Noir — 純モノクロ・軽量・ローカル完結のツール群",
      "meta.home.desc": "NoirCodeEditor と NoirCraft を開発する、シンプルで軽量なローカル完結ツールプロジェクト。",
      "meta.editor.title": "NoirCodeEditor — AI なし。作業を妨げるものもなし。コードだけ。",
      "meta.editor.desc": "NoirCodeEditor は超軽量・ネイティブ動作のミニマルコードエディターです。",
      "meta.craft.title": "NoirCraft — GUI + Code ハイブリッド Minecraft Mod エディター",
      "meta.craft.desc": "AI 非搭載・Forge 1.20.1 標準同梱の軽量 Minecraft Mod エディター NoirCraft。",

      // Shell
      "nav.home": "Home",
      "nav.editor": "NoirCodeEditor",
      "nav.craft": "NoirCraft",
      "nav.extensions": "Extensions",
      "theme.dark": "Dark",
      "theme.light": "Light",
      "theme.toLight": "ライトテーマに切り替え",
      "theme.toDark": "ダークテーマに切り替え",
      "footer.license": "MIT License",

      // Shared release / CTA strings
      "release.checking": "最新リリースを確認中...",
      "release.loaded": "最新リリース: {version}",
      "release.fallback": "GitHub リポジトリ",
      "release.unreleased": "リリース準備中",
      "release.metaLoading": "リリース情報を確認中...",
      "release.metaLoaded": "最新: {version}",
      "release.metaFallback": "リリース未公開 · GitHub リポジトリ",
      "release.viewRepo": "GitHub で確認",
      "release.dlBtn": "ダウンロード",
      "release.dlVersion": "ダウンロード（{version}）",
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

      // Home page
      "home.hero.badge": "Noir Project",
      "home.hero.title": "余計なものを削ぎ落とした、ローカル完結のツール群。",
      "home.hero.subtitle":
        "純モノクロの UI、軽快な動作、クラウドや AI に依存しないシンプルな設計。NoirCodeEditor と NoirCraft の 2 製品を公開・開発しています。",
      "home.hero.ctaProducts": "製品一覧を見る",
      "home.hero.ctaExtensions": "拡張機能ギャラリー",
      "home.concepts.heading": "Noir の設計方針",
      "home.concepts.subheading": "毎日開くツールだからこそ、静かで予測可能な体験を。",
      "home.concepts.c1.title": "純モノクロ",
      "home.concepts.c1.desc": "主張するアクセントカラーや装飾を排し、作業内容だけに集中できる Dark / Light モノクローム UI。",
      "home.concepts.c2.title": "軽量",
      "home.concepts.c2.desc": "重いランタイムや不要な常駐機能を避け、起動から操作まで軽快に動作する構成を徹底。",
      "home.concepts.c3.title": "ローカル完結",
      "home.concepts.c3.desc": "クラウド前提や AI 機能に頼らず、すべてのファイルとビルド工程を手元の環境で完結。",
      "home.concepts.c4.title": "シンプル操作",
      "home.concepts.c4.desc": "複雑な初期設定をなくし、開いてすぐ作業を始められる最小限で直感的な導線。",
      "home.products.heading": "製品",
      "home.products.subheading": "現在掲載している 2 つのコアプロダクト。",
      "home.products.editor.status": "公開中",
      "home.products.editor.desc":
        "AI なし・クラウド依存なし。超軽量・ネイティブ動作のミニマルコードエディター。LSP・統合ターミナル・GitHub 連携を標準搭載。",
      "home.products.editor.detail": "詳細ページ",
      "home.products.craft.status": "開発中",
      "home.products.craft.desc":
        "GUI とコードのハイブリッド編集に対応した軽量 Minecraft Mod エディター。AI 非搭載・Forge 1.20.1 を標準同梱。",
      "home.products.craft.detail": "詳細ページ",
      "home.extBanner.title": "NoirCraft 拡張機能ギャラリー",
      "home.extBanner.desc":
        "Forge / NeoForge / Fabric / Quilt などの宣言的ターゲット拡張（JSON + テンプレート）を閲覧・導入できます。",
      "home.extBanner.cta": "ギャラリーを開く",
      "home.extBanner.spec": "拡張仕様書",

      // Editor page
      "editor.hero.title": "AI なし。作業を妨げるものもなし。コードだけ。",
      "editor.hero.subtitle":
        "余計な機能やクラウド依存を排した、超軽量・ネイティブ動作のモノクロコードエディター。起動した瞬間から、あなたの思考と同じ速度でコードが書けます。",
      "editor.hero.allPlatforms": "すべての OS 一覧",
      "editor.hero.previewAlt": "NoirCodeEditor の画面プレビュー",
      "editor.features.heading": "主な機能",
      "editor.features.subheading": "日々の開発に必要な機能だけを、妥協のないネイティブ品質で。",
      "editor.features.f1.title": "超軽量ネイティブ",
      "editor.features.f1.desc": "Electron や重いランタイムを使わないネイティブバイナリ。起動もファイル切替も瞬時に完了します。",
      "editor.features.f2.title": "多言語 LSP＆ミニマップ",
      "editor.features.f2.desc": "各種 Language Server Protocol に対応した補完・定義ジャンプ・診断と、見通しの良いミニマップを搭載。",
      "editor.features.f3.title": "Run Manager＆ライブプレビュー",
      "editor.features.f3.desc": "ビルド・テスト・開発サーバーをワンクリックで管理し、Web や成果物をそのままプレビューできます。",
      "editor.features.f4.title": "統合ターミナル",
      "editor.features.f4.desc": "エディター下部にシームレスに統合された高速ターミナル。作業コンテキストを離れずコマンドを実行できます。",
      "editor.features.f5.title": "設定不要の GitHub 連携",
      "editor.features.f5.desc": "リポジトリの状態把握、変更差分、ブランチ操作まで、複雑なプラグイン設定なしですぐに使えます。",
      "editor.features.f6.title": "分割差分フォーマッター＆横断検索",
      "editor.features.f6.desc": "Side-by-Side の差分確認と自動フォーマット、プロジェクト全体を対象とした高速な横断検索を提供します。",
      "editor.downloads.heading": "ダウンロード",
      "editor.downloads.subheading": "お使いのプラットフォーム向けパッケージを選択してください。",
      "editor.downloads.subheadingVersion": "最新リリース {version} — お使いのプラットフォーム向けパッケージを選択してください。",
      "editor.downloads.subheadingFallback": "最新リリースを取得できませんでした。GitHub リポジトリから確認してください。",
      "editor.downloads.btn": "ダウンロード",
      "editor.downloads.linuxDebTitle": "Ubuntu / Debian（推奨）",
      "editor.downloads.linuxAppImageTitle": "その他 Linux / 上級者向け（自動更新対応）",
      "editor.downloads.unsignedTitle": "未署名ビルドの初回起動手順（macOS / Windows / Linux）",
      "editor.downloads.guideMac":
        "「“NoirCodeEditor”は壊れているため開けません」または「開発元を確認できないため開けません」と表示される場合は、NoirCodeEditor.app を「アプリケーション」フォルダーへ入れたあと、ターミナルで以下を実行するか「システム設定 > プライバシーとセキュリティ」から「このまま開く」を選択してください。",
      "editor.downloads.guideWin":
        "SmartScreen の警告が表示された場合は、「詳細情報」をクリックしてから「実行」を選択してください。",
      "editor.downloads.guideLinux":
        "ダウンロードした .deb パッケージを以下のコマンドでインストールできます。",
      "editor.downloads.guideAppImage":
        "ダウンロードした AppImage に実行権限を付与して起動します。",
      "editor.downloads.guideAppImageFuse":
        "FUSE が未導入の環境では、Ubuntu バージョンに応じて以下を実行してください。",
      "editor.downloads.guideAppImageGpu":
        "GPU 描画で不具合が出る場合（任意）：",
      "cmd.copy": "コピー",
      "cmd.copied": "コピー済み ✓",

      // Craft page
      "craft.hero.title": "GUI とコードでつくる、軽量 Minecraft Mod エディター。",
      "craft.hero.subtitle":
        "AI 非搭載・Forge 1.20.1 標準同梱。3D プレビューや Visual UI 編集、飛び道具設計からコード編集・GitHub PR 連携までを単一ワークスペースに。",
      "craft.hero.allPlatforms": "ダウンロード",
      "craft.hero.extensions": "拡張機能ギャラリー",
      "craft.hero.previewAlt": "NoirCraft の画面プレビュー",
      "craft.preview.label": "NoirCraft — Screenshot coming soon",
      "craft.preview.caption": "ワークスペース画面のスクリーンショットは公開準備中です。",
      "craft.features.heading": "主な特徴",
      "craft.features.subheading": "GUI の直感性とコードの自由度を、軽量なモノクローム環境に統合。",
      "craft.features.f1.title": "AI 非搭載",
      "craft.features.f1.desc": "クラウド AI や自動生成に依存せず、すべての Mod 設計とコードを手元で確実にコントロールできます。",
      "craft.features.f2.title": "Forge 1.20.1 標準同梱",
      "craft.features.f2.desc": "Forge 1.20.1 のターゲット拡張・パス規約・プロジェクトテンプレートを標準で同梱しています。",
      "craft.features.f3.title": "3D プレビュー",
      "craft.features.f3.desc": "アイテムやモデル・演出の見た目をエディター内で即座に確認しながら調整できます。",
      "craft.features.f4.title": "Visual MOD UI Builder",
      "craft.features.f4.desc": "コンテナ画面やカスタム GUI レイアウトを視覚的に組み上げ、コードと行き来しながら編集可能。",
      "craft.features.f5.title": "飛び道具スタジオ",
      "craft.features.f5.desc": "弾速・軌道・当たり判定・挙動パラメータを専用スタジオで整理し、効率よくチューニング。",
      "craft.features.f6.title": "GitHub PR 連携",
      "craft.features.f6.desc": "リポジトリ差分確認からプルリクエスト作成まで、開発ワークフローをスムーズに連携。",
      "craft.downloads.heading": "ダウンロード",
      "craft.downloads.subheading": "お使いのプラットフォーム向けパッケージを選択してください。",
      "craft.downloads.subheadingVersion": "最新リリース {version} — お使いのプラットフォーム向けパッケージを選択してください。",
      "craft.downloads.subheadingFallback": "リリース準備中です。ソースコードと最新状況は GitHub リポジトリで確認できます。",
      "craft.downloads.notAvailable": "リリース準備中",
      "craft.downloads.unsignedTitle": "未署名ビルドの初回起動手順（macOS / Windows / Linux）",
      "craft.downloads.guideMac":
        "「“NoirCraft”は壊れているため開けません」または「開発元を確認できないため開けません」と表示される場合は、NoirCraft.app を「アプリケーション」フォルダーへ入れたあと、ターミナルで以下を実行するか「システム設定 > プライバシーとセキュリティ」から「このまま開く」を選択してください。",
      "craft.downloads.guideWin":
        "SmartScreen の警告が表示された場合は、「詳細情報」をクリックしてから「実行」を選択してください。",
      "craft.downloads.guideLinux":
        "ダウンロードした .deb パッケージを以下のコマンドでインストールできます。",
      "craft.downloads.guideAppImage":
        "ダウンロードした AppImage に実行権限を付与して起動します。",
      "craft.downloads.guideAppImageFuse":
        "FUSE が未導入の環境では、Ubuntu バージョンに応じて以下を実行してください。",
      "craft.downloads.guideAppImageGpu":
        "GPU 描画で不具合が出る場合（任意）：",
      "craft.ext.title": "ターゲット拡張と仕様書",
      "craft.ext.desc":
        "実行スクリプトを含まない宣言的データ（JSON + テンプレート）で、Forge 以外のローダーやバージョンを追加できます。",
      "craft.ext.gallery": "拡張機能ギャラリー",
      "craft.ext.spec": "EXTENSION_SPEC.md を読む",
    },
    en: {
      // Meta / titles
      "meta.home.title": "Noir — Minimal, lightweight, local-first tools",
      "meta.home.desc": "A simple, monochrome, local-first tool suite featuring NoirCodeEditor and NoirCraft.",
      "meta.editor.title": "NoirCodeEditor — No AI. No distractions. Just code.",
      "meta.editor.desc": "An ultra-lightweight, native monochrome code editor.",
      "meta.craft.title": "NoirCraft — Lightweight GUI + Code Minecraft Mod Editor",
      "meta.craft.desc": "An AI-free Minecraft Mod editor with Forge 1.20.1 bundled.",

      // Shell
      "nav.home": "Home",
      "nav.editor": "NoirCodeEditor",
      "nav.craft": "NoirCraft",
      "nav.extensions": "Extensions",
      "theme.dark": "Dark",
      "theme.light": "Light",
      "theme.toLight": "Switch to light theme",
      "theme.toDark": "Switch to dark theme",
      "footer.license": "MIT License",

      // Shared release / CTA strings
      "release.checking": "Checking latest release...",
      "release.loaded": "Latest release: {version}",
      "release.fallback": "GitHub Repository",
      "release.unreleased": "Release coming soon",
      "release.metaLoading": "Checking releases...",
      "release.metaLoaded": "Latest: {version}",
      "release.metaFallback": "No release yet · GitHub",
      "release.viewRepo": "View on GitHub",
      "release.dlBtn": "Download",
      "release.dlVersion": "Download ({version})",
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

      // Home page
      "home.hero.badge": "Noir Project",
      "home.hero.title": "Stripped-down, local-first tools.",
      "home.hero.subtitle":
        "Pure monochrome UI, lightweight execution, and zero cloud or AI dependencies. Home to NoirCodeEditor and NoirCraft.",
      "home.hero.ctaProducts": "Explore products",
      "home.hero.ctaExtensions": "Extensions gallery",
      "home.concepts.heading": "Design Principles",
      "home.concepts.subheading": "Quiet, predictable tools built for everyday work.",
      "home.concepts.c1.title": "Pure Monochrome",
      "home.concepts.c1.desc": "Dark / Light monochrome UI without distracting accent colors or visual clutter.",
      "home.concepts.c2.title": "Lightweight",
      "home.concepts.c2.desc": "Built to launch quickly and stay responsive without heavy background bloat.",
      "home.concepts.c3.title": "Local-first",
      "home.concepts.c3.desc": "No cloud lock-in or built-in AI. Your files and builds stay entirely on your machine.",
      "home.concepts.c4.title": "Simple Workflow",
      "home.concepts.c4.desc": "Minimal setup and straightforward controls so you can start working immediately.",
      "home.products.heading": "Products",
      "home.products.subheading": "Two focused tools under the Noir suite.",
      "home.products.editor.status": "Available",
      "home.products.editor.desc":
        "An ultra-lightweight, native monochrome code editor with no AI or cloud dependency. Includes LSP, terminal, and GitHub integration.",
      "home.products.editor.detail": "View details",
      "home.products.craft.status": "In Development",
      "home.products.craft.desc":
        "A lightweight GUI + Code hybrid Minecraft Mod editor. AI-free with Forge 1.20.1 bundled.",
      "home.products.craft.detail": "View details",
      "home.extBanner.title": "NoirCraft Extensions Gallery",
      "home.extBanner.desc":
        "Browse and install declarative target extensions (JSON + templates) for Forge, NeoForge, Fabric, Quilt, and more.",
      "home.extBanner.cta": "Open gallery",
      "home.extBanner.spec": "Extension spec",

      // Editor page
      "editor.hero.title": "No AI. No distractions. Just code.",
      "editor.hero.subtitle":
        "An ultra-lightweight, native monochrome code editor free of bloat and cloud dependencies. Write code at the speed of thought from the moment it launches.",
      "editor.hero.allPlatforms": "All platforms",
      "editor.hero.previewAlt": "NoirCodeEditor preview screenshot",
      "editor.features.heading": "Features",
      "editor.features.subheading": "Everything you need for daily development, built with uncompromising native quality.",
      "editor.features.f1.title": "Ultra-lightweight Native",
      "editor.features.f1.desc": "A native binary without Electron or heavy runtimes. Instant startup and instantaneous file switching.",
      "editor.features.f2.title": "Multi-language LSP & Minimap",
      "editor.features.f2.desc": "Completions, go-to-definition, and diagnostics via Language Server Protocol alongside a crisp minimap.",
      "editor.features.f3.title": "Run Manager & Live Preview",
      "editor.features.f3.desc": "Manage builds, tests, and dev servers in one click, and preview web outputs right inside the editor.",
      "editor.features.f4.title": "Integrated Terminal",
      "editor.features.f4.desc": "A fast terminal seamlessly integrated at the bottom so you can run commands without leaving context.",
      "editor.features.f5.title": "Zero-config GitHub Integration",
      "editor.features.f5.desc": "Inspect repository status, review diffs, and manage branches out of the box without plugin setup.",
      "editor.features.f6.title": "Split Diff Formatter & Global Search",
      "editor.features.f6.desc": "Side-by-side diff inspection with auto-formatting and fast project-wide search.",
      "editor.downloads.heading": "Downloads",
      "editor.downloads.subheading": "Select the package for your platform.",
      "editor.downloads.subheadingVersion": "Latest release {version} — Select the package for your platform.",
      "editor.downloads.subheadingFallback": "Could not load the latest release. Please check the GitHub repository.",
      "editor.downloads.btn": "Download",
      "editor.downloads.linuxDebTitle": "Ubuntu / Debian (Recommended)",
      "editor.downloads.linuxAppImageTitle": "Other Linux / Advanced (Auto-update)",
      "editor.downloads.unsignedTitle": "First-launch guide for unsigned builds (macOS / Windows / Linux)",
      "editor.downloads.guideMac":
        'If macOS says "NoirCodeEditor" is damaged and can\'t be opened or the developer cannot be verified, move NoirCodeEditor.app to the Applications folder and run the command below in Terminal, or choose "Open Anyway" in System Settings > Privacy & Security.',
      "editor.downloads.guideWin":
        'If Windows SmartScreen appears, click "More info" and then select "Run anyway".',
      "editor.downloads.guideLinux":
        "Install the downloaded .deb package using the following command:",
      "editor.downloads.guideAppImage":
        "Grant execute permission to the downloaded AppImage and launch it:",
      "editor.downloads.guideAppImageFuse":
        "If FUSE is not installed, run the command for your Ubuntu version:",
      "editor.downloads.guideAppImageGpu":
        "If GPU rendering issues occur (optional):",
      "cmd.copy": "Copy",
      "cmd.copied": "Copied ✓",

      // Craft page
      "craft.hero.title": "A lightweight GUI + Code Minecraft Mod editor.",
      "craft.hero.subtitle":
        "AI-free with Forge 1.20.1 bundled. Combine 3D preview, visual UI editing, projectile design, code editing, and GitHub PR integration in one workspace.",
      "craft.hero.allPlatforms": "Downloads",
      "craft.hero.extensions": "Extensions gallery",
      "craft.hero.previewAlt": "NoirCraft preview screenshot",
      "craft.preview.label": "NoirCraft — Screenshot coming soon",
      "craft.preview.caption": "Workspace screenshots are being prepared.",
      "craft.features.heading": "Key Features",
      "craft.features.subheading": "Combining visual editing with direct code control in a lightweight monochrome shell.",
      "craft.features.f1.title": "AI-free",
      "craft.features.f1.desc": "Zero cloud AI or auto-generation dependencies—you stay in full control of every mod file.",
      "craft.features.f2.title": "Forge 1.20.1 Bundled",
      "craft.features.f2.desc": "Ships with Forge 1.20.1 target extension definitions, path conventions, and templates out of the box.",
      "craft.features.f3.title": "3D Preview",
      "craft.features.f3.desc": "Inspect items, models, and visual behavior directly inside the editor while iterating.",
      "craft.features.f4.title": "Visual MOD UI Builder",
      "craft.features.f4.desc": "Design container screens and custom GUI layouts visually alongside editable source code.",
      "craft.features.f5.title": "Projectile Studio",
      "craft.features.f5.desc": "Tune projectile speed, trajectory, hitboxes, and behavior parameters in a dedicated workspace.",
      "craft.features.f6.title": "GitHub PR Integration",
      "craft.features.f6.desc": "Review diffs and open pull requests directly within your modding workflow.",
      "craft.downloads.heading": "Downloads",
      "craft.downloads.subheading": "Select the package for your platform.",
      "craft.downloads.subheadingVersion": "Latest release {version} — Select the package for your platform.",
      "craft.downloads.subheadingFallback": "Release is not published yet. Source code and updates are available on GitHub.",
      "craft.downloads.notAvailable": "Coming soon",
      "craft.downloads.unsignedTitle": "First-launch guide for unsigned builds (macOS / Windows / Linux)",
      "craft.downloads.guideMac":
        'If macOS says "NoirCraft" is damaged and can\'t be opened or the developer cannot be verified, move NoirCraft.app to the Applications folder and run the command below in Terminal, or choose "Open Anyway" in System Settings > Privacy & Security.',
      "craft.downloads.guideWin":
        'If Windows SmartScreen appears, click "More info" and then select "Run anyway".',
      "craft.downloads.guideLinux":
        "Install the downloaded .deb package using the following command:",
      "craft.downloads.guideAppImage":
        "Grant execute permission to the downloaded AppImage and launch it:",
      "craft.downloads.guideAppImageFuse":
        "If FUSE is not installed, run the command for your Ubuntu version:",
      "craft.downloads.guideAppImageGpu":
        "If GPU rendering issues occur (optional):",
      "craft.ext.title": "Target Extensions & Specification",
      "craft.ext.desc":
        "Extend loaders and Minecraft versions using declarative JSON and templates without executable scripts.",
      "craft.ext.gallery": "Extensions gallery",
      "craft.ext.spec": "Read EXTENSION_SPEC.md",
    },
  };

  const body = document.body;
  const rawBase = (body.getAttribute("data-base") || ".").replace(/\/+$/, "") || ".";
  const pageKey = body.getAttribute("data-page") || "home";
  const pageRepo = body.getAttribute("data-release-repo") || "";

  const withBase = (path) => {
    const clean = String(path || "").replace(/^\/+/, "");
    return clean ? `${rawBase}/${clean}` : `${rawBase}/`;
  };

  let currentLang = "ja";
  let currentTheme = "dark";

  try {
    currentLang = localStorage.getItem("noir-lang") === "en" ? "en" : "ja";
    currentTheme = localStorage.getItem("noir-theme") === "light" ? "light" : "dark";
  } catch {
    // Ignore storage access errors in restricted contexts
  }

  const releaseCache = new Map();

  function applyTheme(theme) {
    currentTheme = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", currentTheme);
    try {
      localStorage.setItem("noir-theme", currentTheme);
    } catch {
      // Ignore storage write errors
    }

    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      const dict = i18n[currentLang];
      const iconMoon = themeBtn.querySelector(".icon-moon");
      const iconSun = themeBtn.querySelector(".icon-sun");
      const label = themeBtn.querySelector(".theme-label");
      const isLight = currentTheme === "light";

      if (iconMoon) iconMoon.style.display = isLight ? "none" : "block";
      if (iconSun) iconSun.style.display = isLight ? "block" : "none";
      if (label) label.textContent = isLight ? dict["theme.light"] : dict["theme.dark"];
      themeBtn.setAttribute("aria-label", isLight ? dict["theme.toDark"] : dict["theme.toLight"]);
      themeBtn.setAttribute("title", isLight ? dict["theme.toDark"] : dict["theme.toLight"]);
    }
  }

  function renderShell() {
    const header = document.getElementById("site-header");
    if (header) {
      const navClass = (name) => (pageKey === name ? ' class="active" aria-current="page"' : "");
      header.innerHTML = `
        <div class="container header-inner">
          <a href="${withBase("")}" class="brand" aria-label="Noir Home">
            <svg class="brand-logo" width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <rect class="brand-logo-bg" x="1" y="1" width="30" height="30" rx="6" stroke-width="1.5"/>
              <path class="brand-logo-mark" d="M12.5 8.5c-1.4 0-2 .8-2 2.2v3.1c0 1.1-.5 1.8-1.5 2.2 1 .4 1.5 1.1 1.5 2.2v3.1c0 1.4.6 2.2 2 2.2M19.5 8.5c1.4 0 2 .8 2 2.2v3.1c0 1.1.5 1.8 1.5 2.2-1 .4-1.5 1.1-1.5 2.2v3.1c0 1.4-.6 2.2-2 2.2" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <span class="brand-name">Noir</span>
          </a>

          <nav class="header-nav" aria-label="Primary">
            <a href="${withBase("")}"${navClass("home")} data-i18n="nav.home">Home</a>
            <a href="${withBase("editor/")}"${navClass("editor")} data-i18n="nav.editor">NoirCodeEditor</a>
            <a href="${withBase("craft/")}"${navClass("craft")} data-i18n="nav.craft">NoirCraft</a>
            <a href="${withBase("craft/extensions/")}"${navClass("extensions")} data-i18n="nav.extensions">Extensions</a>
          </nav>

          <div class="header-controls">
            <div class="lang-toggle" role="group" aria-label="Language switcher">
              <button type="button" class="lang-btn" data-lang="ja" aria-pressed="false">JA</button>
              <span class="lang-sep" aria-hidden="true">/</span>
              <button type="button" class="lang-btn" data-lang="en" aria-pressed="false">EN</button>
            </div>
            <button type="button" id="theme-toggle-btn" class="theme-btn" aria-label="Toggle theme">
              <svg class="icon-moon" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
              <svg class="icon-sun" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="display:none">
                <circle cx="12" cy="12" r="4"/>
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
              </svg>
              <span class="theme-label">Dark</span>
            </button>
          </div>
        </div>
      `;
    }

    const footer = document.getElementById("site-footer");
    if (footer) {
      footer.innerHTML = `
        <div class="container footer-inner">
          <div class="footer-brand">
            <span class="brand-name">Noir</span>
            <span data-i18n="footer.license">MIT License</span>
          </div>
          <div class="footer-links">
            <a href="${GITHUB_PROFILE_URL}" target="_blank" rel="noopener noreferrer">caster0469</a>
            <a href="https://github.com/${REPOS.editor}" target="_blank" rel="noopener noreferrer">noir-editor</a>
            <a href="https://github.com/${REPOS.craft}" target="_blank" rel="noopener noreferrer">noircraft</a>
          </div>
        </div>
      `;
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        if (lang && lang !== currentLang) {
          currentLang = lang;
          try {
            localStorage.setItem("noir-lang", currentLang);
          } catch {
            // Ignore storage write errors
          }
          renderUI();
          document.querySelectorAll(".copy-btn.is-copied").forEach((copyBtn) => {
            copyBtn.textContent = i18n[currentLang]["cmd.copied"];
          });
        }
      });
    });

    const themeBtn = document.getElementById("theme-toggle-btn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        applyTheme(currentTheme === "dark" ? "light" : "dark");
      });
    }
  }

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

  function getPrimaryAssetKey(os, assets) {
    if (os === "mac") {
      if (assets["mac-arm"]) return "mac-arm";
      if (assets["mac-x64"]) return "mac-x64";
      if (assets.mac) return "mac";
    }
    if (os === "win") {
      if (assets["win-x64"]) return "win-x64";
      if (assets.win) return "win";
    }
    if (os === "linux") {
      if (assets["linux-deb"]) return "linux-deb";
      if (assets["linux-appimage"]) return "linux-appimage";
      if (assets.linux) return "linux";
    }
    return null;
  }

  function classifyAssets(rawAssets, fallbackUrl) {
    const skipExt = [".sig", ".sha256", ".sha512", ".yml", ".yaml", ".json", ".blockmap", ".txt", ".md"];
    const files = (Array.isArray(rawAssets) ? rawAssets : []).filter((asset) => {
      if (!asset || typeof asset.name !== "string") return false;
      const lower = asset.name.toLowerCase();
      return !skipExt.some((ext) => lower.endsWith(ext));
    });

    const toEntry = (asset) =>
      asset
        ? {
            name: asset.name,
            url: asset.browser_download_url || fallbackUrl,
            size: formatBytes(asset.size),
          }
        : null;

    const findBy = (predicate) => toEntry(files.find((a) => predicate(a.name.toLowerCase())));

    const macArm = findBy((n) => n.endsWith(".dmg") && (n.includes("aarch64") || n.includes("arm64")));
    const macX64 = findBy(
      (n) => n.endsWith(".dmg") && (n.includes("x64") || n.includes("x86_64") || n.includes("amd64") || n.includes("intel"))
    );
    const macAny = macArm || macX64 || findBy((n) => n.endsWith(".dmg"));

    const winSetup = findBy((n) => n.endsWith(".exe") && n.includes("setup"));
    const winExe = winSetup || findBy((n) => n.endsWith(".exe"));
    const winMsi = findBy((n) => n.endsWith(".msi"));
    const winX64 = winExe || winMsi;

    const linuxDeb = findBy((n) => n.endsWith(".deb"));
    const linuxAppImage = findBy((n) => n.endsWith(".appimage"));
    const linuxAny = linuxDeb || linuxAppImage || findBy((n) => n.endsWith(".rpm"));

    return {
      "mac-arm": macArm,
      "mac-x64": macX64,
      "win-x64": winX64,
      "linux-deb": linuxDeb,
      "linux-appimage": linuxAppImage,
      mac: macAny,
      win: winX64,
      linux: linuxAny,
    };
  }

  function createEmptyReleaseState(repo) {
    const repoUrl = `https://github.com/${repo}`;
    return {
      repo,
      loaded: false,
      failed: false,
      version: "",
      repoUrl,
      releaseUrl: repoUrl,
      assets: {},
    };
  }

  async function fetchLatestRelease(repo) {
    if (!repo) return null;
    if (releaseCache.has(repo)) {
      return releaseCache.get(repo);
    }

    const state = createEmptyReleaseState(repo);
    releaseCache.set(repo, state);

    const apiUrl = `https://api.github.com/repos/${repo}/releases/latest`;
    const latestPageUrl = `https://github.com/${repo}/releases/latest`;

    try {
      const res = await fetch(apiUrl, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      state.version = data.tag_name || data.name || "";
      state.releaseUrl = data.html_url || latestPageUrl;
      state.assets = classifyAssets(data.assets, state.releaseUrl);
      state.loaded = true;
    } catch {
      state.failed = true;
      state.releaseUrl = state.repoUrl;
    }

    renderReleases();
    return state;
  }

  function renderPageRelease(state, dict) {
    if (!state) return;
    const prefix = pageKey === "craft" ? "craft" : "editor";
    const pillText = document.getElementById("release-pill-text");
    const dlNote = document.getElementById("downloads-version-note");
    const ctaBtn = document.getElementById("primary-download-btn");
    const ctaLabel = document.getElementById("primary-download-label");

    if (pillText) {
      if (state.loaded && state.version) {
        pillText.textContent = dict["release.loaded"].replace("{version}", state.version);
      } else if (state.failed) {
        pillText.textContent = pageKey === "craft" ? dict["release.unreleased"] : dict["release.fallback"];
      } else {
        pillText.textContent = dict["release.checking"];
      }
    }

    if (dlNote) {
      if (state.loaded && state.version) {
        dlNote.textContent = dict[`${prefix}.downloads.subheadingVersion`].replace("{version}", state.version);
      } else if (state.failed) {
        dlNote.textContent = dict[`${prefix}.downloads.subheadingFallback`];
      } else {
        dlNote.textContent = dict[`${prefix}.downloads.subheading`];
      }
    }

    document.querySelectorAll(".download-card[data-asset-key]").forEach((card) => {
      const key = card.getAttribute("data-asset-key");
      const asset = state.loaded ? state.assets[key] : null;
      const linkEl = card.querySelector(".download-link") || document.getElementById(`link-${key}`);
      const sizeEl = card.querySelector(".download-size") || document.getElementById(`size-${key}`);
      const fileEl = card.querySelector(".download-filename") || document.getElementById(`file-${key}`);

      if (asset) {
        if (linkEl) {
          linkEl.href = asset.url;
          linkEl.textContent = dict["release.dlBtn"];
        }
        if (sizeEl) sizeEl.textContent = asset.size;
        if (fileEl) fileEl.textContent = asset.name;
      } else if (state.loaded) {
        if (linkEl) {
          linkEl.href = state.releaseUrl;
          linkEl.textContent = dict["release.viewRepo"];
        }
        if (sizeEl) sizeEl.textContent = "—";
        if (fileEl && card.hasAttribute("data-dynamic-file")) {
          fileEl.textContent = dict["craft.downloads.notAvailable"];
        }
      } else {
        if (linkEl) {
          linkEl.href = state.repoUrl;
          linkEl.textContent = state.failed ? dict["release.viewRepo"] : dict["release.dlBtn"];
        }
        if (sizeEl) sizeEl.textContent = "—";
        if (fileEl && card.hasAttribute("data-dynamic-file")) {
          fileEl.textContent = state.failed ? dict["craft.downloads.notAvailable"] : "—";
        }
      }
    });

    if (ctaBtn && ctaLabel) {
      const os = detectOS();
      if (state.loaded) {
        const assetKey = getPrimaryAssetKey(os, state.assets);
        const asset = assetKey ? state.assets[assetKey] : null;
        const verSuffix = state.version
          ? currentLang === "ja"
            ? `（${state.version}）`
            : ` (${state.version})`
          : "";
        const template = dict.osCta[os] || dict.osCta.other;
        const osName = dict.osNames[os] || "";
        ctaLabel.textContent = template.replace("{os}", osName).replace("{ver}", verSuffix);
        ctaBtn.href = asset ? asset.url : state.releaseUrl;
      } else if (state.failed) {
        ctaLabel.textContent = dict["release.viewRepo"];
        ctaBtn.href = state.repoUrl;
      } else {
        ctaLabel.textContent = dict["release.dlBtn"];
        ctaBtn.href = state.repoUrl;
      }
    }
  }

  function renderProductReleaseCards(dict) {
    document.querySelectorAll("[data-product-release]").forEach((card) => {
      const repo = card.getAttribute("data-product-release");
      if (!repo) return;
      const state = releaseCache.get(repo) || createEmptyReleaseState(repo);
      const metaEl = card.querySelector('[data-role="release-meta"]');
      const dlEl = card.querySelector('[data-role="release-dl"]');
      const statusEl = card.querySelector('[data-role="product-status"]');

      if (metaEl) {
        if (state.loaded && state.version) {
          metaEl.textContent = dict["release.metaLoaded"].replace("{version}", state.version);
        } else if (state.failed) {
          metaEl.textContent = dict["release.metaFallback"];
        } else {
          metaEl.textContent = dict["release.metaLoading"];
        }
      }

      if (statusEl && repo === REPOS.craft && state.loaded && state.version) {
        statusEl.textContent = dict["home.products.editor.status"];
      }

      if (dlEl) {
        const os = detectOS();
        if (state.loaded) {
          const assetKey = getPrimaryAssetKey(os, state.assets);
          const asset = assetKey ? state.assets[assetKey] : null;
          dlEl.href = asset ? asset.url : state.releaseUrl;
          dlEl.textContent = state.version
            ? dict["release.dlVersion"].replace("{version}", state.version)
            : dict["release.dlBtn"];
        } else if (state.failed) {
          dlEl.href = state.repoUrl;
          dlEl.textContent = dict["release.viewRepo"];
        } else {
          dlEl.href = state.repoUrl;
          dlEl.textContent = dict["release.dlBtn"];
        }
      }
    });
  }

  function renderReleases() {
    const dict = i18n[currentLang];
    if (pageRepo) {
      const state = releaseCache.get(pageRepo) || createEmptyReleaseState(pageRepo);
      renderPageRelease(state, dict);
    }
    renderProductReleaseCards(dict);
  }

  function renderUI() {
    const dict = i18n[currentLang];
    document.documentElement.lang = currentLang;

    const titleKey = `meta.${pageKey}.title`;
    const descKey = `meta.${pageKey}.desc`;
    if (dict[titleKey]) document.title = dict[titleKey];
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && dict[descKey]) {
      metaDesc.setAttribute("content", dict[descKey]);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.getAttribute("data-i18n-alt");
      if (dict[key]) {
        el.setAttribute("alt", dict[key]);
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    applyTheme(currentTheme);
    renderReleases();
  }

  function bindCopyButtons() {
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
  }

  function initReleases() {
    const repos = new Set();
    if (pageRepo) repos.add(pageRepo);
    document.querySelectorAll("[data-product-release]").forEach((el) => {
      const repo = el.getAttribute("data-product-release");
      if (repo) repos.add(repo);
    });
    repos.forEach((repo) => fetchLatestRelease(repo));
  }

  renderShell();
  bindCopyButtons();
  renderUI();
  initReleases();
})();

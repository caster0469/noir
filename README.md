# Noir

NoirCodeEditor および NoirCraft の公式ポータルサイト（純モノクロ・ビルド不要の静的サイト）です。Dark / Light テーマ切替と JA / EN 表示切替に対応しています。

## ページ構成

| パス | ファイル | 内容 |
| --- | --- | --- |
| `/` | `index.html` | 統合トップ（コンセプト・2 製品一覧・ギャラリー導線） |
| `/editor/` | `editor/index.html` | NoirCodeEditor 紹介・最新リリースダウンロード |
| `/craft/` | `craft/index.html` | NoirCraft 紹介・ダウンロード・拡張仕様導線 |
| `/craft/extensions/` | `craft/extensions/index.html` | NoirCraft ターゲット拡張機能ギャラリー（検索・ティア絞り込み） |

## 共通アセット・データ

- `styles.css` — モノクロームデザインシステム（CSS 変数で Dark / Light 対応）
- `main.js` — 共通ヘッダー／フッター描画、テーマ・言語切替、GitHub Releases API 取得
- `extensions.js` — 拡張機能レジストリ取得・フォールバック・検索・フィルタ描画
- `data/extensions-fallback.json` — リモート取得失敗時／空時のローカルフォールバックデータ

ギャラリーは `https://raw.githubusercontent.com/caster0469/noircraft/main/registry/registry.json` を優先取得（8 秒タイムアウト）し、取得できない場合や空配列の場合は `data/extensions-fallback.json` を表示します。

## 公開構成・デプロイ

### GitHub Pages

- ワークフロー: `.github/workflows/pages.yml`
- `main` ブランチへの push（または `workflow_dispatch`）でリポジトリルート（`.`）をそのままアップロード・デプロイします。
- リポジトリ設定の **Settings → Pages → Build and deployment → Source** を **GitHub Actions** に設定してください。

### Cloudflare Pages

- フレームワークプリセット: **None**
- ビルドコマンド: 空（ビルド不要）
- ビルド出力ディレクトリ: `/`（リポジトリルート）
- 本番ブランチ: `main`
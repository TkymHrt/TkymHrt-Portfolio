# TkymHrt Portfolio

[Vercel](https://tkymhrt-portfolio.vercel.app/) · [Netlify](https://tkymhrt-portfolio.netlify.app/)

React 19、TypeScript、Tailwind CSS、Motion で構成したポートフォリオです。Vite+ で静的 HTML を生成し、ブラウザでは React が生成済みの本文を引き継ぎます。JavaScript が無効でも制作物や研究内容を読めます。

![ポートフォリオのトップページ](public/Screenshot.png)

## 開発

[Vite+](https://viteplus.dev/) と Chrome を用意して、リポジトリのルートで実行します。

```sh
vp env install
vp install --frozen-lockfile
vp dev
```

開発サーバーは http://localhost:3000 です。本文は [src/components](src/components/)、メタ情報は [index.html](index.html)、共通スタイルは [src/styles.css](src/styles.css) で編集できます。

| コマンド         | 内容                                                                |
| ---------------- | ------------------------------------------------------------------- |
| `vp check`       | Oxfmt、型情報を使う Oxlint、TypeScript の検査                       |
| `vp check --fix` | フォーマットと lint の自動修正                                      |
| `vp run check`   | 警告もエラーとする静的検査、Knip、React Doctor                      |
| `vp build`       | 静的サイトを `dist/` に生成                                         |
| `vp preview`     | ビルドしたサイトをローカルで確認                                    |
| `vp run ci`      | 静的検査、ビルド、Chrome テスト、Cloudflare の dry-run              |
| `vp run lhci`    | ビルド済みのトップページを Lighthouse で 3 回計測し、ローカルに保存 |
| `vp run audit`   | Bun で依存関係の脆弱性を確認                                        |

Lint と整形は [vite.config.ts](vite.config.ts) に集約しています。保存時に VS Code の Oxc 拡張で整形と修正ができます。Lefthook はインストール時に設定され、コミット前に `vp check --deny-warnings`、プッシュ前に Knip と React Doctor を実行します。

## ビルドと配信

開発中は React の高速更新を使い、ビルド時は [entry-server.tsx](src/entry-server.tsx) から HTML を生成します。配信するのは `dist/` のみです。`.ssg/` はビルド用の中間ファイルです。Vercel Analytics は `VERCEL=1` でビルドした場合のみ有効になります。

- Vercel は [vercel.json](vercel.json) で Vite、ビルドコマンド、出力先を指定しています。Netlify ではビルドを `bun run build`、出力先を `dist` に設定します。
- Cloudflare Workers Builds ではビルドを `vp run build`、デプロイを `bunx cf deploy dist` に設定します。[cloudflare.config.ts](cloudflare.config.ts) に Worker 名と 404 の処理を定義しています。ローカルでは `vp run check:cloudflare` で公開せずに検査できます。

## CI

[GitHub Actions](.github/workflows/main.yml) は main・develop 向けの PR と push、手動実行で `vp run ci` を実行します。[ブラウザテスト](tests/ssg.test.mjs) は幅 390 px と 1,440 px で JavaScript 有効・無効の表示、画像、リンク、スクロール進捗を確認します。Chrome が標準の場所にない場合は実行ファイルのパスを `CHROME_PATH` に指定してください。

main・develop では同じビルドを Lighthouse で計測し、HTML と JSON のレポートを GitHub Actions の `lighthouse` 成果物に 14 日間保存します。計測・保存の失敗は CI エラーになります。`LHCI_TOKEN` が設定されている場合は外部の Lighthouse CI サーバーにも送信し、送信に失敗した場合は警告を表示します。サイトの公開は CI では行いません。

[React SSG への移行時に比較した測定結果](docs/migration.md)

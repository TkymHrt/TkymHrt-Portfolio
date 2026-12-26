# 開発手順

このサイトは React と Vite+ で静的 HTML を生成します。初回は [Vite+](https://viteplus.dev/) を導入し、リポジトリのルートで次のコマンドを実行してください。

```sh
vp env install
vp install --frozen-lockfile
```

- `vp dev` で開発サーバーを起動し、http://localhost:3000 を開きます。
- `vp check --fix` で整形と安全な lint 修正を適用できます。
- 変更後は `vp run ci` で静的チェック、ビルド、Chrome テスト、Cloudflare の dry-run を実行してください。Chrome の場所は `CHROME_PATH` で指定できます。
- `vp build` は `dist/` に配信用 HTML を生成します。`vp preview` で本番ビルドを確認できます。開発時はブラウザで描画します。
- 初期描画はビルド環境とブラウザで一致させ、ブラウザ専用 API は初期レンダリング中に直接参照しないでください。

## 依存関係の更新

- パッケージは Bun で管理し、変更時は `bun.lock` もコミットしてください。`vp run audit` で脆弱性を確認できます。
- Node.js は `.node-version`、Bun は `package.json` の `packageManager` に固定し、`engines` も合わせて更新してください。
- Vite+ は `package.json` のバージョンを CI でも使用します。`vite` のエイリアスは Vite+ 対応版に揃えてください。
- GitHub Actions はコミット SHA で固定し、リリースタグをコメントに残してください。

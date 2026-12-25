# 開発手順

初回は [mise](https://mise.jdx.dev/getting-started.html) をインストールし、リポジトリのルートで次のコマンドを順に実行してください。

```sh
mise trust
mise install
mise run install
mise run hooks
```

- `mise run dev` で開発サーバーを起動し、[localhost:3000](http://localhost:3000) を開きます。
- 変更後は `mise run ci` でコードのチェックと本番ビルドを実行してください。

## 依存関係の更新

- パッケージは Bun で管理し、`bun.lock` もコミットしてください。脆弱性は `mise run audit` で別途確認できます。
- Node.js と Bun のバージョンは `mise.toml` に固定し、`package.json` の `engines` と `packageManager` も合わせて更新してください。
- mise のバージョンは `mise.toml` の `min_version` と `.github/workflows/` 内の両ファイルで揃えてください。各アクションはコミット SHA で固定します。

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

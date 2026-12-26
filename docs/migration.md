# React SSG の選定記録

2026-12-26 に、同じポートフォリオを Next.js、React SPA、React SSG、Astro で比較した。既存の TSX と Motion を再利用でき、JavaScript 無効時にも本文を読める React SSG を採用した。

| 試作時の中央値 |     Next.js | React SPA | React SSG |     Astro |
| -------------- | ----------: | --------: | --------: | --------: |
| クリーンビルド |    5.714 秒 |  1.016 秒 |  1.537 秒 |  3.899 秒 |
| 再ビルド       |    1.711 秒 |  0.722 秒 |  1.237 秒 |  2.070 秒 |
| Lighthouse LCP |      908 ms |    909 ms |    910 ms |    907 ms |
| 初回転送量     | 1,092.2 KiB | 930.2 KiB | 933.9 KiB | 823.7 KiB |
| 外部 JS        |   184.0 KiB | 110.5 KiB | 110.6 KiB |     0 KiB |

Windows、Core Ultra 7 258V、Node 24.24.0、Bun 1.5.0、Chrome 159。ビルドはインストールを除いて各 3 回、Lighthouse 13.9.0 はローカルで gzip 配信しモバイル設定で各 9 回測定した。Next.js と Astro は初回、React の 2 方式は追加検証の結果。Next.js はビルド時に型チェックを実行し、他の構成では別に実行した。フォントの配信方法も異なる。

React 同士を交互に測定した追加検証では、Chrome に下り 1.6 Mbps、遅延 150 ms、CPU 4 倍減速を適用した。各 3 回の LCP 中央値は SPA 2,208 ms、SSG 1,548 ms。先頭の見出しが DOM に入るまでの時間は 1,675 ms から 212 ms に短縮した。Lighthouse のシミュレーションではほぼ同じ LCP となった。SSG でもブラウザで React と Motion を実行するため、外部 JS はほぼ同量だった。

比較用の実装は検証後に整理した。現在のビルドは `vp build` と `vp run lhci` で計測できる。上表は移行前の試作値で、公開環境の実測値とは異なる。

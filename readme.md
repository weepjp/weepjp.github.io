# weepjp.github.io

　ギフハブ・デビューしました。

　いちおー MIT License

## weep.me

　自サイトや各種アカウント（居場所）の案内用ページ用途。

　本当は名刺サイトにしたいんだけど、なんもなし得てないので「居場所リンク集」に。

　ドメインは [weep\.me](https://weep.me) （CloudFlare）に割り当てています。これはまぐれで取れたドメインです。

　「.me」ってなんか怪しいサイトっぽい偏見があるのかな？

　得意げに、[lit\.link\(リットリンク\)](https://lit.link/) を使ったり、 [Notion\(ノーション\)](https://www.notion.com/ja) とかに転送させるのもいいですが。。。

　おいらはそんなことはしない。広告のないサイトこそが最高に良いサイトだ！

## 運用メモ（2026-11-30 追記）

　配信の流れは **GitHub → Cloudflare → Visitor**。
　リポジトリ名は github.io のままだが、GitHub Pages では配信していない。
　このリポジトリに commit すると、Cloudflare（wrangler.jsonc の assets 設定）が直下のファイルを配信する。

- 直すファイルは基本 `index.html` と `l.json` の2つだけ。
- 旧版（index_2024.html / 404_2024.html）と readme などは、`.assetsignore` で配信から外してある（ファイル自体は残してある）。
- ページは読み込み時に1回だけ `l.json` を取りに行き、タブに戻ってきたとき（前回から60秒以上）にだけ、変わっていたら描き直す。

## l.json

### V3（2026-11-30〜）

- URL(u)
- アイコンのファイル名(i) … `icons/` フォルダ内のファイル名で書く（data URI は廃止）
- タイトル(t)
- ドメイン or アカウント名(d)
- カテゴリ(c) … websites / blog / social / visual / audio / text / dev（表示は index.html 側で日本語化）
- カテゴリ内での表示順(n) … カテゴリごとに 1 から連番

　リンクを足すときは、アイコン画像（48×48 目安）を `icons/` に置いて、l.json に1件足すだけ。

### V2

- URL(u)
- Image Data URI(i)
- タイトル(t)
- ドメイン or アカウント名(d)
- カテゴリ(c)
- カテゴリ内での表示順(n)

### V1
- URL(u)
- タイトル(t)
- Image Data URI(i)

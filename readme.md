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

## l.json

### V3（2026-11-30〜）

全体は3つのまとまり。

- c … カテゴリの定義。並び順＝表示順。各要素は キー(k) / 日本語名(ja) / 英語名(en)
- m … 画面のメッセージの辞書。ja / en ごとに placeholder（検索欄の例文）/ aria / noresult（該当なし表示）
- l … リンク本体。各要素は下記の書式
  - URL(u)
  - Image Data URI(i) … アイコンは data URI のまま（各サービスのロゴ画像を、ファイルとして GitHub に置かないための方針）
  - タイトル(t)
  - ドメイン or アカウント名(d)
  - カテゴリ(c) … c の定義にあるキーのどれか（websites / blog / social / visual / sound / text / dev）
  - カテゴリ内での表示順(n) … カテゴリごとに 1 から連番

　リンクを足すときは、アイコン画像（48×48 目安）を data URI にして、l に1件足すだけ。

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

# 遊戯王OCG カード名変換辞書（IME 用）

`＠よみ` と打つと `《カード名》` に変換できる、Microsoft IME 用のユーザー辞書です。毎週更新しています。

- 例: `＠ぶるーあいず` → 《青眼の白龍》、`＠２２４` → 《カラクリ小町 弐弐四》
- 長いカード名は、途中の言葉だけでも変換できます（`＠ほーぷ` → 《Ｎｏ．３９ 希望皇ホープ》）

## ファイル

| 場所 | 中身 |
| --- | --- |
| `dist/ygo_all.txt` | 全カード |
| `dist/new/日付.txt` | その日に追加したカード |
| `dist/regular/` | 基本ブースターパックごと |
| `dist/other/` | その他のブースターパックごと |
| `dist/packs_index.tsv` | パックの一覧 |
| `autolink/` | ブログ用の Wiki オートリンク（下の節） |

## 使い方（Microsoft IME）

1. ファイルをダウンロードする（ファイルを開いて、右上の「Download raw file」）
2. タスクバーの「あ」を右クリック →「単語の追加」→「ユーザー辞書ツール」
3. 「ツール」→「テキスト ファイルからの登録」で、ダウンロードしたファイルを選ぶ

品詞は「短縮よみ」なので、読みと完全に一致したときだけ候補に出ます。文字コードは UTF-16（BOM 付き）、1行は `読み<TAB>単語<TAB>品詞` です。

## ブログ用の Wiki オートリンク

ブログの本文に書いた `《カード名》` を、[遊戯王カードWiki](https://yugioh-wiki.net/) のページへのリンクにします。辞書で変換した《》付きのカード名が、そのままリンクになります。ブログに次の1行を貼るだけで使えます。

```html
<script src="https://cdn.jsdelivr.net/gh/10rakluck/ygo-dic@main/autolink/ygo-wiki-autolink.min.js" defer></script>
```

- 例: `《青眼の白龍》` → 《[青眼の白龍](https://yugioh-wiki.net/?%A1%D4%C0%C4%B4%E3%A4%CE%C7%F2%CE%B6%A1%D5)》
- リンクは新しいタブで開きます
- すでにリンクになっている文字、見出し、コードの中はリンクにしません

| ブログ | 貼る場所 |
| --- | --- |
| はてなブログ | 「デザイン」→「カスタマイズ」→「フッタ」 |
| FC2ブログ・JUGEM など | テンプレートの HTML の `</body>` の直前 |
| WordPress | テーマのフッター、またはヘッダー・フッターにコードを足すプラグイン |

アメブロや note のように、スクリプトを置けないサービスでは使えません。

サイドバーやコメント欄をリンクにしたくないときは、`data-target` に本文の部分の CSS セレクターを書きます（はてなブログの本文は `.entry-content`）。

```html
<script src="https://cdn.jsdelivr.net/gh/10rakluck/ygo-dic@main/autolink/ygo-wiki-autolink.min.js" data-target=".entry-content" defer></script>
```

リンクには `ygo-wiki-link` というクラスが付くので、`.ygo-wiki-link { color: #cc3333; }` のように見た目を変えられます。後から読み込まれた部分をリンクにしたいときは、`YgoWikiAutolink.run(要素)` を呼びます。

遊戯王カードWiki は文字コードが EUC-JP なので、URL のページ名も EUC-JP で書きます。ブラウザには EUC-JP に変換する機能がないため、EUC-JP を読む機能で全部の文字を読んで対応表を作り、変換しています（ページに《 があるときだけ）。EUC-JP にない文字（絵文字など）が入った名前は、リンクにしません。ライセンスは MIT です（`autolink/LICENSE`）。

## 出典とご注意

- カード名と読みは、遊戯王OCG カードデータベースの公開情報をもとにしています
- 単語の切れ目には、[yaml-yugi](https://github.com/DawnbrandBots/yaml-yugi) のローマ字表記を使っています
- 非公式のファンメイドです。株式会社コナミデジタルエンタテインメント、遊戯王カードWiki とは関係ありません
- 読みの誤りなどがあれば Issue でお知らせください

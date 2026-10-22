# cafe Roost SEO設定

2026-10-22。正規URLはユーザー指定の `https://cafe-roots.pages.dev/`。店舗名は従来どおり `cafe Roost`。

## 今回の変更

- 本番URL・サイト名・ページタイトル・説明文を `src/data/site.mjs` で管理。
- `astro.config.mjs` の `site` に本番URLを指定。
- ホームページのcanonical、OG URL、OG画像URL、Twitter画像URL、構造化データ、サイトマップのURLを統一。
- タイトルを `cafe Roost｜横浜・戸部町のカフェ・ガレットと手作りスイーツ` に変更。
- 説明文に店舗名、フリガナ、地域、主要メニュー、高島町駅からのアクセスを記載。
- robotsメタに `index, follow, max-image-preview:large` を指定。
- OGP・Twitterカードのタイトル、説明、画像URL、画像代替文を設定。
- SNS用のガレット写真を1200×630pxのJPEGで出力する設定。画像は次回ビルド時にAstroが生成する。
- CafeOrCoffeeShop、WebSite、WebPageを識別子で関連づけたJSON-LDを追加。
- 店舗構造化データに住所、電話、外観・内観等の実写真、地図、メニューへのURL、Instagram、支払い区分、禁煙、営業時間を記載。
- 本文にも店舗名と地域・業態を自然な文章で記載。デザイン上の見出しや固定ナビは維持。
- `src/pages/robots.txt.ts` と `src/pages/sitemap.xml.ts` を追加。静的ビルドで `/robots.txt` と `/sitemap.xml` を出力する。
- サイトマップには正規のホームページURLのみ掲載。ページ内アンカーや実際の更新日ではないlastmodは追加しない。

## 営業時間の扱い

通常の曜日別営業時間に、火曜日の終日休業を設定。第1月曜日は、日本時間のビルド月から36か月分の日付を算出し、`specialOpeningHoursSpecification` で終日休業として上書きする。

このカレンダーはビルドごとに更新される。静的サイトなので、更新がなくても36か月を超える前に再ビルドする。臨時休業や祝日の特別営業が決まった場合は、本文と構造化データを合わせて更新する。未確定の祝日営業時間は創作していない。

未提供の料金、予約受付の可否、緯度経度、口コミ・評価は構造化データに追加していない。

## 公開後の手続き

1. 通常のCloudflare Pagesへのデプロイで修正を反映する。
2. Google Search ConsoleでURLプレフィックス `https://cafe-roots.pages.dev/` のプロパティを登録し、所有権を確認する。
3. サイトマップとして `https://cafe-roots.pages.dev/sitemap.xml` を送信する。
4. ホームページのURL検査から必要に応じてインデックス登録をリクエストする。
5. Googleビジネスプロフィールを管理している場合は、ウェブサイト欄・店名・住所・電話・営業時間をサイトと整合させる。

Search Consoleの登録・所有権確認・送信やGoogleビジネスプロフィールの編集は、今回のローカル変更には含まない。検索結果への反映や順位はGoogle側の処理による。

## 作業範囲

変更前の公開ページはHTTP 200で取得でき、ページタイトルを取得。canonicalは見つからなかった。

ユーザー指定により、変更後のビルド・型チェック・ブラウザー確認・構造化データの検証・公開環境への再アクセスは行っていない。変更のデプロイも行っていない。

## 参照した公式資料

- Astro site設定: https://docs.astro.build/en/reference/configuration-reference/#site
- Astro静的エンドポイント: https://docs.astro.build/en/guides/endpoints/
- Google canonical: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- Google LocalBusiness: https://developers.google.com/search/docs/appearance/structured-data/local-business
- Googleサイト名: https://developers.google.com/search/docs/appearance/site-names
- Googleサイトマップ: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- Schema.org 特別営業時間: https://schema.org/specialOpeningHoursSpecification

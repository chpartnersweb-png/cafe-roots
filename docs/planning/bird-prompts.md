# 鳥の透過素材 — 生成記録

生成日：2026-10-22。内蔵image_genを使用。3回の個別生成で `transparent_background: true` を指定。

生成PNGの原本を `src/assets/birds/` に保存し、余白のトリミング・最大440pxへの縮小・PNG圧縮を行ったWeb用データを `public/images/birds/` に保存。

## 共通プロンプト

以下の `[POSE]` を各素材のポーズ文に置き換えた全文を使用した。

```text
Create a NEW illustrated transparent website decoration for cafe Roost, a calm neighborhood cafe in Yokohama. The attached photo is ONLY reference for the bird's character and quiet palette, not an edit target. [POSE] Style: refined delicate watercolor and colored pencil illustration, subtle paper-like brush texture ONLY inside the subject, natural proportions, handmade and understated, not cartoon emoji, not photorealistic. Center the entire subject with compact margins, all tail and feet visible. Fully transparent alpha background, no white rectangle, no checkerboard, no scenery, no lettering, no watermark, no drop shadow. The asset will appear about 100px wide on a warm ivory website. Same coherent illustration family with soft ivory, sage green, muted olive and warm brown.
```

## white-bird.png

参考写真：`src/assets/line_oa_chat_261020_143749.jpg`。

```text
A single small round white songbird facing right, perched on a tiny understated brown twig, small black eyes and beak, light warm grey shading.
```

## sage-birds.png

参考写真：`src/assets/line_oa_chat_261020_143747.jpg`。

```text
Two small sage-green songbirds perched close together on one short understated natural twig, one slightly taller, calm friendly poses, muted olive and sage plumage, cream bellies.
```

## turning-bird.png

参考写真：`src/assets/line_oa_chat_261020_143749.jpg`。

```text
A single small warm-white and pale sage songbird in a three-quarter pose looking back over its shoulder to the left, delicate short twig under its feet, small black eye.
```

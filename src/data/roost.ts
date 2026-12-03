import type { ImageMetadata } from 'astro';
const originals = import.meta.glob<{ default: ImageMetadata }>('../assets/*.jpg', { eager: true });
export function photo(id: string): ImageMetadata {
  return originals[`../assets/line_oa_chat_261020_${id}.jpg`].default;
}
export const instagram = 'https://www.instagram.com/roost.cafe';
export const mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('cafe Roost 神奈川県横浜市西区戸部町4丁目151-5');
export type MenuPhoto = { id: string; alt: string; caption: string; note?: string; layout: string };
export const food: MenuPhoto[] = [
  { id: '143823', alt: '野菜や具材をのせた蕎麦粉のガレット', caption: 'その日の気分を、ひと皿に。', note: 'お好みの具材を組み合わせて楽しむ、カスタマイズガレット。', layout: 'wide' },
  { id: '143947', alt: 'チーズがとろける自家製バンズのチーズバーガー', caption: 'バンズから、手作り。', note: 'チーズバーガーのバンズも自家製です。', layout: 'offset' },
  { id: '144035', alt: '具材が見えるキッシュの断面', caption: '手作りの、おいしい断面。', note: 'キッシュは、ホールごとに具材が変わります。', layout: 'small' },
  { id: '143834', alt: '野菜や料理を盛り合わせたプレート', caption: 'おなかも、気持ちも満たして。', layout: 'large' },
  { id: '143949', alt: 'ソーセージと具材を挟んだパン料理', caption: '大きく、ひとくち。', layout: 'half' },
  { id: '143953', alt: 'たっぷりの具材を挟んだパン料理', caption: '今日は、こちらの気分。', layout: 'half-lower' },
  { id: '143958', alt: 'カレーとライスを盛り付けたひと皿', caption: 'ひと息つく、食事の時間。', note: 'カレーは週替わりメニューです。', layout: 'small' },
  { id: '144034', alt: '豆の入ったカレーとライスのひと皿', caption: 'ゆっくり、お召し上がりください。', note: 'チリコンカンは週替わりメニューです。', layout: 'large' },
];
export const sweets: MenuPhoto[] = [
  { id: '143809', alt: '鳥形の器からソースを添える手作りケーキ', caption: '甘い時間に、ひと工夫。', layout: 'wide' },
  { id: '143804', alt: '深緑の器に盛り付けた焼き色のついたケーキ', caption: 'もう少し、のんびり。', layout: 'offset' },
  { id: '143810', alt: 'ガラスの皿にのせたチョコレート色のケーキ', caption: 'コーヒーのおともに。', layout: 'small' },
  { id: '143811', alt: '白い皿に並べた二つの焼き菓子', caption: '小さなおいしさも。', layout: 'large' },
  { id: '143825', alt: '栗色のクリームをのせた甘いガレット', caption: '甘いひと皿という選択。', layout: 'half' },
  { id: '143828', alt: 'バナナとソースを添えた甘いガレット', caption: '気の向くままに、ひと休み。', layout: 'half-lower' },
];
export const drinks: MenuPhoto[] = [
  { id: '143752', alt: 'エスプレッソマシンでコーヒーをいれる様子', caption: '一杯をいれる、その時間から。', layout: 'small' },
  { id: '143815', alt: 'クリームとソースをのせたカップの飲み物', caption: 'ほっとする一杯を。', layout: 'large' },
  { id: '143956', alt: '木のテーブルに置かれたコーヒー色のカクテル', caption: 'コーヒーを、カクテルでも。', note: 'エスプレッソマティーニも、ぜひ。', layout: 'wide' },
  { id: '143807', alt: '店内に並んださまざまなお酒のボトル', caption: '明るいうちから、乾杯も。', layout: 'offset' },
  { id: '144039', alt: '鳥の置物と一緒に並んだコーヒー豆と袋', caption: 'コーヒーと、小鳥と。', layout: 'closing' },
];
export const heroSlides = [
  { id: '143823', label: 'GALETTE', position: '50% 54%' },
  { id: '143809', label: 'HOMEMADE SWEETS', position: '50% 58%' },
  { id: '143801', label: 'YOUR LITTLE ROOST', position: '50% 46%' },
];

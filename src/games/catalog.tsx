import type { Nav } from '../App';
import type { Mode } from '../data/games';
import { Explorer } from '../components/Explorer';
import { Quiz, type Round } from '../components/Quiz';
import { Visual, type Item } from '../components/Visual';
import { pick, shuffle } from '../lib/fx';
import type { Line } from '../lib/voice';

const c = (key: string, vi: string, en: string, color: string): Item => ({ key, vi, en, color });
const e = (key: string, vi: string, en: string, emoji: string): Item => ({ key, vi, en, emoji });
const s = (key: string, vi: string, en: string): Item => ({ key, vi, en, shape: key });

interface Cat { items: Item[]; titleVi: string; titleEn: string; ask: (i: Item) => { vi: string; en: string } }

export const CATALOGS: Record<number, Cat> = {
  1: {
    titleVi: 'Chạm để học màu sắc', titleEn: 'Tap to learn colors',
    ask: (i) => ({ vi: `Đâu là ${i.vi}?`, en: `Which one is ${i.en}?` }),
    items: [c('red', 'màu đỏ', 'red', '#ff3b3b'), c('yellow', 'màu vàng', 'yellow', '#ffd21f'), c('blue', 'màu xanh dương', 'blue', '#2f8bff'), c('green', 'màu xanh lá', 'green', '#3ccf5a'),
      c('orange', 'màu cam', 'orange', '#ff8a1f'), c('purple', 'màu tím', 'purple', '#9b59ff'), c('pink', 'màu hồng', 'pink', '#ff86b4'), c('white', 'màu trắng', 'white', '#ffffff')]
  },
  2: {
    titleVi: 'Chạm để học hình khối', titleEn: 'Tap to learn shapes',
    ask: (i) => ({ vi: `Đâu là hình ${i.vi}?`, en: `Where is the ${i.en}?` }),
    items: [s('circle', 'tròn', 'circle'), s('square', 'vuông', 'square'), s('triangle', 'tam giác', 'triangle'), s('rectangle', 'chữ nhật', 'rectangle'), s('star', 'ngôi sao', 'star'), s('heart', 'trái tim', 'heart')]
  },
  3: {
    titleVi: 'Chạm để gặp các con vật', titleEn: 'Tap to meet the animals',
    ask: (i) => ({ vi: `Đâu là con ${i.vi}?`, en: `Where is the ${i.en}?` }),
    items: [e('dog', 'chó', 'dog', '🐶'), e('cat', 'mèo', 'cat', '🐱'), e('chicken', 'gà', 'chicken', '🐔'), e('duck', 'vịt', 'duck', '🦆'), e('cow', 'bò', 'cow', '🐮'),
      e('pig', 'lợn', 'pig', '🐷'), e('elephant', 'voi', 'elephant', '🐘'), e('lion', 'sư tử', 'lion', '🦁'), e('frog', 'ếch', 'frog', '🐸'), e('fish', 'cá', 'fish', '🐟')]
  },
  4: {
    titleVi: 'Chạm để học trái cây và rau củ', titleEn: 'Tap to learn fruits and veggies',
    ask: (i) => ({ vi: `Đâu là ${i.vi}?`, en: `Where is the ${i.en}?` }),
    items: [e('apple', 'quả táo', 'apple', '🍎'), e('banana', 'quả chuối', 'banana', '🍌'), e('orange', 'quả cam', 'orange', '🍊'), e('grapes', 'chùm nho', 'grapes', '🍇'), e('watermelon', 'quả dưa hấu', 'watermelon', '🍉'),
      e('strawberry', 'quả dâu', 'strawberry', '🍓'), e('carrot', 'củ cà rốt', 'carrot', '🥕'), e('tomato', 'quả cà chua', 'tomato', '🍅')]
  },
  7: {
    titleVi: 'Chạm để học phương tiện', titleEn: 'Tap to learn vehicles',
    ask: (i) => ({ vi: `Đâu là ${i.vi}?`, en: `Where is the ${i.en}?` }),
    items: [e('car', 'xe ô tô', 'car', '🚗'), e('plane', 'máy bay', 'plane', '✈️'), e('train', 'tàu hỏa', 'train', '🚂'), e('bus', 'xe buýt', 'bus', '🚌'), e('boat', 'con thuyền', 'boat', '⛵'),
      e('bike', 'xe đạp', 'bike', '🚲'), e('firetruck', 'xe cứu hỏa', 'fire truck', '🚒'), e('ambulance', 'xe cứu thương', 'ambulance', '🚑')]
  },
  8: {
    titleVi: 'Chạm để học đồ dùng', titleEn: 'Tap to learn everyday things',
    ask: (i) => ({ vi: `Đâu là ${i.vi}?`, en: `Where is the ${i.en}?` }),
    items: [e('toothbrush', 'bàn chải đánh răng', 'toothbrush', '🪥'), e('cup', 'cái cốc', 'cup', '🥛'), e('shoe', 'đôi giày', 'shoes', '👟'), e('hat', 'cái mũ', 'hat', '🧢'),
      e('ball', 'quả bóng', 'ball', '⚽'), e('book', 'quyển sách', 'book', '📚'), e('chair', 'cái ghế', 'chair', '🪑'), e('bed', 'cái giường', 'bed', '🛏️'), e('spoon', 'cái thìa', 'spoon', '🥄')]
  },
  12: {
    titleVi: 'Chạm vào khuôn mặt nhé', titleEn: 'Tap a face',
    ask: (i) => ({ vi: `Ai đang ${i.vi}?`, en: `Who is feeling ${i.en}?` }),
    items: [e('happy', 'vui', 'happy', '😊'), e('sad', 'buồn', 'sad', '😢'), e('angry', 'giận', 'angry', '😠'), e('surprised', 'ngạc nhiên', 'surprised', '😲'), e('sleepy', 'buồn ngủ', 'sleepy', '😴'), e('scared', 'sợ', 'scared', '😨')]
  }
};

const line = (i: Item): Line => ({ key: `${i.key}`, vi: i.vi, en: i.en });

export function CatalogGame({ nav, gameId, mode }: { nav: Nav; gameId: number; mode: Mode }) {
  const cat = CATALOGS[gameId];
  if (mode === 'learn') {
    const items = gameId === 4 || gameId === 8 || gameId === 7 || gameId === 3 ? pick(cat.items, 6) : cat.items;
    return <Explorer nav={nav} gameId={gameId} title={{ vi: cat.titleVi, en: cat.titleEn }} tiles={items.map((i) => ({ id: i.key, node: <Visual item={i} size={i.emoji ? 190 : 200} />, line: line(i) }))} />;
  }
  const make = (level: number): Round => {
    const n = Math.min(cat.items.length, 2 + level);
    const opts = pick(cat.items, n);
    const ans = opts[0];
    const q = cat.ask(ans);
    return {
      prompt: { key: `find_${ans.key}`, ...q }, answer: ans.key,
      options: shuffle(opts).map((i) => ({ id: i.key, node: <Visual item={i} size={n >= 4 ? 220 : 260} /> }))
    };
  };
  return <Quiz nav={nav} gameId={gameId} make={make} />;
}

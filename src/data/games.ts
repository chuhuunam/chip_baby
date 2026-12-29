export type AreaId = 'know' | 'explore' | 'think';
export type Mode = 'learn' | 'practice' | 'play';

export interface Game {
  id: number;
  area: AreaId;
  vi: string;
  en: string;
  /** short label shown on list cards */
  shortVi: string;
  shortEn: string;
  modes: Mode[];
  emoji: string;
  art?: string;
}

export const AREAS: Record<AreaId, { vi: string; en: string; subVi: string; subEn: string; color: string; sign: string }> = {
  know: { vi: 'Bé làm quen', en: "Let's learn", subVi: 'Nhận biết thế giới xung quanh', subEn: 'Discover the world around you', color: '#2fa24a', sign: '#43c04f' },
  explore: { vi: 'Bé khám phá', en: "Let's explore", subVi: 'Trải nghiệm thật vui', subEn: 'Fun experiences', color: '#f07a0e', sign: '#ff9a2e' },
  think: { vi: 'Bé tư duy', en: "Let's think", subVi: 'Rèn luyện trí thông minh', subEn: 'Train your clever mind', color: '#7b3fd6', sign: '#9a6be8' }
};

export const MODE_LABEL: Record<Mode, { vi: string; en: string; emoji: string }> = {
  learn: { vi: 'Học', en: 'Learn', emoji: '📖' },
  practice: { vi: 'Luyện tập', en: 'Practice', emoji: '🎯' },
  play: { vi: 'Khám phá', en: 'Explore', emoji: '🧭' }
};

const a = (n: number) => `art/l2_art${n}.png`;
export const GAMES: Game[] = [
  { id: 1, area: 'know', vi: 'Nhận biết màu sắc', en: 'Colors', shortVi: 'Màu sắc', shortEn: 'Colors', modes: ['learn', 'practice'], emoji: '🎨', art: a(1) },
  { id: 2, area: 'know', vi: 'Nhận biết hình khối', en: 'Shapes', shortVi: 'Hình khối', shortEn: 'Shapes', modes: ['learn', 'practice'], emoji: '🔷', art: a(2) },
  { id: 3, area: 'know', vi: 'Thế giới động vật', en: 'Animals', shortVi: 'Động vật', shortEn: 'Animals', modes: ['learn', 'practice'], emoji: '🐶', art: a(3) },
  { id: 4, area: 'know', vi: 'Trái cây và rau củ', en: 'Fruits & veggies', shortVi: 'Trái cây & Rau củ', shortEn: 'Fruits & Veggies', modes: ['learn', 'practice'], emoji: '🍎', art: a(4) },
  { id: 5, area: 'know', vi: 'Bé tập đếm số', en: 'Counting', shortVi: 'Đếm số', shortEn: 'Counting', modes: ['learn', 'practice'], emoji: '🔢', art: a(5) },
  { id: 6, area: 'know', vi: 'Khám phá cơ thể bé', en: 'My body', shortVi: 'Bộ phận cơ thể', shortEn: 'My body', modes: ['learn', 'practice'], emoji: '👶', art: a(6) },
  { id: 7, area: 'know', vi: 'Phương tiện giao thông', en: 'Vehicles', shortVi: 'Phương tiện', shortEn: 'Vehicles', modes: ['learn', 'practice'], emoji: '🚗', art: a(7) },
  { id: 8, area: 'know', vi: 'Đồ dùng quen thuộc', en: 'Everyday things', shortVi: 'Đồ dùng quen thuộc', shortEn: 'Everyday things', modes: ['learn', 'practice'], emoji: '🪥', art: a(8) },
  { id: 9, area: 'explore', vi: 'Bong bóng kỳ diệu', en: 'Magic bubbles', shortVi: 'Bong bóng', shortEn: 'Bubbles', modes: ['play'], emoji: '🫧' },
  { id: 10, area: 'explore', vi: 'Bé tập tô màu', en: 'Coloring', shortVi: 'Tô màu', shortEn: 'Coloring', modes: ['play'], emoji: '🖍️' },
  { id: 11, area: 'explore', vi: 'Thời tiết và ngày đêm', en: 'Weather & day night', shortVi: 'Thời tiết', shortEn: 'Weather', modes: ['learn', 'play'], emoji: '🌦️' },
  { id: 12, area: 'explore', vi: 'Thế giới cảm xúc', en: 'Feelings', shortVi: 'Cảm xúc', shortEn: 'Feelings', modes: ['learn', 'play'], emoji: '😊' },
  { id: 13, area: 'explore', vi: 'Âm nhạc vui nhộn', en: 'Fun music', shortVi: 'Âm nhạc', shortEn: 'Music', modes: ['play'], emoji: '🎹' },
  { id: 14, area: 'explore', vi: 'Bé tập làm việc tốt', en: 'Good habits', shortVi: 'Việc hằng ngày', shortEn: 'Good habits', modes: ['play'], emoji: '🧼' },
  { id: 15, area: 'think', vi: 'Tìm hai hình giống nhau', en: 'Find the pair', shortVi: 'Ghép đôi', shortEn: 'Find the pair', modes: ['learn', 'practice'], emoji: '👯' },
  { id: 16, area: 'think', vi: 'Bé học so sánh', en: 'Compare', shortVi: 'So sánh', shortEn: 'Compare', modes: ['learn', 'practice'], emoji: '⚖️' },
  { id: 17, area: 'think', vi: 'Vị trí của đồ vật', en: 'Where is it?', shortVi: 'Vị trí', shortEn: 'Where is it?', modes: ['learn', 'practice'], emoji: '📦' },
  { id: 18, area: 'think', vi: 'Khám phá hình ghép', en: 'Puzzles', shortVi: 'Hình ghép', shortEn: 'Puzzles', modes: ['learn', 'practice'], emoji: '🧩' }
];

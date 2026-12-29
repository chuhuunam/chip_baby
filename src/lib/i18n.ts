import type { Lang } from './settings';

export interface Bi { vi: string; en: string }

/** On-screen text follows the language setting: one language, or both stacked. */
export function show(lang: Lang, t: Bi): { main: string; sub?: string } {
  if (lang === 'vi') return { main: t.vi };
  if (lang === 'en') return { main: t.en };
  return { main: t.vi, sub: t.en };
}

export const T = {
  tagline: { vi: 'Học vui · Khám phá lớn lên mỗi ngày', en: 'Learn, play and grow every day' },
  welcome: { key: 'welcome', vi: 'Chào con! Con muốn chơi gì nào?', en: 'Hello! What shall we play?' },
  chooseMode: { vi: 'Chọn cách chơi', en: 'Choose how to play' },
  comingSoon: { vi: 'Trò này sắp có nhé!', en: 'This game is coming soon!' },
  rotate: { vi: 'Xoay ngang màn hình nhé!', en: 'Please rotate your device sideways' },
  parents: { vi: 'Dành cho phụ huynh', en: 'For parents' },
  holdHint: { vi: 'Nhấn giữ nút bên dưới 3 giây để mở cài đặt.', en: 'Hold the button for 3 seconds to open settings.' },
  releaseCancel: { vi: 'Thả tay ra là hủy', en: 'Release to cancel' },
  holdBtn: { vi: 'Giữ', en: 'Hold' },
  settings: { vi: 'Cài đặt', en: 'Settings' },
  voiceLang: { vi: 'Ngôn ngữ giọng đọc', en: 'Voice language' },
  vi: { vi: 'Tiếng Việt', en: 'Vietnamese' },
  en: { vi: 'English', en: 'English' },
  both: { vi: 'Việt + Anh', en: 'Both' },
  readAloud: { vi: 'Đọc to', en: 'Read aloud' },
  sfx: { vi: 'Hiệu ứng âm thanh', en: 'Sound effects' },
  music: { vi: 'Nhạc nền', en: 'Background music' },
  volume: { vi: 'Âm lượng', en: 'Volume' },
  difficulty: { vi: 'Độ khó', en: 'Difficulty' },
  auto: { vi: 'Tự động', en: 'Auto' },
  easy: { vi: 'Dễ', en: 'Easy' },
  medium: { vi: 'Vừa', en: 'Medium' },
  hard: { vi: 'Khó', en: 'Hard' },
  countMax: { vi: 'Đếm số: mức tối đa', en: 'Counting: max number' },
  reset: { vi: 'Xóa tiến độ và tranh đã lưu', en: 'Reset progress and saved drawings' },
  resetBtn: { vi: 'Xóa', en: 'Reset' },
  resetDone: { vi: 'Đã xóa', en: 'Done' },
  on: { vi: 'Bật', en: 'On' },
  off: { vi: 'Tắt', en: 'Off' }
};

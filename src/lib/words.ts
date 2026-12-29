import type { Line } from './voice';
import { rnd } from './fx';

export const NUM_VI = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười', 'mười một', 'mười hai', 'mười ba', 'mười bốn', 'mười lăm', 'mười sáu', 'mười bảy', 'mười tám', 'mười chín', 'hai mươi'];
export const NUM_EN = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty'];
export const num = (n: number): Line => ({ key: `n${n}`, vi: NUM_VI[n], en: NUM_EN[n] });

export const PRAISE: Line[] = [
  { key: 'praise1', vi: 'Giỏi quá!', en: 'Great job!' }, { key: 'praise2', vi: 'Tuyệt vời!', en: 'Wonderful!' },
  { key: 'praise3', vi: 'Con giỏi lắm!', en: 'Well done!' }, { key: 'praise4', vi: 'Hay quá!', en: 'Awesome!' }
];
export const praise = (): Line => PRAISE[rnd(PRAISE.length)];
export const TRY_AGAIN: Line = { key: 'tryagain', vi: 'Con thử lại nhé!', en: 'Try again!' };
export const DONE_MSG: Line = { key: 'done', vi: 'Con giỏi quá! Chơi tiếp nhé?', en: 'Great job! Play again?' };

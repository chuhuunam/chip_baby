export interface Item { key: string; vi: string; en: string; emoji?: string; color?: string; shape?: string }

const SHAPES: Record<string, (c: string) => React.JSX.Element> = {
  circle: (c) => <circle cx="50" cy="50" r="42" fill={c} />,
  square: (c) => <rect x="10" y="10" width="80" height="80" rx="8" fill={c} />,
  rectangle: (c) => <rect x="4" y="25" width="92" height="50" rx="8" fill={c} />,
  triangle: (c) => <polygon points="50,8 94,90 6,90" fill={c} strokeLinejoin="round" stroke={c} strokeWidth="6" />,
  star: (c) => <polygon points="50,6 62,38 96,38 68,58 79,92 50,72 21,92 32,58 4,38 38,38" fill={c} stroke={c} strokeWidth="4" strokeLinejoin="round" />,
  heart: (c) => <path d="M50 90 C10 58 6 28 28 20 C40 16 48 24 50 32 C52 24 60 16 72 20 C94 28 90 58 50 90Z" fill={c} />,
  oval: (c) => <ellipse cx="50" cy="50" rx="46" ry="32" fill={c} />
};
export const SHAPE_COLORS: Record<string, string> = { circle: '#ff5a5f', square: '#4ea8ff', triangle: '#ffc83d', rectangle: '#45cf8e', star: '#ff9a2e', heart: '#ff7fa6', oval: '#9b7bff' };

/** Draws an item as emoji, colour blob or shape, sized in px. */
export function Visual({ item, size }: { item: Item; size: number }) {
  if (item.shape) return <svg width={size} height={size} viewBox="0 0 100 100" style={{ display: 'block', filter: 'drop-shadow(0 6px 0 rgba(0,0,0,.15))' }}>{SHAPES[item.shape](SHAPE_COLORS[item.shape])}</svg>;
  if (item.color) return <div style={{ width: size * 0.85, height: size * 0.85, borderRadius: '50%', background: item.color, boxShadow: 'inset -8px -10px 0 rgba(0,0,0,.12),0 6px 0 rgba(0,0,0,.15)', border: item.color === '#ffffff' ? '4px solid #ddd' : 'none' }} />;
  return <div style={{ fontSize: size * 0.8, lineHeight: 1, textAlign: 'center' }}>{item.emoji}</div>;
}

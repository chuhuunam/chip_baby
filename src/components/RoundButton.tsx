import { sfx } from '../lib/sfx';

export function RoundButton({ src, label, onClick, className = '', style }: { src?: string; label: string; onClick: () => void; className?: string; style?: React.CSSProperties }) {
  return (
    <button className={`rbtn ${className}`} style={style} aria-label={label} onClick={() => { sfx.tap(); onClick(); }}>
      {src && <img src={`${import.meta.env.BASE_URL}${src}`} alt="" draggable={false} />}
    </button>
  );
}

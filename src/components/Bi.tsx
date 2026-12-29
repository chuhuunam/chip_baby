import { show, type Bi as BiText } from '../lib/i18n';
import { useSettings } from '../lib/settings';

/** Bilingual label following the language setting. */
export function Label({ t }: { t: BiText }) {
  const { lang } = useSettings();
  const s = show(lang, t);
  return <>{s.main}{s.sub && <small>{s.sub}</small>}</>;
}

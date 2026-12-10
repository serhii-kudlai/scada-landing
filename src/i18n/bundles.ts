import ar from './ar.json';
import de from './de.json';
import es from './es.json';
import fr from './fr.json';
import pl from './pl.json';
import ru from './ru.json';
import type { Locale, Messages } from './types';
import uk from './uk.json';
import zh from './zh.json';

/** Message bundles of the localized routes (English lives at the site root). */
export const bundles: Record<Exclude<Locale, 'en'>, Messages> = { ru, de, pl, uk, es, fr, ar, zh };

export type BundleLang = keyof typeof bundles;

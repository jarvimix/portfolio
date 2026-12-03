import { existsSync } from 'node:fs';
import { join } from 'node:path';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix an internal path with the deploy base (e.g. /portfolio). */
export function url(path: string): string {
  return `${base}${path.startsWith('/') ? path : `/${path}`}`;
}

/** The CV button appears only once public/cv.pdf exists (checked at build time). */
export const hasCv = existsSync(join(process.cwd(), 'public', 'cv.pdf'));


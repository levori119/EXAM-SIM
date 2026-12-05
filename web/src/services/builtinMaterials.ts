/**
 * Study tools that ship with the app as static pages under /public/study.
 * Unlike uploaded materials they don't live in IndexedDB, so every device sees them,
 * and the browser can cache them like the rest of the app.
 */
export interface BuiltinMaterial {
  id: string;
  title: string;
  description: string;
  /** Same-origin path of the page, served from web/public. */
  src: string;
}

export const BUILTIN_MATERIALS: BuiltinMaterial[] = [
  {
    id: 'mashit-cards',
    title: 'כרטיסיות משיט',
    description: '127 כרטיסיות: אורות, סימני יום, דגלים, אותות קוליים ומצבי שייט – עם הסבר לפני התרגול',
    src: '/study/mashit-cards.html',
  },
];

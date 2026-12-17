// themes.js — all 18 postcard destinations merged, with an id lookup.
import { THEMES_A } from './themes-a.js';
import { THEMES_B } from './themes-b.js';
import { THEMES_C } from './themes-c.js';

export const THEMES = [...THEMES_A, ...THEMES_B, ...THEMES_C];

export const THEME_BY_ID = Object.fromEntries(THEMES.map((t) => [t.id, t]));

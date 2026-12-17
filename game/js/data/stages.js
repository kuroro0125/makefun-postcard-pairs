// stages.js — the 16 delivery-route stages, rising in diffs, density and pace.
export const STAGES = [
  { id: 'stage-1',  n: 1,  themeId: 'dawn-park',        title: 'Morning Round',      diffs: 3, density: 16, timeSec: 55, hints: 3, brief: 'First sack of the day. Three slips to spot before the park gates open.' },
  { id: 'stage-2',  n: 2,  themeId: 'rose-garden',      title: 'Garden Delivery',    diffs: 3, density: 17, timeSec: 55, hints: 3, brief: 'Roses for the gardener. Mind the bees, mind the misprints.' },
  { id: 'stage-3',  n: 3,  themeId: 'harbor-noon',      title: 'Harbor Post',        diffs: 4, density: 18, timeSec: 60, hints: 3, brief: 'The noon boat waits for no clerk. Check the pair, stamp it, send it.' },
  { id: 'stage-4',  n: 4,  themeId: 'kitchen-morning',  title: 'Tea-Time Route',     diffs: 4, density: 19, timeSec: 62, hints: 3, brief: 'A postcard for the cook. The kettle is on; the clock is ticking.' },
  { id: 'stage-5',  n: 5,  themeId: 'beach-day',        title: 'Seaside Sack',       diffs: 5, density: 20, timeSec: 65, hints: 3, brief: 'Sand in the sorting tray again. Five differences hide in the glare.' },
  { id: 'stage-6',  n: 6,  themeId: 'pine-forest',      title: 'Forest Trail Mail',  diffs: 5, density: 21, timeSec: 68, hints: 3, brief: 'The ranger expects her post by dusk. The pines keep their secrets.' },
  { id: 'stage-7',  n: 7,  themeId: 'festival-night',   title: 'Festival Rush',      diffs: 5, density: 22, timeSec: 70, hints: 3, brief: 'Lanterns, crowds, and a queue at the counter. Keep your eyes sharp.' },
  { id: 'stage-8',  n: 8,  themeId: 'classroom',        title: 'Schoolbag Post',     diffs: 6, density: 24, timeSec: 72, hints: 3, brief: 'The class wrote to their pen pals. Proofread like a teacher.' },
  { id: 'stage-9',  n: 9,  themeId: 'night-market',     title: 'Midnight Market',    diffs: 6, density: 25, timeSec: 75, hints: 2, brief: 'Stalls glow, steam rises, and the night train will not wait.' },
  { id: 'stage-10', n: 10, themeId: 'snow-village',     title: 'Snowbound Route',    diffs: 6, density: 26, timeSec: 78, hints: 2, brief: 'Blue shadows and white roofs. Small slips hide in the snow glare.' },
  { id: 'stage-11', n: 11, themeId: 'station-dusk',     title: 'Last Train Out',     diffs: 7, density: 28, timeSec: 80, hints: 2, brief: 'Seven differences between you and the departing mail train.' },
  { id: 'stage-12', n: 12, themeId: 'desert-oasis',     title: 'Oasis Express',      diffs: 7, density: 29, timeSec: 82, hints: 2, brief: 'Heat shimmer bends every line. Trust your eyes, not the mirage.' },
  { id: 'stage-13', n: 13, themeId: 'rainy-city',       title: 'Rainy Day Post',     diffs: 7, density: 30, timeSec: 85, hints: 2, brief: 'Neon doubles in the puddles. So do the misprints, almost.' },
  { id: 'stage-14', n: 14, themeId: 'autumn-hill',      title: 'Maple Hill Route',   diffs: 7, density: 32, timeSec: 88, hints: 2, brief: 'A sack of autumn greetings, each pair nearly perfect. Nearly.' },
  { id: 'stage-15', n: 15, themeId: 'lighthouse-point', title: 'Keeper\'s Post',     diffs: 8, density: 34, timeSec: 92, hints: 2, brief: 'The keeper spots a crooked stamp at a mile. Match his standard.' },
  { id: 'stage-16', n: 16, themeId: 'star-observatory', title: 'Postmaster\'s Trial', diffs: 8, density: 36, timeSec: 95, hints: 2, brief: 'The final route, under all the stars. Stamp it true, clerk.' },
];

export const STAGE_BY_ID = Object.fromEntries(STAGES.map((s) => [s.id, s]));

// album.js — stamp-album notes per destination and the clerk rank ladder.
export const ALBUM_NOTES = {
  'dawn-park': 'Posted at first light; the dew had not dried.',
  'harbor-noon': 'Smells faintly of salt and rope tar.',
  'kitchen-morning': 'A tea ring on the corner, part of the charm.',
  'festival-night': 'Lantern glow, still warm from the square.',
  'classroom': 'Chalk dust between the perforations.',
  'rose-garden': 'Pressed petal tucked behind the stamp.',
  'night-market': 'Spice and steam in every line of ink.',
  'beach-day': 'A few grains of sand came home with it.',
  'pine-forest': 'Resin scent; the ranger writes in pencil.',
  'station-dusk': 'Postmarked one minute before departure.',
  'snow-village': 'The ink froze mid-stamp, then thawed fine.',
  'desert-oasis': 'Carried by camel post, twice as proud.',
  'rainy-city': 'The rain doubled every neon sign.',
  'autumn-hill': 'A maple leaf was the envelope, briefly.',
  'star-observatory': 'Sent under a sky with no moon at all.',
  'spring-fair': 'Bunting colours, blossom in the glue.',
  'lighthouse-point': 'The keeper checks pairs by lamplight.',
  'windmill-field': 'Sails turning slow over the tulip rows.',
};

export const RANKS = [
  { minScore: 0,     title: 'Mail-Room Rookie' },
  { minScore: 2500,  title: 'Sorting Clerk' },
  { minScore: 6000,  title: 'Route Runner' },
  { minScore: 12000, title: 'Senior Postie' },
  { minScore: 20000, title: 'Chief of Post' },
  { minScore: 32000, title: 'Postmaster' },
];

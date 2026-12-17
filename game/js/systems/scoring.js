// Score, bonus, stars and rank calculations for a round.
export const MISCICK_PENALTY = 25;
export const MISCICK_TIME = 2;
export const HINT_COST = 100;

export function findPoints(combo, timeLeftFrac) {
  const frac = Math.max(0, Math.min(1, timeLeftFrac || 0));
  return 100 + Math.max(0, combo) * 25 + Math.round(50 * frac);
}

export function clearBonus(timeLeftSec, mistakes, hintsUsed) {
  const timePart = Math.max(0, Math.round(timeLeftSec)) * 10;
  const cleanPart = mistakes === 0 ? 250 : Math.max(0, 150 - mistakes * 40);
  const hintPart = hintsUsed === 0 ? 100 : 0;
  return 200 + timePart + cleanPart + hintPart;
}

export function starsFor({ mistakes, timeLeftFrac, hintsUsed }) {
  let stars = 1;
  if (mistakes <= 2 && hintsUsed <= 1) stars = 2;
  if (mistakes === 0 && hintsUsed === 0 && timeLeftFrac >= 0.25) stars = 3;
  else if (mistakes <= 1 && hintsUsed === 0 && timeLeftFrac >= 0.45) stars = 3;
  return stars;
}

export function rankFor(totalScore, RANKS) {
  let title = RANKS && RANKS.length ? RANKS[0].title : 'Mail-room rookie';
  for (const rank of RANKS || []) {
    if (totalScore >= rank.minScore) title = rank.title;
  }
  return title;
}

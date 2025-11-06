// scripts/utils/math.js

/**
 * Compute derived stats based on VIP.
 * Life and Capacity scale from base stats.
 * Initiative scales from Personality.
 * Hand is flat (5) and adjusted manually through UI or modifiers.
 */
export function computeDerived(v, i, p, currentHand = 5) {
  return {
    life: 8 + v,
    capacity: 8 + i,
    initiative: 8 + p,
    hand: currentHand // flat baseline, adjusted elsewhere
  };
}
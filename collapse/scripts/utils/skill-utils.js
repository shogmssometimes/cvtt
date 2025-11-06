// scripts/utils/skill-utils.js
// -----------------------------------------------------------------------------
// Collapse Skill Utilities
// Tier 2: Reactive math only — no enforcement
// -----------------------------------------------------------------------------
//
// Handles skill value calculation, wardrobe modifiers, and base defaults.
//

import { SKILLS } from "../data/collapse-data.js";

// Wardrobe quality → numeric modifier map
export const WARDROBE_BONUS_MAP = {
  subpar: -1,
  standard: 0,
  premium: 1,
  luxury: 2,
  designer: 3
};

/**
 * Build a dictionary of base skills from canonical list.
 * Each skill starts at 0 for a new actor.
 */
export function initializeSkills() {
  const out = {};
  for (const s of SKILLS) {
    out[s.key] = {
      label: s.label,
      domain: s.domain,
      base: 0,
      wardrobeMod: 0,
      total: 0
    };
  }
  return out;
}

/**
 * Compute wardrobe bonuses for each skill.
 * Looks through actor.items for "wardrobe" type items.
 */
export function computeWardrobeModifiers(actor) {
  const bonuses = {};
  const wardrobe = actor.items.filter(i => i.type === "wardrobe");

  for (const item of wardrobe) {
    const skill = item.system.skill;
    const quality = item.system.quality;
    const bonus = WARDROBE_BONUS_MAP[quality] ?? 0;

    if (!skill) continue;
    bonuses[skill] = (bonuses[skill] || 0) + bonus;
  }

  return bonuses;
}

/**
 * Merge base skill values with wardrobe modifiers to produce totals.
 * Returns a cloned skill object ready to store in actor.system.skills.
 */
export function computeSkillTotals(actor) {
  const base = actor.system.skills ?? initializeSkills();
  const bonuses = computeWardrobeModifiers(actor);

  const result = foundry.utils.deepClone(base);
  for (const key of Object.keys(result)) {
    const skill = result[key];
    const mod = bonuses[key] ?? 0;
    skill.wardrobeMod = mod;
    skill.total = (skill.base ?? 0) + mod;
  }

  return result;
}
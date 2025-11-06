// scripts/dice/skills.js
// -----------------------------------------------------------------------------
// Collapse Skill Manager
// Tier 2: Reactive recalculation when actor or wardrobe changes
// -----------------------------------------------------------------------------

import { computeSkillTotals } from "../utils/skill-utils.js";

/**
 * Hook registration function.
 * Called once on system init to wire skill recalculation.
 */
export function registerSkillHooks() {
  // When actor updates — recompute derived skill totals
  Hooks.on("updateActor", (actor, diff) => {
    if (!actor || !actor.system) return;

    // Only react if VIP stats, skills, or wardrobe items changed
    const changed = Object.keys(diff.system ?? {});
    const relevant =
      changed.includes("vip") ||
      changed.includes("skills") ||
      actor.items.some(i => i.type === "wardrobe");

    if (relevant) {
      const updated = computeSkillTotals(actor);
      actor.update({ "system.skills": updated }, { diff: false });
    }
  });

  // When a wardrobe item changes — refresh skill totals
  Hooks.on("updateItem", (item, diff) => {
    if (item.type !== "wardrobe") return;
    const actor = item.parent;
    if (!actor) return;
    const updated = computeSkillTotals(actor);
    actor.update({ "system.skills": updated }, { diff: false });
  });

  // When wardrobe item is added or removed — refresh skill totals
  Hooks.on("createItem", item => {
    if (item.type === "wardrobe" && item.parent)
      item.parent.update({ "system.skills": computeSkillTotals(item.parent) });
  });
  Hooks.on("deleteItem", item => {
    if (item.type === "wardrobe" && item.parent)
      item.parent.update({ "system.skills": computeSkillTotals(item.parent) });
  });
}
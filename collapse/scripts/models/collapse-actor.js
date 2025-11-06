// -----------------------------------------------------------------------------
// Collapse | Core Actor Logic (v13 Stable)
// Tier 2: VIP, Derived Stats, Skills, Wardrobe, and Combat Apparatus
// -----------------------------------------------------------------------------

import { computeDerived } from "../utils/math.js";
import { initializeSkills, computeSkillTotals } from "../utils/skill-utils.js";
import { rollDice } from "../dice/rolls.js"; // shared dice roller

export class CollapseActor extends Actor {

  /** Step 1: Ensure every actor has a valid system scaffold */
  prepareBaseData() {
    const system = this.system ?? {};

    // ✅ Primary Attributes
    system.vip ??= { vigor: 0, inference: 0, personality: 0 };

    // ✅ Skills — Tier 1 tracking only
    // Each slot = { label: "Skill Name", value: 0 }
    system.skills ??= initializeSkills();
    system.skills.slots ??= [
      { label: "Skill 1", value: 0 },
      { label: "Skill 2", value: 0 },
      { label: "Skill 3", value: 0 }
    ];

    // ✅ Derived stats
    system.derived ??= { life: 0, capacity: 0, initiative: 0 };

    // ✅ Hand (card hand)
    system.hand ??= { size: 5 };

    // ✅ Wardrobe / inventory / other categories
    system.wardrobe ??= {};
    system.inventory ??= [];
    system.wallet ??= { cc: 0 };
    system.engrams ??= { deck: [], hand: [], nulls: [] };

    // ✅ Combat Apparatus (CA)
    system.ca ??= {
      name: "",
      rangeProfile: { MR: 0, CR: -2, FR: -4 },
      durability: "d6", // stored as string for dropdowns
      mod: "",          // single blank dropdown for now
      disabled: false
    };

    // ✅ XP / meta
    system.xp ??= 0;
  }

  /** Step 2: Compute any values that depend on other data */
  prepareDerivedData() {
    super.prepareDerivedData?.();

    const system = this.system;
    const { vigor, inference, personality } = system.vip ?? {};

    // Derived stats
    const derived = computeDerived(vigor ?? 0, inference ?? 0, personality ?? 0);
    Object.assign(system.derived, derived);

    // Skills (reactive)
    system.skills = computeSkillTotals(this);

    // CA range validation
    if (system.ca?.rangeProfile) {
      system.ca.rangeProfile = this.validateRangeProfile(system.ca.rangeProfile);
    }
  }

  /** Step 3: Validate CA Range Profile (ensures MR/CR/FR structure) */
  validateRangeProfile(profile) {
    const expectedKeys = ["MR", "CR", "FR"];
    const fixed = {};

    for (const key of expectedKeys) {
      if (profile[key] === undefined)
        fixed[key] = key === "MR" ? 0 : key === "CR" ? -2 : -4;
      else fixed[key] = profile[key];
    }

    if (JSON.stringify(profile) !== JSON.stringify(fixed)) {
      console.warn("⚠️ Collapse | Invalid CA range profile detected. Auto-corrected to:", fixed);
    }

    return fixed;
  }

  /** Step 4: Roll CA Durability — disables CA on roll of 1 */
  async rollCADurability() {
    const ca = this.system.ca;
    if (!ca || ca.disabled) {
      ui.notifications.warn(`${this.name}'s Combat Apparatus is disabled or missing.`);
      return;
    }

    // Extract die size from durability string (e.g., "d6" → 6)
    const match = ca.durability?.match(/d(\d+)/i);
    const dieSize = match ? parseInt(match[1]) : 6;

    // Use shared dice roller utility
    const roll = await rollDice(`1d${dieSize}`, {
      flavor: `${this.name} tests CA Durability (${ca.durability})`,
      speaker: ChatMessage.getSpeaker({ actor: this })
    });

    if (!roll) return;

    // Handle failure case
    if (roll.total === 1) {
      await this.update({ "system.ca.disabled": true });
      ui.notifications.warn(`${this.name}'s Combat Apparatus has broken!`);
    }
  }

  /** Step 5: Sync derived + skills when source stats change */
  async _onUpdate(changed, options, userId) {
    await super._onUpdate(changed, options, userId);

    const shouldRecalc =
      foundry.utils.hasProperty(changed, "system.vip") ||
      foundry.utils.hasProperty(changed, "system.wardrobe") ||
      foundry.utils.hasProperty(changed, "system.ca");

    if (shouldRecalc) {
      this.prepareDerivedData();
      await this.update(
        {
          "system.derived": this.system.derived,
          "system.skills": this.system.skills
        },
        { diff: false }
      );
    }
  }

  /** Step 6: Provide roll data to macros and chat */
  getRollData() {
    return foundry.utils.deepClone(this.system);
  }
}
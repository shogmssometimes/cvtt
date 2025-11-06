// -----------------------------------------------------------------------------
// Collapse | Actor Sheet  |  Foundry V13 build 350
// Tier 1: UI + Basic Reactive Inputs
// Tier 2 recalculation (skills-reactive.js) runs via hooks — not here.
// -----------------------------------------------------------------------------

import { prepareSkillView, getPreparedSkills } from "../systems/skills/skills.js";

export default class CollapseActorSheet extends ActorSheet {
  // ---------------------------------------------------------------------------
  // Default Options
  // ---------------------------------------------------------------------------
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["collapse", "sheet", "actor"],
      template: "systems/collapse/templates/actor/actor-sheet.hbs",
      width: 720,
      height: 720,
      tabs: [
        {
          navSelector: ".sheet-tabs",
          contentSelector: ".sheet-body",
          initial: "core"
        }
      ]
    });
  }

  // ---------------------------------------------------------------------------
  // Data Preparation
  // ---------------------------------------------------------------------------
  async getData(options = {}) {
    const context = await super.getData(options);
    const actor = this.actor;

    // Core system data
    context.system = actor.system;

    // ✅ Tier-1 Skills data via game.collapse
    context.skillRows = game.collapse?.skills?.prepareSkillView(actor) ?? [];
    context.preparedCount = game.collapse?.skills?.getPreparedSkills(actor)?.length ?? 0;

    console.debug(`🧩 Collapse | Actor data prepared for ${actor.name}`);
    return context;
  }

  // ---------------------------------------------------------------------------
  // Listeners
  // ---------------------------------------------------------------------------
  activateListeners(html) {
    super.activateListeners(html);
    if (!this.isEditable) return;

    // Normalize to native DOM element
    const root = html instanceof jQuery ? html[0] : html;

    // ---------------- BASIC INPUT STUB ----------------
    root.querySelectorAll("input, select, textarea").forEach(el => {
      el.addEventListener("change", ev => ev.stopPropagation());
    });

    // ---------------- LUCKY 13 (Legacy Tier-1 UI) ----------------
    const l13Skills = root.querySelectorAll(".l13-skill");
    const l13Points = root.querySelectorAll(".l13-points");
    const remainingField = root.querySelector(".l13-remaining");

    const refreshLucky13 = () => {
      if (!remainingField) return;

      // Sum all point inputs
      let total = 0;
      l13Points.forEach(el => (total += Number(el.value) || 0));
      const remaining = Math.max(13 - total, 0);
      remainingField.value = remaining;

      // Disable unused fields if over budget
      l13Points.forEach(el => {
        el.disabled = remaining <= 0 && !el.value;
      });

      // Prevent duplicate skill assignments
      const chosen = Array.from(l13Skills)
        .map(el => el.value)
        .filter(Boolean);

      l13Skills.forEach(sel => {
        const current = sel.value;
        sel.querySelectorAll("option").forEach(opt => {
          const skill = opt.value;
          if (!skill) return;
          opt.disabled = skill !== current && chosen.includes(skill);
        });
      });
    };

    l13Skills.forEach(el => el.addEventListener("change", refreshLucky13));
    l13Points.forEach(el => el.addEventListener("input", refreshLucky13));
    refreshLucky13();

    // ---------------- SKILL SLOTS (Manual Legacy) ----------------
    const addBtn = root.querySelector(".skill-add");
    const removeBtns = root.querySelectorAll(".skill-remove");

    addBtn?.addEventListener("click", async ev => {
      ev.preventDefault();
      const slots = foundry.utils.duplicate(this.actor.system.skills.slots || []);
      slots.push({ key: "", base: 0, wardrobeMod: 0, total: 0 });
      await this.actor.update({ "system.skills.slots": slots });
    });

    removeBtns.forEach(btn =>
      btn.addEventListener("click", async ev => {
        ev.preventDefault();
        const row = ev.currentTarget.closest(".skill-row");
        const index = Number(row?.dataset?.index);
        let slots = foundry.utils.duplicate(this.actor.system.skills.slots || []);
        if (slots.length <= 3)
          return ui.notifications.warn("Minimum 3 skills required.");
        slots.splice(index, 1);
        await this.actor.update({ "system.skills.slots": slots });
      })
    );

    // ---------------- INLINE SKILL TOTALS (Tier-1 convenience) ----------------
    const baseInputs = root.querySelectorAll('input[name^="system.skills.slots"][name$=".base"]');
    const modInputs = root.querySelectorAll('input[name^="system.skills.slots"][name$=".wardrobeMod"]');

    const recalcSkillTotals = async () => {
      const slots = foundry.utils.duplicate(this.actor.system.skills.slots || []);
      slots.forEach(s => (s.total = Number(s.base) + Number(s.wardrobeMod)));
      await this.actor.update({ "system.skills.slots": slots });
    };

    baseInputs.forEach(el => el.addEventListener("input", recalcSkillTotals));
    modInputs.forEach(el => el.addEventListener("input", recalcSkillTotals));

    console.debug(`✅ Collapse | Actor listeners bound for ${this.actor.name}`);
  }
}
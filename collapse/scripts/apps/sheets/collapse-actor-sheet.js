// -----------------------------------------------------------------------------
// Collapse | Actor Sheet (Foundry V13 Stable)
// -----------------------------------------------------------------------------

import {
  ROLE_CHOICES,
  WARDROBE_QUALITIES,
  WARDROBE_TAGS
} from "../../data/collapse-data.js";

/**
 * CollapseActorSheet
 * Foundry VTT v13-stable implementation.
 * Uses the v13 ApplicationV1 framework (foundry.appv1.sheets.ActorSheet).
 */
export class CollapseActorSheet extends foundry.appv1.sheets.ActorSheet {

  /** Default configuration options */
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["collapse", "sheet", "actor"],
      template: "systems/collapse/templates/actor/actor-sheet.hbs",
      width: 600,
      height: 700
    });
  }

  /** Provide data for the Handlebars template */
  async getData(options = {}) {
    const data = await super.getData(options);
    data.system = this.actor.system;

    // Pass static constants to template context
    data.constants = {
      roles: ROLE_CHOICES,
      wardrobeQualities: WARDROBE_QUALITIES,
      wardrobeTags: WARDROBE_TAGS
    };

    return data;
  }

  /** Activate interactive listeners for sheet elements */
  activateListeners(html) {
    // v13 expects a jQuery object for Foundry’s built-ins
    super.activateListeners(html);

    // Get native DOM root for querySelectorAll
    const root = html[0];
    if (!root) return;

    // 🎲 Roll CA durability
    root.querySelectorAll(".roll-durability").forEach(btn => {
      btn.addEventListener("click", ev => {
        ev.preventDefault();
        if (this.actor?.rollCADurability) this.actor.rollCADurability();
        else ui.notifications.warn("Durability roll not implemented yet.");
      });
    });

    // 🔄 Update CA range profile live
    root.querySelectorAll("select[name^='system.ca.rangeProfile.']").forEach(sel => {
      sel.addEventListener("change", async ev => {
        const input = ev.currentTarget;
        const path = input.name;
        const value = parseInt(input.value);
        await this.actor.update({ [path]: value });
      });
    });

    // Optional: reactive skill edits for later
    // root.querySelectorAll("input[name^='system.skills.']").forEach(inp => {
    //   inp.addEventListener("change", async ev => {
    //     const input = ev.currentTarget;
    //     const path = input.name;
    //     const value = parseInt(input.value) || 0;
    //     await this.actor.update({ [path]: value });
    //   });
    // });

    console.log("🧩 Collapse | Actor sheet listeners active and bound.");
  }
}
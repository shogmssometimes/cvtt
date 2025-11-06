// systems/collapse/scripts/models/collapse-item.js
// -----------------------------------------------------------------------------
// Collapse | Item Document Class (Foundry v13 Stable)
// Mirrors D&D5e structure — defines base data, derived helpers, and display icons.
// -----------------------------------------------------------------------------

import {
  WARDROBE_QUALITIES,
  ENGRAM_CATEGORIES,
  ENGRAM_RARITIES
} from "../data/collapse-data.js";

export class CollapseItem extends Item {

  /** Step 1: Prepare base item data defaults */
  prepareBaseData() {
    super.prepareBaseData?.();

    const system = this.system ?? {};

    switch (this.type) {
      // -------------------- Wardrobe --------------------
      case "wardrobe":
        system.quality ??= "standard";
        system.tag ??= "";
        system.slots ??= 0;
        system.mods ??= {};
        system.description ??= "";
        break;

      // -------------------- Gear --------------------
      case "gear":
        system.quantity ??= 1;
        system.weight ??= 0;
        system.rarity ??= "common";
        system.value ??= 0;
        system.mods ??= {};
        system.description ??= "";
        break;

      // -------------------- Engram --------------------
      case "engram":
        system.category ??= ENGRAM_CATEGORIES?.[0] ?? "base";
        system.rarity ??= ENGRAM_RARITIES?.[0] ?? "common";
        system.effect ??= "";
        system.cost ??= 0;
        system.description ??= "";
        break;

      // -------------------- Role --------------------
      case "role":
        system.key ??= "";
        system.title ??= "";
        system.description ??= "";
        break;

      // -------------------- Combat Apparatus (CA) --------------------
      case "ca":
        system.name ??= "";
        system.rangeProfile ??= { MR: 0, CR: -2, FR: -4 };
        system.durability ??= "d6";
        system.mods ??= {};
        system.disabled ??= false;
        system.description ??= "";
        break;

      // -------------------- Default Fallback --------------------
      default:
        system.description ??= "";
        system.mods ??= {};
        break;
    }
  }

  /** Step 2: Derived fields for quick reference and display */
  prepareDerivedData() {
    super.prepareDerivedData?.();
    const system = this.system;

    // Wardrobe: label and validation
    if (this.type === "wardrobe") {
      system.qualityLabel =
        WARDROBE_QUALITIES.includes(system.quality)
          ? system.quality
          : "standard";
    }

    // Combat Apparatus: shorthand for UI and effects
    if (this.type === "ca") {
      system.label = system.name || "Unnamed CA";
      system.active = !system.disabled;
    }

    // Optional: Generic label fallback for display
    if (!system.label) system.label = this.name;
  }

  /** Step 3: Quick reference icon for sidebar or sheet headers */
  get typeIcon() {
    const icons = {
      gear: "icons/svg/sword.svg",
      wardrobe: "icons/svg/robe.svg",
      engram: "icons/svg/book.svg",
      role: "icons/svg/star.svg",
      ca: "icons/svg/explosion.svg"
    };
    return icons[this.type] ?? "icons/svg/item-bag.svg";
  }

  /** Step 4: (Future Use) Prepare data for sheets or chat */
  getChatData(htmlOptions = {}) {
    const data = foundry.utils.deepClone(this.system);
    data.labels = data.labels ?? {};
    data.icon = this.typeIcon; // ✅ include icon for rendering in chat/cards
    return data;
  }
}
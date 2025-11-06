// systems/collapse/scripts/apps/sheets/collapse-item-sheet.js
// -----------------------------------------------------------------------------
// Collapse | Item Sheet (Foundry v13 Stable)
// -----------------------------------------------------------------------------

export class CollapseItemSheet extends foundry.appv1.sheets.ItemSheet {
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["collapse", "sheet", "item"],
      template: "systems/collapse/templates/item-sheet.hbs",
      width: 500,
      height: 400
    });
  }

  /** Provide template data */
  async getData(options = {}) {
    const data = await super.getData(options);
    data.system = this.item.system;
    data.itemType = this.item.type;
    return data;
  }

  activateListeners(html) {
    super.activateListeners(html);
    console.log(`🧩 Collapse | Item sheet listeners active for ${this.item.name}`);
  }
}
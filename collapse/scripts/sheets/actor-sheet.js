// systems/collapse/scripts/sheets/actor-sheet.js
export default class CollapseActorSheet extends ActorSheet {
  static get defaultOptions() {
    return foundry.utils.mergeObject(super.defaultOptions, {
      classes: ["collapse", "sheet", "actor"],
      template: "systems/collapse/templates/actor/actor-sheet.html",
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

  getData(options) {
    const context = super.getData(options);
    context.system = this.actor.system;
    context.data = context.system;
    return context;
  }

  activateListeners(html) {
    super.activateListeners(html);
    if (!html) return;

    // ---------------- BASIC INPUT STUB ----------------
    html.find("input, select, textarea").on("change", ev => {});

    // ---------------- LUCKY 13 REACTIVE ----------------
    const l13Skills = html.find(".l13-skill");
    const l13Points = html.find(".l13-points");
    const remainingField = html.find(".l13-remaining");

    function refreshLucky13() {
      let total = 0;
      l13Points.each((_, el) => (total += Number(el.value) || 0));
      const remaining = Math.max(13 - total, 0);
      remainingField.val(remaining);

      l13Points.each((_, el) => {
        const $el = $(el);
        if (remaining <= 0 && !$el.val()) $el.prop("disabled", true);
        else $el.prop("disabled", false);
      });

      const chosen = l13Skills
        .map((_, el) => $(el).val())
        .get()
        .filter(Boolean);

      l13Skills.each((_, el) => {
        const val = $(el).val();
        $(el)
          .find("option")
          .each((_, opt) => {
            const skill = $(opt).attr("value");
            if (!skill) return;
            $(opt).prop("disabled", skill !== val && chosen.includes(skill));
          });
      });
    }

    l13Skills.on("change", refreshLucky13);
    l13Points.on("input", refreshLucky13);
    refreshLucky13();

    // ---------------- SKILL SLOTS ----------------
    const addBtn = html.find(".skill-add");
    const removeBtns = html.find(".skill-remove");

    addBtn.on("click", ev => {
      ev.preventDefault();
      const slots = foundry.utils.duplicate(this.actor.system.skills.slots || []);
      slots.push({ key: "", base: 0, wardrobeMod: 0, total: 0 });
      this.actor.update({ "system.skills.slots": slots });
    });

    removeBtns.on("click", ev => {
      ev.preventDefault();
      const index = Number($(ev.currentTarget).closest(".skill-row").data("index"));
      let slots = foundry.utils.duplicate(this.actor.system.skills.slots || []);
      if (slots.length <= 3)
        return ui.notifications.warn("Minimum 3 skills required.");
      slots.splice(index, 1);
      this.actor.update({ "system.skills.slots": slots });
    });

    // ---------------- SKILL TOTALS (Tier 2) ----------------
    const baseInputs = html.find('input[name^="system.skills.slots"][name$=".base"]');
    const modInputs  = html.find('input[name^="system.skills.slots"][name$=".wardrobeMod"]');

    function recalcSkillTotals() {
      const slots = foundry.utils.duplicate(this.actor.system.skills.slots || []);
      slots.forEach(s => {
        s.total = Number(s.base) + Number(s.wardrobeMod);
      });
      this.actor.update({ "system.skills.slots": slots });
    }

    baseInputs.on("input", recalcSkillTotals.bind(this));
    modInputs.on("input", recalcSkillTotals.bind(this));
  }
}
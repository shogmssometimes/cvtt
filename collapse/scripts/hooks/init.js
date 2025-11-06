// -----------------------------------------------------------------------------
// Collapse | Initialization Hook (Foundry V13 Build 350)
// -----------------------------------------------------------------------------

import { CollapseActor } from "../models/collapse-actor.js";
import { CollapseItem } from "../models/collapse-item.js";
import { CollapseActorSheet } from "../apps/sheets/collapse-actor-sheet.js";
import { CollapseItemSheet } from "../apps/sheets/collapse-item-sheet.js";

// Tiered system imports
import { registerSkillsTier1 } from "../systems/skills/skills.js";
import { registerSkillHooks } from "../systems/skills/skills-reactive.js";

Hooks.once("init", async function () {
  console.group("🧠 Collapse | System Initialization (v13.350)");

  // ---------------------------------------------------------------------------
  // Preload Handlebars Templates (DnD5e-style)
  // ---------------------------------------------------------------------------
  const collapseTemplates = [
    "systems/collapse/templates/actor/actor-sheet.hbs",
    "systems/collapse/templates/partials/skills.hbs",
    "systems/collapse/templates/partials/wardrobe.hbs",
    "systems/collapse/templates/partials/derived.hbs",
    "systems/collapse/templates/partials/vip.hbs"
  ];

  try {
    await loadTemplates(collapseTemplates);
    console.log(`✅ Collapse | Templates preloaded: ${collapseTemplates.length}`);
  } catch (err) {
    console.error("❌ Collapse | Template preload failed:", err);
  }

  // ---------------------------------------------------------------------------
  // Register Document Classes
  // ---------------------------------------------------------------------------
  CONFIG.Actor.documentClass = CollapseActor;
  CONFIG.Item.documentClass = CollapseItem;

  // ---------------------------------------------------------------------------
  // Resolve Actor / Item Collections (Foundry v13-safe)
  // ---------------------------------------------------------------------------
  const ActorsCls = foundry.documents?.collections?.Actors ?? game.actors?.constructor;
  const ItemsCls  = foundry.documents?.collections?.Items ?? game.items?.constructor;

  if (!ActorsCls) console.error("❌ Collapse | Could not resolve Actor collection!");
  if (!ItemsCls)  console.error("❌ Collapse | Could not resolve Item collection!");

  // ---------------------------------------------------------------------------
  // Register Custom Actor Sheet
  // ---------------------------------------------------------------------------
  try {
    ActorsCls.unregisterSheet("core", ActorSheet);
    ActorsCls.registerSheet("collapse", CollapseActorSheet, {
      makeDefault: true,
      types: ["character", "npc"]
    });
    console.log("✅ Collapse | Actor sheet registered successfully.");
  } catch (err) {
    console.error("❌ Collapse | Actor sheet registration failed:", err);
  }

  // ---------------------------------------------------------------------------
  // Register Custom Item Sheet
  // ---------------------------------------------------------------------------
  try {
    ItemsCls.unregisterSheet("core", ItemSheet);
    ItemsCls.registerSheet("collapse", CollapseItemSheet, {
      makeDefault: true,
      types: ["gear", "wardrobe", "engram", "role", "ca"]
    });
    console.log("✅ Collapse | Item sheet registered successfully.");
  } catch (err) {
    console.error("❌ Collapse | Item sheet registration failed:", err);
  }

  // ---------------------------------------------------------------------------
  // Register System Settings
  // ---------------------------------------------------------------------------
  game.settings.register("collapse", "systemVersion", {
    name: "Collapse System Version",
    scope: "world",
    config: false,
    type: String,
    default: "0.1.2"
  });

  game.settings.register("collapse", "defaultTheme", {
    name: "Default Theme",
    scope: "world",
    config: false,
    type: String,
    default: "collapse"
  });

  // ---------------------------------------------------------------------------
  // Register Tiered Systems
  // ---------------------------------------------------------------------------
  try {
    registerSkillsTier1(); // Tier 1 – Track/UI
    registerSkillHooks();  // Tier 2 – Reactive recalculation
    console.log("✅ Collapse | Skills subsystem registered (Tier 1 + 2).");
  } catch (err) {
    console.error("❌ Collapse | Skill registration failed:", err);
  }

  console.groupEnd();
  console.log("✅ Collapse | Initialization complete.");
});

// -----------------------------------------------------------------------------
// Collapse | Ready Hook (post-load setup)
// -----------------------------------------------------------------------------
Hooks.once("ready", async function () {
  console.group("🧩 Collapse | Ready Hook");
  console.log(`✅ Collapse system ready on Foundry V${game.version}`);
  console.groupEnd();
});
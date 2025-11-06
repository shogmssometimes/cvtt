// -----------------------------------------------------------------------------
// Collapse | Initialization Hook (Foundry V13 Stable)
// -----------------------------------------------------------------------------

import { CollapseActor } from "../models/collapse-actor.js";
import { CollapseItem } from "../models/collapse-item.js";
import { CollapseActorSheet } from "../apps/sheets/collapse-actor-sheet.js";
import { CollapseItemSheet } from "../apps/sheets/collapse-item-sheet.js";

Hooks.once("init", async function () {
  console.group("🧠 Collapse | System Initialization (v13)");

  // ---------------------------------------------------------------------------
  // Register Document Classes
  // ---------------------------------------------------------------------------
  CONFIG.Actor.documentClass = CollapseActor;
  CONFIG.Item.documentClass = CollapseItem;

  // ---------------------------------------------------------------------------
  // Resolve Actor Collection (Foundry v13-safe)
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

  console.groupEnd();
  console.log("✅ Collapse | Initialization complete.");
});

// -----------------------------------------------------------------------------
// Collapse | Ready Hook (post-load setup)
// -----------------------------------------------------------------------------
Hooks.once("ready", async function () {
  console.group("🧩 Collapse | Ready Hook");
  console.log(`✅ Collapse system ready on Foundry v${game.version}`);
  console.groupEnd();
});
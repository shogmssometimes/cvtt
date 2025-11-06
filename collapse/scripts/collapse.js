// systems/collapse/scripts/collapse.js

/**  Collapse — Main Entry Module  **/
console.log("Collapse | Initializing system entry");

// Import hook scripts (these can remain empty placeholders for now)
import "./hooks/init.js";
import "./hooks/ready.js";

// Import custom sheet class
import CollapseActorSheet from "./sheets/actor-sheet.js";

/**
 * System Initialization
 * Mirrors D&D5e structure — registers sheets, system settings, etc.
 */
Hooks.once("init", function () {
  console.log("Collapse | Registering Actor Sheet");

  // Unregister Foundry core sheets
  Actors.unregisterSheet("core", ActorSheet);

  // Register Collapse's custom actor sheet as default
  Actors.registerSheet("collapse", CollapseActorSheet, { makeDefault: true });

  console.log("Collapse | Initialization complete");
});

/**
 * System Ready (for later use)
 */
Hooks.once("ready", function () {
  console.log("Collapse | Ready hook fired");
});
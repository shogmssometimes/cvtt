// scripts/hooks/ready.js
// -----------------------------------------------------------------------------
// Collapse | System ready hook
// Called once Foundry has fully initialized all documents.
// -----------------------------------------------------------------------------

import { registerSkillHooks } from "../dice/skills.js";

Hooks.once("ready", async function () {
  console.log("Collapse | Foundry Ready — Initializing reactive systems.");

  // Register skill recalculation hooks
  registerSkillHooks();

  console.log("Collapse | Skill System active and listening.");
});
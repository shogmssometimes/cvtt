// -----------------------------------------------------------------------------
// Collapse | Universal Dice Roller (Foundry V13)
// -----------------------------------------------------------------------------

/**
 * Roll a die or formula string and post to chat with system flavor.
 * Example: rollDice("1d6", { flavor: "Durability Roll" })
 */
export async function rollDice(formula, { flavor = "", speaker = null } = {}) {
  try {
    const roll = await new Roll(formula).roll({ async: true });
    await roll.toMessage({
      speaker: speaker || ChatMessage.getSpeaker(),
      flavor: flavor || `Rolling ${formula}`,
      flags: { collapse: { formula } }
    });
    return roll;
  } catch (err) {
    console.error("❌ Collapse | Dice roll failed:", err);
    ui.notifications.error("Dice roll failed. Check console for details.");
  }
}
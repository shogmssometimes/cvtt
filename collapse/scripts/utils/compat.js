// -----------------------------------------------------------------------------
// Collapse | Version Compatibility Utilities (v13–v16 safe)
// -----------------------------------------------------------------------------

/**
 * Provides a safe ActorSheet base class depending on Foundry version.
 * - v13 → foundry.appv1.sheets.ActorSheet
 * - v16+ → foundry.applications.sheets.ActorSheet
 */
export const SafeActorSheet =
  foundry?.appv1?.sheets?.ActorSheet ??
  foundry?.applications?.sheets?.ActorSheet ??
  ActorSheet;

/**
 * Provides a version-safe template renderer.
 * - v13 → global renderTemplate()
 * - v16+ → foundry.applications.handlebars.renderTemplate()
 */
export async function safeRenderTemplate(path, data) {
  const fn =
    foundry?.applications?.handlebars?.renderTemplate ??
    renderTemplate;
  return fn(path, data);
}

/**
 * Version-safe console header (just for dev clarity).
 */
export function collapseLog(message, level = "info") {
  const prefix = "🧩 Collapse |";
  switch (level) {
    case "warn":
      console.warn(prefix, message);
      break;
    case "error":
      console.error(prefix, message);
      break;
    default:
      console.log(prefix, message);
  }
}
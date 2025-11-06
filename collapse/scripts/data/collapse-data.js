// scripts/data/collapse-data.js
// -----------------------------------------------------------------------------
// Canonical constants for Collapse (Foundry VTT system build)
// Version: 0.1.2 — Synced to Collapse Handbook v13.03
// -----------------------------------------------------------------------------

// ============================================================================
// VIP STATS (Primary Attributes)
// ============================================================================
export const VIP_STATS = [
  { key: "vigor",       label: "Vigor",       desc: "Represents endurance, strength, and physical resilience." },
  { key: "inference",   label: "Inference",   desc: "Represents analysis, perception, and technical intellect." },
  { key: "personality", label: "Personality", desc: "Represents creativity, charisma, and emotional presence." }
];

// ============================================================================
// SKILLS (15 Base Skills by Domain)
// ============================================================================
export const SKILLS = [
  // VIGOR
  { key: "athletics",     label: "Athletics",     domain: "vigor" },
  { key: "strength",      label: "Strength",      domain: "vigor" },
  { key: "stealth",       label: "Stealth",       domain: "vigor" },
  { key: "thief",         label: "Thief",         domain: "vigor" },
  { key: "vehicle",       label: "Vehicle",       domain: "vigor" },

  // INFERENCE
  { key: "tech",          label: "Tech",          domain: "inference" },
  { key: "occult",        label: "Occult",        domain: "inference" },
  { key: "medicine",      label: "Medicine",      domain: "inference" },
  { key: "investigation", label: "Investigation", domain: "inference" },
  { key: "nature",        label: "Nature",        domain: "inference" },

  // PERSONALITY
  { key: "persuasion",    label: "Persuasion",    domain: "personality" },
  { key: "vibe",          label: "Vibe",          domain: "personality" },
  { key: "religion",      label: "Religion",      domain: "personality" },
  { key: "performance",   label: "Performance",   domain: "personality" },
  { key: "resistance",    label: "Resistance",    domain: "personality" }
];

// ============================================================================
// DERIVED DEFAULTS
// ============================================================================
export const DERIVED_DEFAULTS = {
  lifeBase: 8,
  capacityBase: 8,
  initiativeBase: 8,
  handBase: 5
};

// ============================================================================
// ITEM TYPES
// ============================================================================
export const ITEM_TYPES = ["gear", "wardrobe", "engram", "role", "ca"];

// ============================================================================
// WARDROBE CONSTANTS
// ============================================================================
export const WARDROBE_QUALITIES = [
  "subpar",
  "standard",
  "premium",
  "luxury",
  "designer"
];

export const WARDROBE_TAGS = [
  "form fitting",
  "bulky",
  "muted",
  "sleek",
  "branded",
  "medical",
  "natural",
  "celestial",
  "religious",
  "scientific",
  "vintage",
  "tailored",
  "revealing",
  "layered",
  "vibrant"
];

// ============================================================================
// ENGRAM CONSTANTS
// ============================================================================
export const ENGRAM_CATEGORIES = ["base", "mod", "null"];
export const ENGRAM_RARITIES = ["common", "uncommon", "rare", "legendary"];

// ============================================================================
// ROLE CONSTANTS (Stop-Gap implementation)
// ============================================================================
export const ROLE_CHOICES = [
  { key: "fighter",    label: "Fighter",    desc: "Can perform one additional Push Check per rest. (Clench)" },
  { key: "chirurgeon", label: "Chirurgeon", desc: "Prevent a PC from rolling on the Collapse Table when revived. (Back from the Brink)" },
  { key: "specter",    label: "Specter",    desc: "When hidden, attacks automatically deal 2× effect. (Hitman)" },
  { key: "fixer",      label: "Fixer",      desc: "When you Overdrive, ignore the damage roll. (Up my Sleeve)" },
  { key: "face",       label: "Face",       desc: "Gain a Ganbare! Level 3 to use on yourself at will. (Ta Da)" },
  { key: "hermit",     label: "Hermit",     desc: "May take a Short Rest at will. (MicroSleep)" }
];

// ============================================================================
// COMBAT APPARATUS CONSTANTS (Stop-Gap implementation)
// ============================================================================
export const CA_RANGES = {
  MR: "Melee Range",
  CR: "Close Range",
  FR: "Far Range"
};

export const CA_DURABILITY = {
  d4: 4,
  d6: 6,
  d8: 8,
  d10: 10,
  d12: 12,
  d20: 20
};

// ============================================================================
// SYSTEM METADATA
// ============================================================================
export const SYSTEM_LABELS = {
  title: "Collapse",
  version: "0.1.2",
  author: "Sho Irikawa",
  description: "A semi-automated, analog-futurist TTRPG for Foundry VTT."
};

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/** Return all skills belonging to a VIP domain. */
export function getSkillsByDomain(domainKey) {
  return SKILLS.filter(s => s.domain === domainKey);
}

/** Return a skill object by key. */
export function getSkill(key) {
  return SKILLS.find(s => s.key === key);
}

/** Return label for a Combat Apparatus range code. */
export function getCARangeLabel(rangeCode) {
  return CA_RANGES[rangeCode] ?? rangeCode;
}
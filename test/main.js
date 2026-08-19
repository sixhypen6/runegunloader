/* =========================================================
   RUNEGUN MOD · Railgun & Catalyst Pack
   Appends brand new mechanics directly onto the global data pools.
   ========================================================= */
"use strict";

console.log("Railgun & Catalyst Mod Pack Initializing...");

// 1. SAFEGUARD: Verify the game systems are loaded globally
if (window.RUNES) {

  // --- NEW RUNE 1: APEX RAILGUN ---
  // Demonstrates a custom stat addition (bullet piercing) while balancing fire rate
  window.RUNES.railgun = {
    name: "APEX RAILGUN",
    glyph: "⚡",
    color: "#00d2ff", // Electrifying Cyan
    desc: "Your weapon acts as a high-density accelerator. Per stack: massive projectile size and bullets pierce +1 extra target, but fire rate drops significantly.",
    mod: function(m, n) {
      m.dmg *= Math.pow(1.75, n);   // Huge damage scaling
      m.size *= Math.pow(1.4, n);   // Massive visible projectile size
      m.rate *= Math.pow(0.65, n);  // Drastic fire rate slowdown
      
      // Initialize or add to a custom piercing counter
      m.pierce = (m.pierce || 0) + (1 * n);
    }
  };
  console.log("-> APEX RAILGUN successfully appended.");

  // --- NEW RUNE 2: VAMPIRE CATALYST ---
  // High-risk, high-reward easter egg styled balance rune
  window.RUNES.catalyst = {
    name: "VAMPIRE CATALYST",
    glyph: "🧛",
    color: "#ff0055", // Crimson Red
    desc: "A blood pact weapon modification. Per stack: Attack damage scales up smoothly, but your defense vulnerabilities drop to zero protection rapidly.",
    mod: function(m, n) {
      m.dmg *= Math.pow(1.22, n);
      m.dr -= 0.15 * n; // Take 15% more damage per stack
      
      // Enforce a brutal defense cap
      if (m.dr < -0.90) m.dr = -0.90; 
    }
  };
  console.log("-> VAMPIRE CATALYST successfully appended.");

  // --- 2. THE RE-REGISTRATION TRIGGER ---
  // Crucial step! Forces the game engine to recalculate the loot pools
  // so your new entries ("railgun", "catalyst") can be dropped inside runs
  if (typeof RUNE_IDS !== 'undefined') {
    window.RUNE_IDS = Object.keys(window.RUNES);
    console.log("-> Global RUNE_IDS array updated! Current registry contents:", window.RUNE_IDS);
  }

} else {
  console.error("Mod Error: Global RUNES dictionary is missing. Are you loading this on the title screen?");
}


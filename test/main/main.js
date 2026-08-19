/* =========================================================
   RUNEGUN MOD · Chaos Runes expansion
   Modifies existing weapon data and pushes new custom runes.
   ========================================================= */
"use strict";

console.log("Chaos Runes Expansion Mod Initializing...");

// 1. SAFEGUARD: Check if the base game's RUNES data structure is accessible
if (window.RUNES) {

  // --- EXAMPLE A: OVERRIDE AN EXISTING RUNE ---
  // Modders can completely break or re-balance your default runes.
  // Let's make the "RAPID" rune insanely overpowered as an example:
  if (window.RUNES.rapid) {
    window.RUNES.rapid.name = "HYPER-RAPID";
    window.RUNES.rapid.desc = "[MODDED] Extreme fire rate. Zero damage penalty.";
    window.RUNES.rapid.mod = (m, n) => { 
      m.rate *= Math.pow(2.5, n); // Boost fire rate massively per stack
      m.dmg *= 1.0;               // Completely remove the damage penalty!
    };
    console.log("-> Modified existing RAPID rune successfully.");
  }


  // --- EXAMPLE B: CREATE & INJECT A BRAND NEW RUNE ---
  // Modders can define a brand new key inside the global RUNES dictionary.
  // When your game sweeps the RUNES object to render the glossary or pick loot, it will automatically find this.
  window.RUNES.chaos = {
    name: "CHAOS SLUG",
    glyph: "☠",
    color: "#7dff5e", // Matching your venom green variable theme color
    desc: "Unleashes massive critical damage but destabilizes shot spread wildly per stack.",
    
    // Custom stacking behavior using your native parameters
    mod: (m, n) => {
      m.dmg *= Math.pow(2.5, n);     // Huge multiplier!
      m.spread += 0.8 * n;          // Massive bullet inaccuracies!
      m.size *= Math.pow(1.5, n);    // Massive visible projectiles!
    }
  };
  console.log("-> Registered brand new CHAOS SLUG rune successfully.");

} else {
  console.error("Mod Error: Base game RUNES structure could not be found globally.");
}

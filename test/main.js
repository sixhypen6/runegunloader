/* =========================================================
   RUNEGUN MOD · Hidden Runes Activation Pack
   Injects the custom hidden character Easter Egg runes.
   ========================================================= */
"use strict";

console.log("Hidden Runes Mod Pack Initializing...");

if (typeof RUNES !== 'undefined') {

  // Append EXTERMINATE directly to the existing global object
  RUNES.exterminate = {
    name: "EXTERMINATE", glyph: "ᛃ", color: "#a30000",
    desc: "Unmatched fire power. Steady damage scaling, smooth speed gains (caps at +100%), and optimized fire rate (caps at +275%). Defense drops 9% per stack (caps at 54% extra damage taken).",
    mod: function(m, n) {
      m.dmg *= Math.pow(1.35, n);
      m.dr -= 0.09 * n; 
      if (m.dr < -0.54) m.dr = -0.54;
      let speedMult = Math.pow(1.06, n);
      m.speed *= (speedMult > 2.0) ? 2.0 : speedMult;
      let rateMult = Math.pow(1.5, n);
      m.rate *= (rateMult > 3.75) ? 3.75 : rateMult;
    }
  };

  // Append RUNEGUN directly to the existing global object
  RUNES.runegun = { 
    name: "RUNEGUN", glyph: "⦿", color: "#ffffff",
    desc: "john runegun",
    mod: function(m, n) {
      // Cap the damage doubling to prevent runaway scientific notation
      m.dmg *= Math.pow(2, Math.min(n, 12));
    }
  };

  console.log("-> Hidden runes successfully added to RUNES dictionary.");

  // FIX: Update RUNE_IDS safely without re-assigning the constant array link
  if (typeof RUNE_IDS !== 'undefined') {
    RUNE_IDS.length = 0; // Clear the contents
    Object.keys(RUNES).forEach(key => RUNE_IDS.push(key)); // Push all current keys back inside
    console.log("-> Global drop pool RUNE_IDS updated successfully! Items can now drop.");
  }

} else {
  console.error("Mod Error: Global RUNES structure not found.");
}

/* =========================================================
   RUNEGUN MOD · Railgun & Catalyst Pack
   ========================================================= */
"use strict";

console.log("Railgun & Catalyst Mod Pack Initializing...");

if (typeof RUNES !== 'undefined') {

  // 1. Append the new custom runes
  RUNES.railgun = {
    name: "APEX RAILGUN",
    glyph: "⚡",
    mod: function(m, n) {
      m.dmg *= Math.pow(1.75, n);
      m.pierce = (m.pierce || 0) + (1 * n);
    }
  };

  RUNES.catalyst = {
    name: "VAMPIRE CATALYST",
    glyph: "🧛",
    mod: function(m, n) {
      m.dmg *= Math.pow(1.22, n);
      m.dr -= 0.15 * n;
    }
  };

  console.log("-> Runes successfully added to RUNES dictionary.");

  // 2. THE FIX: Safely update RUNE_IDS array even if it is a const variable
  if (typeof RUNE_IDS !== 'undefined') {
    // Clear out the current array content without breaking the const link
    RUNE_IDS.length = 0; 
    
    // Grab all current keys and push them inside individually
    Object.keys(RUNES).forEach(key => RUNE_IDS.push(key));
    
    console.log("-> Global drop pool RUNE_IDS updated successfully!");
  }
}

// Updated test/main.js
"use strict";

// Access the global object directly, without 'window.'
if (typeof RUNES !== 'undefined') {
  // Define new rune (APEX RAILGUN)
  RUNES.railgun = {
    name: "APEX RAILGUN",
    glyph: "⚡",
    mod: function(m, n) {
      m.dmg *= Math.pow(1.75, n);
      m.pierce = (m.pierce || 0) + (1 * n);
    }
  };

  // Define new rune (VAMPIRE CATALYST)
  RUNES.catalyst = {
    name: "VAMPIRE CATALYST",
    glyph: "🧛",
    mod: function(m, n) {
      m.dmg *= Math.pow(1.22, n);
      m.dr -= 0.15 * n;
    }
  };

  // Update keys if the system allows it
  if (typeof RUNE_IDS !== 'undefined') {
    RUNE_IDS = Object.keys(RUNES);
  }
}

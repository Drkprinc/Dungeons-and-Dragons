const ALL_FANTASY = ['guardian', 'paladin', 'ranger', 'rogue', 'arcanist', 'cleric', 'bard'];

export const FANTASY_EQUIPMENT = [
  // Starter Equipment
  { id: 'iron-shield', name: 'Iron Kite Shield', world: 'fantasy', slot: 'armor', gearType: 'heavy-shield', rarity: 'common', weaponBonus: 0, passiveEffect: 'Absorbs glancing frontal impacts.', bonusSkill: null, usableBy: null },
  { id: 'tempered-longsword', name: 'Tempered Longsword', world: 'fantasy', slot: 'weapon', gearType: 'sword', rarity: 'common', weaponBonus: 0, passiveEffect: 'Balanced steel blade for disciplined strikes.', bonusSkill: null, usableBy: null },
  { id: 'ashwood-longbow', name: 'Ashwood Longbow', world: 'fantasy', slot: 'weapon', gearType: 'bow', rarity: 'common', weaponBonus: 0, passiveEffect: 'Tight-grained recurve bow built for range.', bonusSkill: null, usableBy: null },
  { id: 'twin-daggers', name: 'Shadow-Etched Daggers', world: 'fantasy', slot: 'weapon', gearType: 'dagger', rarity: 'common', weaponBonus: 0, passiveEffect: 'Lightweight twin blades for swift openings.', bonusSkill: null, usableBy: null },
  { id: 'runed-focus', name: 'Runed Oak Focus', world: 'fantasy', slot: 'weapon', gearType: 'arcane-focus', rarity: 'common', weaponBonus: 0, passiveEffect: 'Steadies raw arcane channeling.', bonusSkill: null, usableBy: null },
  { id: 'sun-censer', name: 'Sun-Crest Talisman', world: 'fantasy', slot: 'relic', gearType: 'holy-relic', rarity: 'common', weaponBonus: 0, passiveEffect: 'Warm brass relic aiding protective prayers.', bonusSkill: null, usableBy: null },
  { id: 'traveler-lute', name: 'Oakwood Lute', world: 'fantasy', slot: 'weapon', gearType: 'instrument', rarity: 'common', weaponBonus: 0, passiveEffect: 'Resonant strings that carry over battle noise.', bonusSkill: null, usableBy: null },

  // Riverbend Shop — Silvered Gear (60 GP each, +2 bonus, effective vs undead)
  { id: 'silvered-longsword', name: 'Silvered Longsword', world: 'fantasy', slot: 'weapon', gearType: 'sword', rarity: 'uncommon', weaponBonus: 2, costGp: 60, passiveEffect: 'Silver-inlaid edge that bites through undead flesh.', bonusSkill: null, usableBy: null },
  { id: 'silvered-longbow', name: 'Silvered Longbow & Arrows', world: 'fantasy', slot: 'weapon', gearType: 'bow', rarity: 'uncommon', weaponBonus: 2, costGp: 60, passiveEffect: 'Quiver of silver-tipped arrows for piercing dark hides.', bonusSkill: null, usableBy: null },
  { id: 'silvered-daggers', name: 'Silvered Twin Daggers', world: 'fantasy', slot: 'weapon', gearType: 'dagger', rarity: 'uncommon', weaponBonus: 2, costGp: 60, passiveEffect: 'Honed silver blades built for swift undead takedowns.', bonusSkill: null, usableBy: null },
  { id: 'silvered-focus', name: 'Silver-Bound Arcane Focus', world: 'fantasy', slot: 'weapon', gearType: 'arcane-focus', rarity: 'uncommon', weaponBonus: 2, costGp: 60, passiveEffect: 'Silver runes amplify spells against necrotic wards.', bonusSkill: null, usableBy: null },
  { id: 'silvered-censer', name: 'Silvered Sun Talisman', world: 'fantasy', slot: 'relic', gearType: 'holy-relic', rarity: 'uncommon', weaponBonus: 2, costGp: 60, passiveEffect: 'Sanctified silver relic that burns back dark miasma.', bonusSkill: null, usableBy: null },
  { id: 'silvered-lute', name: 'Silver-Strung Lute', world: 'fantasy', slot: 'weapon', gearType: 'instrument', rarity: 'uncommon', weaponBonus: 2, costGp: 60, passiveEffect: 'Silver strings resonate with sharp, unsettling clarity.', bonusSkill: null, usableBy: null },

  // Act II Bugbear Boss Loot — Class-Adaptive Fiery Weapons (+4 bonus)
  { id: 'cinderblade', name: 'Cinderblade', world: 'fantasy', slot: 'weapon', gearType: 'sword', rarity: 'rare', weaponBonus: 4, passiveEffect: 'Blazing steel blade wreathed in living embers.', bonusSkill: null, usableBy: null },
  { id: 'cinderbow', name: 'Cinderbow', world: 'fantasy', slot: 'weapon', gearType: 'bow', rarity: 'rare', weaponBonus: 4, passiveEffect: 'Ignites every loosed shaft with searing sparks.', bonusSkill: null, usableBy: null },
  { id: 'cinder-daggers', name: 'Cinder Fang Daggers', world: 'fantasy', slot: 'weapon', gearType: 'dagger', rarity: 'rare', weaponBonus: 4, passiveEffect: 'Twin scorched blades leaving trails of hot ash.', bonusSkill: null, usableBy: null },
  { id: 'ember-focus', name: 'Ember Focus', world: 'fantasy', slot: 'weapon', gearType: 'arcane-focus', rarity: 'rare', weaponBonus: 4, passiveEffect: 'Charred crystal staff pulsing with volatile flame.', bonusSkill: null, usableBy: null },
  { id: 'ember-censer', name: 'Ember Sun-Censer', world: 'fantasy', slot: 'relic', gearType: 'holy-relic', rarity: 'rare', weaponBonus: 4, passiveEffect: 'Channels blazing hearthfire into radiant strikes.', bonusSkill: null, usableBy: null },
  { id: 'cinder-lute', name: 'Cinder-Chord Lute', world: 'fantasy', slot: 'weapon', gearType: 'instrument', rarity: 'rare', weaponBonus: 4, passiveEffect: 'Every chord snaps with sparks of fiery resonance.', bonusSkill: null, usableBy: null },

  // Consumables, Relics & Campaign Loot
  { id: 'potion-necrotic-resistance', name: 'Potion of Necrotic Resistance', world: 'fantasy', slot: 'consumable', gearType: 'consumable', rarity: 'rare', weaponBonus: 0, valueGp: 40, passiveEffect: 'Halves necrotic damage for 1 hour.', bonusSkill: null, usableBy: ALL_FANTASY },
  { id: 'silver-skull-mask', name: 'Silver Skull Mask', world: 'fantasy', slot: 'quest', gearType: 'trinket', rarity: 'rare', weaponBonus: 0, valueGp: 100, passiveEffect: 'Faintly magical mask (100 GP value). Requires Identify.', bonusSkill: null, usableBy: ALL_FANTASY },
  {
    id: 'necromancer-spellbook',
    name: "Necromancer's Spellbook",
    world: 'fantasy',
    slot: 'weapon',
    gearType: 'arcane-focus',
    rarity: 'epic',
    weaponBonus: 5,
    valueGp: 150,
    passiveEffect: 'Epic Arcanist Focus (+5). Bound by a Necrotic Seal — non-Arcanists who attempt to read or equip it suffer backlash (-15 HP, Cursed).',
    bonusSkill: null,
    usableBy: ['arcanist'],
    backlash: {
      hpLoss: 15,
      condition: 'Cursed',
      narrative: "The Necrotic Seal flares violently as {{PLAYER}} forces open the Necromancer's Spellbook! Dark runes sear their hands (-15 HP, Cursed) and slam the tome shut."
    }
  },
  { id: 'ring-of-dark-vision', name: 'Ring of Dark Vision', world: 'fantasy', slot: 'accessory', gearType: 'ring', rarity: 'rare', weaponBonus: 0, valueGp: 60, passiveEffect: 'Grants 60 ft. darkvision in pitch darkness.', bonusSkill: null, usableBy: ALL_FANTASY },
  { id: 'silver-guild-coin', name: 'Silver Adventurer’s Guild Coin', world: 'fantasy', slot: 'quest', gearType: 'token', rarity: 'legendary', weaponBonus: 0, unsellable: true, passiveEffect: "Ashborn's token granting Capital Guild entry and training.", bonusSkill: null, usableBy: ALL_FANTASY },
  { id: 'robe-of-invisibility', name: 'Robe of Invisibility', world: 'fantasy', slot: 'armor', gearType: 'cloth', rarity: 'rare', weaponBonus: 0, valueGp: 80, passiveEffect: 'Veils the wearer in brief twilight shimmer.', bonusSkill: null, usableBy: ['rogue', 'cleric'] }  
];
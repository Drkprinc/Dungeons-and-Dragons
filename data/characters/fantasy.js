export const FANTASY_CLASSES = [
  {
    id: 'guardian',
    name: 'Guardian',
    role: 'Front-line defender',
    icon: '🛡️',
    description: 'A steady fighter who protects allies and controls the battlefield.',
    hp: 95,
    bonus: 2,
    speech: 1, resonance: 'Earth',
    personality: 'Stoic, protective, and unyielding under pressure.',
    background: 'Veteran shield-warden trained to hold breach lines for besieged towns.',
    allowedGearTypes: ['heavy-shield', 'sword', 'heavy-armor'],
    starterEquipment: ['iron-shield', 'tempered-longsword'],
    moves: [
      { id: 'shield-bash', name: 'Shield Bash', type: 'attack', rarity: 'common', maxUses: 3, description: 'Slam a foe with heavy iron to stagger their footing.' },
      { id: 'rallying-guard', name: 'Rallying Guard', type: 'buff', rarity: 'common', maxUses: 2, description: 'Raise a steadying bulwark that shields nearby companions.' }
    ],
    ultimate: { id: 'ironwall-oath', name: 'Ironwall Oath', type: 'buff', rarity: 'legendary', manaCost: 5, description: 'Swear an unbreakable stand that anchors the entire frontline.' }
  },
  {
    id: 'paladin',
    name: 'Paladin',
    role: 'Vow-bound warrior',
    icon: '⚔️',
    description: 'A disciplined champion who combines swordplay with sacred protection.',
    hp: 92,
    bonus: 2,
    speech: 2, resonance: 'Radiant',
    personality: 'Resolute, honorable, and fiercely loyal to sworn oaths.',
    background: 'Temple-forged knight errant sworn to purge encroaching darkness.',
    allowedGearTypes: ['sword', 'heavy-shield', 'holy-relic'],
    starterEquipment: ['tempered-longsword', 'sun-censer'],
    moves: [
      { id: 'radiant-strike', name: 'Radiant Strike', type: 'attack', rarity: 'common', maxUses: 3, description: 'Channel sunlit steel into a decisive cleaving blow.' },
      { id: 'warding-light', name: 'Warding Light', type: 'buff', rarity: 'common', maxUses: 2, description: 'Wrap an ally or yourself in a golden protective aura.' }
    ],
    ultimate: { id: 'judgment-of-dawn', name: 'Judgment of Dawn', type: 'attack', rarity: 'legendary', manaCost: 5, description: 'Unleash a blinding pillar of sacred dawnfire upon an enemy.' }
  },
  {
    id: 'ranger',
    name: 'Ranger',
    role: 'Pathfinder and archer',
    icon: '🏹',
    description: 'A sharp-eyed hunter skilled at tracking, ambushes, and ranged combat.',
    hp: 84,
    bonus: 2,
    speech: 1, resonance: 'Verdant',
    personality: 'Observant, patient, and calm even when outnumbered.',
    background: 'Borderland tracker raised guiding caravans through monster-haunted wilds.',
    allowedGearTypes: ['bow', 'light-armor'],
    starterEquipment: ['ashwood-longbow'],
    moves: [
      { id: 'piercing-shot', name: 'Piercing Shot', type: 'attack', rarity: 'common', maxUses: 3, description: 'Loose a high-tension arrow aimed at armor gaps.' },
      { id: 'hunters-mark', name: 'Hunter’s Mark', type: 'buff', rarity: 'common', maxUses: 2, description: 'Lock onto a target’s movement to expose weak points.' }
    ],
    ultimate: { id: 'storm-of-arrows', name: 'Storm of Arrows', type: 'attack', rarity: 'legendary', manaCost: 5, description: 'Darken the air with a rapid volley tearing across enemy ranks.' }
  },
  {
    id: 'rogue',
    name: 'Rogue',
    role: 'Scout and infiltrator',
    icon: '🗡️',
    description: 'A quick and cunning adventurer who finds openings others miss.',
    hp: 78,
    bonus: 3,
    speech: 2, resonance: 'Shadow',
    personality: 'Quick-witted, opportunistic, and light on their feet.',
    background: 'Former guild courier who mastered shadowcraft and silent blades.',
    allowedGearTypes: ['dagger', 'cloth', 'light-armor'],
    starterEquipment: ['twin-daggers'],
    moves: [
      { id: 'quickstep', name: 'Quickstep', type: 'buff', rarity: 'common', maxUses: 3, description: 'Dart past danger into an advantageous flank.' },
      { id: 'backstab', name: 'Backstab', type: 'attack', rarity: 'common', maxUses: 2, description: 'Drive twin blades into an unguarded vital spot.' }
    ],
    ultimate: { id: 'dance-of-shadows', name: 'Dance of Shadows', type: 'attack', rarity: 'legendary', manaCost: 5, description: 'Vanish into shadow and deliver a blur of lethal strikes.' }
  },
  {
    id: 'arcanist',
    name: 'Arcanist',
    role: 'Arcane scholar',
    icon: '🔮',
    description: 'A careful spellcaster who shapes raw magic into precise effects.',
    hp: 72,
    bonus: 2,
    speech: 2, resonance: 'Arcane',
    personality: 'Analytical, curious, and deliberate with every word.',
    background: 'Academy scholar studying unstable leylines and forgotten sigils.',
    allowedGearTypes: ['arcane-focus', 'cloth'],
    starterEquipment: ['runed-focus'],
    moves: [
      { id: 'arcane-bolt', name: 'Arcane Bolt', type: 'attack', rarity: 'common', maxUses: 3, description: 'Fire a condensed lance of crackling mana.' },
      { id: 'runic-barrier', name: 'Runic Barrier', type: 'buff', rarity: 'common', maxUses: 2, description: 'Weave shimmering wards that deflect incoming blows.' }
    ],
    ultimate: { id: 'starfall-convergence', name: 'Starfall Convergence', type: 'attack', rarity: 'legendary', manaCost: 5, description: 'Call down concentrated astral fire onto the battlefield.' }
  },
  {
    id: 'cleric',
    name: 'Cleric',
    role: 'Healer and ward-keeper',
    icon: '✨',
    description: 'A resilient supporter who can mend wounds and repel dark forces.',
    hp: 86,
    bonus: 1,
    speech: 2, resonance: 'Solar',
    personality: 'Compassionate, steadfast, and composed in crisis.',
    background: 'Sanctuary keeper entrusted with ancient rites of mending and protection.',
    allowedGearTypes: ['holy-relic', 'cloth', 'heavy-shield'],
    starterEquipment: ['sun-censer'],
    moves: [
      { id: 'mending-light', name: 'Mending Light', type: 'heal', rarity: 'common', maxUses: 3, description: 'Restore vitality to an injured ally with warm radiance.' },
      { id: 'sanctuary', name: 'Sanctuary', type: 'buff', rarity: 'common', maxUses: 2, description: 'Consecrate ground around an ally to ward off harm.' }
    ],
    ultimate: { id: 'mercy-of-the-sun', name: 'Mercy of the Sun', type: 'heal', rarity: 'legendary', manaCost: 5, description: 'Bathe the party in restorative solar grace that mends grievous wounds.' }
  },
  {
    id: 'bard',
    name: 'Bard',
    role: 'Tactician and inspirer',
    icon: '🎻',
    description: 'A resourceful performer whose words can steady or unsettle a crowd.',
    hp: 80,
    bonus: 2,
    speech: 3, resonance: 'Aether',
    personality: 'Charismatic, theatrical, and sharp at reading people.',
    background: 'Wandering chronicler collecting tales from taverns and ancient ruins.',
    allowedGearTypes: ['instrument', 'light-armor', 'dagger'],
    starterEquipment: ['traveler-lute'],
    moves: [
      { id: 'rousing-verse', name: 'Rousing Verse', type: 'buff', rarity: 'common', maxUses: 3, description: 'Lift companions’ resolve with a fearless battle cadence.' },
      { id: 'dissonant-note', name: 'Dissonant Note', type: 'attack', rarity: 'common', maxUses: 2, description: 'Release a jarring sonic chord that rattles hostile minds.' }
    ],
    ultimate: { id: 'legendary-chorus', name: 'Legendary Chorus', type: 'buff', rarity: 'legendary', manaCost: 5, description: 'Weave an inspiring anthem that turns momentum across the fight.' }
  }
];

export const STEEL_CLASSES = [
  {
    id: 'duelist',
    name: 'Duelist',
    role: 'Precision swordsman',
    icon: '🤺',
    description: 'A technical blade fighter who wins through timing and precision.',
    hp: 86,
    bonus: 3,
    speech: 2, resonance: 'Fencing',
    personality: 'Poised, calculating, and proud of clean footwork.',
    background: 'Arena fencer who traded noble courts for dangerous borderland contracts.',
    allowedGearTypes: ['light-blade', 'light-armor'],
    starterEquipment: ['dueling-rapier'],
    moves: [
      { id: 'feint-and-riposte', name: 'Feint and Riposte', type: 'attack', rarity: 'common', maxUses: 3, description: 'Draw a wide swing and counter straight through the guard.' },
      { id: 'disarming-cut', name: 'Disarming Cut', type: 'attack', rarity: 'common', maxUses: 2, description: 'Slash at wrists and weapon hafts to break enemy momentum.' }
    ],
    ultimate: { id: 'perfect-counter', name: 'Perfect Counter', type: 'attack', rarity: 'legendary', manaCost: 5, description: 'Read an enemy’s strike to the heartbeat and answer with a lethal thrust.' }
  },
  {
    id: 'vanguard',
    name: 'Vanguard',
    role: 'Armoured swordsman',
    icon: '⚔️',
    description: 'A disciplined front-line soldier trained to hold ground.',
    hp: 95,
    bonus: 2,
    speech: 1, resonance: 'Vanguard',
    personality: 'Disciplined, blunt, and steady in melee chaos.',
    background: 'Former company sergeant hardened by years of siege campaigns.',
    allowedGearTypes: ['heavy-blade', 'heavy-shield', 'heavy-armor'],
    starterEquipment: ['infantry-broadblade'],
    moves: [
      { id: 'shield-advance', name: 'Shield Advance', type: 'buff', rarity: 'common', maxUses: 3, description: 'Push forward behind locked iron to claim ground.' },
      { id: 'heavy-cleave', name: 'Heavy Cleave', type: 'attack', rarity: 'common', maxUses: 2, description: 'Swing a full-weight overhead cut built to break armor.' }
    ],
    ultimate: { id: 'unbroken-charge', name: 'Unbroken Charge', type: 'attack', rarity: 'legendary', manaCost: 5, description: 'Crash through the enemy line with unstoppable armored momentum.' }
  },
  {
    id: 'archer',
    name: 'Archer',
    role: 'Long-range marksman',
    icon: '🏹',
    description: 'A patient marksman who reads wind, distance, and movement.',
    hp: 82,
    bonus: 2,
    speech: 1, resonance: 'Marksmanship',
    personality: 'Quiet, focused, and methodical under stress.',
    background: 'Watchtower bowman trained to guard mountain passes.',
    allowedGearTypes: ['bow', 'light-armor'],
    starterEquipment: ['yew-warbow'],
    moves: [
      { id: 'steady-aim', name: 'Steady Aim', type: 'buff', rarity: 'common', maxUses: 3, description: 'Control breathing to line up a deadly follow-up shot.' },
      { id: 'pinning-shot', name: 'Pinning Shot', type: 'attack', rarity: 'common', maxUses: 2, description: 'Drive a heavy bodkin arrow that slows an advancing foe.' }
    ],
    ultimate: { id: 'volley-of-iron', name: 'Volley of Iron', type: 'attack', rarity: 'legendary', manaCost: 5, description: 'Loose a blistering succession of armor-piercing war arrows.' }
  },
  {
    id: 'scout',
    name: 'Scout',
    role: 'Tracker and skirmisher',
    icon: '🥾',
    description: 'A mobile pathfinder who spots danger and chooses the ground.',
    hp: 80,
    bonus: 3,
    speech: 2, resonance: 'Skirmish',
    personality: 'Alert, pragmatic, and always checking escape routes.',
    background: 'Outrider who spent winters charting smugglers’ trails.',
    allowedGearTypes: ['light-armor', 'light-blade', 'bow'],
    starterEquipment: ['scout-cloak'],
    moves: [
      { id: 'silent-step', name: 'Silent Step', type: 'buff', rarity: 'common', maxUses: 3, description: 'Slip along cover without disturbing gravel or timber.' },
      { id: 'tripwire', name: 'Tripwire', type: 'attack', rarity: 'common', maxUses: 2, description: 'Rig a taut snare to spill charging enemies.' }
    ],
    ultimate: { id: 'ghost-trail', name: 'Ghost Trail', type: 'buff', rarity: 'legendary', manaCost: 5, description: 'Guide the party through blind spots and set up a devastating ambush.' }
  },
  {
    id: 'shieldbearer',
    name: 'Shieldbearer',
    role: 'Defensive specialist',
    icon: '🛡️',
    description: 'A stalwart defender who protects the group from crushing attacks.',
    hp: 98,
    bonus: 1,
    speech: 1, resonance: 'Bulwark',
    personality: 'Calm, immovable, and fiercely protective of allies.',
    background: 'Phalanx veteran who survived countless shield-wall clashes.',
    allowedGearTypes: ['heavy-shield', 'heavy-blade', 'heavy-armor'],
    starterEquipment: ['tower-buckler'],
    moves: [
      { id: 'brace', name: 'Brace', type: 'buff', rarity: 'common', maxUses: 3, description: 'Plant boots and lock shoulders to absorb heavy blows.' },
      { id: 'shield-wall', name: 'Shield Wall', type: 'buff', rarity: 'common', maxUses: 2, description: 'Interpose broad iron cover between foes and wounded allies.' }
    ],
    ultimate: { id: 'last-stand', name: 'Last Stand', type: 'buff', rarity: 'legendary', manaCost: 5, description: 'Anchor the party behind an impenetrable defensive stance.' }
  },
  {
    id: 'berserker',
    name: 'Berserker',
    role: 'Heavy melee fighter',
    icon: '🪓',
    description: 'A fierce combatant who trades caution for overwhelming force.',
    hp: 91,
    bonus: 2,
    speech: 0, resonance: 'Fury',
    personality: 'Fierce, fearless, and driven by battle adrenaline.',
    background: 'Highland raider known for shattering enemy shield formations.',
    allowedGearTypes: ['axe', 'heavy-blade', 'light-armor'],
    starterEquipment: ['cleaver-axe'],
    moves: [
      { id: 'driving-blow', name: 'Driving Blow', type: 'attack', rarity: 'common', maxUses: 3, description: 'Put full shoulder weight behind a staggering axe chop.' },
      { id: 'battle-roar', name: 'Battle Roar', type: 'buff', rarity: 'common', maxUses: 2, description: 'Unleash a bone-shaking cry that unnerves nearby foes.' }
    ],
    ultimate: { id: 'relentless-onslaught', name: 'Relentless Onslaught', type: 'attack', rarity: 'legendary', manaCost: 5, description: 'Unleash a furious flurry of cleaving strikes without slowing.' }
  },
  {
    id: 'tactician',
    name: 'Tactician',
    role: 'Battlefield strategist',
    icon: '♟️',
    description: 'A trained commander who creates openings through planning and signals.',
    hp: 84,
    bonus: 2,
    speech: 3, resonance: 'Strategy',
    personality: 'Composed, observant, and always two moves ahead.',
    background: 'Field officer versed in terrain advantage and coordinated skirmishes.',
    allowedGearTypes: ['tactical-gear', 'light-blade', 'light-armor'],
    starterEquipment: ['commander-horn'],
    moves: [
      { id: 'flanking-order', name: 'Flanking Order', type: 'buff', rarity: 'common', maxUses: 3, description: 'Call out timing cues that open enemy flanks for allies.' },
      { id: 'covering-formation', name: 'Covering Formation', type: 'buff', rarity: 'common', maxUses: 2, description: 'Reorganize footing to blunt incoming ambushes.' }
    ],
    ultimate: { id: 'masterstroke', name: 'Masterstroke', type: 'attack', rarity: 'legendary', manaCost: 5, description: 'Exploit every flaw in the enemy formation in one coordinated strike.' }
  }
];

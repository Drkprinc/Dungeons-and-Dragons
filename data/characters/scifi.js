export const SCIFI_CLASSES = [
  {
    id: 'sentinel',
    name: 'Sentinel',
    role: 'Armoured vanguard',
    icon: '🛡️',
    description: 'A heavily equipped defender with a reinforced combat frame.',
    hp: 96,
    bonus: 2,
    speech: 1, resonance: 'Kinetic',
    personality: 'Steady, methodical, and built to absorb fire.',
    background: 'Orbital drop-trooper assigned to secure hazardous frontier relays.',
    allowedGearTypes: ['heavy-rig', 'rifle'],
    starterEquipment: ['aegis-plate'],
    moves: [
      { id: 'kinetic-shield', name: 'Kinetic Shield', type: 'buff', rarity: 'common', maxUses: 3, description: 'Project a directional hard-light barrier against incoming fire.' },
      { id: 'pulse-ram', name: 'Pulse Ram', type: 'attack', rarity: 'common', maxUses: 2, description: 'Surge forward with gauntlets charged in kinetic shockwaves.' }
    ],
    ultimate: { id: 'aegis-overdrive', name: 'Aegis Overdrive', type: 'buff', rarity: 'legendary', manaCost: 5, description: 'Push frame capacitors to peak output, shielding the squad.' }
  },
  {
    id: 'sharpshooter',
    name: 'Sharpshooter',
    role: 'Precision marksman',
    icon: '🎯',
    description: 'A patient rifle expert who excels at long-range engagements.',
    hp: 82,
    bonus: 3,
    speech: 1, resonance: 'Ballistic',
    personality: 'Cool-headed, precise, and unhurried.',
    background: 'Recon sniper trained to drop armored targets through dust storms.',
    allowedGearTypes: ['rifle', 'stealth-rig'],
    starterEquipment: ['pulse-carbine'],
    moves: [
      { id: 'target-lock', name: 'Target Lock', type: 'buff', rarity: 'common', maxUses: 3, description: 'Calibrate ballistic optics onto a target’s thermal core.' },
      { id: 'piercing-round', name: 'Piercing Round', type: 'attack', rarity: 'common', maxUses: 2, description: 'Fire a high-velocity slug engineered to punch through plating.' }
    ],
    ultimate: { id: 'railshot-barrage', name: 'Railshot Barrage', type: 'attack', rarity: 'legendary', manaCost: 5, description: 'Discharge chained electromagnetic rail rounds across the zone.' }
  },
  {
    id: 'infiltrator',
    name: 'Infiltrator',
    role: 'Stealth operative',
    icon: '🕶️',
    description: 'A quiet specialist equipped for reconnaissance and sabotage.',
    hp: 78,
    bonus: 3,
    speech: 2, resonance: 'Optics',
    personality: 'Secretive, detached, and surgically efficient.',
    background: 'Black-ops specialist versed in sensor spoofing and silent takedowns.',
    allowedGearTypes: ['stealth-rig', 'exo-rig'],
    starterEquipment: ['stealth-shroud'],
    moves: [
      { id: 'optic-veil', name: 'Optic Veil', type: 'buff', rarity: 'common', maxUses: 3, description: 'Engage light-bending camouflage to slip unseen past sensors.' },
      { id: 'silent-breach', name: 'Silent Breach', type: 'attack', rarity: 'common', maxUses: 2, description: 'Slip inside defensive sweeps for a precision arc-blade strike.' }
    ],
    ultimate: { id: 'ghost-protocol', name: 'Ghost Protocol', type: 'buff', rarity: 'legendary', manaCost: 5, description: 'Black out all signatures and seize complete tactical surprise.' }
  },
  {
    id: 'engineer',
    name: 'Engineer',
    role: 'Drone and device expert',
    icon: '🤖',
    description: 'A technical problem-solver who deploys machines and field tools.',
    hp: 84,
    bonus: 2,
    speech: 2, resonance: 'Robotics',
    personality: 'Inventive, pragmatic, and happiest around working hardware.',
    background: 'Colony systems technician repurposing mining drones for survival.',
    allowedGearTypes: ['tech-rig', 'heavy-rig', 'rifle'],
    starterEquipment: ['servo-kit'],
    moves: [
      { id: 'repair-swarm', name: 'Repair Swarm', type: 'buff', rarity: 'common', maxUses: 3, description: 'Release micro-drones to patch armor and stabilize gear.' },
      { id: 'sentry-drone', name: 'Sentry Drone', type: 'attack', rarity: 'common', maxUses: 2, description: 'Deploy an automated turret drone to suppress hostiles.' }
    ],
    ultimate: { id: 'autonomous-siege', name: 'Autonomous Siege', type: 'attack', rarity: 'legendary', manaCost: 5, description: 'Unleash synchronized combat drones for sustained crossfire.' }
  },
  {
    id: 'field-medic',
    name: 'Field Medic',
    role: 'Combat support',
    icon: '🩺',
    description: 'A mobile medic who stabilises allies with advanced medical gear.',
    hp: 88,
    bonus: 1,
    speech: 2, resonance: 'Bio-Nanite',
    personality: 'Calm, decisive, and relentless about keeping the squad alive.',
    background: 'Search-and-rescue trauma specialist from deep-space mining rigs.',
    allowedGearTypes: ['med-rig', 'exo-rig'],
    starterEquipment: ['trauma-injector'],
    moves: [
      { id: 'medfoam-burst', name: 'Medfoam Burst', type: 'heal', rarity: 'common', maxUses: 3, description: 'Seal wounds rapidly with nanite-infused medical foam.' },
      { id: 'trauma-patch', name: 'Trauma Patch', type: 'heal', rarity: 'common', maxUses: 2, description: 'Deliver targeted stimulants and tissue-knit stabilizers.' }
    ],
    ultimate: { id: 'emergency-revival', name: 'Emergency Revival', type: 'heal', rarity: 'legendary', manaCost: 5, description: 'Deploy full-spectrum triage nanites to revive and restore the team.' }
  },
  {
    id: 'pilot',
    name: 'Pilot',
    role: 'Agile exosuit operator',
    icon: '🚀',
    description: 'A daring operator who uses mobility systems to outmanoeuvre threats.',
    hp: 86,
    bonus: 2,
    speech: 2, resonance: 'Propulsion',
    personality: 'Bold, improvisational, and fearless at high speed.',
    background: 'Dropship test pilot flying stripped-down exo-harnesses on the rim.',
    allowedGearTypes: ['exo-rig', 'rifle'],
    starterEquipment: ['thruster-harness'],
    moves: [
      { id: 'thruster-dash', name: 'Thruster Dash', type: 'buff', rarity: 'common', maxUses: 3, description: 'Fire side jets to clear hazards and reposition instantly.' },
      { id: 'grapple-line', name: 'Grapple Line', type: 'attack', rarity: 'common', maxUses: 2, description: 'Tether a foe or terrain anchor for a high-velocity strike.' }
    ],
    ultimate: { id: 'meteor-drop', name: 'Meteor Drop', type: 'attack', rarity: 'legendary', manaCost: 5, description: 'Boost skyward and slam down with full exosuit impact.' }
  }
];

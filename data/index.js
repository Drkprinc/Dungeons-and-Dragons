import { FANTASY_CLASSES } from './characters/fantasy.js';
import { STEEL_CLASSES } from './characters/steel.js';
import { SCIFI_CLASSES } from './characters/scifi.js';
import { FANTASY_EQUIPMENT } from './equipment/fantasy.js';
import { STEEL_EQUIPMENT } from './equipment/steel.js';
import { SCIFI_EQUIPMENT } from './equipment/scifi.js';
import { FANTASY_MAP } from './maps/fantasy.js';
import { STEEL_MAP } from './maps/steel.js';
import { SCIFI_MAP } from './maps/scifi.js';
import { LEARNABLE_SKILLS } from './skills.js';

export const THEMES = {
  fantasy: { ...FANTASY_MAP, classes: FANTASY_CLASSES },
  steel: { ...STEEL_MAP, classes: STEEL_CLASSES },
  scifi: { ...SCIFI_MAP, classes: SCIFI_CLASSES }
};

export const EQUIPMENT = {
  fantasy: FANTASY_EQUIPMENT,
  steel: STEEL_EQUIPMENT,
  scifi: SCIFI_EQUIPMENT
};

export { LEARNABLE_SKILLS };

const MAPS = {
  fantasy: FANTASY_MAP,
  steel: STEEL_MAP,
  scifi: SCIFI_MAP
};

const EQUIPMENT_BY_ID = new Map(
  Object.values(EQUIPMENT).flat().map((item) => [item.id, item])
);

export function getMap(setting) {
  return MAPS[setting] || MAPS.fantasy;
}

export function getClass(setting, classId) {
  const theme = THEMES[setting] || THEMES.fantasy;
  return theme.classes.find((c) => c.id === classId) || null;
}

export function getEquipment(itemId) {
  return EQUIPMENT_BY_ID.get(itemId) || null;
}

export function canEquip(character, item) {
  if (!character || !item) return false;
  if (Array.isArray(item.usableBy) && item.usableBy.length > 0) {
    return item.usableBy.includes(character.classId);
  }
  return Boolean(character.allowedGearTypes?.includes(item.gearType));
}

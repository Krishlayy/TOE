const titles = [
  "Dungeon Master", 
  "Ethereal Oracle", 
  "Void Knight", 
  "Celestial Weaver", 
  "Starborn Wanderer", 
  "Abyssal Sage", 
  "Lunar Warden", 
  "Solar Templar", 
  "Arcane Scholar", 
  "Mystic Drifter", 
  "Crimson Rogue", 
  "Azure Paladin", 
  "Emerald Shaman", 
  "Golden Sentinel", 
  "Silver Assassin"
];

export const magicalRunes = ['✧', '❂', '☽', '♆', '⚡', '❄', '❀', '♈'];

export function generateNameFromPTN(ptn: string): string {
  if (!ptn) return "Wandering Soul";
  
  let hash = 0;
  for (let i = 0; i < ptn.length; i++) {
    hash = (hash << 5) - hash + ptn.charCodeAt(i);
    hash |= 0;
  }
  const index = Math.abs(hash) % titles.length;
  return titles[index];
}

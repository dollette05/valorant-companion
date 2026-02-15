import { MapItem } from './types'; // Assuming MapItem is available and has displayName, uuid

export type MapOverride = {
  country?: string;
  sites?: string;        // ex: "A, B" or "A, B, C"
  modes?: string[];      // ex: ["Competitive", "Unrated", "Swiftplay"]
  description?: string;  // custom explanation
};

const EXCLUDED_MAPS_LIST = ["The Range"];
const STANDARD_MAPS_LIST = [ // Renamed to avoid conflict with `STANDARD_MAPS` as a key in baseKnownMaps
 'Ascent','Bind','Haven','Split','Icebox','Breeze','Fracture','Pearl','Lotus','Sunset','Corrode', 'Abyss'
];

const TRAINING_SKIRMISH_MAPS_LIST = [
  "Skirmish A", "Skirmish B", "Skirmish C", "Basic Training"
];

const TEAM_DEATHMATCH_MAPS_LIST = [
  "District", "Kasbah", "Drift", "Glitch", "Piazza"
];


const STANDARD_MODES = [
  "Unrated Match",
  "Competitive Match",
  "Swift Play",
  "Spike Rush",
  "Deathmatch",
  "Escalation",
];

export const buildMapOverrides = (maps: { uuid: string; displayName: string }[]): Record<string, MapOverride> => {
  const overrides: Record<string, MapOverride> = {};

  const baseKnownMaps: Record<string, MapOverride> = {
    // Standard Maps
    "Ascent": {
      country: "Italy (Venice)",
      sites: "A, B",
      description: "A large, open map with a retractable door in mid, favoring long-range engagements and strategic pushes.",
      modes: STANDARD_MODES,
    },
    "Bind": {
      country: "Morocco (Rabat)",
      sites: "A, B",
      description: "Features two one-way teleporters that allow quick rotations, leading to fast-paced rounds and unpredictable flanks.",
      modes: STANDARD_MODES,
    },
    "Haven": {
      country: "Bhutan (Thimphu)",
      sites: "A, B, C",
      description: "Unique for its three spike sites, demanding broader map control and more dispersed team strategies.",
      modes: STANDARD_MODES,
    },
    "Split": {
      country: "Japan (Shinjuku)",
      sites: "A, B",
      description: "A multi-layered map with ropes and tight corridors, emphasizing verticality and close-quarters combat.",
      modes: STANDARD_MODES,
    },
    "Icebox": {
      country: "Russia (Bennett Island)",
      sites: "A, B",
      description: "Dominated by verticality and open spaces, ideal for aggressive pushes and agent abilities that control high ground.",
      modes: STANDARD_MODES,
    },
    "Breeze": {
      country: "Bermuda Triangle",
      sites: "A, B",
      description: "Known for its wide-open spaces and long sightlines, encouraging precise aim and careful utility usage.",
      modes: STANDARD_MODES,
    },
    "Fracture": {
      country: "USA (San Francisco)",
      sites: "A, B",
      description: "A unique H-shaped map with a split spawn point for attackers, allowing pushes from multiple angles.",
      modes: STANDARD_MODES,
    },
    "Pearl": {
      country: "Portugal (Lisbon)",
      sites: "A, B",
      description: "An underwater city with a classic three-lane structure, offering both open areas and tight choke points.",
      modes: STANDARD_MODES,
    },
    "Lotus": {
      country: "India (Western Ghats)",
      sites: "A, B, C",
      description: "Features rotating doors and three spike sites, providing dynamic gameplay and multiple rotation options.",
      modes: STANDARD_MODES,
    },
    "Sunset": {
      country: "USA (Los Angeles)",
      sites: "A, B",
      description: "A traditional three-lane map with a vibrant Los Angeles setting, focusing on mid-control and duels.",
      modes: STANDARD_MODES,
    },
    "Abyss": {
      country: "Location: Unknown",
      sites: "A, B",
      description: "A perilous map with no boundaries, featuring verticality and environmental hazards, demanding careful positioning.",
      modes: STANDARD_MODES,
    },
    "Corrode": {
      country: "Mont-Saint-Michel, Normandy, France",
      sites: "A, B",
      description: "Corrode is set around Mont-Saint-Michel in Normandy, France. It is a compact industrial-style map focused on fast rotations and close-range engagements between two bomb sites.",
      modes: STANDARD_MODES,
    },
    // Training & Skirmish
    "Skirmish A": { modes: ['Skirmish'] },
    "Skirmish B": { modes: ['Skirmish'] },
    "Skirmish C": { modes: ['Skirmish'] },
    // Team Deathmatch
    "District": { modes: ['Team Deathmatch'] },
    "Kasbah": { modes: ['Team Deathmatch'] },
    "Drift": { modes: ['Team Deathmatch'] },
    "Glitch": { modes: ['Team Deathmatch'] },
    "Piazza": { modes: ['Team Deathmatch'] },
  };

  maps.forEach((map) => {
  // Exclude maps we never want in mode filters
  if (EXCLUDED_MAPS_LIST.includes(map.displayName)) {
    // No modes => won't appear in any specific mode filter
    overrides[map.uuid] = {
      modes: [],
    };
    return;
  }

  const knownData = baseKnownMaps[map.displayName];
  if (knownData) {
    overrides[map.uuid] = knownData;
    return;
  }

  // Only assign STANDARD_MODES if it's a standard map by name list
  if (STANDARD_MAPS_LIST.includes(map.displayName)) {
    overrides[map.uuid] = { modes: STANDARD_MODES };
    return;
  }

  // Otherwise: unknown map type, keep empty so it doesn't pollute categories
  overrides[map.uuid] = { modes: [] };
});

  return overrides;
};

// Export an empty MAP_OVERRIDES for direct import,
// but the buildMapOverrides function is designed to generate it dynamically.
// For runtime usage in MapFilters, we will call buildMapOverrides with the fetched maps.
export const MAP_OVERRIDES: Record<string, MapOverride> = {};

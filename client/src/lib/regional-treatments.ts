export type KenyanRegion =
  | "Rift Valley"
  | "Western"
  | "Coastal"
  | "Central"
  | "Eastern"
  | "North Eastern";

export interface RegionalTreatment {
  region: KenyanRegion;
  plants: string;
  description: string;
  process: string[];
  latitude: number;
  longitude: number;
}

// Regional centers are used for an approximate GPS match. A water specialist
// should confirm the locally appropriate method before treatment.
export const regionalTreatments: RegionalTreatment[] = [
  {
    region: "Rift Valley",
    plants: "Acacia bark",
    description: "Acacia bark can help clarify water as a natural flocculant.",
    process: [
      "Wash, dry, and crush clean Acacia bark into small pieces or powder.",
      "Soak it in a small amount of clean water, then strain the extract.",
      "Add the extract to the cloudy water, stir well for 5 minutes, and leave it undisturbed for 1–2 hours.",
      "Pour the clearer water through a clean cloth or approved filter without disturbing the settled sludge.",
      "Boil for at least 1 minute or disinfect with a measured chlorine product, then retest before drinking.",
    ],
    latitude: -0.3031,
    longitude: 36.0800,
  },
  {
    region: "Western",
    plants: "Moringa seeds",
    description: "Moringa seeds can help settle suspended particles.",
    process: [
      "Use mature, dry Moringa seeds; remove the shells and grind the kernels into a fine powder.",
      "Mix the powder with a little clean water to make a thin paste or slurry.",
      "Stir the slurry into the cloudy water for 5–10 minutes, then leave it to settle for 1–2 hours.",
      "Filter the clearer water through a clean cloth or approved filter.",
      "Boil for at least 1 minute or disinfect with a measured chlorine product, then retest before drinking.",
    ],
    latitude: 0.2827,
    longitude: 34.7519,
  },
  {
    region: "Coastal",
    plants: "Moringa seeds and neem leaves",
    description: "Moringa seeds and neem leaves are locally available plant-based options.",
    process: [
      "Prepare Moringa seed powder as described for the Western region.",
      "Only use clean, correctly identified neem leaves under guidance from a qualified water specialist; do not guess a dose.",
      "Add the locally approved plant preparation, stir, and allow solids to settle for 1–2 hours.",
      "Filter the clearer water and discard the settled sludge; do not drink the plant residue.",
      "Boil or chlorinate the filtered water and have it tested before drinking. Neem is not a substitute for disinfection.",
    ],
    latitude: -4.0435,
    longitude: 39.6682,
  },
  {
    region: "Central",
    plants: "Prunus africana",
    description: "Prunus africana is the locally suggested plant option for this region.",
    process: [
      "Use only an approved, correctly identified Prunus africana preparation from a qualified local specialist; do not strip bark from a living tree.",
      "Follow the specialist’s tested preparation and dose for a small jar test first.",
      "Mix the approved preparation into cloudy water, stir, and allow solids to settle for 1–2 hours.",
      "Filter the clearer water through a clean cloth or approved filter.",
      "Boil or chlorinate the filtered water, then retest before drinking.",
    ],
    latitude: -0.4167,
    longitude: 36.9500,
  },
  {
    region: "Eastern",
    plants: "Cactus",
    description: "Cactus mucilage can help bind suspended particles before filtration.",
    process: [
      "Choose a clean, non-toxic cactus, remove the spines, wash it, and peel or cut it to collect the mucilage.",
      "Mix a small amount of mucilage into the cloudy water and stir for 5–10 minutes.",
      "Leave the water undisturbed for 1–2 hours so particles settle.",
      "Pour the clearer water through a clean cloth or approved filter.",
      "Boil for at least 1 minute or disinfect with a measured chlorine product, then retest before drinking.",
    ],
    latitude: -0.5389,
    longitude: 37.4596,
  },
  {
    region: "North Eastern",
    plants: "Moringa seeds",
    description: "Moringa seeds can help settle suspended particles.",
    process: [
      "Use mature, dry Moringa seeds; remove the shells and grind the kernels into a fine powder.",
      "Mix the powder with a little clean water to make a thin paste or slurry.",
      "Stir the slurry into the cloudy water for 5–10 minutes, then leave it to settle for 1–2 hours.",
      "Filter the clearer water through a clean cloth or approved filter.",
      "Boil for at least 1 minute or disinfect with a measured chlorine product, then retest before drinking.",
    ],
    latitude: -0.4532,
    longitude: 39.6461,
  },
];

export function getTreatmentForCoordinates(latitude: number, longitude: number) {
  return regionalTreatments.reduce((closest, treatment) => {
    const closestDistance =
      Math.pow(closest.latitude - latitude, 2) +
      Math.pow(closest.longitude - longitude, 2);
    const treatmentDistance =
      Math.pow(treatment.latitude - latitude, 2) +
      Math.pow(treatment.longitude - longitude, 2);

    return treatmentDistance < closestDistance ? treatment : closest;
  });
}
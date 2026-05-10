import type { Fort } from "../fortData";

const placeholder = require("../../assets/images/icon.png");

function fort(
  partial: Omit<Fort, "image" | "landmarks" | "challenges"> & {
    image?: number;
  },
): Fort {
  return {
    ...partial,
    image: partial.image ?? placeholder,
    landmarks: [],
    challenges: [],
  };
}

// Curated Karnataka-wide starter catalog (placeholder images for now).
// You can keep expanding this list and later swap in real cover images.
export const curatedKarnatakaForts: Fort[] = [
  fort({
    id: "belgaum",
    name: "Belgaum Fort (Belagavi)",
    subtitle: "Gateway of the Deccan",
    description:
      "A large fortified complex shaped by the Ratta dynasty, Adil Shahi, and Marathas — known for its massive bastions and layered history.",
    latitude: 15.8497,
    longitude: 74.4977,
    latitudeDelta: 0.02,
    longitudeDelta: 0.02,
    era: "12th – 18th Century",
  }),
  fort({
    id: "bijapur",
    name: "Bijapur Citadel (Vijayapura)",
    subtitle: "Adil Shahi Power",
    description:
      "A Deccan Sultanate stronghold with monumental structures; the citadel area reflects the military heart of Bijapur’s historic core.",
    latitude: 16.8302,
    longitude: 75.71,
    latitudeDelta: 0.02,
    longitudeDelta: 0.02,
    era: "16th – 17th Century",
  }),
  fort({
    id: "srirangapatna",
    name: "Srirangapatna Fort",
    subtitle: "Tipu Sultan’s Island Fortress",
    description:
      "A river-island fortification on the Kaveri, pivotal in Anglo–Mysore wars and remembered for Tipu Sultan’s final stand.",
    latitude: 12.418,
    longitude: 76.6947,
    latitudeDelta: 0.02,
    longitudeDelta: 0.02,
    era: "15th – 18th Century",
  }),
  fort({
    id: "skandagiri",
    name: "Skandagiri Fort (Kalavara Durga)",
    subtitle: "Hilltop Ruins near Bengaluru",
    description:
      "A popular trek with fort ruins and panoramic views; historically linked to local chieftains and later Tipu Sultan’s influence.",
    latitude: 13.3659,
    longitude: 77.7786,
    latitudeDelta: 0.03,
    longitudeDelta: 0.03,
    era: "18th Century",
  }),
  fort({
    id: "madhugiri",
    name: "Madhugiri Fort",
    subtitle: "Monolithic Hill Fortress",
    description:
      "A dramatic granite monolith with steep climbs and strong ramparts; one of Karnataka’s iconic hill forts.",
    latitude: 13.6603,
    longitude: 77.2097,
    latitudeDelta: 0.03,
    longitudeDelta: 0.03,
    era: "17th – 18th Century",
  }),
  fort({
    id: "savandurga",
    name: "Savandurga Fort",
    subtitle: "Twin Hills — Karigudda & Biligudda",
    description:
      "Among Asia’s largest monolith hills, with fort remnants and watchpoints once used to control routes near the Arkavathi region.",
    latitude: 12.9207,
    longitude: 77.2943,
    latitudeDelta: 0.03,
    longitudeDelta: 0.03,
    era: "16th – 18th Century",
  }),
  fort({
    id: "bangalore",
    name: "Bengaluru Fort",
    subtitle: "Kempe Gowda’s Foundation",
    description:
      "Originally built as a mud fort and later rebuilt in stone; fragments survive near the historic heart of Bengaluru.",
    latitude: 12.9629,
    longitude: 77.5775,
    latitudeDelta: 0.02,
    longitudeDelta: 0.02,
    era: "16th – 18th Century",
  }),
  fort({
    id: "mirjan",
    name: "Mirjan Fort",
    subtitle: "Laterite Fort by the Coast",
    description:
      "A striking laterite fort near Kumta, associated with trade routes and coastal power struggles; known for its moats and gateways.",
    latitude: 14.4157,
    longitude: 74.4205,
    latitudeDelta: 0.03,
    longitudeDelta: 0.03,
    era: "16th – 18th Century",
  }),
  fort({
    id: "sadalga",
    name: "Sadalga Fort",
    subtitle: "Frontier Fortifications",
    description:
      "A historic fort region near the northern border; a good candidate for community-sourced photos and stories.",
    latitude: 16.5503,
    longitude: 74.5382,
    latitudeDelta: 0.03,
    longitudeDelta: 0.03,
    era: "Medieval – Early Modern",
  }),
];


/**
 * Pyramids of Giza — a famous-place world visited from Savanna Safari. Humphrey the camel calf
 * shows Kito, Zuri, Jabari, Ziggy and Kiko the three great pyramids: a sunny-morning camel
 * ride, a golden picnic by the Nile and a starry light-show night.
 */
import type { World } from "../../core/types.ts";
import { level1 } from "./level-1.ts";
import { level2 } from "./level-2.ts";
import { level3 } from "./level-3.ts";
import { badge, cover, mapArt } from "./cover.ts";

const world: World = {
  id: "giza",
  name: "Pyramids of Giza",
  tagline: "Desert sands, camels & sunny shapes",
  theme: {
    sky: ["#CDEBFF", "#FFE9C4"],
    accent: "#F28A5B",
    deep: "#5A3446",
    path: "#FFFFFF",
  },
  music: "safari",
  cover,
  mapArt,
  levels: [level1, level2, level3],
  badge,
};

export default world;

export type Build = "deck" | "complete";
export type Mount = "outside" | "single";
export type Wing = "full" | "missing";

export const DECK_PRICE = 78;
export const COMPLETE_PRICE = 168;
export const SIZES = ["8.0", "8.25", "8.5"] as const;

export type Deck = {
  id: string;
  code: string;
  name: string;
  episode: string;
  width: (typeof SIZES)[number];
  stock: number;
  edition: number;
  logline: string;
  story: string;
  file: string;
  process: string;
  image: string;
  alt: string;
  shipMount?: Mount;
  shipWing?: Wing;
};

export const decks: Deck[] = [
  {
    id: "kage",
    code: "AS-01",
    name: "Kage",
    episode: "Episode 01",
    width: "8.25",
    stock: 11,
    edition: 48,
    logline: "One eye open. The street never gets the drop.",
    story:
      "A fox spirit drawn in ink wash, silver hair, a single vermillion iris. She does not blink. Episode 01 is the cold open of Season Zero — clouds, a black haori, and a tail that keeps moving after the board stops.",
    file: "The iris is the only vermillion on the sheet. Everything else is ink wash pulled thin so the maple shows through the clouds. She was drawn for the first cut, and the file closes at forty-eight.",
    process: "Ink wash + single vermillion foil.",
    image: "/decks/kage.jpg",
    alt: "Skateboard deck with an original silver fox spirit graphic, black trucks, and cream wheels",
  },
  {
    id: "rei",
    code: "AS-02",
    name: "Rei",
    episode: "Episode 02",
    width: "8.0",
    stock: 19,
    edition: 48,
    logline: "Cream jacket. Scarf that will not sit still.",
    story:
      "An original night rider, mid-ollie, city lights under the trucks. No borrowed face — Rei is ours. Episode 02 is the trick over the river, scarf snapped out like a flag.",
    file: "Two hits on the scarf so the vermillion sits on the cream, not mixed into it. The city is three blocks and a river. No face you would recognize from a show.",
    process: "Cel ink. Scarf printed in two hits.",
    image: "/decks/rei.jpg",
    alt: "Skateboard deck with an original night rider in a cream jacket and red scarf",
  },
  {
    id: "shrine",
    code: "AS-03",
    name: "Shrine",
    episode: "Episode 03",
    width: "8.5",
    stock: 23,
    edition: 48,
    logline: "Rain, lanterns, a mask that watches the gate.",
    story:
      "No rider on this one. A stone gate, paper lanterns, and an oni mask in the trees. Episode 03 is the quiet chapter — the board is the offering, the graphic is the weather.",
    file: "Lanterns first, then the rain, then the mask. The foil is only on the eyes. The rest of the board is weather, and the board is the offering.",
    process: "Rain lines, then a foil mask.",
    image: "/decks/shrine.jpg",
    alt: "Skateboard deck with an original rain shrine and oni mask illustration",
  },
  {
    id: "volt",
    code: "AS-04",
    name: "Volt",
    episode: "Episode 04",
    width: "8.25",
    stock: 6,
    edition: 48,
    logline: "Cable hair. A visor full of sparks.",
    story:
      "The loud chapter. An original visor, hair like cut cable, sparks caught in the foil. Episode 04 leaves the rack first.",
    file: "Chrome ground, sparks in foil. This is the loud file in Season Zero, and the one that runs out before the others. The visor is ours. It is not borrowed from a series.",
    process: "Spark foil over a chrome ground.",
    image: "/decks/volt.jpg",
    alt: "Skateboard deck with an original chrome visor figure and vermillion sparks",
  },
  {
    id: "yurei",
    code: "AS-05",
    name: "Yurei",
    episode: "Episode 05",
    width: "8.0",
    stock: 14,
    edition: 48,
    logline: "There, then not.",
    story:
      "A figure drawn once and lifted off the sheet. Episode 05 is the afterimage — cream ink, almost nothing, a presence that will not stay in the line.",
    file: "Yurei is not a ghost from a show. It is the mark left when the ink is pulled back. The print is mostly ground: a shoulder, a hem, one vermillion thread where the foil bit. Cut after Volt, for the list that waited.",
    process: "Ghosted cream ink. Foil serial on the tail.",
    image: "/decks/yurei.jpg",
    alt: "Skateboard with a pale ink figure and a vermillion thread, black trucks and cream wheels underneath",
  },
  {
    id: "ura",
    code: "AS-06",
    name: "Ura",
    episode: "Episode 06",
    width: "8.25",
    stock: 8,
    edition: 48,
    logline: "The back room. One wing left open.",
    story:
      "No face on this file. One side of the board stops short, and the wheels are a single set. Episode 06 is the shape left when the cut was finished in the back room.",
    file: "Ura is the reverse of the sheet. The graphic ends where the wing was. The gap is the cut, not a misprint. One set of wheels. The foil serial is still on the tail, and the run still closes at forty-eight.",
    process: "Wing left open — JP's cut from the back room.",
    image: "/decks/ura.jpg",
    alt: "Skateboard with one wing cut away, a single black truck, and two cream wheels underneath",
    shipMount: "single",
    shipWing: "missing",
  },
];

export type PartKind = "trucks" | "wheels" | "grip" | "kit";
export type Swatch = "ink" | "chrome" | "paper" | "accent";

export type Part = {
  id: string;
  kind: PartKind;
  name: string;
  short: string;
  detail: string;
  price: number;
  stock: number;
  swatch: Swatch;
};

export const parts: Part[] = [
  {
    id: "trucks-black",
    kind: "trucks",
    name: "Black trucks",
    short: "Black trucks",
    detail: "Matte hanger. The complete default.",
    price: 42,
    stock: 24,
    swatch: "ink",
  },
  {
    id: "trucks-chrome",
    kind: "trucks",
    name: "Dark chrome trucks",
    short: "Dark chrome",
    detail: "Same geometry, cool metal. The one alternate.",
    price: 48,
    stock: 12,
    swatch: "chrome",
  },
  {
    id: "wheels-53",
    kind: "wheels",
    name: "53mm 99a",
    short: "53mm 99a",
    detail: "Cream urethane. The street cut.",
    price: 32,
    stock: 30,
    swatch: "paper",
  },
  {
    id: "wheels-54",
    kind: "wheels",
    name: "54mm 99a",
    short: "54mm 99a",
    detail: "A touch taller. Same hard urethane.",
    price: 34,
    stock: 16,
    swatch: "paper",
  },
  {
    id: "grip-black",
    kind: "grip",
    name: "Black grip",
    short: "Black grip",
    detail: "Coarse sheet, cut for a full deck.",
    price: 8,
    stock: 40,
    swatch: "ink",
  },
  {
    id: "grip-vermillion",
    kind: "grip",
    name: "Vermillion grip",
    short: "Vermillion grip",
    detail: "Accent sheet. Matches the foil.",
    price: 12,
    stock: 18,
    swatch: "accent",
  },
  {
    id: "kit-bearings",
    kind: "kit",
    name: "Bearings + hardware",
    short: "Bearings kit",
    detail: "Eight bearings and the bolts. Inside every complete.",
    price: 8,
    stock: 36,
    swatch: "chrome",
  },
];

export const DEFAULT_BUILD = {
  trucks: "trucks-black",
  wheels: "wheels-53",
  grip: "grip-black",
};

export type BuildOptions = {
  trucks: string;
  wheels: string;
  grip: string;
};

export function findDeck(id: string) {
  return decks.find((deck) => deck.id === id);
}

export function findPart(id: string) {
  return parts.find((part) => part.id === id);
}

export function partsOf(kind: PartKind) {
  return parts.filter((part) => part.kind === kind);
}

export function priceFor(build: Build) {
  return build === "deck" ? DECK_PRICE : COMPLETE_PRICE;
}

export function completePrice(options: BuildOptions) {
  const trucks = findPart(options.trucks)?.price ?? 0;
  const wheels = findPart(options.wheels)?.price ?? 0;
  const grip = findPart(options.grip)?.price ?? 0;
  const kit = findPart("kit-bearings")?.price ?? 0;
  return DECK_PRICE + trucks + wheels + grip + kit;
}

export function configuredPrice(build: Build, options: BuildOptions, mount: Mount, wing: Wing) {
  const base = build === "complete" ? completePrice(options) : DECK_PRICE;
  const mountDelta = mount === "single" ? -16 : 0;
  const wingDelta = wing === "missing" ? 6 : 0;
  return base + mountDelta + wingDelta;
}

export function buildSummary(
  size: string,
  build: Build,
  options: BuildOptions,
  mount: Mount = "outside",
  wing: Wing = "full",
) {
  const setup = `${mount === "single" ? "Single set" : "Outside mount"} · ${wing === "missing" ? "Missing wing" : "Full wing"}`;
  if (build === "deck") return `${size}" · Deck only · ${setup}`;
  const trucks = findPart(options.trucks)?.short ?? "Trucks";
  const wheels = findPart(options.wheels)?.short ?? "Wheels";
  const grip = findPart(options.grip)?.short ?? "Grip";
  return `${size}" · ${trucks} · ${wheels} · ${grip} · ${setup}`;
}

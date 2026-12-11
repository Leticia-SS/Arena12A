/* ============================================================
 * TIPOS DO JOGO
 * Aqui só existem "formatos" de dados (parecido com interfaces
 * no Java). Nenhuma regra mora aqui.
 * ============================================================ */

export type PlayerId = "p1" | "p2";

export type Hex = { col: number; row: number };

/* ---------- alcances ---------- */

export type DistanceRange = "contact" | "close" | "mid" | "long";
export type DashRange = "shortDash" | "dash" | "longDash";
export type Range = DistanceRange | DashRange | "self";

/* ---------- golpes ---------- */

export type Effect =
  | { type: "damage" | "sanity" | "heal" | "armor"; dice: string }
  | { type: "vulnerable"; to: "self" | "target" }
  | { type: "focus" | "summon" | "quick" };

export type Move = {
  id: string;
  name: string;
  user: "self" | "tamashi";
  category: "physical" | "special" | "status";
  range: Range;
  min: number;
  text: string;
  target: "enemy" | "self" | "defense";
  defense?: "counter" | "guard";
  maxArmor?: number;
  onHit?: Effect[];
  onCrit?: Effect[];
  onMiss?: Effect[];
};

/* ---------- personagens ---------- */

export type Tamashi = { name: string; portrait: string; hp: number };

export type Character = {
  id: string;
  name: string;
  title: string;
  universe: string;
  portrait: string;
  types: string[];
  hp: number;
  sanity: number;
  speed: number;
  die: number;
  mana?: number;
  armor: number;
  armorSlows?: boolean;
  passive?: string;
  tamashi?: Tamashi;
  moves: Move[];
};

/* ---------- tipagem ---------- */
export const elementTypes = {
  armor: "Armor",
  auto: "Auto",
  dark: "Dark",
  electric: "Electric",
  fire: "Fire",
  ground: "Ground",
  heart: "Heart",
  hive: "Hive",
  ice: "Ice",
  light: "Light",
  magic: "Magic",
  mind: "Mind",
  monster: "Monster",
  mystic: "Mystic",
  nature: "Nature",
  normal: "Normal",
  chemya: "Chemya",
  rock: "Rock",
  soul: "Soul",
  steel: "Steel",
  typeless: "Typeless",
  water: "Water",
  wind: "Wind",
} as const;

export type ElementId = keyof typeof elementTypes;

export const typeIcon = (id: ElementId) => `/types/${id}.png`;
export const typeName = (id: ElementId) => elementTypes[id];

/* ---------- estado da partida ---------- */

export type Unit = {
  id: string;
  owner: PlayerId;
  kind: "user" | "tamashi";
  hp: number;
  maxHp: number;
  pos: Hex;
  vulnerable: number;
  focused: boolean;
};

export type Player = {
  characterId: string;
  sanity: number;
  armor: number;
  mana: number | null;
  tamashiCooldown: number;
};

export type PendingAttack = {
  actorId: string;
  moveId: string;
  targetId: string;
  roll: number;
};

export type DefenseRollChoice =
  | { type: "dodge" }
  | { type: "move"; moveId: string };
export type DefenseChoice =
  | DefenseRollChoice
  | { type: "take" }
  | { type: "protect" };

export type Phase =
  | { name: "turn" }
  | { name: "attackRoll"; attack: PendingAttack }
  | { name: "selfRoll"; actorId: string; moveId: string; roll: number }
  | { name: "defense"; attack: PendingAttack }
  | {
      name: "defenseRoll";
      attack: PendingAttack;
      choice: DefenseRollChoice;
      roll: number;
    }
  | { name: "over"; winner: PlayerId };

export type Game = {
  players: Record<PlayerId, Player>;
  units: Unit[];
  round: number;
  order: PlayerId[];
  turnIndex: number;
  moved: boolean;
  acted: boolean;
  phase: Phase;
  log: string[];
};

export type Rng = () => number;

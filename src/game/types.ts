/* ============================================================
 * TIPOS DO JOGO
 * Aqui só existem "formatos" de dados (parecido com interfaces
 * no Java). Nenhuma regra mora aqui.
 * ============================================================ */

export type PlayerId = string
export type TeamId = string

export type Hex = { col: number; row: number };

/* ---------- alcances ---------- */

export type DistanceRange = "contact" | "close" | "mid" | "long";
export type DashRange = "shortDash" | "dash" | "longDash";
export type SightRange = 'sight' | 'beam' | 'field'
export type Range = DistanceRange | DashRange | SightRange | 'self'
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
  target: 'enemy' | 'ally' | 'any' | 'self' | 'defense'  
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
  earth: "Earth",
  heart: "Heart",
  hive: "Hive",
  ice: "Ice",
  light: "Light",
  magic: "Magic",
  mind: "Mind",
  monster: "Monster",
  mystic: "Mystic",
  nature: "Nature",
  neutral: "Neutral",
  chemya: "Chemya",
  rock: "Rock",
  soul: "Soul",
  metal: "Metal",
  typeless: "Typeless",
  water: "Water",
  wind: "Wind",
  cosmic: "Cosmic",
  omni: "Omni",
  aether: "Aether"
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

/** O que muda durante a partida para cada jogador. */
export type Player = {
  id: PlayerId
  team: TeamId
  characterId: string
  sanity: number
  armor: number
  mana: number | null
  tamashiCooldown: number
  defeated: boolean
}

export type MatchSetup = { characterId: string; team: TeamId }[]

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
  | { name: 'over'; winner: TeamId }

export type Game = {
  players: Player[]
  units: Unit[]
  round: number
  order: PlayerId[]
  turnIndex: number;
  moved: boolean;
  acted: boolean;
  phase: Phase;
  log: string[];
};

export type Rng = () => number;

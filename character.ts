export enum CharacterMode {
  Opened,
  Tracked,
  Closed,
}

export enum CharacterKind {
  Vampire,
  Werewolf,
}

export type Damage = {
  superficial: number;
  aggravated: number;
  penalty: number;
};

export const PhysicalSkillValues = [
  "athletics",
  "brawl",
  "craft",
  "drive",
  "firearms",
  "melee",
  "larceny",
  "stealth",
  "survival",
] as const;

export type PhysicalSkillType = typeof PhysicalSkillValues[number];

export const SocialSkillValues = [
  "animalKen",
  "etiquette",
  "insight",
  "intimidation",
  "leadership",
  "performance",
  "persuasion",
  "streetwise",
  "subterfuge",
] as const;

export type SocialSkillType = typeof SocialSkillValues[number];

export const MentalSkillValues = [
  "academics",
  "awareness",
  "finance",
  "investigation",
  "medicine",
  "occult",
  "politics",
  "science",
  "technology",
] as const;

export type MentalSkillType = typeof MentalSkillValues[number];

export const AnimalismValues = [
  "bondFamulus",
  "senseTheBeast",
  "feralWhispers",
  "animalSucculence",
  "quellTheBeast",
  "unlivingHive",
  "subsumeTheSpirit",
  "animalDominion",
  "drawingOutTheBeast",
] as const;

export type AnimalismType = typeof AnimalismValues[number];

export const AuspexValues = [
  "heightenedSenses",
  "senseTheUnseen",
  "obeah",
  "premonition",
  "scryTheSoul",
  "shareTheSenses",
  "spiritsTouch",
  "clairvoyance",
  "possession",
  "telepathy",
  "unburdeningTheBestialSoul",
] as const;

export type AuspexType = typeof AuspexValues[number];

export const DominateValues = [
  "cloudMemory",
  "compel",
  "mesmerize",
  "dementation",
  "domitorsFavor",
  "slavishDevotion",
  "theForgetfulMind",
  "submergedDirective",
  "ancestralDominion",
  "rationalize",
  "massManipulation",
  "terminalDecree",
] as const;

export type DominateType = typeof DominateValues[number];

export const BloodSorceryValues = [
  "corrosiveVitae",
  "aTasteForBlood",
  "extinguishVitae",
  "bloodOfPotency",
  "scorpionsTouch",
  "theftOfVitae",
  "baalsCaress",
  "cauldronOfBlood",
] as const;

export type BloodSorceryType = typeof BloodSorceryValues[number];

export const FortitudeValues = [
  "resilience",
  "unswayableMind",
  "toughness",
  "enduringBeasts",
  "valeren",
  "defyBane",
  "fortifyTheInnerFacade",
  "draughtOfEndurance",
  "shatter",
  "fleshOfMarble",
  "prowessFromPain",
] as const;

export type FortitudeType = typeof FortitudeValues[number];

export const ProteanValues = [
  "eyesOfTheBeast",
  "weightOfTheFeather",
  "feralWeapons",
  "vicissitude",
  "serpentsKiss",
  "earthMeld",
  "shapechange",
  "fleshCrafting",
  "metamorphosis",
  "horridForm",
  "mistForm",
  "theUnfetteredHeart",
  "oneWithTheLand",
  "theHeartOfDarkness",
] as const;

export type ProteanType = typeof ProteanValues[number];

export const ObfuscateValues = [
  "cloakOfShadows",
  "silenceOfDeath",
  "unseenPassage",
  "chimerstry",
  "mentalMaze",
  "ghostInTheMachine",
  "maskOfAThousandFaces",
  "fataMorgana",
  "conceal",
  "vanish",
  "cloakTheGathering",
  "impostorsGuise",
] as const;

export type ObfuscateType = typeof ObfuscateValues[number];

export const PotenceValues = [
  "lethalBody",
  "soaringLeap",
  "prowess",
  "brutalFeed",
  "sparkOfRage",
  "uncannyGrip",
  "draughtOfMight",
  "earthshock",
  "fistOfCaine",
] as const;

export type PotenceType = typeof PotenceValues[number];

export const OblivionValues = [
  "ashesToAshes",
  "oblivionsSight",
  "shadowCloak",
  "theBindingFeather",
  "fatalPrecognition",
  "shadowCast",
  "armsOfAhriman",
  "whereTheShroudThins",
  "auraOfDecay",
  "passionFeast",
  "shadowPerspective",
  "touchOfOblivion",
  "necroticPlague",
  "stygianShroud",
  "shadowStep",
  "skuldFulfilled",
  "tenebrousAvatar",
  "witheringSpirit",
] as const;

export type OblivionType = typeof OblivionValues[number];

export const PresenceValues = [
  "awe",
  "daunt",
  "eyesOfTheSerpent",
  "lingeringKiss",
  "dreadGaze",
  "entrancement",
  "trueLovesFace",
  "irresistibleVoice",
  "summon",
  "majesty",
  "starMagnetism",
] as const;

export type PresenceType = typeof PresenceValues[number];

export const CelerityValues = [
  "catsGrace",
  "rapidReflexes",
  "fleetness",
  "blink",
  "traversal",
  "draughtOfElegance",
  "unerringAim",
  "lightningStrike",
  "splitSecond",
] as const;

export type CelerityType = typeof CelerityValues[number];

export const RitualsValues = [
  "bloodWalk",
  "clingingOfTheInsect",
  "craftBloodstone",
  "wakeWithEveningsFreshness",
  "wardAgainstGhouls",
  "communicateWithKindredSire",
  "eyesOfBabel",
  "illuminateTheTrailOfPrey",
  "ishtarsTouch",
  "truthOfBlood",
  "wardAgainstSpirits",
  "wardingCircleAgainstGhouls",
  "dagonsCall",
  "deflectionOfWoodenDoom",
  "essenceOfAir",
  "firewalker",
  "wardAgainstLupines",
  "wardingCircleAgainstSpirits",
  "oneWithTheBlade",
  "defenseOfTheSacredHaven",
  "eyesOfTheNighthawk",
  "incorporealPassage",
  "wardAgainstCainites",
  "wardingCircleAgainstLupines",
  "escapeToTrueSanctuary",
  "heartOfStone",
  "shaftOfBelatedDissolution",
  "wardingCircleAgainstCainites",
] as const;

export type RitualsType = typeof RitualsValues[number];

export const ThinBloodAlchemyValues = [
  "farReach",
  "haze",
  "envelop",
  "profaneHierosGamos",
  "defractionate",
  "airborneMomentum",
  "awakenTheSleeper",
] as const;

export type ThinBloodAlchemyType = typeof ThinBloodAlchemyValues[number];

export const RitesCommonValues = [
  "riteOfAbjuration",
  "riteOfRage",
  "riteOfTranquility",
  "riteOfContrition",
  "riteOfForgetfulRecord",
  "riteOfTheLivingCaern",
  "riteOfShadowPassage",
  "riteOfDedication",
  "riteOfKinseeking",
  "riteOfSpiritSummoning",
  "riteOfBinding",
  "riteOfShame",
  "riteOfPatronage",
  "riteOfCelebration",
  "riteOfCaernBuilding",
  "riteOfTheWolfReborn",
  "riteOfTheWhisperingField",
  "riteOfTheShroudedGlen",
] as const;

export type RitesCommonType = typeof RitesCommonValues[number];

export const RitesSocialValues = [
  "riteOfPassage",
  "satireRite",
  "riteOfAccomplishment",
  "gatheringForTheDeparted",
  "riteOfTheWinterWolf",
] as const;

export type RitesSocialType = typeof RitesSocialValues[number];

export const NativeOneValues = [
  "catfeet",
  "eyesOfTheOwl",
  "haresLeap",
  "penumbralSenses",
  "ragingStrike",
  "staredown",
] as const;

export type NativeOneType = typeof NativeOneValues[number];

export const NativeFourValues = [
  "sharpenedSenses",
  "spiritOfTheFray",
  "thwartingTheArrow",
] as const;

export type NativeFourType = typeof NativeFourValues[number];

export const NativeSevenValues = [
  "bodyShift",
  "jamTechnology",
  "tongueOfTheBeasts",
] as const;

export type NativeSevenType = typeof NativeSevenValues[number];

export const RagabashTwoValues = [
  "blissfulIgnorance",
  "crowsLaughter",
  "gremlins",
  "spidersSong",
] as const;

export type RagabashTwoType = typeof RagabashTwoValues[number];

export const RagabashFiveValues = [
  "blurOfTheMilkyEye",
  "openSeal",
  "pulseOfThePrey",
  "scentOfRunningWater",
] as const;

export type RagabashFiveType = typeof RagabashFiveValues[number];

export const RagabashEightValues = [
  "lunasBlessing",
  "thievingTalonsOfTheMagpie",
  "theThousandForms",
  "whelpBody",
] as const;

export type RagabashEightType = typeof RagabashEightValues[number];

export const TheurgeTwoValues = [
  "ensnareSpirit",
  "mothersTouch",
  "shadowSense",
  "sightFromBeyond",
] as const;

export type TheurgeTwoType = typeof TheurgeTwoValues[number];

export const TheurgeFiveValues = [
  "banishSpirit",
  "graspFromBeyond",
  "mindspeak",
  "umbralTether",
] as const;

export type TheurgeFiveType = typeof TheurgeFiveValues[number];

export const TheurgeEightValues = [
  "commandSpirit",
  "drainSpirit",
  "feralRegression",
  "livingWard",
] as const;

export type TheurgeEightType = typeof TheurgeEightValues[number];

export const PhilodoxTwoValues = [
  "ancestralConviction",
  "gaiasCandor",
  "porcupinesReprisal",
  "senseTheTrueForm",
] as const;

export type PhilodoxTwoType = typeof PhilodoxTwoValues[number];

export const PhilodoxFiveValues = [
  "beastsFealty",
  "commandTheGathering",
  "fangsOfJudgement",
  "scentOfThePast",
] as const;

export type PhilodoxFiveType = typeof PhilodoxFiveValues[number];

export const PhilodoxEightValues = [
  "geas",
  "oathbreakersBane",
  "strengthOfPurpose",
  "takeTheTrueForm",
] as const;

export type PhilodoxEightType = typeof PhilodoxEightValues[number];

export const GalliardTwoValues = [
  "animalMagnetism",
  "howlOfAssembly",
  "songOfRage",
  "songOfSerenity",
] as const;

export type GalliardTwoType = typeof GalliardTwoValues[number];

export const GalliardFiveValues = [
  "callTheRidden",
  "eyesOfTheCobra",
  "songOfValor",
  "songOfInspiration",
] as const;

export type GalliardFiveType = typeof GalliardFiveValues[number];

export const GalliardEightValues = [
  "againstTheOdds",
  "breakTheShackles",
  "defyDeath",
  "dreamwalk",
] as const;

export type GalliardEightType = typeof GalliardEightValues[number];

export const AhrounTwoValues = [
  "haltTheCowardsFlight",
  "rapidShift",
  "razorClaws",
  "senseDanger",
] as const;

export type AhrounTwoType = typeof AhrounTwoValues[number];

export const AhrounFiveValues = [
  "primalAnger",
  "snarlOfChallenge",
  "trueFear",
  "windClaws",
] as const;

export type AhrounFiveType = typeof AhrounFiveValues[number];

export const AhrounEightValues = [
  "closingTheGap",
  "kissOfHelios",
  "lunasArmor",
  "silverClaws",
] as const;

export type AhrounEightType = typeof AhrounEightValues[number];

export const BlackFuriesThreeValues = [
  "curseOfAeolus",
  "haltTheCowardsFlight",
  "porcupinesReprisal",
] as const;

export type BlackFuriesThreeType = typeof BlackFuriesThreeValues[number];

export const BlackFuriesSixValues = [
  "coupDeGrace",
  "kalisScar",
  "waspTalons",
] as const;

export type BlackFuriesSixType = typeof BlackFuriesSixValues[number];

export const BlackFuriesNineValues = [
  "breakTheShackles",
  "drainSpirit",
  "gorgonsVisage",
  "whelpBody",
] as const;

export type BlackFuriesNineType = typeof BlackFuriesNineValues[number];

export const BoneGnawersThreeValues = [
  "blissfulIgnorance",
  "rapidShift",
  "sightFromBeyond",
  "odiousAroma",
] as const;

export type BoneGnawersThreeType = typeof BoneGnawersThreeValues[number];

export const BoneGnawersSixValues = [
  "faceInTheCrowd",
  "scentOfThePast",
  "streetsTellStories",
] as const;

export type BoneGnawersSixType = typeof BoneGnawersSixValues[number];

export const BoneGnawersNineValues = [
  "aThousandEyes",
  "betweenTheCracks",
  "defyDeath",
] as const;

export type BoneGnawersNineType = typeof BoneGnawersNineValues[number];

export const ChildrenOfGaiaThreeValues = [
  "brothersScent",
  "mothersTouch",
  "senseTheTrueForm",
  "songOfSerenity",
] as const;

export type ChildrenOfGaiaThreeType = typeof ChildrenOfGaiaThreeValues[number];

export const ChildrenOfGaiaSixValues = [
  "calmTheFuriousBeast",
  "openSeal",
  "revealTrauma",
] as const;

export type ChildrenOfGaiaSixType = typeof ChildrenOfGaiaSixValues[number];

export const ChildrenOfGaiaNineValues = [
  "lunasArmor",
  "lifesPresence",
  "shareThePain",
] as const;

export type ChildrenOfGaiaNineType = typeof ChildrenOfGaiaNineValues[number];

export const GalestalkersThreeValues = [
  "camouflage",
  "ensnareSpirit",
  "laceratingWind",
] as const;

export type GalestalkersThreeType = typeof GalestalkersThreeValues[number];

export const GalestalkersSixValues = [
  "chillCloak",
  "callTheRidden",
  "pulseOfThePrey",
  "windClaws",
] as const;

export type GalestalkersSixType = typeof GalestalkersSixValues[number];

export const GalestalkersNineValues = [
  "bloodOfTheWastes",
  "clawsOfFrozenDeath",
  "oathbreakersBane",
] as const;

export type GalestalkersNineType = typeof GalestalkersNineValues[number];

export const GhostCouncilThreeValues = [
  "augur",
  "senseDanger",
  "blackout",
] as const;

export type GhostCouncilThreeType = typeof GhostCouncilThreeValues[number];

export const GhostCouncilSixValues = [
  "serpentsCoil",
  "handsOfTheEarth",
  "mindspeak",
] as const;

export type GhostCouncilSixType = typeof GhostCouncilSixValues[number];

export const GhostCouncilNineValues = [
  "dreamwalk",
  "shroudedAspect",
  "takeTheTrueForm",
  "thievingTalonsOfTheMagpie",
] as const;

export type GhostCouncilNineType = typeof GhostCouncilNineValues[number];

export const GlassWalkersThreeValues = [
  "animalMagnetism",
  "gaiasCandor",
  "skinbind",
  "spidersSong",
] as const;

export type GlassWalkersThreeType = typeof GlassWalkersThreeValues[number];

export const GlassWalkersSixValues = [
  "graspFromBeyond",
  "energize",
  "snarlOfChallenge",
] as const;

export type GlassWalkersSixType = typeof GlassWalkersSixValues[number];

export const GlassWalkersNineValues = [
  "controlMachine",
  "doppelganger",
  "recoverMemory",
] as const;

export type GlassWalkersNineType = typeof GlassWalkersNineValues[number];

export const HartWardensThreeValues = [
  "crowsLaughter",
  "sacredBoundary",
  "blessedBrew",
] as const;

export type HartWardensThreeType = typeof HartWardensThreeValues[number];

export const HartWardensSixValues = [
  "beastsFealty",
  "songOfInspiration",
  "territorialDominance",
] as const;

export type HartWardensSixType = typeof HartWardensSixValues[number];

export const HartWardensNineValues = [
  "balorsGaze",
  "theLivingWood",
  "kissOfHelios",
  "livingWard",
] as const;

export type HartWardensNineType = typeof HartWardensNineValues[number];

export const RedTalonsThreeValues = [
  "hiddenKiller",
  "razorClaws",
  "renderDown",
  "songOfRage",
] as const;

export type RedTalonsThreeType = typeof RedTalonsThreeValues[number];

export const RedTalonsSixValues = [
  "fangsOfJudgement",
  "gaiasEmbrace",
  "quicksand",
] as const;

export type RedTalonsSixType = typeof RedTalonsSixValues[number];

export const RedTalonsNineValues = [
  "feralRegression",
  "shieldOfTheWyld",
  "theThousandForms",
] as const;

export type RedTalonsNineType = typeof RedTalonsNineValues[number];

export const ShadowLordsThreeValues = [
  "fatalFlaw",
  "icyChillOfDespair",
  "shadowSense",
] as const;

export type ShadowLordsThreeType = typeof ShadowLordsThreeValues[number];

export const ShadowLordsSixValues = [
  "blurOfTheMilkyEye",
  "direDistraction",
  "eyesOfTheCobra",
  "trueFear",
] as const;

export type ShadowLordsSixType = typeof ShadowLordsSixValues[number];

export const ShadowLordsNineValues = [
  "geas",
  "thunderclap",
  "underTheGun",
] as const;

export type ShadowLordsNineType = typeof ShadowLordsNineValues[number];

export const SilentStridersThreeValues = [
  "fetchBounty",
  "speechOfTheWorld",
  "whisperedPassage",
] as const;

export type SilentStridersThreeType = typeof SilentStridersThreeValues[number];

export const SilentStridersSixValues = [
  "burrow",
  "scentOfRunningWater",
  "umbralTether",
] as const;

export type SilentStridersSixType = typeof SilentStridersSixValues[number];

export const SilentStridersNineValues = [
  "againstTheOdds",
  "closingTheGap",
  "theGoldenPath",
  "strengthOfPurpose",
] as const;

export type SilentStridersNineType = typeof SilentStridersNineValues[number];

export const SilverFangsThreeValues = [
  "howlOfAssembly",
  "packInstinct",
  "theSilverCompact",
] as const;

export type SilverFangsThreeType = typeof SilverFangsThreeValues[number];

export const SilverFangsSixValues = [
  "bloodOfThePack",
  "commandTheGathering",
  "unityOfThePack",
] as const;

export type SilverFangsSixType = typeof SilverFangsSixValues[number];

export const SilverFangsNineValues = [
  "commandSpirit",
  "lunasAvenger",
  "lunasBlessing",
  "silverClaws",
] as const;

export type SilverFangsNineType = typeof SilverFangsNineValues[number];

export type GiftsType =
  | NativeOneType
  | NativeFourType
  | NativeSevenType
  | RagabashTwoType
  | RagabashFiveType
  | RagabashEightType
  | TheurgeTwoType
  | TheurgeFiveType
  | TheurgeEightType
  | PhilodoxTwoType
  | PhilodoxFiveType
  | PhilodoxEightType
  | GalliardTwoType
  | GalliardFiveType
  | GalliardEightType
  | AhrounTwoType
  | AhrounFiveType
  | AhrounEightType
  | BlackFuriesThreeType
  | BlackFuriesSixType
  | BlackFuriesNineType
  | BoneGnawersThreeType
  | BoneGnawersSixType
  | BoneGnawersNineType
  | ChildrenOfGaiaThreeType
  | ChildrenOfGaiaSixType
  | ChildrenOfGaiaNineType
  | GalestalkersThreeType
  | GalestalkersSixType
  | GalestalkersNineType
  | GhostCouncilThreeType
  | GhostCouncilSixType
  | GhostCouncilNineType
  | GlassWalkersThreeType
  | GlassWalkersSixType
  | GlassWalkersNineType
  | HartWardensThreeType
  | HartWardensSixType
  | HartWardensNineType
  | RedTalonsThreeType
  | RedTalonsSixType
  | RedTalonsNineType
  | ShadowLordsThreeType
  | ShadowLordsSixType
  | ShadowLordsNineType
  | SilentStridersThreeType
  | SilentStridersSixType
  | SilentStridersNineType
  | SilverFangsThreeType
  | SilverFangsSixType
  | SilverFangsNineType;

export type Character = {
  id: string;
  timestamp: number;
  details: string;
  image: string;
  name: string;
  player: string;
  playerId: string;
  owner: string | null;
  mode: CharacterMode;
  kind: CharacterKind;
  attributes: {
    physical: {
      strength: number;
      dexterity: number;
      stamina: number;
    };
    social: {
      charisma: number;
      manipulation: number;
      composure: number;
    };
    mental: {
      intelligence: number;
      wits: number;
      resolve: number;
    };
  };
  skills: {
    physical: Record<PhysicalSkillType, number>;
    social: Record<SocialSkillType, number>;
    mental: Record<MentalSkillType, number>;
  };
  health: Damage & {
    start: number;
  };
  willpower: Damage;
  experience: {
    total: number;
    spent: number;
  };
  specialties: Partial<
    Record<
      PhysicalSkillType | SocialSkillType | MentalSkillType,
      string[]
    >
  >;
  advantages: Record<string, number>;
  flaws: Record<string, number>;
  hungerOrRage: number;
  resonance: string;
  ambition: string;
  desire: string;
  predator: string;
  clan: string;
  generation: number;
  humanity: {
    total: number;
    stains: number;
  };
  bloodPotency: number;
  disciplines: {
    animalism?: Array<AnimalismType>;
    auspex?: Array<AuspexType>;
    dominate?: Array<DominateType>;
    bloodSorcery?: Array<BloodSorceryType>;
    fortitude?: Array<FortitudeType>;
    protean?: Array<ProteanType>;
    obfuscate?: Array<ObfuscateType>;
    oblivion?: Array<OblivionType>;
    potence?: Array<PotenceType>;
    presence?: Array<PresenceType>;
    celerity?: Array<CelerityType>;
    rituals?: Array<RitualsType>;
    thinBloodAlchemy?: Array<ThinBloodAlchemyType>;
  };
  auspice: string;
  tribe: string;
  renown: {
    glory: number;
    honor: number;
    wisdom: number;
  };
  harano: number;
  hauglosk: number;
  gifts: Partial<Record<GiftsType, number>>;
  rites: Array<RitesCommonType | RitesSocialType>;
};

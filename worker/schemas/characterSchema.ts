import { z } from "zod";
import type { Character } from "../../character.ts";
import {
  AhrounEightValues,
  AhrounFiveValues,
  AhrounTwoValues,
  AnimalismValues,
  AuspexValues,
  BlackFuriesNineValues,
  BlackFuriesSixValues,
  BlackFuriesThreeValues,
  BloodSorceryValues,
  BoneGnawersNineValues,
  BoneGnawersSixValues,
  BoneGnawersThreeValues,
  CelerityValues,
  CharacterKind,
  CharacterMode,
  ChildrenOfGaiaNineValues,
  ChildrenOfGaiaSixValues,
  ChildrenOfGaiaThreeValues,
  DominateValues,
  FortitudeValues,
  GalestalkersNineValues,
  GalestalkersSixValues,
  GalestalkersThreeValues,
  GalliardEightValues,
  GalliardFiveValues,
  GalliardTwoValues,
  GhostCouncilNineValues,
  GhostCouncilSixValues,
  GhostCouncilThreeValues,
  GlassWalkersNineValues,
  GlassWalkersSixValues,
  GlassWalkersThreeValues,
  HartWardensNineValues,
  HartWardensSixValues,
  HartWardensThreeValues,
  MentalSkillValues,
  NativeFourValues,
  NativeOneValues,
  NativeSevenValues,
  ObfuscateValues,
  OblivionValues,
  PhilodoxEightValues,
  PhilodoxFiveValues,
  PhilodoxTwoValues,
  PhysicalSkillValues,
  PotenceValues,
  PresenceValues,
  ProteanValues,
  RagabashEightValues,
  RagabashFiveValues,
  RagabashTwoValues,
  RedTalonsNineValues,
  RedTalonsSixValues,
  RedTalonsThreeValues,
  RitesCommonValues,
  RitesSocialValues,
  RitualsValues,
  ShadowLordsNineValues,
  ShadowLordsSixValues,
  ShadowLordsThreeValues,
  SilentStridersNineValues,
  SilentStridersSixValues,
  SilentStridersThreeValues,
  SilverFangsNineValues,
  SilverFangsSixValues,
  SilverFangsThreeValues,
  SocialSkillValues,
  TheurgeEightValues,
  TheurgeFiveValues,
  TheurgeTwoValues,
  ThinBloodAlchemyValues,
} from "../../character.ts";

// -----------------------------------------------------------------------------
// Enums
// -----------------------------------------------------------------------------

export const CharacterModeSchema = z.union([
  z.literal(CharacterMode.Opened),
  z.literal(CharacterMode.Tracked),
  z.literal(CharacterMode.Closed),
]);

export const CharacterKindSchema = z.union([
  z.literal(CharacterKind.Vampire),
  z.literal(CharacterKind.Werewolf),
]);

// -----------------------------------------------------------------------------
// Skills
// -----------------------------------------------------------------------------

export const PhysicalSkillSchema = z.enum(PhysicalSkillValues);

export const SocialSkillSchema = z.enum(SocialSkillValues);

export const MentalSkillSchema = z.enum(MentalSkillValues);

export const SkillSchema = z.union([
  PhysicalSkillSchema,
  SocialSkillSchema,
  MentalSkillSchema,
]);

// -----------------------------------------------------------------------------
// Vampire disciplines
// -----------------------------------------------------------------------------

export const AnimalismSchema = z.enum(AnimalismValues);

export const AuspexSchema = z.enum(AuspexValues);

export const DominateSchema = z.enum(DominateValues);

export const BloodSorcerySchema = z.enum(BloodSorceryValues);

export const FortitudeSchema = z.enum(FortitudeValues);

export const ProteanSchema = z.enum(ProteanValues);

export const ObfuscateSchema = z.enum(ObfuscateValues);

export const PotenceSchema = z.enum(PotenceValues);

export const OblivionSchema = z.enum(OblivionValues);

export const PresenceSchema = z.enum(PresenceValues);

export const CeleritySchema = z.enum(CelerityValues);

export const RitualsSchema = z.enum(RitualsValues);

export const ThinBloodAlchemySchema = z.enum(ThinBloodAlchemyValues);

// -----------------------------------------------------------------------------
// Werewolf gifts
// -----------------------------------------------------------------------------

export const GiftsSchema = z.union([
  z.enum(NativeOneValues),
  z.enum(NativeFourValues),
  z.enum(NativeSevenValues),
  z.enum(RagabashTwoValues),
  z.enum(RagabashFiveValues),
  z.enum(RagabashEightValues),
  z.enum(TheurgeTwoValues),
  z.enum(TheurgeFiveValues),
  z.enum(TheurgeEightValues),
  z.enum(PhilodoxTwoValues),
  z.enum(PhilodoxFiveValues),
  z.enum(PhilodoxEightValues),
  z.enum(GalliardTwoValues),
  z.enum(GalliardFiveValues),
  z.enum(GalliardEightValues),
  z.enum(AhrounTwoValues),
  z.enum(AhrounFiveValues),
  z.enum(AhrounEightValues),
  z.enum(BlackFuriesThreeValues),
  z.enum(BlackFuriesSixValues),
  z.enum(BlackFuriesNineValues),
  z.enum(BoneGnawersThreeValues),
  z.enum(BoneGnawersSixValues),
  z.enum(BoneGnawersNineValues),
  z.enum(ChildrenOfGaiaThreeValues),
  z.enum(ChildrenOfGaiaSixValues),
  z.enum(ChildrenOfGaiaNineValues),
  z.enum(GalestalkersThreeValues),
  z.enum(GalestalkersSixValues),
  z.enum(GalestalkersNineValues),
  z.enum(GhostCouncilThreeValues),
  z.enum(GhostCouncilSixValues),
  z.enum(GhostCouncilNineValues),
  z.enum(GlassWalkersThreeValues),
  z.enum(GlassWalkersSixValues),
  z.enum(GlassWalkersNineValues),
  z.enum(HartWardensThreeValues),
  z.enum(HartWardensSixValues),
  z.enum(HartWardensNineValues),
  z.enum(RedTalonsThreeValues),
  z.enum(RedTalonsSixValues),
  z.enum(RedTalonsNineValues),
  z.enum(ShadowLordsThreeValues),
  z.enum(ShadowLordsSixValues),
  z.enum(ShadowLordsNineValues),
  z.enum(SilentStridersThreeValues),
  z.enum(SilentStridersSixValues),
  z.enum(SilentStridersNineValues),
  z.enum(SilverFangsThreeValues),
  z.enum(SilverFangsSixValues),
  z.enum(SilverFangsNineValues),
]);

// -----------------------------------------------------------------------------
// Werewolf rites
// -----------------------------------------------------------------------------

export const RitesCommonSchema = z.enum(RitesCommonValues);

export const RitesSocialSchema = z.enum(RitesSocialValues);

export const RitesSchema = z.union([
  RitesCommonSchema,
  RitesSocialSchema,
]);

// -----------------------------------------------------------------------------
// Reusable structures
// -----------------------------------------------------------------------------

export const DamageSchema = z.object({
  superficial: z.number(),
  aggravated: z.number(),
  penalty: z.number(),
});

export const AttributesSchema = z.object({
  physical: z.object({
    strength: z.number(),
    dexterity: z.number(),
    stamina: z.number(),
  }),
  social: z.object({
    charisma: z.number(),
    manipulation: z.number(),
    composure: z.number(),
  }),
  mental: z.object({
    intelligence: z.number(),
    wits: z.number(),
    resolve: z.number(),
  }),
});

export const SkillsSchema = z.object({
  physical: z.record(PhysicalSkillSchema, z.number()),
  social: z.record(SocialSkillSchema, z.number()),
  mental: z.record(MentalSkillSchema, z.number()),
});

export const DisciplinesSchema = z.object({
  animalism: z.array(AnimalismSchema).optional(),
  auspex: z.array(AuspexSchema).optional(),
  dominate: z.array(DominateSchema).optional(),
  bloodSorcery: z.array(BloodSorcerySchema).optional(),
  fortitude: z.array(FortitudeSchema).optional(),
  protean: z.array(ProteanSchema).optional(),
  obfuscate: z.array(ObfuscateSchema).optional(),
  oblivion: z.array(OblivionSchema).optional(),
  potence: z.array(PotenceSchema).optional(),
  presence: z.array(PresenceSchema).optional(),
  celerity: z.array(CeleritySchema).optional(),
  rituals: z.array(RitualsSchema).optional(),
  thinBloodAlchemy: z.array(ThinBloodAlchemySchema).optional(),
});

// -----------------------------------------------------------------------------
// Complete Character
// -----------------------------------------------------------------------------

export const CharacterSchema = z.object({
  id: z.string(),
  timestamp: z.number(),
  details: z.string(),
  image: z.string(),
  name: z.string(),
  player: z.string(),
  playerId: z.string(),
  owner: z.string().nullable(),

  mode: CharacterModeSchema,
  kind: CharacterKindSchema,

  attributes: AttributesSchema,
  skills: SkillsSchema,

  health: DamageSchema.extend({
    start: z.number(),
  }),

  willpower: DamageSchema,

  experience: z.object({
    total: z.number(),
    spent: z.number(),
  }),

  specialties: z.partialRecord(
    SkillSchema,
    z.array(z.string()),
  ),

  advantages: z.record(z.string(), z.number()),
  flaws: z.record(z.string(), z.number()),

  hungerOrRage: z.number(),
  resonance: z.string(),
  ambition: z.string(),
  desire: z.string(),
  predator: z.string(),
  clan: z.string(),
  generation: z.number(),

  humanity: z.object({
    total: z.number(),
    stains: z.number(),
  }),

  bloodPotency: z.number(),
  disciplines: DisciplinesSchema,

  auspice: z.string(),
  tribe: z.string(),

  renown: z.object({
    glory: z.number(),
    honor: z.number(),
    wisdom: z.number(),
  }),

  harano: z.number(),
  hauglosk: z.number(),

  gifts: z.partialRecord(GiftsSchema, z.number()),
  rites: z.array(RitesSchema),
}) satisfies z.ZodType<Character>;

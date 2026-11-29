import { Character } from "./character.ts";

export type CharactersSubscribe = {
  subscribe?: string[];
  unsubscribe?: string[];
  sync?: boolean;
};

export type CharacterUpdate = {
  character?: Character;
  remove?: string;
};

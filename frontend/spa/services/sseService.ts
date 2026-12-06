import { Character } from "../../../character.ts";
import { CharacterApi } from "../../../characterApi.ts";
import type { CharacterUpdate } from "../../../sseTypes.ts";
import { myId } from "./preferencesService.ts";
import {
  saveCharacter,
  storage,
  treatCharacterUpdate,
} from "../../storage/mod.ts";
import { clockAdjust } from "../../../timestamp.ts";

type CharacterUpdateCallback = (update: CharacterUpdate) => void;

let characterUpdateCallback:
  | CharacterUpdateCallback
  | undefined;

await clockAdjust();

export const characterApi = new CharacterApi("", myId, {
  subscribe: (await storage.instance.characters.all()).map((character) =>
    character.id
  ),
}, async (update) => {
  console.log("Event received:", update);

  await treatCharacterUpdate(update);

  if (characterUpdateCallback) {
    characterUpdateCallback(update);
  }
}, (event) => console.error("SSE error:", event));

export function observeCharacterUpdate(
  callback: CharacterUpdateCallback,
) {
  characterUpdateCallback = callback;
}

export async function sendCharacterUpdate(character: Character) {
  saveCharacter(character);
  await characterApi.sendUpdate(character);
}

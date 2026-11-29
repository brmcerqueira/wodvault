import { Character } from "../character.ts";
import { CharacterEvents } from "../characterEvents.ts";
import config from "./config/mod.ts";
import { logger } from "./logger.ts";
import { allCharacters, myId, saveCharacter } from "./persistence.ts";

export const characterEvents = new CharacterEvents(myId, {
  subscribe: Object.keys(await allCharacters()),
}, async (update) => {
  logger.info(
    "Event received %v",
    JSON.stringify(update),
  );

  const characters = await allCharacters();

  if (update.character) {
    if (characters[update.character.id]) {
      const character = characters[update.character.id];
      if (character.timestamp < update.character.timestamp) {
        await saveCharacter(update.character);
      } else {
        logger.info(
          "The character has already been updated: %v",
          JSON.stringify(character),
        );
      }
    } else {
      await saveCharacter(update.character);
    }
  }
}, config.sseHost);

export async function sendCharacterUpdate(character: Character) {
  await saveCharacter(character);
  await characterEvents.sendUpdate(character);
}

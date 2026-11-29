import { Interaction, InteractionResponseType } from "harmony";
import {
  autocompleteCharacters,
  colors,
  host,
  InteractionResponseError,
} from "../utils.ts";
import { locale } from "../i18n/locale.ts";
import {
  getCharacter,
  getStorytellerId,
  removeCharacter,
} from "../persistence.ts";

export async function removeCharacterSolver(
  interaction: Interaction,
  input: {
    character: {
      value?: string;
      focused: boolean;
    };
  },
) {
  const storytellerId = await getStorytellerId();
  if (storytellerId != interaction.user.id) {
    throw new InteractionResponseError(
      locale.unauthorized,
      input.character.focused,
    );
  }

  if (input.character.focused) {
    await autocompleteCharacters(interaction, input.character.value);
  } else {
    const character = await getCharacter(input.character.value!);

    await removeCharacter(input.character.value!);

    await interaction.respond({
      type: InteractionResponseType.CHANNEL_MESSAGE_WITH_SOURCE,
      embeds: [{
        title: locale.storytellerRemoveCharacter,
        color: colors.gray,
        fields: [{
          name: locale.character,
          value: character!.name,
          inline: true,
        }],
        thumbnail: {
          url: host(character!.image),
        },
      }],
    });
  }
}

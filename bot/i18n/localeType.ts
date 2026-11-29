type CommandOption = {
  name: string;
  description: string;
};

export type LocaleType = {
  unauthorized: string;
  characterNotFound: string;
  rollExecuted: string;
  reRollHelperText: string;
  character: string;
  modifier: string;
  status: string;
  successes: string;
  difficulty: string;
  dices: string;
  messyCritical: string;
  regularCritical: string;
  success: string;
  failure: string;
  bestialFailure: string;
  rollChannel: string;
  characterCheck: string;
  characterCheckFailed: string;
  shortcutComposeWithoutDescription: string;
  dicePool: string;
  storyteller: string;
  storytellerUpdate: string;
  storytellerSetCharacterToUser: string;
  storytellerSetCurrentCharacter: string;
  storytellerRemoveCharacter: string;
  storytellerChangeDifficulty: string;
  storytellerChangeModifier: string;
  storytellerChangeHostId: string;
  storytellerChangeRollChannel: string;
  storytellerClearRollChannel: string;
  storytellerClearCurrentCharacter: string;
  storytellerImportCharacter: string;
  storytellerImportCharacterNotFound: string;
  hostId: string;
  notFound: string;
  commands: {
    check: {
      dices: CommandOption;
    } & CommandOption;
    roll: {
      dices: CommandOption;
      hunger: CommandOption;
      difficulty: CommandOption;
      descriptionField: CommandOption;
    } & CommandOption;
    dicePool: {
      nameField: CommandOption;
    } & CommandOption;
    compose: {
      attribute: CommandOption;
      secondaryAttribute: CommandOption;
      skillPhysical: CommandOption;
      skillSocial: CommandOption;
      skillMental: CommandOption;
      discipline: CommandOption;
      renown: CommandOption;
      difficulty: CommandOption;
      modifier: CommandOption;
      descriptionField: CommandOption;
    } & CommandOption;
    shortcut: CommandOption;
    storyteller: {
      character: {
        clearCurrentCharacter: CommandOption;
        setCurrentCharacter: {
          character: CommandOption;
        } & CommandOption;
        setCharacterToUser: {
          player: CommandOption;
          character: CommandOption;
        } & CommandOption;
        removeCharacter: {
          character: CommandOption;
        } & CommandOption;
        importCharacter: {
          code: CommandOption;
          player: CommandOption;
        } & CommandOption;
      } & CommandOption;
      rollChannel: {
        clear: CommandOption;
        channel: {
          value: CommandOption;
        } & CommandOption;
      } & CommandOption;
      setStoryteller: {
        user: CommandOption;
      } & CommandOption;
      setDifficulty: {
        value: CommandOption;
      } & CommandOption;
      setModifier: {
        value: CommandOption;
      } & CommandOption;
      overlayCss: {
        hide: CommandOption;
      } & CommandOption;
    } & CommandOption;
  };
  dicePools: string[];
};

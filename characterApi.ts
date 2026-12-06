import { Character } from "./character.ts";
import { CharactersSubscribe, CharacterUpdate } from "./sseTypes.ts";

export class CharacterApi {
  private headers: HeadersInit;
  constructor(
    private host: string,
    private id: string,
    initSubscribe: CharactersSubscribe,
    onCharacterUpdate: (update: CharacterUpdate) => Promise<void> | void,
    onError: (event: Event) => void,
  ) {
    const connection = new EventSource(
      `${this.host}/api/events/${id}`,
    );

    connection.onopen = () => {
      this.subscribe({ ...initSubscribe, sync: true });
    };

    connection.onmessage = (event) => {
      onCharacterUpdate(JSON.parse(event.data) as CharacterUpdate);
    };

    connection.onerror = (event) => {
      onError(event);
    };

    this.headers = {
      "Content-Type": "application/json",
    };
  }

  public async subscribe(data: CharactersSubscribe) {
    await fetch(
      `${this.host}/api/events/${this.id}/subscribe`,
      {
        method: "PUT",
        body: JSON.stringify(data),
        headers: this.headers,
      },
    );
  }

  public async sendUpdate(character: Character) {
    await fetch(
      `${this.host}/api/character/${this.id}`,
      {
        method: "PUT",
        body: JSON.stringify(character),
        headers: this.headers,
      },
    );
  }

  public async getCharacter(id: string): Promise<Character | undefined> {
    const response = await fetch(
      `${this.host}/api/character/${id}`,
      {
        method: "GET",
        headers: this.headers,
      },
    );

    return response.ok ? await response.json() : undefined;
  }
}

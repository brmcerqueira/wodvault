import type { Context } from "hono";
import { Character } from "../../character.ts";
import type { Bindings } from "../bindings.ts";
import { characterKey } from "../characterKey.ts";
import { getCharacterStub } from "../do/mod.ts";
import type { Input } from "../input.ts";

export async function put(
  context: Context<Bindings, "/:key", Input<Character>>,
): Promise<Response> {
  const key = context.req.param("key")!;
  const character = context.req.valid("json");

  await context.env.STORAGE.put(
    characterKey(character.id),
    JSON.stringify(character),
  );

  const stub = getCharacterStub(context.env, character.id);

  await stub.notify({ character }, key);

  return context.json(null, 200);
}

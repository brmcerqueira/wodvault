import type { Context } from "hono";
import type { CharactersSubscribe } from "../../sseTypes.ts";
import type { Bindings } from "../bindings.ts";
import { characterKey } from "../characterKey.ts";
import { getCharacterStub, getConnectionStub } from "../do/mod.ts";
import { Input } from "../input.ts";

export async function subscribe(
  context: Context<Bindings, "/:key/subscribe", Input<CharactersSubscribe>>,
): Promise<Response> {
  const key = context.req.param("key")!;
  const body = context.req.valid("json");

  if (body.subscribe) {
    for (const id of body.subscribe) {
      const stub = getCharacterStub(context.env, id);
      await stub.subscribe(key);
      if (body.sync) {
        const value = await context.env.STORAGE.get(
          characterKey(id),
        );

        if (value) {
          const stub = getConnectionStub(context.env, key);
          await stub.sendCharacterUpdate(
            { character: JSON.parse(value) },
            true,
          );
        }
      }
    }
  }

  if (body.unsubscribe) {
    for (const id of body.unsubscribe) {
      const stub = getCharacterStub(context.env, id);
      await stub.unsubscribe(key);
    }
  }

  return context.json(null, 200);
}

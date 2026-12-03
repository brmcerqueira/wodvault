import type { Context } from "hono";
import { Subscription } from "webpush";
import type { Bindings } from "../bindings.ts";
import { getConnectionStub } from "../do/mod.ts";
import { Input } from "../input.ts";

export async function webPushSubscription(
  context: Context<Bindings, "/:key/subscribe", Input<Subscription>>,
): Promise<Response> {
  const stub = getConnectionStub(context.env, context.req.param("key")!);

  await stub.webPushSubscription(context.req.valid("json"));

  return context.json(null, 200);
}

import { Hono } from "hono";
import { zValidator } from "hono/zod-validator";
import { Bindings } from "../bindings.ts";
import { CharactersSubscribeSchema } from "../schemas/charactersSubscribeSchema.ts";
import { get } from "./get.ts";
import { subscribe } from "./subscribe.ts";
import { webPushSubscription } from "./webPushSubscription.ts";
import { SubscriptionSchema } from "../schemas/subscriptionSchema.ts";

const app = new Hono<Bindings>();

app.get("/:key", get);

app.put(
  "/:key/subscribe",
  zValidator("json", CharactersSubscribeSchema),
  subscribe,
);

app.put(
  "/:key/web/push/subscription",
  zValidator("json", SubscriptionSchema),
  webPushSubscription,
);

export default app;

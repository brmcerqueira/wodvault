import type { Subscription } from "webpush";
import { z } from "zod";

export const SubscriptionSchema = z.object({
  endpoint: z.url(),
  keys: z.object({
    p256dh: z.string(),
    auth: z.string(),
  }),
}) satisfies z.ZodType<Subscription>;

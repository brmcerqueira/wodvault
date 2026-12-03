import { z } from "zod";
import { CharactersSubscribe } from "../../sseTypes.ts";

export const CharactersSubscribeSchema = z.object({
  subscribe: z.array(z.string()).optional(),
  unsubscribe: z.array(z.string()).optional(),
  sync: z.boolean().optional(),
}) satisfies z.ZodType<CharactersSubscribe>;

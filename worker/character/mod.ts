import { Hono } from "hono";
import { zValidator } from "hono/zod-validator";
import { Bindings } from "../bindings.ts";
import { CharacterSchema } from "../schemas/characterSchema.ts";
import { get } from "./get.ts";
import { put } from "./put.ts";
import { shared } from "./shared.tsx";

const app = new Hono<Bindings>();

app.get("/:key", get);

app.put("/:key", zValidator("json", CharacterSchema), put);

app.get("/shared/:key", shared);

export default app;

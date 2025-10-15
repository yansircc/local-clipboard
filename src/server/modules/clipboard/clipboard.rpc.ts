import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import type { BaseContext } from "@/server/lib/worker-types";
import {
	createClipboard,
	deleteClipboard,
	getAllClipboard,
	getClipboardById,
	updateClipboard,
} from "./clipboard.handlers";
import { insertClipboardSchema } from "./clipboard.schema";

export const clipboardRpcRoutes = new Hono<BaseContext>()
	.get("/", async (c) => {
		const result = await getAllClipboard(c);
		return c.json(result.data);
	})
	.get("/:id", async (c) => {
		const result = await getClipboardById(c, {
			params: { id: Number(c.req.param("id")) },
		});
		return c.json(result.data);
	})
	.post("/", zValidator("json", insertClipboardSchema), async (c) => {
		const result = await createClipboard(c, { body: c.req.valid("json") });
		return c.json(result.data);
	})
	.put(
		"/:id",
		zValidator("json", insertClipboardSchema.partial()),
		async (c) => {
			const result = await updateClipboard(c, {
				params: { id: Number(c.req.param("id")) },
				body: c.req.valid("json"),
			});
			return c.json(result.data);
		},
	)
	.delete("/:id", async (c) => {
		const result = await deleteClipboard(c, {
			params: { id: Number(c.req.param("id")) },
		});
		return c.json(result.data);
	});

export type ClipboardRpcType = typeof clipboardRpcRoutes;

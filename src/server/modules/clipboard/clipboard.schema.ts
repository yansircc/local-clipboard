import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";
import { clipboard } from "./clipboard.table";

// ID validation for params
export const clipboardIdSchema = z.coerce
	.number()
	.int()
	.positive()
	.describe("Clipboard ID");

// Content validation
export const clipboardContentSchema = z
	.string()
	.min(1, "Content cannot be empty")
	.max(10000, "Content is too long")
	.describe("Clipboard content");

// Zod schemas for validation
export const insertClipboardSchema = createInsertSchema(clipboard, {
	content: clipboardContentSchema,
});

export const selectClipboardSchema = createSelectSchema(clipboard, {
	id: clipboardIdSchema,
	content: clipboardContentSchema,
	createdAt: z.string(),
	updatedAt: z.string(),
});

// Type exports
export type InsertClipboard = z.infer<typeof insertClipboardSchema>;
export type SelectClipboard = z.infer<typeof selectClipboardSchema>;
export type ClipboardId = z.infer<typeof clipboardIdSchema>;

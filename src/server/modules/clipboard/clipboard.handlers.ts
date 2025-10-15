import { eq, type InferSelectModel } from "drizzle-orm";
import { HTTPException } from "hono/http-exception";
import { StatusCodes } from "http-status-codes";
import type { HandlerResult } from "@/server/core/api-builder";
import type { BaseContext } from "@/server/lib/worker-types";
import type {
	ClipboardId,
	InsertClipboard,
	SelectClipboard,
} from "./clipboard.schema";
import { clipboard } from "./clipboard.table";

// Use Drizzle's inferred type directly
type ClipboardRecord = InferSelectModel<typeof clipboard>;

// Helper to convert Date to ISO string for API responses
function serializeClipboard(item: ClipboardRecord): SelectClipboard {
	return {
		...item,
		createdAt: item.createdAt.toISOString() as any, // Convert string to expected Date type
		updatedAt: item.updatedAt.toISOString() as any, // Convert string to expected Date type
	};
}

// Simple context type that matches both Hono Context and our needs
type SimpleContext = {
	get(key: "db"): BaseContext["Variables"]["db"];
};

export const getAllClipboard = async (
	c: SimpleContext,
): Promise<HandlerResult<{ items: SelectClipboard[] }>> => {
	const db = c.get("db");

	const items = await db
		.select()
		.from(clipboard)
		.orderBy(() => clipboard.id); // Show oldest first

	return {
		data: { items: items.map(serializeClipboard) },
		status: StatusCodes.OK,
	};
};

export const getClipboardById = async (
	c: SimpleContext,
	input: { params?: { id: ClipboardId } },
): Promise<HandlerResult<{ item: SelectClipboard }>> => {
	const db = c.get("db");
	const id = input.params?.id;

	if (!id) {
		throw new HTTPException(StatusCodes.BAD_REQUEST, {
			message: "ID parameter is required",
		});
	}

	const [item] = await db
		.select()
		.from(clipboard)
		.where(eq(clipboard.id, id))
		.limit(1);

	if (!item) {
		throw new HTTPException(StatusCodes.NOT_FOUND, {
			message: `Clipboard item with id ${id} not found`,
		});
	}

	return {
		data: { item: serializeClipboard(item) },
		status: StatusCodes.OK,
	};
};

export const createClipboard = async (
	c: SimpleContext,
	input: { body?: InsertClipboard },
): Promise<HandlerResult<{ item: SelectClipboard }>> => {
	const db = c.get("db");
	const data = input.body;

	if (!data) {
		throw new HTTPException(StatusCodes.BAD_REQUEST, {
			message: "Request body is required",
		});
	}

	const [newItem] = await db.insert(clipboard).values(data).returning();

	return {
		data: { item: serializeClipboard(newItem) },
		status: StatusCodes.CREATED,
	};
};

export const updateClipboard = async (
	c: SimpleContext,
	input: { params?: { id: ClipboardId }; body?: Partial<InsertClipboard> },
): Promise<HandlerResult<{ item: SelectClipboard }>> => {
	const db = c.get("db");
	const id = input.params?.id;
	const data = input.body;

	if (!id) {
		throw new HTTPException(StatusCodes.BAD_REQUEST, {
			message: "ID parameter is required",
		});
	}

	if (!data) {
		throw new HTTPException(StatusCodes.BAD_REQUEST, {
			message: "Request body is required",
		});
	}

	// Check if exists
	const [existing] = await db
		.select()
		.from(clipboard)
		.where(eq(clipboard.id, id))
		.limit(1);

	if (!existing) {
		throw new HTTPException(StatusCodes.NOT_FOUND, {
			message: `Clipboard item with id ${id} not found`,
		});
	}

	const [updatedItem] = await db
		.update(clipboard)
		.set({
			...data,
			updatedAt: new Date(),
		})
		.where(eq(clipboard.id, id))
		.returning();

	return {
		data: { item: serializeClipboard(updatedItem) },
		status: StatusCodes.OK,
	};
};

export const deleteClipboard = async (
	c: SimpleContext,
	input: { params?: { id: ClipboardId } },
): Promise<HandlerResult<{ item: SelectClipboard } | null>> => {
	const db = c.get("db");
	const id = input.params?.id;

	if (!id) {
		throw new HTTPException(StatusCodes.BAD_REQUEST, {
			message: "ID parameter is required",
		});
	}

	// Check if exists
	const [existing] = await db
		.select()
		.from(clipboard)
		.where(eq(clipboard.id, id))
		.limit(1);

	if (!existing) {
		throw new HTTPException(StatusCodes.NOT_FOUND, {
			message: `Clipboard item with id ${id} not found`,
		});
	}

	const [deletedItem] = await db
		.delete(clipboard)
		.where(eq(clipboard.id, id))
		.returning();

	return {
		data: { item: serializeClipboard(deletedItem) },
		status: StatusCodes.NO_CONTENT,
	};
};

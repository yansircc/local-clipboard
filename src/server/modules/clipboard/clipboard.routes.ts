import { StatusCodes } from "http-status-codes";
import { APIBuilder } from "@/server/core/api-builder";
import { database } from "@/server/middleware/database";
import {
	createClipboard,
	deleteClipboard,
	getAllClipboard,
	getClipboardById,
	updateClipboard,
} from "./clipboard.handlers";
import {
	clipboardIdSchema,
	insertClipboardSchema,
	selectClipboardSchema,
} from "./clipboard.schema";

export const createClipboardModule = () => {
	const builder = new APIBuilder({
		middleware: [database()],
	});

	// Get all clipboard items
	builder
		.get("/", getAllClipboard)
		.summary("Get all clipboard items")
		.description("Retrieves a list of all clipboard items")
		.tags("Clipboard")
		.response(StatusCodes.OK, {
			description: "Clipboard items retrieved successfully",
			schema: { items: [selectClipboardSchema] },
		});

	// Get clipboard item by ID
	builder
		.get("/:id", getClipboardById)
		.summary("Get clipboard item by ID")
		.description("Retrieves a specific clipboard item by its ID")
		.tags("Clipboard")
		.params({ id: clipboardIdSchema })
		.response(StatusCodes.OK, {
			description: "Clipboard item retrieved successfully",
			schema: { item: selectClipboardSchema },
		})
		.response(StatusCodes.NOT_FOUND, {
			description: "Clipboard item not found",
		});

	// Create new clipboard item
	builder
		.post("/", createClipboard)
		.summary("Create new clipboard item")
		.description("Creates a new clipboard item with the provided content")
		.tags("Clipboard")
		.body(insertClipboardSchema)
		.response(StatusCodes.CREATED, {
			description: "Clipboard item created successfully",
			schema: { item: selectClipboardSchema },
		})
		.response(StatusCodes.BAD_REQUEST, {
			description: "Invalid request data",
		});

	// Update clipboard item
	builder
		.put("/:id", updateClipboard)
		.summary("Update clipboard item")
		.description("Updates an existing clipboard item")
		.tags("Clipboard")
		.params({ id: clipboardIdSchema })
		.body(insertClipboardSchema.partial())
		.response(StatusCodes.OK, {
			description: "Clipboard item updated successfully",
			schema: { item: selectClipboardSchema },
		})
		.response(StatusCodes.NOT_FOUND, {
			description: "Clipboard item not found",
		});

	// Delete clipboard item
	builder
		.delete("/:id", deleteClipboard)
		.summary("Delete clipboard item")
		.description("Deletes a clipboard item by ID")
		.tags("Clipboard")
		.params({ id: clipboardIdSchema })
		.response(StatusCodes.NO_CONTENT, {
			description: "Clipboard item deleted successfully",
		})
		.response(StatusCodes.NOT_FOUND, {
			description: "Clipboard item not found",
		});

	return builder;
};

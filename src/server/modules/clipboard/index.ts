import type { ModuleDefinition } from "@/server/core/module-loader";
import { createClipboardModule } from "./clipboard.routes";
import { clipboard } from "./clipboard.table";

// Export public APIs
export * from "./clipboard.schema";
export { clipboard } from "./clipboard.table";

// Module definition
const clipboardModule: ModuleDefinition = {
	name: "clipboard",
	basePath: "/clipboard",
	createModule: createClipboardModule,
	metadata: {
		version: "1.0.0",
		tags: ["Clipboard"],
		security: ["public"],
	},
	tables: {
		clipboard,
	},
};

export default clipboardModule;
export type { ClipboardRpcType } from "./clipboard.rpc";
export { clipboardRpcRoutes } from "./clipboard.rpc";

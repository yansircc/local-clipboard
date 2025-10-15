import { createFileRoute } from "@tanstack/react-router";
import { ClipboardError } from "@/client/components/clipboard/clipboard-error";
import { ClipboardForm } from "@/client/components/clipboard/clipboard-form";
import { ClipboardList } from "@/client/components/clipboard/clipboard-list";
import { ClipboardLoading } from "@/client/components/clipboard/clipboard-loading";
import { useClipboardOperations } from "@/client/hooks/use-clipboard-operations";
import { cn, colors, layout, spacing, text } from "@/client/lib/design";
import { apiClient } from "@/generated/rpc-client";

export const Route = createFileRoute("/")({
	// Load clipboard data before rendering the page
	loader: async () => {
		const res = await apiClient.clipboard.$get();
		if (!res.ok) {
			throw new Error(`Failed to load clipboard items: ${res.status}`);
		}
		const data = await res.json();
		// Convert date strings back to Date objects for frontend compatibility
		return data.items.map((item: any) => ({
			...item,
			createdAt: new Date(item.createdAt),
			updatedAt: new Date(item.updatedAt),
		}));
	},
	// Display while data is loading
	pendingComponent: ClipboardLoading,
	// Display when error occurs
	errorComponent: ClipboardError,
	// Main component
	component: HomePage,
});

function HomePage() {
	const items = Route.useLoaderData();
	const {
		error,
		operations,
		createClipboard,
		updateClipboard,
		deleteClipboard,
	} = useClipboardOperations();

	return (
		<div className={spacing.page}>
			<div className={cn(layout.narrow, "space-y-12")}>
				{/* Header and Create Form */}
				<section>
					<h1 className={cn(text.h1, colors.text.primary, "mb-8")}>
						Temporary Clipboard
					</h1>
					<ClipboardForm
						onSubmit={createClipboard}
						isCreating={operations.creating}
					/>
				</section>

				{/* Error Display */}
				{error && (
					<div className="rounded-lg border border-red-200 bg-red-50 p-4">
						<p className={cn(text.base, "text-red-800")}>
							<strong>Error:</strong> {error}
						</p>
					</div>
				)}

				{/* Clipboard List */}
				<ClipboardList
					items={items}
					onUpdate={updateClipboard}
					onDelete={deleteClipboard}
					updatingIds={operations.updating}
					deletingIds={operations.deleting}
				/>
			</div>
		</div>
	);
}

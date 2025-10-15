import { cn, colors, divider, text } from "@/client/lib/design";
import type { SelectClipboard } from "@/server/modules/clipboard/clipboard.schema";
import { ClipboardItem } from "./clipboard-item";

interface ClipboardListProps {
	items: SelectClipboard[];
	onUpdate: (item: SelectClipboard) => void;
	onDelete: (id: number) => void;
	updatingIds: Set<number>;
	deletingIds: Set<number>;
}

export function ClipboardList({
	items,
	onUpdate,
	onDelete,
	updatingIds,
	deletingIds,
}: ClipboardListProps) {
	if (items.length === 0) {
		return (
			<section className={cn(divider.section)}>
				<p className={cn(text.base, colors.text.muted)}>
					No clipboard items yet. Add one above to get started.
				</p>
			</section>
		);
	}

	return (
		<section className={cn(divider.section)}>
			<ul className="space-y-0">
				{items.map((item) => (
					<ClipboardItem
						key={item.id}
						item={item}
						onUpdate={onUpdate}
						onDelete={onDelete}
						isUpdating={updatingIds.has(item.id)}
						isDeleting={deletingIds.has(item.id)}
					/>
				))}
			</ul>
		</section>
	);
}

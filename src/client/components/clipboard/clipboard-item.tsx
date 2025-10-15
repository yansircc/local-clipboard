import { Copy, Edit2, Save, Trash2, X } from "lucide-react";
import { useState } from "react";
import {
	cn,
	colors,
	divider,
	focus,
	interactive,
	states,
	text,
} from "@/client/lib/design";
import type { SelectClipboard } from "@/server/modules/clipboard/clipboard.schema";

interface ClipboardItemProps {
	item: SelectClipboard;
	onUpdate: (item: SelectClipboard) => void;
	onDelete: (id: number) => void;
	isUpdating: boolean;
	isDeleting: boolean;
}

export function ClipboardItem({
	item,
	onUpdate,
	onDelete,
	isUpdating,
	isDeleting,
}: ClipboardItemProps) {
	const [isEditing, setIsEditing] = useState(false);
	const [editContent, setEditContent] = useState(item.content);
	const [copied, setCopied] = useState(false);

	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(item.content);
			setCopied(true);
			setTimeout(() => setCopied(false), 2000);
		} catch (err) {
			console.error("Failed to copy:", err);
		}
	};

	const handleSave = async () => {
		if (editContent.trim() && editContent !== item.content) {
			await onUpdate({ ...item, content: editContent });
		}
		setIsEditing(false);
	};

	const handleCancel = () => {
		setEditContent(item.content);
		setIsEditing(false);
	};

	const handleDelete = async () => {
		await onDelete(item.id);
	};

	return (
		<li className={cn(divider.medium, "group py-4")}>
			<div className="flex items-start gap-4">
				{/* Content */}
				<div className="min-w-0 flex-1">
					{isEditing ? (
						<textarea
							value={editContent}
							onChange={(e) => setEditContent(e.target.value)}
							className={cn(
								"min-h-[100px] resize-y rounded-md border border-gray-200 px-3 py-2",
								"w-full focus:outline-none focus:ring-1 focus:ring-gray-900 focus:ring-offset-2",
							)}
							disabled={isUpdating}
						/>
					) : (
						<div className={cn(colors.bg.secondary, "rounded-md p-3")}>
							<pre className={cn(text.base, "whitespace-pre-wrap break-words")}>
								{item.content}
							</pre>
						</div>
					)}

					{/* Timestamp */}
					<div className="mt-2">
						<p className={cn(text.small, text.muted)}>
							{new Date(item.createdAt).toLocaleString()}
						</p>
					</div>
				</div>

				{/* Actions */}
				<div
					className={cn(
						"flex items-center gap-2 opacity-0 transition-opacity group-hover:opacity-100",
						interactive.base,
					)}
				>
					{isEditing ? (
						<>
							<button
								type="button"
								onClick={handleSave}
								disabled={isUpdating || !editContent.trim()}
								className={cn(
									interactive.button.primary,
									"px-3 py-1 text-sm",
									focus,
									(isUpdating || !editContent.trim()) && states.disabled,
								)}
								title="Save"
							>
								<Save className="h-4 w-4" />
							</button>
							<button
								type="button"
								onClick={handleCancel}
								disabled={isUpdating}
								className={cn(
									interactive.button.ghost,
									"px-3 py-1",
									focus,
									isUpdating && states.disabled,
								)}
								title="Cancel"
							>
								<X className="h-4 w-4" />
							</button>
						</>
					) : (
						<>
							<button
								type="button"
								onClick={handleCopy}
								disabled={isDeleting}
								className={cn(
									interactive.button.ghost,
									"px-3 py-1",
									copied ? "text-green-600" : colors.text.secondary,
									focus,
									isDeleting && states.disabled,
								)}
								title={copied ? "Copied!" : "Copy to clipboard"}
							>
								<Copy className="h-4 w-4" />
							</button>
							<button
								type="button"
								onClick={() => setIsEditing(true)}
								disabled={isDeleting}
								className={cn(
									interactive.button.ghost,
									"px-3 py-1",
									colors.text.secondary,
									focus,
									isDeleting && states.disabled,
								)}
								title="Edit"
							>
								<Edit2 className="h-4 w-4" />
							</button>
							<button
								type="button"
								onClick={handleDelete}
								disabled={isDeleting}
								className={cn(
									interactive.button.danger,
									"px-3 py-1",
									focus,
									isDeleting && states.disabled,
								)}
								title="Delete"
							>
								<Trash2 className="h-4 w-4" />
							</button>
						</>
					)}
				</div>
			</div>

			{/* Status indicators */}
			{isUpdating && (
				<div className="mt-2">
					<span className={cn(text.small, text.muted)}>Updating...</span>
				</div>
			)}
			{isDeleting && (
				<div className="mt-2">
					<span className={cn(text.small, text.error)}>Deleting...</span>
				</div>
			)}
		</li>
	);
}

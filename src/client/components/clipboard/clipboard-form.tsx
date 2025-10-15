import { useState } from "react";
import { cn, focus, form, interactive, states } from "@/client/lib/design";

interface ClipboardFormProps {
	onSubmit: (content: string) => Promise<boolean>;
	isCreating: boolean;
}

export function ClipboardForm({ onSubmit, isCreating }: ClipboardFormProps) {
	const [content, setContent] = useState("");

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!content.trim()) return;

		const success = await onSubmit(content);
		if (success) {
			setContent("");
		}
	};

	return (
		<form onSubmit={handleSubmit} className="space-y-6">
			<textarea
				value={content}
				onChange={(e) => setContent(e.target.value)}
				placeholder="Enter text to save to clipboard..."
				rows={6}
				className={cn(form.input.base, focus, "min-h-[150px] resize-y")}
				disabled={isCreating}
			/>
			<button
				type="submit"
				disabled={!content.trim() || isCreating}
				className={cn(
					interactive.button.primary,
					focus,
					(!content.trim() || isCreating) && states.disabled,
				)}
			>
				{isCreating ? "Saving..." : "Save to Clipboard"}
			</button>
		</form>
	);
}

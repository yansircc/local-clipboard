import { cn, colors, text } from "@/client/lib/design";

export function ClipboardLoading() {
	return (
		<div className="animate-pulse space-y-4">
			<div className={cn(text.h1, colors.text.primary, "mb-8")}>
				Temporary Clipboard
			</div>
			<div className="space-y-6">
				<div className="h-32 rounded-lg bg-gray-200"></div>
				<div className="h-10 w-48 rounded-lg bg-gray-200"></div>
			</div>
			<div className="mt-8 space-y-4">
				<div className="h-20 rounded-lg bg-gray-200"></div>
				<div className="h-20 rounded-lg bg-gray-200"></div>
			</div>
		</div>
	);
}

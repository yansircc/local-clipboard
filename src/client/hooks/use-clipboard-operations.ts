import { useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { apiClient } from "@/generated/rpc-client";
import type { SelectClipboard } from "@/server/modules/clipboard/clipboard.schema";

export function useClipboardOperations() {
	const router = useRouter();
	const [error, setError] = useState<string | null>(null);
	const [operations, setOperations] = useState({
		creating: false,
		updating: new Set<number>(),
		deleting: new Set<number>(),
	});

	const createClipboard = async (content: string) => {
		setOperations((prev) => ({ ...prev, creating: true }));
		setError(null);

		try {
			const res = await apiClient.clipboard.$post({
				json: {
					content: content.trim(),
				},
			});

			if (!res.ok) {
				throw new Error(`Failed to create clipboard item: ${res.status}`);
			}

			// Invalidate router to refetch clipboard items
			await router.invalidate();
			return true;
		} catch (err) {
			setError(
				err instanceof Error ? err.message : "Failed to create clipboard item",
			);
			return false;
		} finally {
			setOperations((prev) => ({ ...prev, creating: false }));
		}
	};

	const updateClipboard = async (item: SelectClipboard) => {
		setOperations((prev) => ({
			...prev,
			updating: new Set([...prev.updating, item.id]),
		}));
		setError(null);

		try {
			const res = await apiClient.clipboard[":id"].$put({
				param: { id: item.id.toString() },
				json: {
					content: item.content.trim(),
				},
			});

			if (!res.ok) {
				throw new Error(`Failed to update clipboard item: ${res.status}`);
			}

			// Invalidate router to refetch clipboard items
			await router.invalidate();
		} catch (err) {
			setError(
				err instanceof Error ? err.message : "Failed to update clipboard item",
			);
		} finally {
			setOperations((prev) => {
				const newUpdating = new Set(prev.updating);
				newUpdating.delete(item.id);
				return { ...prev, updating: newUpdating };
			});
		}
	};

	const deleteClipboard = async (id: number) => {
		setOperations((prev) => ({
			...prev,
			deleting: new Set([...prev.deleting, id]),
		}));
		setError(null);

		try {
			const res = await apiClient.clipboard[":id"].$delete({
				param: { id: id.toString() },
			});

			if (!res.ok) {
				throw new Error(`Failed to delete clipboard item: ${res.status}`);
			}

			// Invalidate router to refetch clipboard items
			await router.invalidate();
		} catch (err) {
			setError(
				err instanceof Error ? err.message : "Failed to delete clipboard item",
			);
		} finally {
			setOperations((prev) => {
				const newDeleting = new Set(prev.deleting);
				newDeleting.delete(id);
				return { ...prev, deleting: newDeleting };
			});
		}
	};

	return {
		error,
		operations,
		createClipboard,
		updateClipboard,
		deleteClipboard,
	};
}

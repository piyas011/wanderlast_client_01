"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Trash2, AlertTriangle, Loader2 } from "lucide-react";
import { apiUrl } from "@/lib/api";

const DeleteDestinationDialog = ({ id }: { id: string }) => {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState("");

  const handleDeleteDestination = async () => {
    try {
      setIsDeleting(true);
      setError("");

      const res = await fetch(apiUrl(`destinations/${id}`), {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete destination.");
      }

      router.push("/destinations");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong!");
      setIsDeleting(false);
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <Button
            variant="outline"
            className="h-10 gap-2 rounded-lg border-red-200 bg-white px-4 font-medium text-red-600 shadow-sm transition-all hover:border-red-300 hover:bg-red-50 hover:text-red-700"
          >
            <Trash2 size={16} />
            Delete
          </Button>
        }
      />

      <AlertDialogContent className="max-w-105 rounded-2xl border-0 p-6 shadow-2xl">
        <AlertDialogHeader className="items-center text-center">
          <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-100">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
          </div>

          <AlertDialogTitle className="text-xl font-bold text-slate-900">
            Delete Destination?
          </AlertDialogTitle>

          <AlertDialogDescription className="max-w-77.5 text-sm leading-6 text-slate-500">
            Are you sure you want to delete this destination? This action cannot
            be undone and all related data may be lost.
          </AlertDialogDescription>
        </AlertDialogHeader>

        {error && (
          <p className="rounded-lg bg-red-50 p-3 text-center text-sm text-red-600">
            {error}
          </p>
        )}

        <AlertDialogFooter className="mt-4 flex-row gap-3 sm:justify-center">
          <AlertDialogCancel
            disabled={isDeleting}
            className="mt-0 h-11 flex-1 rounded-lg border-slate-200 font-medium text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            onClick={handleDeleteDestination}
            disabled={isDeleting}
            className="h-11 flex-1 rounded-lg bg-red-600 font-semibold text-white shadow-sm hover:bg-red-700"
          >
            {isDeleting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Deleting...
              </>
            ) : (
              <>
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </>
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteDestinationDialog;

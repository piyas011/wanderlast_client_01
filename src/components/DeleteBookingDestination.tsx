"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, Loader2 } from "lucide-react";
import { Button } from "./ui/button";
import { apiUrl } from "@/lib/api";

const DeleteBookingDestination = ({ id }: { id: string }) => {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteDestination = async () => {
    try {
      setIsDeleting(true);

      const res = await fetch(apiUrl(`my-booking/${id}`), {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete booking");
      }

      // Automatically refresh the current page
      router.refresh();
    } catch (error) {
      console.error("Delete error:", error);
      alert("Failed to delete booking!");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <Button
      onClick={handleDeleteDestination}
      variant="destructive"
      size="sm"
      disabled={isDeleting}
    >
      {isDeleting ? (
        <>
          <Loader2 size={16} className="animate-spin" />
          Deleting...
        </>
      ) : (
        <>
          <Trash2 size={16} />
          Delete
        </>
      )}
    </Button>
  );
};

export default DeleteBookingDestination;

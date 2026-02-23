"use client";

import { deletePost } from "@/app/admin/actions";

export function DeletePostButton({ postId }: { postId: string }) {
  return (
    <form action={deletePost.bind(null, postId)} className="inline">
      <button
        type="submit"
        className="text-sm text-red-600 hover:text-red-800"
        onClick={(e) => {
          if (!confirm("Delete this post?")) {
            e.preventDefault();
          }
        }}
      >
        Delete
      </button>
    </form>
  );
}

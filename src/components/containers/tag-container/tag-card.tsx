"use client";
import { getRecordId } from "@/utils";
import type { Tag } from "@/core/domain/models";
import { useActionState, useState } from "react";
import { initialTagFormState } from "./tag-form-types";
import { Pencil, Save, Trash2, X } from "lucide-react";
import { updateTagAction, deleteTagAction } from "@/actions/tag";

export default function TagCard({ tag }: { tag: Tag }) {
  const [isEditing, setIsEditing] = useState(false);

  const [updateState, updateFormAction, updatePending] = useActionState(
    updateTagAction,
    initialTagFormState,
  );

  const [deleteState, deleteFormAction, deletePending] = useActionState(
    deleteTagAction,
    initialTagFormState,
  );

  const tagId = getRecordId(tag);

  if (isEditing) {
    if (updateState.success) {
      setIsEditing(false);
    }

    return (
      <form
        action={updateFormAction}
        className="transition-all animate-fade-in flex flex-col space-y-2"
      >
        <input type="hidden" name="tagId" value={tagId} />
        <div className="flex space-x-2">
          <div className="flex flex-col gap-1">
            <label className="font-rubik text-xs" htmlFor={`title-${tagId}`}>
              Title
            </label>
            <input
              type="text"
              name="title"
              required
              maxLength={20}
              autoComplete="off"
              id={`title-${tagId}`}
              defaultValue={tag.title}
              className="p-2 border bg-neutral-100 border-neutral-200 rounded-sm text-sm outline-red-400 transition-all"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-rubik text-xs" htmlFor={`color-${tagId}`}>
              Color
            </label>
            <input
              required
              name="color"
              type="color"
              id={`color-${tagId}`}
              defaultValue={tag.color}
              className="w-10 h-10 cursor-pointer "
            />
          </div>
        </div>
        <div className="flex flex-col gap-1">
          <label
            className="font-rubik text-xs"
            htmlFor={`description-${tagId}`}
          >
            Description
          </label>
          <textarea
            maxLength={100}
            name="description"
            id={`description-${tagId}`}
            defaultValue={tag.description}
            placeholder={!tag.description ? "Description..." : ""}
            className="bg-neutral-100 border border-neutral-200 outline-red-400 p-2 rounded-sm text-sm transition-all"
          />
        </div>
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={updatePending}
            className="flex-1 justify-center flex cursor-pointer items-center gap-2 rounded-sm bg-green-600 hover:bg-green-500 px-3 py-2 text-sm text-white transition-colors"
          >
            <Save size={16} />
            Save
          </button>
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="flex-1 justify-center flex cursor-pointer items-center gap-2 rounded-sm bg-neutral-100 border border-neutral-200 px-3 py-2 text-sm transition-colors hover:bg-neutral-200 hover:border-neutral-400"
          >
            <X size={16} />
            Cancel
          </button>
        </div>
      </form>
    );
  }

  return (
    <article className="flex justify-between bg-neutral-100 border border-neutral-200 p-3 group rounded-sm transition-all">
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <span
            className="size-3 rounded-full"
            style={{ backgroundColor: tag.color }}
          />
          <p className="font-rubik text-base">{tag.title}</p>
        </div>
        <p className="wrap-break-word text-neutral-600 text-sm">
          {tag.description || "No description yet."}
        </p>
      </div>
      <div className="opacity-100 sm:opacity-0 transition-opacity group-hover:opacity-100">
        <button
          type="button"
          aria-label={`Edit ${tag.title}`}
          onClick={() => setIsEditing(true)}
          className="cursor-pointer transition-colors text-neutral-800 hover:text-red-700"
        >
          <Pencil size={16} />
        </button>
        <form action={deleteFormAction}>
          <input type="hidden" required name="tagId" value={tagId} />
          <button
            type="submit"
            disabled={deletePending}
            aria-label={`Delete ${tag.title}`}
            className="cursor-pointer transition-colors text-neutral-800 hover:text-red-700"
          >
            <Trash2 size={16} />
          </button>
        </form>
      </div>
    </article>
  );
}

"use client";
import TagCard from "./tag-card";
import { Tags } from "lucide-react";
import CreateTagForm from "./create-tag-form";
import type { Tag } from "@/core/domain/models";
import { useState } from "react";

export default function TagContainer({ tags }: { tags: Tag[] }) {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);

  return (
    <section className="px-4 flex-1 flex flex-col items-start max-w-3xl gap-3 py-8 sm:py-12">
      <div className="hidden sm:flex w-full items-center justify-between">
        <div className="flex items-center gap-2 text-xs">
          <p className="flex font-rubik bg-red-50 border border-red-100 w-fit py-1 px-1.5 rounded-md items-center gap-2 text-red-700">
            <Tags size={14} />
            Tags
          </p>
          <p>Organize your tasks by context</p>
        </div>
        <p className="text-xs font-rubik bg-red-50 border border-red-100 py-1 px-2 rounded-md text-red-700">
          {tags.length} {tags.length === 1 ? "tag" : "tags"} created
        </p>
      </div>
      <div className="w-full">
        <h2 className="text-2xl font-rubik">Organize with Tags</h2>
        <p className="text-sm">
          Use tags to group tasks by context, project, energy, or anything your
          workflow needs.
        </p>
      </div>

      {isCreateModalOpen && (
        <CreateTagForm onCloseAction={() => setIsCreateModalOpen(false)} />
      )}

      <button
        className="cursor-pointer text-sm px-4 py-2 hover:bg-green-500 bg-green-600 text-white flex rounded-sm gap-2 items-center"
        onClick={() => setIsCreateModalOpen((prev) => !prev)}
      >
        Add new tag
      </button>

      {tags.length === 0 ? (
        <div className="bg-neutral-50 border border-neutral-100 p-2 w-full rounded-sm text-center">
          <p className="text-base font-rubik">No tags yet</p>
          <p className="text-sm">
            Create your first tag and start improving the way you group your
            tasks!
          </p>
        </div>
      ) : (
        <div className="flex w-full flex-col space-y-3">
          {tags.map((tag) => (
            <TagCard key={tag._id?.toString()} tag={tag} />
          ))}
        </div>
      )}
    </section>
  );
}

"use client";
import { X } from "lucide-react";
import { useActionState, useState } from "react";
import { initialTagFormState } from "./tag-form-types";
import { generateRandomColor, hexToRgba } from "@/utils";
import createTagAction from "@/actions/tag/create-tag-action";
import { ColorSuggestionCard } from "./color-suggestion-card";

interface CreateTagFormProps {
  onCloseAction: () => void;
}

export default function CreateTagForm({ onCloseAction }: CreateTagFormProps) {
  const [state, formAction, pending] = useActionState(
    createTagAction,
    initialTagFormState,
  );

  const [formColor, setFormColor] = useState<string>(generateRandomColor());

  return (
    <div
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCloseAction();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/20"
    >
      <div className="border border-neutral-400 flex flex-col items-center bg-white w-sm space-y-2 rounded-md">
        <div className="flex items-center w-full justify-between border-b border-b-neutral-400 p-3 ">
          <h2 className={`font-rubik ${state.success && "text-green-600"}`}>
            {state.success ? "Sucess!" : "New Tag"}
          </h2>
          <X onClick={() => onCloseAction()} cursor="pointer" size={18} />
        </div>
        <div
          style={{
            color: hexToRgba(formColor, 1),
            border: `1px solid ${hexToRgba(formColor, 0.7)}`,
            backgroundColor: hexToRgba(formColor, 0.2),
          }}
          className="w-fit rounded-full font-semibold text-xs px-2 py-0.5 my-2"
        >
          Tag preview
        </div>
        <form className="px-3 pb-3 w-full" action={formAction}>
          <div className="flex flex-col">
            <label htmlFor="title" className="font-rubik">
              Title
            </label>
            <input
              required
              id="title"
              type="text"
              name="title"
              minLength={1}
              maxLength={20}
              placeholder="Tag title"
              className="text-sm transition-all bg-neutral-100 border border-neutral-200 px-2 py-1.5 outline-red-400 rounded-sm"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="description" className="font-rubik">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              maxLength={100}
              placeholder="Optionally add a description"
              className="text-sm h-20 transition-all bg-neutral-100 border border-neutral-200 px-2 py-1.5 outline-red-400 rounded-sm"
            />
          </div>

          <div className="flex flex-col">
            <label htmlFor="color" className="font-rubik">
              Color
            </label>
            <div className="flex gap-2">
              <ColorSuggestionCard
                formColor={formColor}
                setFormColor={setFormColor}
              />
              <input
                id="color"
                name="color"
                type="text"
                required
                onChange={(e) => setFormColor(e.target.value)}
                value={formColor}
                className="text-sm transition-all bg-neutral-100 border border-neutral-200 px-2 py-1.5 outline-red-400 rounded-sm"
                aria-label="Tag color"
              />
            </div>
          </div>
          <div className="flex w-full text-sm justify-end mt-3 gap-2">
            <button
              type="button"
              className="flex-1 cursor-pointer hover:bg-neutral-200 hover:border-neutral-400 bg-neutral-100 border border-neutral-200 rounded-sm px-6 py-1.5"
              disabled={pending}
              onClick={() => onCloseAction()}
            >
              Cancel
            </button>
            <button
              className="flex-1 cursor-pointer bg-green-600 hover:bg-green-500 px-6 py-1.5 rounded-sm text-white"
              disabled={pending}
              type="submit"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

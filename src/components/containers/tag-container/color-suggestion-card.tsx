import { generateRandomColor } from "@/utils";
import { RefreshCcw } from "lucide-react";
import { Dispatch, SetStateAction } from "react";

interface ColorSuggestionCardProps {
  formColor: string;
  setFormColor: Dispatch<SetStateAction<string>>;
}

export const ColorSuggestionCard = ({
  formColor,
  setFormColor,
}: ColorSuggestionCardProps) => {
  return (
    <span
      key={formColor}
      onClick={() => {
        setFormColor(generateRandomColor());
      }}
      title={formColor}
      className="flex items-center px-2 cursor-pointer rounded-md"
      style={{ backgroundColor: formColor }}
    >
      <RefreshCcw className="text-neutral-100" size={18} />
    </span>
  );
};

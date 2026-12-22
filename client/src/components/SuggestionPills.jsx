import { PlusIcon } from "./Icons";

export function SuggestionPills({ prompts, onSelect }) {
  return (
    <div className="no-scrollbar w-full overflow-x-auto py-1.5">
      <div className="mx-auto flex w-max items-center gap-2.5 px-1">
        {prompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => onSelect(prompt)}
            className="fluid-chip group inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-full py-2 pl-4 pr-2.5 text-[13.5px] font-medium tracking-[-0.01em] text-[#1d1d1f] transition-all duration-150 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>{prompt}</span>
            <span className="inline-flex h-[22px] w-[22px] items-center justify-center rounded-full bg-[#a1a1a6] transition-colors duration-150 group-hover:bg-[#71717a]">
              <PlusIcon />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

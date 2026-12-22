import { ArrowRightIcon } from "./Icons";

export function ChatComposer({ value, onChange, onSubmit, disabled = false }) {
  const hasText = value.trim().length > 0;

  function handleSubmit(event) {
    event.preventDefault();
    if (!hasText || disabled) return;
    onSubmit(value.trim());
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="fluid-composer flex w-full items-center gap-3 rounded-full py-2.5 pl-6 pr-2.5 transition-shadow duration-200 sm:py-3 sm:pl-7 sm:pr-3"
    >
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Ask a question..."
        aria-label="Ask a question"
        autoComplete="off"
        className="w-full min-w-0 bg-transparent text-[16px] font-normal tracking-[-0.01em] text-[#1d1d1f] placeholder:text-[#8e8e93] focus:outline-none sm:text-[17px]"
      />

      <button
        type="submit"
        disabled={!hasText || disabled}
        aria-label="Send question"
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-all duration-200 sm:h-12 sm:w-12 ${
          hasText && !disabled
            ? "fluid-send-btn-active cursor-pointer hover:scale-[1.03] active:scale-95"
            : "fluid-send-btn cursor-default"
        }`}
      >
        <ArrowRightIcon />
      </button>
    </form>
  );
}


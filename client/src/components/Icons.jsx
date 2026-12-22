export function FluidLogo({ size = "md" }) {
  const boxClass = size === "sm" ? "h-7 w-7 rounded-[8px]" : "h-9 w-9 rounded-[10px]";
  const diamondClass = size === "sm" ? "h-3.5 w-3.5 rounded-[2px]" : "h-[18px] w-[18px] rounded-[2.5px]";

  return (
    <span
      className={`${boxClass} inline-flex shrink-0 items-center justify-center bg-[#282828] shadow-[0_2px_8px_rgba(0,0,0,0.12)]`}
      aria-hidden="true"
    >
      <span className={`${diamondClass} block rotate-45 bg-white`} />
    </span>
  );
}

export function PlusIcon() {
  return (
    <svg
      className="h-2.5 w-2.5 text-white"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 2.25v7.5M2.25 6h7.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ArrowRightIcon() {
  return (
    <svg
      className="h-5 w-5 text-white"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 12h13.5M13.5 6.5 19 12l-5.5 5.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

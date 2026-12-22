import { useEffect, useRef, useState } from "react";
import { FluidLogo } from "./Icons";

function getInitial(user) {
  const source = user?.username || user?.email || "";
  return source ? source.charAt(0).toUpperCase() : "U";
}

export function Header({ user, hasMessages, onResetChat, onSignOut }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    if (menuOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
    }
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [menuOpen]);

  return (
    <header className="relative z-20 flex h-20 w-full shrink-0 items-center justify-center px-6 sm:px-10">
      <button
        type="button"
        onClick={onResetChat}
        title={hasMessages ? "Start a new chat" : "Fluid"}
        className="cursor-pointer rounded-[11px] transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-400"
      >
        <FluidLogo />
      </button>

      {user && (
        <div ref={menuRef} className="absolute right-6 sm:right-10">
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Open account menu"
            aria-expanded={menuOpen}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#282828] text-[13.5px] font-medium text-white ring-1 ring-black/10 transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-400"
          >
            {getInitial(user)}
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2.5 w-56 rounded-2xl border border-black/5 bg-white p-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.12)]">
              <div className="border-b border-black/5 px-3 py-2.5">
                <p className="truncate text-[13.5px] font-medium text-[#1d1d1f]">
                  {user.username}
                </p>
                <p className="truncate text-[12px] text-[#7a7a80]">
                  {user.email}
                </p>
                {typeof user.age === "number" && (
                  <p className="mt-0.5 text-[11.5px] text-[#a1a1a6]">
                    Age {user.age}
                  </p>
                )}
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onResetChat();
                  }}
                  className="flex w-full cursor-pointer items-center rounded-xl px-3 py-2 text-left text-[13.5px] font-medium text-[#1d1d1f] transition-colors hover:bg-[#f4f4f5]"
                >
                  New chat
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onSignOut();
                  }}
                  className="flex w-full cursor-pointer items-center rounded-xl px-3 py-2 text-left text-[13.5px] font-medium text-[#b91c1c] transition-colors hover:bg-[#fef2f2]"
                >
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </header>
  );
}

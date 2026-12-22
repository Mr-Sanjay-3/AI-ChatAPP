import { motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { FluidLogo } from "./Icons";

function ThinkingDots() {
  return (
    <div
      className="flex h-6 items-center gap-1.5"
      aria-label="Generating response"
    >
      {[0, 1, 2].map((dot) => (
        <motion.span
          key={dot}
          className="h-2 w-2 rounded-full bg-[#8e8e93]"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
          transition={{
            duration: 0.9,
            repeat: Infinity,
            ease: "easeInOut",
            delay: dot * 0.16,
          }}
        />
      ))}
    </div>
  );
}

export function ChatThread({ messages }) {
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  return (
    <div className="mx-auto flex w-full max-w-[680px] flex-1 flex-col gap-6 px-5 pb-6 pt-4 sm:px-6">
      {messages.map((message) => {
        if (message.role === "user") {
          return (
            <div key={message.id} className="animate-message-in flex justify-end">
              <div className="max-w-[82%] whitespace-pre-wrap rounded-[22px] bg-[#1d1d1f] px-4.5 py-3 text-[15px] leading-[1.5] text-white shadow-[0_4px_14px_rgba(0,0,0,0.08)] sm:max-w-[75%]">
                {message.text}
              </div>
            </div>
          );
        }

        const isWaiting = message.isStreaming && !message.text;

        return (
          <div key={message.id} className="animate-message-in flex items-start gap-3.5">
            <div className="mt-0.5">
              <FluidLogo size="sm" />
            </div>

            {message.isError ? (
              <p
                role="alert"
                className="rounded-2xl bg-[#fef2f2] px-4 py-2.5 text-[14px] leading-[1.5] text-[#b91c1c]"
              >
                {message.text}
              </p>
            ) : isWaiting ? (
              <div className="pt-1">
                <ThinkingDots />
              </div>
            ) : (
              <p className="min-w-0 flex-1 whitespace-pre-wrap pt-0.5 text-[15.5px] leading-[1.6] text-[#1d1d1f]">
                {message.text}
                {message.isStreaming && (
                  <span
                    className="ml-1 inline-block h-3.5 w-1.5 animate-pulse rounded-full bg-[#1d1d1f]/60 align-middle"
                    aria-hidden="true"
                  />
                )}
              </p>
            )}
          </div>
        );
      })}

      <div ref={endRef} />
    </div>
  );
}

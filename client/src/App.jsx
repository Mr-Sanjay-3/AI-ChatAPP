import { MotionConfig } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { fetchProfile, loginUser, signupUser } from "./api/auth";
import { streamChat } from "./api/chat";
import { AuthPage } from "./components/AuthPage";
import { ChatComposer } from "./components/ChatComposer";
import { ChatThread } from "./components/ChatThread";
import { FluidRing } from "./components/FluidRing";
import { Header } from "./components/Header";
import { SuggestionPills } from "./components/SuggestionPills";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { SUGGESTION_PROMPTS } from "./data/prompts";

const TOKEN_KEY = "fluid_token";

function App() {
  const [user, setUser] = useState(null);
  const [checkingSession, setCheckingSession] = useState(() =>
    Boolean(localStorage.getItem(TOKEN_KEY))
  );
  const [authMode, setAuthMode] = useState(null);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const abortRef = useRef(null);

  const hasMessages = messages.length > 0;

  useEffect(() => {
    const savedToken = localStorage.getItem(TOKEN_KEY);
    if (!savedToken) return;

    let cancelled = false;

    fetchProfile(savedToken)
      .then((data) => {
        if (!cancelled) {
          setUser(data.user);
        }
      })
      .catch(() => {
        localStorage.removeItem(TOKEN_KEY);
        if (!cancelled) {
          setUser(null);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setCheckingSession(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  function stopStream() {
    abortRef.current?.abort();
    abortRef.current = null;
    setIsStreaming(false);
  }

  async function handleLogin({ email, password }) {
    const loginData = await loginUser({ email, password });
    localStorage.setItem(TOKEN_KEY, loginData.token);

    try {
      const profileData = await fetchProfile(loginData.token);
      setUser(profileData.user);
      setAuthMode(null);
    } catch (error) {
      localStorage.removeItem(TOKEN_KEY);
      throw error;
    }
  }

  async function handleSignup({ username, email, age, password }) {
    await signupUser({ username, email, age, password });
    await handleLogin({ email, password });
  }

  function handleSignOut() {
    stopStream();
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
    setMessages([]);
    setDraft("");
    setAuthMode(null);
  }

  function resetChat() {
    stopStream();
    setMessages([]);
    setDraft("");
    if (!user) {
      setAuthMode(null);
    }
  }

  async function handleSend(text) {
    const cleanText = text.trim();
    if (!cleanText || isStreaming) return;

    if (!user) {
      setAuthMode("login");
      return;
    }

    const userId = `${Date.now()}-user`;
    const assistantId = `${Date.now()}-assistant`;
    const controller = new AbortController();
    abortRef.current = controller;

    setDraft("");
    setIsStreaming(true);
    setMessages((prev) => [
      ...prev,
      { id: userId, role: "user", text: cleanText },
      { id: assistantId, role: "assistant", text: "", isStreaming: true },
    ]);

    let receivedText = false;

    try {
      await streamChat({
        prompt: cleanText,
        token: localStorage.getItem(TOKEN_KEY),
        signal: controller.signal,
        onChunk: (chunk) => {
          receivedText = true;
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === assistantId
                ? { ...msg, text: msg.text + chunk }
                : msg
            )
          );
        },
      });

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantId
            ? receivedText
              ? { ...msg, isStreaming: false }
              : {
                  ...msg,
                  text: "No response received from the server.",
                  isStreaming: false,
                  isError: true,
                }
            : msg
        )
      );
    } catch (error) {
      if (error.name === "AbortError") return;

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantId
            ? {
                ...msg,
                text: error.message || "Unable to get a response right now.",
                isStreaming: false,
                isError: true,
              }
            : msg
        )
      );
    } finally {
      if (abortRef.current === controller) {
        abortRef.current = null;
        setIsStreaming(false);
      }
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-dvh flex-col bg-[#f6f6f6] text-[#1d1d1f]">
        <Header
          user={user}
          hasMessages={hasMessages}
          onResetChat={resetChat}
          onSignOut={handleSignOut}
        />

        <main className="flex flex-1 flex-col overflow-y-auto">
          {checkingSession ? (
            <div className="flex flex-1 items-center justify-center text-[14px] text-[#8e8e93]">
              Checking session...
            </div>
          ) : !user ? (
            authMode ? (
              <AuthPage
                mode={authMode}
                onModeChange={setAuthMode}
                onLogin={handleLogin}
                onSignup={handleSignup}
                onBack={() => setAuthMode(null)}
              />
            ) : (
              <WelcomeScreen
                onCreateAccount={() => setAuthMode("signup")}
                onSignIn={() => setAuthMode("login")}
              />
            )
          ) : hasMessages ? (
            <ChatThread messages={messages} />
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center px-6 pb-4">
              <FluidRing />
              <p className="mt-1 text-[14px] text-[#7a7a80]">
                Signed in as{" "}
                <span className="font-medium text-[#1d1d1f]">
                  {user.username}
                </span>
              </p>
            </div>
          )}
        </main>

        {!authMode && !checkingSession && (
          <footer className="sticky bottom-0 z-10 w-full bg-gradient-to-t from-[#f6f6f6] via-[#f6f6f6]/95 to-transparent px-4 pb-6 pt-3 sm:px-6 sm:pb-8">
            <div className="mx-auto flex w-full max-w-[660px] flex-col gap-3">
              {user && !hasMessages && (
                <SuggestionPills
                  prompts={SUGGESTION_PROMPTS}
                  onSelect={handleSend}
                />
              )}

              <ChatComposer
                value={draft}
                onChange={setDraft}
                onSubmit={handleSend}
                disabled={isStreaming}
              />
            </div>
          </footer>
        )}
      </div>
    </MotionConfig>
  );
}

export default App;

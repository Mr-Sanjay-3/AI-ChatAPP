import { motion } from "framer-motion";
import { useState } from "react";

export function AuthPage({
  mode,
  onModeChange,
  onLogin,
  onSignup,
  onBack,
}) {
  const isSignup = mode === "signup";
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function switchMode(nextMode) {
    setError("");
    onModeChange(nextMode);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      if (isSignup) {
        await onSignup({ username, email, age, password });
      } else {
        await onLogin({ email, password });
      }
    } catch (err) {
      setError(err.message || "Unable to connect to the server");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-5 pb-10 pt-2">
      <motion.div
        key={mode}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[400px] rounded-[28px] border border-white bg-white/95 p-7 shadow-[0_18px_44px_-16px_rgba(0,0,0,0.12),0_4px_12px_rgba(0,0,0,0.04)] sm:p-8"
      >
        <div className="text-center">
          <h1 className="text-[24px] font-medium tracking-[-0.025em] text-[#1d1d1f]">
            {isSignup ? "Create account" : "Welcome back"}
          </h1>
          <p className="mt-1.5 text-[14px] text-[#7a7a80]">
            {isSignup
              ? "Sign up to start chatting with Fluid"
              : "Sign in to access your Fluid account"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-3.5">
          {isSignup && (
            <div className="grid grid-cols-[1fr_92px] gap-3">
              <div>
                <label
                  htmlFor="auth-username"
                  className="mb-1.5 block text-[12.5px] font-medium text-[#52525b]"
                >
                  Username
                </label>
                <input
                  id="auth-username"
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Alex"
                  autoComplete="name"
                  className="w-full rounded-2xl border border-black/8 bg-[#f7f7f8] px-4 py-2.5 text-[14.5px] text-[#1d1d1f] placeholder:text-[#a1a1a6] transition-colors focus:border-black/25 focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="auth-age"
                  className="mb-1.5 block text-[12.5px] font-medium text-[#52525b]"
                >
                  Age
                </label>
                <input
                  id="auth-age"
                  type="number"
                  required
                  min={3}
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="22"
                  className="w-full rounded-2xl border border-black/8 bg-[#f7f7f8] px-3.5 py-2.5 text-[14.5px] text-[#1d1d1f] placeholder:text-[#a1a1a6] transition-colors focus:border-black/25 focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="mb-1.5 block text-[12.5px] font-medium text-[#52525b]"
            >
              Email
            </label>
            <input
              id="auth-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="email"
              className="w-full rounded-2xl border border-black/8 bg-[#f7f7f8] px-4 py-2.5 text-[14.5px] text-[#1d1d1f] placeholder:text-[#a1a1a6] transition-colors focus:border-black/25 focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="auth-password"
              className="mb-1.5 block text-[12.5px] font-medium text-[#52525b]"
            >
              Password
            </label>
            <input
              id="auth-password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              autoComplete={isSignup ? "new-password" : "current-password"}
              className="w-full rounded-2xl border border-black/8 bg-[#f7f7f8] px-4 py-2.5 text-[14.5px] text-[#1d1d1f] placeholder:text-[#a1a1a6] transition-colors focus:border-black/25 focus:bg-white focus:outline-none"
            />
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-xl bg-[#fef2f2] px-3.5 py-2.5 text-[13px] text-[#b91c1c]"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 w-full cursor-pointer rounded-full bg-black py-3 text-[14.5px] font-medium text-white shadow-[0_6px_20px_rgba(0,0,0,0.14)] transition-all duration-150 hover:bg-[#1f1f22] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting
              ? isSignup
                ? "Creating account..."
                : "Signing in..."
              : isSignup
                ? "Create account"
                : "Sign in"}
          </button>
        </form>

        <div className="mt-5 flex flex-col items-center gap-2 text-[13.5px] text-[#7a7a80]">
          <p>
            {isSignup ? "Already have an account?" : "New to Fluid?"}{" "}
            <button
              type="button"
              onClick={() => switchMode(isSignup ? "login" : "signup")}
              className="cursor-pointer font-medium text-[#1d1d1f] hover:underline"
            >
              {isSignup ? "Sign in" : "Create account"}
            </button>
          </p>

          <button
            type="button"
            onClick={onBack}
            className="cursor-pointer text-[12.5px] text-[#8e8e93] transition-colors hover:text-[#1d1d1f]"
          >
            Back to welcome
          </button>
        </div>
      </motion.div>
    </div>
  );
}


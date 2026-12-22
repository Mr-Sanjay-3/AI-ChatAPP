export function WelcomeScreen({ onCreateAccount, onSignIn }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
      <h1 className="text-[28px] font-normal tracking-[-0.025em] text-[#1d1d1f] sm:text-[34px]">
        Welcome to Fluid
      </h1>

      <p className="mt-3 max-w-[340px] text-[15px] leading-[1.48] text-[#7a7a80] sm:max-w-[380px] sm:text-[16px]">
        A new generation of AI models crafted to reflect deeper before generating
        responses
      </p>

      <div className="mt-7 flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={onCreateAccount}
          className="cursor-pointer rounded-full bg-black px-6 py-2.5 text-[14.5px] font-medium tracking-[-0.01em] text-white shadow-[0_6px_20px_rgba(0,0,0,0.16)] transition-all duration-150 hover:bg-[#1f1f22] hover:shadow-[0_8px_24px_rgba(0,0,0,0.2)] active:scale-[0.98]"
        >
          Create account
        </button>

        <button
          type="button"
          onClick={onSignIn}
          className="cursor-pointer text-[13.5px] font-medium text-[#7a7a80] transition-colors hover:text-[#1d1d1f]"
        >
          Already have an account? Sign in
        </button>
      </div>
    </div>
  );
}

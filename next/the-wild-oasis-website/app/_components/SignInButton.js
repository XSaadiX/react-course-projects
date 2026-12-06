import { signInAction } from "../_lib/actions";

function SignInButton() {
  return (
    <form action={signInAction} className="flex flex-col gap-5 w-full max-w-md">
      <label htmlFor="fullName" className="text-primary-300">
        Your name for the guest book
      </label>
      <input
        id="fullName"
        name="fullName"
        defaultValue="Saadi Shamallakh"
        maxLength={40}
        className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
      />
      <button className="flex items-center justify-center gap-4 text-lg bg-accent-500 text-primary-800 px-10 py-4 font-semibold hover:bg-accent-600 transition-all">
        <span aria-hidden>🌲</span>
        <span>Check in as a demo guest</span>
      </button>
      <p className="text-sm text-primary-400 leading-relaxed">
        No Google account or password needed. Your profile and reservations are
        stored only in this browser&apos;s cookies, so every visitor gets a
        private sandbox.
      </p>
    </form>
  );
}

export default SignInButton;
